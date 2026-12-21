# AWS SAP 서비스 총정리

이 문서는 다음 두 메모를 합친 최종 학습본입니다.

- `hint_memo.md`: 실제 문제에서 반복된 서비스와 정답 트리거
- `aws_service_memo.md`: 서비스 개념과 핵심 사용 상황

## 1. 문제를 읽는 순서

1. **대상**을 찾습니다: 사용자, 계정, VPC, 서버, DB, 파일, API, 이벤트 중 무엇인가?
2. **제약**을 찾습니다: 인터넷 차단, 여러 계정/리전, RTO/RPO, 비용, 지연 시간, 운영 부담 중 무엇인가?
3. **데이터 형태**를 찾습니다: 객체, 블록, NFS/SMB 파일, 관계형, NoSQL, 스트림 중 무엇인가?
4. **서비스 트리거**를 연결합니다.
5. 여러 서비스가 함께 나오면 각각의 역할을 분리합니다. 예를 들어 `SQS + Lambda + SNS`는 큐, 처리, 알림의 조합입니다.

## 2. 가장 자주 나오는 선택 공식

| 단서 | 우선 검토할 서비스 |
|---|---|
| 인터넷을 통하지 않는 AWS 서비스 연결 | VPC Endpoint, Gateway Endpoint, Interface Endpoint/PrivateLink |
| 수십~수백 개 VPC와 온프레미스 연결 | Transit Gateway + RAM |
| 두 VPC를 1:1로 연결 | VPC Peering |
| 회사와 AWS를 전용선으로 연결 | Direct Connect + Direct Connect Gateway |
| 회사와 AWS를 빠르고 저렴하게 암호화 연결 | Site-to-Site VPN |
| 재택 사용자가 VPC에 접근 | Client VPN |
| 퍼블릭 양방향 인터넷 연결 | Internet Gateway |
| 프라이빗 서버의 아웃바운드 인터넷 | NAT Gateway |
| S3/DynamoDB로 인터넷 없이 연결 | Gateway Endpoint |
| SQS/Kinesis/SaaS/타 계정 서비스의 프라이빗 연결 | Interface Endpoint/PrivateLink |
| 고정 IP가 필요한 로드 밸런서 | Network Load Balancer 또는 Global Accelerator |
| 경로/호스트 기반 HTTP 라우팅 | Application Load Balancer |
| 정적 콘텐츠, 전 세계 사용자 | CloudFront + S3 |
| 엣지의 간단한 URL/헤더 처리 | CloudFront Functions |
| 엣지에서 복잡한 코드 실행 | Lambda@Edge |
| 웹 공격 필터링 | AWS WAF |
| 여러 계정에 WAF 정책 중앙 적용 | Firewall Manager |
| DDoS 방어 강화 | Shield Advanced |
| 서버 관리 없는 컨테이너 | ECS/EKS + Fargate |
| 기존 VM을 거의 수정 없이 이전 | EC2 또는 Application Migration Service |
| 이벤트 기반 짧은 작업 | Lambda |
| 중단 가능한 대규모 배치 | AWS Batch + Spot Instances |
| 공유 NFS 파일 시스템 | EFS |
| Windows SMB/ACL 파일 공유 | FSx for Windows File Server |
| HPC 병렬 파일 처리 | FSx for Lustre |
| 대규모 파일 이동/정기 동기화 | DataSync |
| 온프레미스에서 S3를 파일처럼 사용 | Storage Gateway File Gateway |
| 정기적인 EBS 스냅샷 | DLM |
| 중앙 백업과 다른 리전 복사 | AWS Backup |
| 접근 패턴을 모르는 S3 객체 | S3 Intelligent-Tiering |
| 거의 접근하지 않는 장기 보관 | S3 Glacier Deep Archive |
| Lambda의 DB 연결 폭증 | RDS Proxy |
| 관계형 DB의 읽기 확장 | Read Replica 또는 Aurora Replica |
| 여러 리전의 DB와 빠른 장애 조치 | Aurora Global Database 또는 DynamoDB Global Tables |
| 반복 조회와 매우 짧은 읽기 지연 | DAX 또는 ElastiCache |
| MongoDB 호환성과 관리 부담 감소 | DocumentDB |
| S3 데이터 SQL 분석 | Athena + Glue Data Catalog |
| 실시간 센서/이벤트 스트림 | Kinesis Data Streams |
| 스트림을 S3/Redshift로 전달 | Kinesis Data Firehose |
| 처리 실패 메시지 보관 | SQS Dead-Letter Queue |
| 계정/OU 단위의 최대 권한 제한 | SCP |
| API 활동 감사 | CloudTrail 또는 CloudTrail Lake |
| 구성 준수 여부 탐지 | AWS Config |
| 과도한 외부 접근 분석 | IAM Access Analyzer |
| 비밀 자동 교체 | Secrets Manager |
| 키 생성/암호화/키 순환 | KMS |
| 여러 계정 SSO | IAM Identity Center |
| 계정 생성과 가드레일 | Control Tower |
| 승인된 인프라만 배포 | Service Catalog |
| 비용 분석/예산/이상 탐지 | Cost Explorer, Budgets, Cost Anomaly Detection |
| 마이그레이션 TCO | Migration Evaluator |
| 서버 구성/네트워크 종속성 수집 | Application Discovery Service |

