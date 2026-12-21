# AWS 서비스-키워드 베이스: Q1-Q100

## 목적

이 문서는 v11의 Q1~Q100을 기준으로, 문제의 핵심 조건과 형광펜 정답 선택지에 등장한 AWS 서비스/기능을 연결한 초기 베이스입니다.

- 정답 기준: v11의 `answer`/`answers` 필드
- 정답 의미: PDF에서 형광펜으로 표시된 보기
- 활용법: 문제를 읽으며 키워드와 요구 조건을 먼저 찾고, 서비스 후보를 좁힙니다.
- 주의: 키워드 하나만으로 정답을 확정하지 않습니다. 문제 상황, 제약 조건, 선택지 구성을 함께 확인합니다.

## 빠른 연결 규칙

| 핵심 단서 | 우선 검토 서비스 |
|---|---|
| 온프레미스 DNS가 VPC 프라이빗 도메인을 조회 | Route 53 Resolver 인바운드 엔드포인트 |
| 다수 VPC, 계정, VPN, Direct Connect 중앙 연결 | Transit Gateway + RAM |
| 인터넷을 통하지 않는 S3/DynamoDB 접근 | Gateway VPC Endpoint |
| 인터넷을 통하지 않는 SaaS/서비스 연결 | Interface VPC Endpoint / PrivateLink |
| 정적 콘텐츠와 전 세계 사용자 | CloudFront + S3 |
| 서버리스 API | API Gateway + Lambda + DynamoDB |
| MQTT와 IoT 디바이스 인증 | AWS IoT Core |
| 대규모 스트림 수집 | Kinesis Data Streams |
| 비동기 처리, 재시도, 변동 부하 | SQS + Lambda |
| 공유 파일 시스템 | EFS 또는 FSx, 프로토콜과 워크로드로 구분 |
| 장기 보관과 최저 저장 비용 | S3 Glacier Deep Archive |
| 기존 SMTP/RabbitMQ/Kubernetes 유지 | SES / Amazon MQ / EKS |
| OU·계정 단위 권한 제한 | AWS Organizations SCP |
| 비밀 자동 교체 | Secrets Manager |
| 다계정 반복 인프라 배포 | CloudFormation StackSets |

## 서비스별 키워드 베이스

