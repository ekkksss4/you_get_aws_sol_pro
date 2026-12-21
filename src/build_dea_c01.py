"""Build the DEA-C01 quiz from the Korean PDF and reviewed excerpt pairs."""

import argparse
import json
import re
from bisect import bisect_right
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data/dea-c01"
PDF = ROOT / "data/raw/DEA-C01_Examtopics_Kor.pdf"
MARKED = ROOT / "output/pdf/DEA-C01-highlighted.pdf"
HEAD = re.compile(r"(?m)^[ \t]*Q(\d+)[ \t]*$")
ANSWER = re.compile(r"(?m)^Answer: *([A-E](?:, *[A-E])*) *$")
CHOICE = re.compile(r"(?m)^([A-E])\. *")

# These examples are embedded images, transcribed from pages 36, 134 and 136.
EXAMPLES = {
    68: {"Door_No": "24", "Street_Name": "AAA street", "City": "BBB", "Zip_Code": "111111"},
    253: [
        ["ID", "SALE_DATE", "ITEM_SOLD", "SALE_PRICE", "SALES_REP", "STORE_NAME"],
        ["1", "01-Jan-2024", "TV", "1000", "Terry", "Alaska"],
        ["2", "02-Jan-2024", "DVD player", "100", "Diego", "Boston"],
    ],
    257: [
        ["RideID", "RiderID", "DriverID", "RideStatus", "TripStartTime", "TripEndTime"],
        ["XA1231", "AXEF1", "BN123", "Active", "2025-02-11 12:23:34:00", "NULL"],
        ["XA1232", "AXEF2", "BN124", "Completed", "2025-02-11 08:36:12:00", "2025-02-11 08:55:02:00"],
    ],
}

# Preserve the printed key and wording. Show these notes only with answer hints.
REVIEW = {
    48: "연도 추출 대상이 날짜 열이 아닌 테이블명으로 적혀 있습니다.",
    95: "정규식의 *는 앞 그룹이 0회 나타나도 허용합니다. 시작 조건을 확인하세요.",
    109: "선택지의 Airflow 서비스 약어가 MVVAA로 인쇄되어 있습니다.",
    156: "문제의 cities_us와 선택지의 cities_usa가 다르며, 새 테이블 생성문이 없습니다.",
    198: "최근 오류를 묻지만 선택지는 발생 횟수 순으로 정렬합니다. SQL 공백도 확인하세요.",
    212: "참조 무결성 규칙 이름의 철자를 확인하세요.",
    216: "선택지에 S3 대신 $3로 적힌 부분이 있습니다.",
    223: "셔플 파일 관련 작업 매개변수의 철자를 확인하세요.",
    225: "참조 무결성 규칙 이름의 철자를 확인하세요.",
    255: "선택지에 Amazon Made로 적혀 있습니다. 서비스명과 독점 형식 감지 조건을 확인하세요.",
    257: "문제는 운전자(DriverID)를 묻지만 정답표의 선택지는 승객(RiderID)을 사용합니다.",
    294: "SQL 예시의 계정 식별자 자리가 비어 있습니다.",
    322: "모든 선택지에 FORM으로 적혀 있고 문제와 선택지의 열 이름이 다릅니다.",
    342: "로그 경로가 laws/로 시작합니다. 실제 경로와 대조하세요.",
}


def load_hints(path):
    hints = {}
    lines = path.read_text(encoding="utf-8-sig").splitlines()
    for line in lines[1:]:
        number, triggers, label, targets = line.split("\t")
        group = hints.setdefault(int(number), {})
        if label in group:
            raise ValueError(f"Q{number}: duplicate hint {label}")
        group[label] = {"question": triggers.split(" · "), "answer": targets.split(" · ")}
    return hints


def extract(pages, hints):
    starts = []
    offset = 0
    for page in pages:
        starts.append(offset)
        offset += len(page) + 1
    text = "\n".join(pages)
    heads = list(HEAD.finditer(text))
    numbers = [int(m[1]) for m in heads]
    if numbers != list(range(1, 367)) or set(numbers) != set(hints):
        raise ValueError("Expected Q1 through Q366 in both PDF and hints")
    questions = []
    for n, head in enumerate(heads, 1):
        end = heads[n].start() if n < len(heads) else len(text)
        block = text[head.end():end]
        keys = list(ANSWER.finditer(block))
        if len(keys) != 1:
            raise ValueError(f"Q{n}: missing or ambiguous Answer")
        key = keys[0]
        answers = re.findall("[A-E]", key[1])
        parts = CHOICE.split(block[:key.start()])
        labels = parts[1::2]
        if labels != list("ABCDE"[:3 + len(answers)]) or len(answers) not in (1, 2):
            raise ValueError(f"Q{n}: inconsistent choices {labels} or answers {answers}")
        if sorted(answers) != sorted(hints[n]) or not set(answers).issubset(labels):
            raise ValueError(f"Q{n}: hints must cover exactly {answers}")
        question = " ".join(parts[0].split())
        choices = dict(zip(labels, (" ".join(x.split()) for x in parts[2::2])))
        if not question or not all(choices.values()) or "https://www.examtopics.com" in block[:key.start()]:
            raise ValueError(f"Q{n}: invalid question or choice text")
        for label, pair in hints[n].items():
            for field, source in (("question", question), ("answer", choices[label])):
                for phrase in pair[field]:
                    if not phrase.strip() or phrase not in source:
                        raise ValueError(f"Q{n} {label} {field}: unmatched {phrase!r}")
        item = {
            "qNumber": n,
            "page": bisect_right(starts, head.start()),
            "question": question,
            "choices": [{"label": l, "text": t} for l, t in choices.items()],
            "answers": answers,
            "hints": hints[n],
        }
        if n in EXAMPLES:
            item["example"] = EXAMPLES[n]
        if n in REVIEW:
            item["review"] = REVIEW[n]
        questions.append(item)
    return questions