## 3. 서비스별 핵심 정리

### 네트워크

- **VPC**: AWS 내부의 격리된 네트워크입니다. CIDR, 서브넷, 라우팅 테이블, 보안 그룹을 함께 봅니다.
- **Internet Gateway**: 퍼블릭 서브넷 리소스가 인터넷과 양방향 통신할 때 사용합니다.
- **NAT Gateway**: 프라이빗 서브넷 리소스가 인터넷으로 나가기만 할 때 사용합니다.
- **Transit Gateway**: 많은 VPC, 계정, VPN, Direct Connect를 중앙 허브로 묶습니다. VPC별 TGW 라우팅 테이블로 통신 범위를 나눌 수 있습니다.
- **VPC Peering**: 소수의 VPC를 1:1로 연결합니다. CIDR가 겹치면 사용할 수 없습니다.
- **PrivateLink**: IP 대역이 겹쳐도 서비스 제공자와 소비자를 프라이빗하게 연결합니다. 인터페이스 엔드포인트와 함께 나옵니다.
- **RAM**: 서브넷, Transit Gateway, 접두사 목록 같은 리소스를 다른 계정과 공유합니다.
- **Direct Connect**: 인터넷을 거치지 않는 전용 회선입니다. 여러 리전/환경으로 확장할 때 Direct Connect Gateway를 사용합니다.
- **Site-to-Site VPN**: 인터넷 위의 암호화된 IPsec 터널입니다.
- **Client VPN**: 사용자의 노트북에서 VPC로 접속하는 관리형 VPN입니다.
- **Route 53**: DNS, 프라이빗 호스팅 영역, Resolver, 장애 조치/지연 시간/가중치 라우팅을 제공합니다.
- **Global Accelerator**: 고정 Anycast IP로 가장 가까운 정상 리전으로 보냅니다.

### 컴퓨팅과 전송

- **EC2**: OS, 커널, 네트워크, 설치 프로그램을 직접 제어해야 할 때 선택합니다.
- **ECS**: AWS 방식의 Docker 컨테이너 오케스트레이션입니다.
- **EKS**: Kubernetes가 요구될 때 선택합니다.
- **Fargate**: 컨테이너 호스트를 직접 관리하지 않는 실행 방식입니다.
- **ECR**: 컨테이너 이미지를 저장하고 스캔합니다.
- **Lambda**: 이벤트가 발생할 때 실행되는 서버리스 함수입니다. 실행 시간이 길거나 특별한 OS 제어가 필요하면 다른 선택지를 검토합니다.
- **Lambda@Edge / CloudFront Functions**: CloudFront 엣지에서 요청을 처리합니다. 단순한 로직은 Functions, 더 복잡한 로직은 Lambda@Edge입니다.
- **Elastic Beanstalk**: 애플리케이션 코드 변경을 최소화하면서 배포/환경 관리를 맡깁니다.
- **Batch**: 대규모 배치 작업을 큐와 컴퓨팅 환경으로 실행합니다. 중단 가능하면 Spot을 함께 검토합니다.
- **App2Container**: 기존 애플리케이션을 컨테이너 이미지와 배포 구성으로 변환합니다.
- **Outposts**: AWS 인프라와 API를 온프레미스/엣지에 확장합니다.
- **AppStream 2.0**: 사용자의 PC에 설치하지 않고 애플리케이션 화면을 스트리밍합니다.
- **WorkSpaces**: 관리형 클라우드 데스크톱입니다.