| 서비스/기능 | 핵심 키워드 및 조건 | 관련 문제 | 구분 포인트 |
|---|---|---|---|
| Amazon Route 53 | 프라이빗 호스팅 영역, 장애 조치 라우팅, DNS, 고정 주소 | Q1, Q2, Q15, Q24, Q69 | 프라이빗 DNS 연동은 Resolver, 리전 장애 조치는 Failover 레코드 |
| Route 53 Resolver | 인바운드 엔드포인트, 온프레미스 DNS, VPC 프라이빗 도메인 | Q1 | 온프레미스 DNS가 AWS 프라이빗 호스팅 영역을 조회할 때 사용 |
| Amazon CloudFront | 전 세계 배포, 오리진 장애 조치, 사용자 지정 오류 페이지, 엣지 처리 | Q5, Q10, Q16, Q28, Q36, Q52, Q81 | 단순 엣지 로직은 CloudFront Functions, 복잡한 로직은 Lambda@Edge |
| AWS Lambda | 서버리스, 이벤트 기반, 버전/별칭, 비동기 처리 | Q5, Q8, Q18, Q19, Q28, Q33, Q45, Q60, Q63, Q67, Q68, Q80, Q94, Q100 | 짧은 실행과 이벤트 처리에 적합. 장기 실행은 컨테이너/배치 검토 |
| Amazon API Gateway | REST/HTTP API, 사용량 계획, 스로틀링, Lambda 통합, 엣지 최적화 | Q2, Q22, Q27, Q33, Q45, Q81 | API 진입점, 인증, 사용량 제한을 담당 |
| Amazon DynamoDB | 글로벌 테이블, 키-값, 자동 확장, TTL, 서버리스 API | Q2, Q27, Q41, Q63, Q75, Q80 | 고속 키-값 처리와 리전 간 읽기/쓰기에는 Global Tables 검토 |
| Amazon Aurora | Aurora PostgreSQL/MySQL, 복제본, 다중 AZ, 리더 엔드포인트 | Q4, Q37, Q48, Q50, Q67 | 관계형 DB 확장과 읽기 분산 |
| Amazon RDS | Multi-AZ, 읽기 전용 복제본, 장애 조치, DB 운영 | Q8, Q9, Q48, Q72, Q76, Q87 | 같은 리전 고가용성은 Multi-AZ, 읽기 확장은 Read Replica |
| Amazon RDS Proxy | 연결 풀링, Lambda 연결 폭주, DB 장애 조치 후 재연결 | Q48, Q50, Q72 | 애플리케이션 연결을 프록시 엔드포인트로 통합 |
| EC2 Auto Scaling | 가변 부하, 최소/최대 용량, 다중 AZ, 예약 용량 | Q4, Q8, Q9, Q25, Q37, Q42, Q69 | EC2 기반 애플리케이션의 수평 확장 |
| Elastic Load Balancing | ALB, NLB, 고정 세션, TCP, 다중 AZ, TLS | Q4, Q9, Q24, Q37, Q49, Q69, Q95 | HTTP 경로/호스트 라우팅은 ALB, 고정 IP/TCP는 NLB |
| ECS / AWS Fargate | 컨테이너, 마이크로서비스, 서버리스 컨테이너, 가변 부하 | Q7, Q63 | 호스트 관리 오버헤드를 줄일 때 Fargate |
| Amazon ECR | 컨테이너 이미지 저장소, ECS 배포 이미지 | Q7, Q63 | 컨테이너 이미지의 저장·배포 위치 |
| Amazon S3 | 객체 저장, 정적 웹, 버킷 정책, 이벤트, 교차 계정 접근 | Q6, Q10, Q16, Q18, Q20, Q26, Q35, Q36, Q51, Q58, Q59, Q61, Q68, Q71, Q81, Q82, Q83, Q91, Q92, Q93, Q96 | 객체 저장소이자 정적 콘텐츠·이벤트의 기본 서비스 |
| S3 Glacier Deep Archive | 장기 보관, 낮은 접근 빈도, 최저 저장 비용 | Q20, Q43, Q92 | 복구 속도보다 비용과 보존 기간이 우선일 때 |
| S3 Intelligent-Tiering | 접근 패턴 불규칙, 자동 스토리지 클래스 전환 | Q23, Q82 | 접근 빈도를 예측하기 어려울 때 |
| S3 Transfer Acceleration | 전 세계 대용량 업로드, 전송 성능 개선 | Q71, Q81 | 먼 지역에서 S3로 업로드할 때 |
| S3 멀티파트 업로드 | 대용량 파일, 분할 업로드, 실패한 파트 재시도 | Q71 | 대용량 파일을 병렬 전송할 때 |
| S3 Storage Lens | 저장 추세, 객체 수, 비용 최적화, 조직 단위 분석 | Q83 | S3 사용 패턴을 계정/조직 단위로 분석 |
| Amazon FSx for Lustre | S3 지연 로딩, HPC, 고성능 임시 파일 시스템 | Q23 | 병렬 처리와 높은 처리량이 핵심 |
| Amazon EFS | 여러 EC2의 공유 NFS 파일 시스템 | Q16 | 여러 인스턴스가 동시에 마운트하는 공유 파일 |
| AWS Systems Manager | 패치, Session Manager, Run Command, 관리 보고서 | Q13, Q14, Q58, Q65 | SSH 키 없이 EC2/온프레미스 서버를 관리 |
| AWS Direct Connect | 전용 연결, 중복 연결, Direct Connect Gateway | Q1, Q17 | 온프레미스와 여러 VPC/리전을 연결 |
| AWS Transit Gateway | 중앙 네트워크 허브, VPC/VPN 연결, 전이적 라우팅 | Q1, Q11, Q30, Q77 | 다수 VPC와 온프레미스 네트워크 연결 |
| AWS PrivateLink | Interface Endpoint, SaaS 사설 연결, 인터넷 미경유 | Q12 | 서비스 제공자와 소비자를 프라이빗하게 연결 |
| VPC Endpoint | S3 Gateway Endpoint, 엔드포인트 정책, NAT 비용 절감 | Q40 | S3/DynamoDB 접근에는 Gateway Endpoint 우선 검토 |
| NAT Gateway | 프라이빗 서브넷의 외부 API 접근, 고정 공인 IP | Q47, Q56 | 외부 허용 목록에 NAT의 Elastic IP를 등록 |
| AWS RAM | Transit Gateway, 접두사 목록, 공유 서브넷/리소스 | Q11, Q30, Q53, Q67, Q98 | 조직 계정 간 네트워크 리소스 공유 |
| RAM Prefix List | 중앙 CIDR 허용 목록, 보안 그룹 규칙 공유 | Q53, Q98 | 여러 계정에서 공통 네트워크 규칙 재사용 |
| AWS Organizations / SCP | OU, 서비스 제한, 허용 목록, 임시 OU, 최대 권한 | Q3, Q30, Q31, Q32, Q38, Q44, Q57, Q66, Q70, Q84, Q85 | SCP는 권한을 부여하지 않고 최대 권한을 제한 |
| AWS Control Tower | 랜딩 존, OU 가드레일, 거버넌스, 준수 | Q64 | 다계정 환경의 표준화와 통제 |
| IAM | 교차 계정 역할, 정책, 최소 권한, 버킷 접근 | Q6, Q21, Q26, Q32, Q57, Q74, Q93, Q96 | IAM 정책과 SCP의 교집합으로 실제 권한 결정 |
| IAM Identity Center | 온프레미스 AD, SAML, SCIM, 권한 집합 | Q21, Q70 | 중앙 인증과 계정별 권한 집합 |
| AWS Secrets Manager | DB 암호 저장, 생성, 자동 교체, RotationSchedule | Q26 | 비밀 값과 교체 절차를 관리 |
| AWS KMS | 고객 관리형 키, SSE-KMS, GenerateDataKey | Q51, Q96 | 암호화 키와 키 사용 권한을 분리해 확인 |
| AWS CloudFormation | IaC, DeletionPolicy, StackSets, 서비스 역할 | Q30, Q38, Q74, Q84, Q85, Q89 | 반복·다계정·다리전 배포 |
| AWS CodeDeploy / AWS SAM | Lambda 점진 배포, 카나리아, 자동 롤백 | Q19 | 트래픽 단계 이동과 CloudWatch 경보 연계 |
| AWS Elastic Beanstalk | 블루-그린 배포, 환경 교환, 신속 롤백 | Q86 | 검증된 보조 환경으로 트래픽 전환 |
| Migration Hub / Application Discovery | 구성 수집, 성능 수집, 의존성, 마이그레이션 그룹 | Q39, Q46 | 마이그레이션 전 인벤토리와 의존성 분석 |
| AWS DMS | 온프레미스 DB, CDC, 연속 복제, 최소 다운타임 | Q50 | 동기화 후 컷오버 |
| AWS DataSync | Windows 파일 서버, FSx, 예약 복제, 반복 동기화 | Q35 | 대량 파일의 정기 전송 |
| AWS Transfer Family | 관리형 SFTP, 엔드포인트 전환, S3 연동 | Q61 | 자체 EC2 SFTP 서버 운영 부담 제거 |
| Amazon OpenSearch Service | UltraWarm, 분석 데이터, 비용 절감 | Q43 | 장기 분석 데이터의 저비용 계층 |
| AWS Compute Optimizer | Lambda 메모리, 비용 권장 사항, CSV | Q54 | 현재 구성과 권장 구성을 비교 |
| Cost Explorer / Budgets / CUR | 비용 범주, 태그, 예산 알림, 보고서, 예측 | Q29, Q34, Q55, Q66, Q79, Q88 | 비용 귀속에는 활성 비용 할당 태그가 중요 |
| Amazon SNS | EventBridge/Budgets 알림, 보안 이벤트 통지 | Q8, Q38, Q44, Q66, Q88 | 알림 전달 서비스이며 권한 제한 서비스는 아님 |
| Amazon EventBridge | 이벤트 트리거, 예약 실행, Auto Scaling 이벤트 | Q14, Q54 | 이벤트 기반 자동화와 스케줄 실행 |
| CloudWatch Logs / VPC Flow Logs | NAT 트래픽, ENI 흐름, 필터·통계 | Q90 | 송수신 방향과 대상 ENI를 로그로 확인 |
| Amazon Kinesis Data Streams | IoT 대량 수집, 지속적 스트리밍, 샤드 | Q80 | 실시간 센서/이벤트 스트림 수집 |
| Amazon SQS | 비동기 작업 큐, 재시도, Lambda 분리, 변동 부하 | Q18, Q42, Q100 | 생산자와 소비자를 분리하고 처리 실패를 재시도 |
| Amazon Rekognition | S3 이벤트, 이미지/영상 분류, 인식 API | Q18 | 사용자 정의 인식 소프트웨어 대체 |
| AWS IoT Core | MQTT, IoT 디바이스, X.509 인증서 | Q73 | MQTT 기반 디바이스 통신의 대표 서비스 |
| Amazon SES | SMTP, STARTTLS, SMTP 자격 증명 | Q78 | 기존 SMTP 메일 발송을 관리형 서비스로 전환 |
| Amazon Snowball Edge | 오프라인 대용량 전송, 낮은 대역폭, 수백 TB | Q93 | 네트워크로 옮기기 어려운 대용량 데이터 |
| Amazon Textract / Comprehend | 문서 OCR, 텍스트 추출, 엔터티 분석 | Q94 | 문서에서 텍스트와 구조 정보를 추출 |
| Amazon MQ | RabbitMQ, 기존 메시지 브로커, 변경 최소화 | Q95 | 기존 브로커 호환성이 중요한 경우 |
| Amazon EKS | Kubernetes, 기존 컨테이너 오케스트레이션 | Q95 | Kubernetes 운영 모델을 유지 |
| AWS WAF | Count 모드, 로그, 오탐 분석, Block 전환 | Q97 | 먼저 관찰하고 검증한 뒤 차단 |

