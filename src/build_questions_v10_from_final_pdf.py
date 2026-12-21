from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

import pymupdf


QUESTION_RE = re.compile(r"(?m)^\s*Q\s*(\d+)\s*$")
CHOICE_RE = re.compile(r"(?m)^\s*([A-F])\.\s*")
ANSWER_RE = re.compile(r"(?im)^\s*Answer\s*:\s*(.+?)\s*$")
URL_RE = re.compile(r"https?://\S+")


def clean_text(value: str) -> str:
    value = value.replace("\u200b", " ").replace("\xa0", " ")
    value = URL_RE.sub("", value)
    return re.sub(r"\s+", " ", value).strip()


def normalized(value: str) -> str:
    return re.sub(r"[^0-9a-z가-힣]+", "", value.lower())


def parse_answers(value: str) -> list[str]:
    labels = re.findall(r"(?<![A-Z])([A-F])(?![A-Z])", value.upper())
    return list(dict.fromkeys(labels))


def parse_question(q_number: int, block: str) -> dict[str, Any] | None:
    answer_match = ANSWER_RE.search(block)
    body = block[: answer_match.start()] if answer_match else block
    choice_matches = list(CHOICE_RE.finditer(body))
    if len(choice_matches) < 2:
        return None

    question = clean_text(body[: choice_matches[0].start()])
    choices = []
    for index, match in enumerate(choice_matches):
        end = choice_matches[index + 1].start() if index + 1 < len(choice_matches) else len(body)
        text = clean_text(body[match.end() : end])
        if text:
            choices.append({"label": match.group(1).upper(), "text": text})

    if not question or len(choices) < 2:
        return None

    choice_labels = {choice["label"] for choice in choices}
    answers = [label for label in parse_answers(answer_match.group(1) if answer_match else "") if label in choice_labels]
    return {
        "qNumber": q_number,
        "question": question,
        "choices": choices,
        "answer": ", ".join(answers),
        "answers": answers,
    }


def load_highlight_answers(
    highlights_dir: Path, manifest_path: Path | None
) -> tuple[dict[int, list[str]], dict[int, list[str]]]:
    if manifest_path and manifest_path.exists():
        paths = json.loads(manifest_path.read_text(encoding="utf-8"))
    else:
        paths = [path.relative_to(highlights_dir).as_posix() for path in highlights_dir.glob("**/pdf_highlights_*.json")]

    answers: dict[int, list[str]] = {}
    texts: dict[int, list[str]] = {}
    for relative_path in paths:
        batch_path = highlights_dir / relative_path
        for question in json.loads(batch_path.read_text(encoding="utf-8")):
            labels = []
            question_texts = texts.setdefault(int(question["qNumber"]), [])
            for highlight in question.get("highlights", []):
                text = clean_text(str(highlight.get("text", "")))
                if text:
                    question_texts.append(text)
                for label in highlight.get("choiceLabels", []):
                    label = str(label).strip().upper()
                    if label and label not in labels:
                        labels.append(label)
            if labels:
                answers[int(question["qNumber"])] = labels
    return answers, texts


def extract_questions(
    pdf_path: Path,
    highlighted_answers: dict[int, list[str]],
    highlighted_texts: dict[int, list[str]],
) -> list[dict[str, Any]]:
    document = pymupdf.open(pdf_path)
    text = "\n".join(page.get_text("text", sort=True) or "" for page in document)
    document.close()

    matches = list(QUESTION_RE.finditer(text))
    questions = []
    for index, match in enumerate(matches):
        source_q_number = int(match.group(1))
        q_number = 406 if source_q_number == 350 and any(item["qNumber"] == 350 for item in questions) else source_q_number
        if q_number > 529:
            continue
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        question = parse_question(q_number, text[match.end() : end])
        if question:
            labels = highlighted_answers.get(source_q_number, highlighted_answers.get(question["qNumber"], []))
            choice_labels = {choice["label"] for choice in question["choices"]}
            if not labels:
                scores = {
                    choice["label"]: sum(
                        1
                        for text in highlighted_texts.get(source_q_number, highlighted_texts.get(question["qNumber"], []))
                        if len(normalized(text)) >= 8 and normalized(text) in normalized(choice["text"])
                    )
                    for choice in question["choices"]
                }
                best_score = max(scores.values(), default=0)
                if best_score:
                    labels = [label for label, score in scores.items() if score == best_score]
            question["answers"] = [label for label in labels if label in choice_labels]
            question["answer"] = ", ".join(question["answers"])
            if question["answers"]:
                questions.append(question)
    return questions


def main() -> None:
    parser = argparse.ArgumentParser(description="Build v10 question data from the final Korean SAP-C02 PDF")
    parser.add_argument("--pdf", default="data/raw/SAP-C02_V21.95_Examtopics_Kor - 최종정리본★★★★★★★★★★.pdf")
    parser.add_argument("--highlights-dir", default="data/reclassified_v9")
    parser.add_argument("--highlights-manifest", default="data/reclassified_v9/pdf_highlights_manifest.json")
    parser.add_argument("--fallback-highlights-dir", default="data/reclassified_v7")
    parser.add_argument("--fallback-highlights-manifest", default="data/reclassified_v7/pdf_highlights_manifest.json")
    parser.add_argument("--json-out", default="data/questions/questions_v10.json")
    parser.add_argument("--js-out", default="viewer/questions_v10.data.js")
    args = parser.parse_args()

    highlighted_answers, highlighted_texts = load_highlight_answers(Path(args.highlights_dir), Path(args.highlights_manifest))
    fallback_answers, fallback_texts = load_highlight_answers(
        Path(args.fallback_highlights_dir), Path(args.fallback_highlights_manifest)
    )
    for q_number, labels in fallback_answers.items():
        highlighted_answers.setdefault(q_number, labels)
    for q_number, texts in fallback_texts.items():
        highlighted_texts.setdefault(q_number, texts)
    questions = extract_questions(Path(args.pdf), highlighted_answers, highlighted_texts)
    if not questions:
        raise RuntimeError("최종 PDF에서 문제를 추출하지 못했습니다.")

    json_path = Path(args.json_out)
    json_path.parent.mkdir(parents=True, exist_ok=True)
    json_path.write_text(json.dumps(questions, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    js_path = Path(args.js_out)
    js_path.parent.mkdir(parents=True, exist_ok=True)
    js_path.write_text(
        "window.DEFAULT_QUESTIONS_V10 = " + json.dumps(questions, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )

    answered = sum(1 for question in questions if question["answers"])
    multi_answer = sum(1 for question in questions if len(question["answers"]) > 1)
    print(f"extracted={len(questions)} highlighted_answers={len(highlighted_answers)} answered={answered} multi_answer={multi_answer}")
    print(f"json={json_path}")
    print(f"js={js_path}")


if __name__ == "__main__":
    main()