### 스토리지와 전송

- **S3**: 객체 저장소입니다. 정적 웹, 백업, 데이터 레이크, 콘텐츠 배포의 기본 선택입니다.
- **S3 Intelligent-Tiering**: 객체별 접근 빈도가 변하거나 예측되지 않을 때 사용합니다.
- **S3 Standard-IA**: 드물게 접근하지만 빠른 검색이 필요한 데이터에 사용합니다.
- **S3 Glacier Deep Archive**: 검색 빈도가 매우 낮은 장기 보관에 사용합니다.
- **S3 Transfer Acceleration**: 먼 지역 사용자의 대용량 업로드를 가속합니다.
- **S3 Storage Lens**: 저장량, 객체 수, 접근 추세와 저장 클래스 사용을 분석합니다.
- **EBS**: EC2에 연결하는 블록 스토리지입니다. DLM과 KMS 암호화를 함께 봅니다.
- **EFS**: 여러 리소스가 동시에 마운트하는 NFS 파일 시스템입니다.
- **FSx for Windows File Server**: SMB, Windows ACL, Windows 홈 디렉터리에 적합합니다.
- **FSx for Lustre**: HPC와 고처리량 병렬 파일 작업에 적합합니다.
- **Storage Gateway**: 온프레미스 애플리케이션을 유지하면서 AWS 스토리지를 연결합니다. File Gateway는 파일, Volume Gateway는 iSCSI 블록 볼륨에 해당합니다.
- **DataSync**: 온프레미스/NFS/SMB와 AWS 사이의 대량 파일 전송 및 반복 동기화입니다.
- **Snowball Edge/Snowcone**: 네트워크가 제한되거나 대용량을 오프라인으로 옮길 때 사용합니다.
- **AWS Backup**: 여러 서비스의 백업 정책, 보존, 교차 계정/리전 복사를 중앙 관리합니다.
- **DLM**: EBS 스냅샷의 생성과 보존 수명주기를 자동화합니다.

### 데이터베이스와 분석

- **RDS**: 관리형 관계형 DB입니다.
- **Aurora**: MySQL/PostgreSQL 호환 고성능 관계형 DB입니다. Replica, Global Database, Serverless를 요구사항에 맞춰 선택합니다.
- **RDS Proxy**: 연결 풀링, 장애 조정, Secrets Manager 연동을 제공합니다.
- **DynamoDB**: 확장성이 높은 서버리스 NoSQL입니다. TTL, Global Tables, Auto Scaling, DAX가 주요 확장 기능입니다.
- **DAX**: DynamoDB 읽기 지연을 줄이는 캐시입니다.
- **ElastiCache for Redis**: 기존 DB 앞의 캐시로 반복 읽기를 줄입니다.
- **MemoryDB for Redis**: 빠른 Redis 호환 데이터 저장소와 내구성이 함께 필요할 때 사용합니다.
- **DocumentDB**: MongoDB 호환 관리형 DB입니다.
- **Neptune**: 그래프 관계를 저장하고 탐색합니다.
- **Redshift**: 분석용 데이터 웨어하우스입니다. Redshift Serverless는 클러스터 관리가 필요 없는 형태입니다.
- **OpenSearch Service**: 검색, 로그, 분석 클러스터입니다.
- **Athena**: S3의 파일을 SQL로 질의합니다.
- **Glue**: 데이터 카탈로그, 크롤러, ETL을 제공합니다.
- **EMR**: Hadoop/Spark/Hive 기반 대규모 처리를 실행합니다.
- **Kinesis Data Streams**: 실시간 스트림을 수집하고 샤드로 처리합니다.
- **Kinesis Data Firehose**: 스트림 데이터를 S3, Redshift, OpenSearch 등으로 전달합니다.
- **MSK**: 관리형 Kafka입니다.
- **Amazon MQ**: RabbitMQ/ActiveMQ 호환 메시지 브로커입니다.
- **Data Exchange**: 외부 데이터 제공자의 데이터를 구독하고 분석 서비스에 연결합니다.
- **QuickSight**: 비용, 사용량, 분석 결과를 시각화하는 BI 서비스입니다.