## 문제를 읽을 때의 축적 형식

새 문제를 추가할 때는 다음 구조를 유지합니다.

```text
Q번호 / Answer
- 문제 키워드:
- 제약 조건:
- 정답 선택지의 서비스/기능:
- 핵심 연결:
- 혼동하기 쉬운 서비스:
```

예시:

```text
Q73 / Answer: C
- 문제 키워드: MQTT, 대규모 IoT 디바이스, 디바이스 인증서
- 정답 서비스: AWS IoT Core
- 핵심 연결: MQTT + 디바이스 인증은 IoT Core를 우선 검토
- 예외: 스트림 분석이나 장기 저장 요구가 있으면 Kinesis/S3 역할을 별도로 확인
```

## 주의할 예외

- `실시간`, `서버리스`, `암호화`, `고가용성` 같은 단어는 여러 서비스에 해당할 수 있습니다.
- `MQTT → AWS IoT Core`처럼 강한 연결도 문제의 전체 요구 사항과 선택지를 확인해야 합니다.
- S3, Lambda, DynamoDB는 매우 자주 등장하므로 단순 출현만으로 정답 서비스를 확정하지 않습니다.
- 네트워크 문제는 서비스명보다 `인터넷 경유 여부`, `1:1인지 다대다인지`, `고정 IP 필요 여부`, `계정/리전 범위`를 먼저 봅니다.
- 정답이 여러 개인 문제는 서비스별 키워드를 각각 기록하고, 하나의 키워드가 전체 정답을 대표한다고 가정하지 않습니다.
