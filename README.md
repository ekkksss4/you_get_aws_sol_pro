# AWS 자격증 학습 프로젝트

이 저장소는 AWS 자격증 준비를 위한 학습 프로젝트입니다.

## 프로젝트 목표
- 덤프/문제은행 복습 및 암기
- 문제 핵심 키워드와 정답 서비스/구성의 즉시 매칭
- 시험 직전 빠른 회독

## 학습 원칙
- 공식 문서와 합법적인 학습 자료를 우선 사용합니다.
- 문제 전체 장문 요약 없이 핵심 문장만 인용합니다.
- 오답 분석은 하지 않고 정답 연결만 기록합니다.

## 폴더 구조
- `docs/`: 학습 계획, 규칙, 진행 기록
- `data/questions/`: 문제 데이터(JSON)
- `data/concepts/`: 서비스 개념 후보, 기능 연결, 중복 그룹, 개념집
- `viewer/`: 문제/보기 표시 화면
- `src/`: 스크립트 및 도구 코드

## 빠른 시작
브라우저에서 [SAP-C02 v13](viewer/index13.html) 또는 [DEA-C01](viewer/dea-c01.html)을 직접 엽니다. 두 뷰어의 풀이 기록은 브라우저에 별도로 저장됩니다.

### DEA-C01

- **문제 힌트**는 핵심 조건을 노란색으로 표시합니다. **문제+정답 힌트**는 정답 보기의 핵심 문구를 초록색으로 표시하고 조건과 정답의 연결을 보여 줍니다. 같은 버튼을 다시 누르면 힌트가 숨겨집니다.
- 채점은 원본 PDF의 정답표를 따릅니다. 표기나 조건에 의문이 있는 일부 문항은 정답 힌트에 ‘원문 확인’ 메모가 있습니다. 자동 진행은 직접 선택한 답과 정답률을 바꾸지 않습니다.
- [힌트 목록](data/dea-c01/hints.tsv)은 정답 보기당 한 행입니다. 인용 문구가 여러 개면 ` · `로 구분합니다. 인용은 [추출된 문제](data/dea-c01/questions.json)의 해당 본문이나 정답 보기와 일치해야 합니다.
- 원본 PDF 링크와 데이터 재생성에는 로컬 파일 `data/raw/DEA-C01_Examtopics_Kor.pdf`가 필요합니다. 학습 화면은 내장 데이터만으로 동작합니다.

힌트를 수정한 뒤 프로젝트 루트에서 다음 명령을 실행합니다. Python 3.12와 PyMuPDF 1.28.2에서 검증했습니다.

```sh
python -m pip install pymupdf==1.28.2
python src/build_dea_c01.py --highlight-pdf
python src/build_dea_c01.py --check --highlight-pdf
```

`--highlight-pdf`를 생략하면 JSON과 뷰어 데이터만 생성합니다. 옵션을 지정하면 [형광펜 PDF 사본](output/pdf/DEA-C01-highlighted.pdf)도 만듭니다. `--check`는 파일을 쓰지 않고 기존 결과를 검사합니다. 이 스크립트는 현재 366문항 판본에 맞춰져 있습니다. Q68, Q253, Q257의 이미지 예시와 원문 확인 메모는 스크립트에 기록했습니다.

### 초기 버전에서 JSON 불러오기

1. [docs/FORMAT_RULES.md](docs/FORMAT_RULES.md)에서 출력 규칙을 확인합니다.
2. [docs/PDF_TO_JSON.md](docs/PDF_TO_JSON.md)의 형식으로 문제 JSON을 준비합니다.
3. [viewer/index.html](viewer/index.html)을 열고 JSON 파일을 불러옵니다.
4. 이전/다음/번호 이동으로 문제와 보기를 확인합니다.

## 개념집
- [viewer/index4.html](viewer/index4.html): 서비스 사이드바 + 조건/정답 표현 중심의 화면형 개념집
- [viewer/index5.html](viewer/index5.html): 문제 핵심 형광 + 정답 보기만 표시하는 암기 화면
- [data/concepts/AWS_CONCEPT_BOOK.md](data/concepts/AWS_CONCEPT_BOOK.md): 서비스별 개념 후보와 문제 조건 연결
- [data/concepts/questions.deduplicated.json](data/concepts/questions.deduplicated.json): 80% 이상 유사 문항 그룹에서 대표 문항만 남긴 데이터
- [data/concepts/VERIFICATION.md](data/concepts/VERIFICATION.md): 공식 AWS 문서 검증 상태와 주의사항

개념집 재생성:
`C:/Users/ekkks/AppData/Local/Programs/Python/Python312/python.exe src/build_concept_book.py`

## 현재 포함된 샘플
- [data/questions/questions.sample.json](data/questions/questions.sample.json)
- [data/questions/template.question.json](data/questions/template.question.json)

## 다음 단계(당신이 세부 설명 주면 반영)
- 목표 자격증(예: SAA, DVA, SAP) 확정
- PDF 파싱 결과(JSON) 표준 확정
- 10문제 배치 자동 출력기 추가