### 메시징과 애플리케이션 통합

- **SQS**: 생산자와 소비자를 분리하는 비동기 큐입니다.
- **SQS DLQ**: 반복 실패 메시지를 격리합니다.
- **SNS**: 주제 기반 알림과 팬아웃입니다.
- **EventBridge**: AWS 서비스 이벤트, 일정, 사용자 이벤트를 대상으로 전달합니다.
- **Step Functions**: 여러 서비스를 순서/분기/재시도/보상 흐름으로 묶습니다.
- **API Gateway**: REST/HTTP API, 인증, 사용량 제한, Lambda/HTTP 통합을 제공합니다.
- **AppSync**: GraphQL과 실시간 WebSocket 동기화를 제공합니다.
- **IoT Core**: MQTT, X.509 인증서 기반 디바이스 연결입니다.
- **IoT Greengrass**: 인터넷이 끊겨도 엣지에서 IoT 처리를 계속합니다.
- **Transfer Family**: SFTP/FTP/FTPS를 S3 또는 EFS와 연결합니다.
- **SES**: 애플리케이션 이메일과 SMTP를 제공합니다.
- **Connect**: 클라우드 콜센터입니다.
- **Pinpoint**: SMS, 사용자 참여, 캠페인 메시징입니다.

### 보안과 거버넌스

- **IAM**: 사용자, 그룹, 역할, 정책으로 권한을 관리합니다. 교차 계정은 호출자 정책과 대상 역할의 신뢰 정책을 함께 확인합니다.
- **STS**: AssumeRole, MFA, SAML, OIDC 기반 임시 자격 증명을 제공합니다.
- **KMS**: 고객 관리 키, 데이터 키, 암호화 키 정책, 키 순환을 관리합니다.
- **Secrets Manager**: DB 비밀번호와 토큰을 저장하고 자동 교체합니다.
- **Cognito**: 애플리케이션 사용자 인증을 제공합니다.
- **Organizations/SCP/Tag Policy**: 계정, OU, 허용 리전, 서비스, 태그 정책을 조직 단위로 제한합니다.
- **IAM Identity Center**: 여러 계정의 SSO를 중앙 관리합니다.
- **Control Tower**: 랜딩 존, 계정 온보딩, 예방/탐지 가드레일을 제공합니다.
- **CloudTrail/CloudTrail Lake**: API 활동을 장기 보관하고 SQL로 분석합니다.
- **Config/Config Aggregator**: 리소스 구성 준수와 조직 전체 집계를 제공합니다.
- **Access Analyzer**: 외부 공개 또는 과도한 권한을 찾습니다.
- **Inspector**: EC2, ECR, Lambda의 취약점을 검사합니다.
- **GuardDuty**: 계정과 네트워크의 위협을 탐지합니다.
- **Security Hub**: 여러 보안 서비스의 결과를 중앙 집계합니다.
- **Trusted Advisor**: 비용, 성능, 보안, 내결함성 권고를 제공합니다.

### 운영, 개발, 마이그레이션