def annotate(doc, items):
    # Keep a glyph-to-page map so line and page breaks can split a single mark.
    chars, positions = [], []
    for page in doc:
        raw = page.get_text("rawdict", flags=pymupdf.TEXTFLAGS_RAWDICT & ~pymupdf.TEXT_PRESERVE_IMAGES)
        lines = [line for block in raw["blocks"] for line in block.get("lines", [])]
        for line_no, line in enumerate(lines):
            for span in line["spans"]:
                for char in span["chars"]:
                    if not char["c"].isspace():
                        chars.append(char["c"])
                        positions.append((page.number, line_no, char["bbox"]))
    text = "".join(chars)
    cursor = 0
    marks = []
    for item in items:
        n = item["qNumber"]
        hints = item["hints"]
        triggers = dict.fromkeys(x for pair in hints.values() for x in pair["question"])
        fields = [(f"Q{n}", item["question"], triggers)]
        for choice in item["choices"]:
            label = choice["label"]
            fields.append((label + ".", choice["text"], hints.get(label, {}).get("answer", [])))
        for prefix, source, phrases in fields:
            # Match the complete field to avoid marking repeated words in distractors.
            compact = "".join(source.split())
            start = text.index(prefix + compact, cursor) + len(prefix)
            cursor = start + len(compact)
            for phrase in phrases:
                key = "".join(phrase.split())
                pos = start + len("".join(source[:source.index(phrase)].split()))
                if text[pos:pos + len(key)] != key:
                    raise ValueError(f"Q{n}: cannot locate {phrase}")
                rects = {}
                for page_no, line_no, bbox in positions[pos:pos + len(key)]:
                    rect = rects.setdefault((page_no, line_no), pymupdf.Rect())
                    rect.include_rect(bbox)
                for (page_no, _), rect in rects.items():
                    page = doc[page_no]
                    mark = page.add_highlight_annot(rect)
                    mark.set_colors(stroke=(1, 0.87, 0.25) if prefix.startswith("Q") else (0.35, 1, 0.73))
                    mark.set_opacity(0.65)
                    target = prefix if prefix.startswith("Q") else f"Q{n} {prefix}"
                    mark.set_info(content=f"{target} · {phrase}")
                    mark.update()
                    marks.append((page_no, mark.info["content"]))
    return marks


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pdf", type=Path, default=PDF)
    parser.add_argument("--check", action="store_true", help="Compare outputs without writing")
    parser.add_argument("--highlight-pdf", action="store_true", help="Also annotate a separate PDF copy")
    args = parser.parse_args()
    doc = pymupdf.open(args.pdf)
    pages = [page.get_text() for page in doc]
    items = extract(pages, load_hints(DATA / "hints.tsv"))
    if args.highlight_pdf:
        if args.pdf.resolve() == MARKED.resolve():
            parser.error("Choose the original PDF as input")
        marks = annotate(doc, items)
        if not args.check:
            MARKED.parent.mkdir(parents=True, exist_ok=True)
            doc.save(MARKED, deflate=True)
        with pymupdf.open(MARKED) as saved:
            if [page.get_text() for page in saved] != pages:
                raise ValueError("The annotated PDF does not preserve the original text")
            actual = [(p.number, a.info["content"]) for p in saved
                      for a in p.annots(types=[pymupdf.PDF_ANNOT_HIGHLIGHT])]
            if sorted(actual) != sorted(marks):
                raise ValueError("The saved highlights differ from the source hints")
        print(f"{len(marks)} highlight segments")
    data = "[\n" + ",\n".join(json.dumps(q, ensure_ascii=False) for q in items) + "\n]"
    outputs = {
        DATA / "questions.json": data + "\n",
        ROOT / "viewer/dea-c01.data.js": "window.DEA_C01 = " + data + ";\n",
    }
    for path, content in outputs.items():
        if args.check:
            if path.read_text(encoding="utf-8") != content:
                raise ValueError(f"Stale output: {path}")
        else:
            path.write_text(content, encoding="utf-8", newline="\n")
    print(f"{len(pages)} pages, {len(items)} questions, "
          f"{sum(len(q['answers']) for q in items)} answer links, {len(REVIEW)} review notes")


if __name__ == "__main__":
    main()