- **CloudWatch**: 메트릭, 로그, 경보를 관리합니다. CloudWatch Agent는 메모리/디스크/프로세스 같은 상세 지표를 수집합니다.
- **X-Ray**: 분산 추적과 서비스 맵을 제공합니다.
- **Systems Manager**: Session Manager, Run Command, Patch Manager, Parameter Store로 서버를 운영합니다.
- **CloudFormation**: 인프라를 코드로 관리합니다. StackSets는 여러 계정/리전에 배포하고 Change Sets는 변경 내용을 사전 검토합니다.
- **SAM**: 서버리스 애플리케이션 템플릿입니다.
- **CodeCommit/CodeBuild/CodeDeploy/CodePipeline**: 저장소, 빌드, 배포, 파이프라인의 CI/CD 구성입니다.
- **CodeArtifact**: PyPI/npm 같은 패키지를 사설 저장소로 관리합니다.
- **Service Catalog**: 승인된 제품과 템플릿만 사용하도록 표준화합니다.
- **Compute Optimizer**: CPU/메모리/네트워크 사용량 기반 리소스 크기를 추천합니다.
- **Cost Explorer/Budgets/Cost Anomaly Detection**: 비용 분석, 예산 알림, 이상 비용 탐지를 담당합니다.
- **Application Discovery Service**: 서버 구성, 사용량, 프로세스, 네트워크 종속성을 수집합니다.
- **Migration Hub**: 마이그레이션 진행과 애플리케이션 종속성을 중앙에서 확인합니다.
- **Migration Evaluator**: 현재 환경의 TCO와 AWS 이전 비즈니스 사례를 계산합니다.
- **Application Migration Service**: 서버를 AWS로 복제해 Lift-and-Shift합니다.
- **Elastic Disaster Recovery**: 서버를 다른 리전에 지속 복제해 낮은 RPO/RTO의 DR을 구성합니다.
- **DMS/SCT**: 데이터베이스를 복제하고 이기종 스키마를 변환합니다.

## 4. 보강한 항목

첫 번째 인덱스에는 있었지만 기존 서비스 메모리에서 충분히 분리되지 않았던 항목을 최종본에 추가했습니다.

- Amazon QuickSight: 비용/사용량 보고서와 분석 시각화
- S3 Access Points: 버킷 접근 지점을 애플리케이션/네트워크별로 분리
- Amazon Data Exchange: 외부 데이터셋 구독과 분석 연동
- AWS Directory Service / AD Connector: 기존 Active Directory와 AWS 서비스 연동
- CloudFormation Config Aggregator: 여러 계정/리전의 Config 결과 집계
- AWS Backup Vault Lock: 백업 삭제/변경 방지와 랜섬웨어 대응
- API Gateway Usage Plans/API Keys: 외부 소비자별 호출량 제한
- S3 Replication Time Control: 복제 SLA가 필요한 객체 복제
- Amazon Redshift Serverless: 클러스터 관리 없는 분석 웨어하우스
- SES Configuration Sets: 이메일 전송 이벤트와 배달 로그 추적

## 5. 마지막 암기 규칙

- **인터넷 차단**: VPC Endpoint/PrivateLink를 먼저 검토합니다.
- **많은 네트워크**: TGW, 계정 간 공유는 RAM입니다.
- **NFS**: 무조건 File Gateway가 아닙니다. 여러 AWS 리소스가 동시 마운트하면 EFS, 대규모 이전이면 DataSync를 봅니다.
- **객체 보관**: 접근 패턴 불명은 Intelligent-Tiering, 장기 저빈도는 Glacier Deep Archive입니다.
- **관계형 DB 연결 폭증**: RDS Proxy입니다.
- **복수 리전 DB**: Aurora Global Database 또는 DynamoDB Global Tables를 요구사항에 맞게 선택합니다.
- **정답을 제한**: IAM은 사용자/역할 권한, SCP는 계정/OU의 최대 권한입니다.
- **대규모 계정 보안**: Organizations + Control Tower + Config/Security Hub/Firewall Manager 조합을 검토합니다.
