cloud.example.com - 모든 vpc, 인바운드
weather.example.com - 장애 조치
조직의 루트, 온보딩 - 임시 OU, 조직의 루트
라운드 로빈 라우팅, Aurora 복제본
TV 및 인터넷 라디오 - CloudFront 배포, CloudFront 함수
User_DataProcessor - 계정 A에 Principal 있음 , 계정 B에 Principal 없음
마이크로서비스로 리팩터링, 부하는 가변적, 운영 복잡성을 최소화하는 서버리스 아키텍처 - ECR, 파게이트, ECS
백업 리전으로 자동 장애 조치, 활성-활성 전략 - 장애 조치 정책
MariaDB - EC2 인스턴스가 최소 용량이 인스턴스 2개, 다중 AZ
502 상태 코드(잘못된 게이트웨이) - S3 버킷을 생성, CloudFront 사용자 지정 오류 페이지
★회사는 많은 AWS 계정을 보유, 개별 계정은 자신의 네트워크를 관리할 수 없습니다, 서브넷 내에서 AWS 리소스를 생성 - 마스터 계정, RAM + 서브넷
타사 SaaS, VPC 내부에서 타사 SaaS 애플리케이션 - PrivateLink 인터페이스 VPC 엔드포인트
단일 보고서 - Systems Manager + Systems Manager
EC2_INSTANCE_TERMINATING & SendCommand
db.example.com - 계정 A의 프라이빗 호스팅 영역, 계정 B의 새 VPC
트래픽의 10배 - CloudFront, S3
다른 지역으로 확장함에 따라 동일한 Direct Connect 연결 쌍(페어) - Direct Connect 게이트웨이를 프로비저닝
특정 달에 피크가 있는 가변 트래픽이 있는 정적 콘텐츠 - Amazon S3에서 웹 애플리케이션을 호스팅
AWS SAM 및 내장 AWS CodeDeploy
가용성과 검색 속도는 회사의 관심사가 아닙니다 - S3 Glacier Deep Archive
SCIM + ABAC
많은 수의 PUT 요청 - 429 응답을 처리
파일의 하위 집합 - S3 Intelligent-Tiering
my.service.com - 서비스에 대한 Amazon EC2 인스턴스를 생성 + DNS
SLA, 장기 약정 없이 비용을 절감 - 온디맨드 인스턴스로 3개, 하나의 인스턴스를 스팟 인스턴스
90일마다 데이터베이스에 대한 자격 증명을 교체 - AWS Secrets Manager, RotationSchedule
★HTTPS를 통한 간단한 API를 통해 공개적으로 데이터에 액세스 - Amazon API Gateway REST API, Amazon API Gateway HTTP API + Lambda 함수
특정 URL로 리디렉션, JSON 문서, HTTP 및 HTTPS 요청을 수락 - JSON 문서, Lambda@Edge, SSL 인증서
여러 개인 회사에서 AWS Organizations를 사용, costCenter - 조직의 마스터 계정, Amazon S3
★새 멤버 계정이 생성될 때마다, 새 VPC 및 전송 게이트웨이 연결을 생성하는 프로세스를 자동화 - 마스터 계정에서 AWS RAM, 회원 계정에 새 VPC 및 VPC 전송 게이트웨이 연결
Private Marketplace - IAM 역할을 생성할 수 있는 권한을 거부
개발자 계정의 OU에서 FullAWSAccess SCP를 제거
모놀리식 REST 기반 API를 호스팅 - API를 개별 AWS Lambda 함수로 분리, Amazon API Gateway REST API
조직에는 수백 개의 AWS 계정, 사용 비용 내역 - 마스터 계정, Amazon QuickSight
Windows 파일 서버, 클라우드의 파일 시스템에서 데이터를 사용할 수 있어야 - AWS DataSync, Windows 파일 서버와 Amazon FSx
★36번 패스
★37번 패스
AWS Organizations를 사용하여 여러 AWS 계정을 관리, CloudFormation 스택의 배포 - 조직 마스터 계정, CloudFormation StackSets 자동 배포
워크로드의 시스템 구성, 시스템 성능, 실행 중인 프로세스 및 네트워크 연결에 대한 세부 정보를 캡처 - AWS Application Discovery Agent, AWS Migration Hub, AWS Migration Hub
★40번 패스
RCU 및 WCU - 예약된 RCU 및 WCU
메시지 대기열, 처리 대기 중인 미디어 파일의 수가 업무 시간 동안 훨씬 더 많고 업무 시간 이후에는 파일 수가 급격히 감소 - SQS + EC2 Auto Scaling + S3
OpenSearch Service - 클러스터의 데이터 노드 수를 2개로 줄입니다, UltraWarm,  1개월 후에 입력 데이터를 S3 Glacier Deep Archive로전환
Prod OU 또는 NonProd OU - 0.0.0.0/0일 때 ec2:AuthorizeSecurityGroupIngress 작업을 거부
웹후크 - Amazon API Gateway HTTP API를 생성
데이터를 쿼리하고 분석 - Amazon Athena
★47번 패스
Lambda 함수는 Amazon Aurora MySQL 데이터베이스만 쿼리, 많은 수의 데이터베이스 연결 - RDS Proxy를 사용, 이벤트 핸들러 외부의 Lambda 함수
★49번 패스
Node.js, 데이터 로딩 문제를 해결, 고객을 위해 중단이나 변경 없이 마이그레이션 - AWS DMS, MySQL 데이터베이스용 Aurora 복제본을 생성
개인 식별 정보(PII) - SSE-KMS, 암호화되지 않은 PutObject 요청을 거부
★52번 패스
AWS Organizations에 AWS 계정이 많은 조직, 중앙에서 관리 - VPC 접두사 목록을 생성, AWS RAM
2주마다 CSV 보고서 - ExportLambdaFunctionRecommendations
애플리케이션과 팀을 나타내는 태그, 팀에 귀속되는 비용을 결정, 비용을 예측하는 데 도움이 되는 보고서를 생성 - 사용자 정의 비용 할당 태그, 애플리케이션에 대한 비용 범주를 생성, 비용 탐색기
★56번 패스
1111-1111-1111 - 개발자에게 IAM 엔터티에 Amazon S3 권한을 추가하도록 지시
Amazon S3 버킷으로 데이터를 백업, 관리 SSH 키 쌍이 없습니다 - Amazon S3에 쓰기 권한이 있는 인스턴스, Amazon S3에 데이터를 복사하는 명령
★59번 패스
카나리아 릴리스 - update-alias
sftp.example.com - SFTP 서버를 AWS Transfer for SFTP로 마이그레이션
VMware Infrastructure - OVF(Open Virtualization Format) 
★63번 패스
AWS Control Tower, 거버넌스 및 정책 집행, OU에서 유휴 상태에서 암호화되지 않은 Amazon RDS DB 인스턴스를 감지 - AWS Control Tower의 강력 권장 가드레일
Linux 2 AMI - AmazonSSMManagedInstanceCore
★66번 패스
★67번 패스
Python 스크립트, 스크립트는 10분, 파일을 처리하는 데 약 5분 - AWS Lambda 함수로 마이그레이션, S3 이벤트 알림을 사용하여 Lambda 함수를 호출하여 객체
▲활성-수동 장애 조치 - 장애 조치 라우팅 정책을 구성(345번과 같은문제)
★70번 패스(정답 다시 형광펜칠할것)
액세스하는 사용자는 오랜 시간이 걸리는 업로드를 경험, 파일이 완전히 업로드되지 않습니다 = S3 Transfer Acceleration, 동영상 파일을 청크로 나누도록
응용 프로그램이 다시 시작할 필요 없이 데이터베이스에 대한 연결을 다시 설정 - RDS 프록시를 생성
MQTT 프로토콜, X.509 인증서 - AWS IoT Core
★74번 패스
레코드는 크기가 4KB 미만, 데이터를 120일 동안만 저장 - DynamoDB TTL
웹 사이트가 항상 작동하기, 가장 높은 가용성 - Amazon RDS에서 읽기 전용 복제본을 구성, 중단의 경우 리전 간 및 읽기 전용 복제본을 독립 실행형 DB 인스턴스로 승격
★77번 패스
레거시 SMTP, 포트 25 - STARTTLS
의미 있는 그룹을 포함하는 비용 보고서를 생성하는 데 어려움, 모든 회사의 비용을 보고 - Athena 테이블을 기반으로 Amazon QuickSight 데이터 세트를 생성
IoT 플랫폼 , Node.js - Amazon Kinesis Data Streams, Amazon DynamoDB
★81번 패스
하이킹 및 래프팅, 30일 후에 드물게 액세스, 업로드된 사진과 영상 중 일부는 30일 이후에 자주 접속되는 경우 - S3 Intelligent-Tiering
12개월 동안의 데이터 추세를 검토하고 개체에 적합한 스토리지 클래스를 식별 - Amazon S3 Storage Lens
인프라를 코드로 정의 - AWS CloudFormation StackSets를 사용
✖84번과 85번 중복
매시간 여러 번 변경 사항을 릴리스, 가능한 한 빨리 변경 사항을 롤백 - Elastic Beanstalk, 스테이징 및 프로덕션 환경
Amazon Aurora DB 클러스터에 액세스해야 하는 AWS 리전에서 VPC 인프라를 설계, DB 클러스터에 대한 최소 권한 접근을 제공 - EC2 인스턴스의 보안 그룹에 아웃바운드, DB 클러스터의 보안 그룹에 인바운드
클라우드 지출에 대한 월별 보고서, 중앙 집중식 솔루션, 임계값을 초과하는 모든 클라우드 지출에 대한 알림 - 조직의 마스터 계정, Amazon SNS, 비용 탐색기
데이터를 삭제하는 것을 어떻게 방지 - DeletionPolicy
퍼블릭 IP 주소 198.51.100.2, 두 옥텟은 203.0 - Amazon CloudWatch 콘솔, "like 198.51.100.2"로 설정된 대상 주소와 "like 203.0"으로 설정된 소스 주소로 필터링
S3 버킷에는 수백만 개의 객체, Amazon S3 관리형 암호화 키(SSE-S3)로 서버 측 암호화 - 두 S3 버킷에서 SSE-S3
대량의 비정형 데이터, 데이터를 쿼리하고 분석 - AWS Glue 데이터 카탈로그, Amazon Athena
600TB, 3주 이내에 AWS로 데이터 전송을 완료 - AWS Snowball Edge Storage Optimized
양식에서 데이터 유효성 검사를 수행하고 관련 데이터를 추출 - Amazon Textract 및 Amazon Comprehend
RabbitMQ, Kubernetes 클러스터, 응용 프로그램을 크게 변경하지 않으려고 - 웹 서버 VM의 AMI를 생성, Amazon MQ, Amazon EKS
암호화 메커니즘, CMK - kms:GenerateDataKey
합법적인 트래픽에 부정적인 영향을 미치지 않아야 - 웹 ACL 규칙의 동작을 Count로 설정
AWS Organizations에 많은 AWS 계정이 있는 조직, CIDR 범위의 공통 집합을 모든 계정에 배포하는 솔루션을 설계 - 보안 팀의 AWS 계정에서 새로운 고객 관리 접두사 목록, AWS RAM
기본 AWS 계정에 있는 VPC에는 다른 AWS 계정에 있는 VPC와 피어링 연결이 설정, 재택 근무 중에 사용 - 기본 AWS 계정에서 클라이언트 VPN 엔드포인트를 생성, 접근을 허용하는 필수 라우팅
동기식으로 호출, 타사 서비스 호출을 분리하고 모든 호출이 결국 완료되도록 - Amazon SQS 대기열
★101번 패스
Microsoft SQL Server Always On, 이기종 데이터베이스 마이그레이션 - AWS SCT, AWS DMS
★103번 패스
애플리케이션이 예상보다 더 많은 CPU를 사용하는 것, 정기적으로 85%보다 높으며, 일부 성능 병목 현상 - 부하 분산 환경 유형을 사용하도록 기존 환경의 용량 구성을 수정
매달 마지막 3일 동안 속도가 느려집니다 - 월말에 로드를 처리하기 위해 몇 가지 추가 읽기 전용 복제본을 생성
VM에 복잡한 종속성이 있는 Java 애플리케이션, 서버를 유지 관리하기 위한 관리 오버헤드를 최소화 - App2Container, Fargate
Lambda 함수와 API 게이트웨이 엔드포인트는 us-east-1 리전에 상주, 다른 AWS 리전에 대한 장애 조치를 지원 - Lambda 함수와 API 게이트웨이 엔드포인트를 us-west-2 리전에 배포, 장애 조치 라우팅 정책
AWS Organizations에서 조직의 일부가 되도록 AWS 계정을 구성, 다른 부서가 RI 할인을 공유할 수 없도록 - AWS Billing and Cost Management 콘솔, 조직의 마스터 계정 
★109번 패스
★110번 패스
데이터는 인터넷을 통해 이동해서는 안 됩니다, 데이터베이스 자격 증명이 손상되면 회사는 손상의 영향을 최소화 - Aurora DB 클러스터에서 IAM 데이터베이스 인증을 활성화, VPC에서 Amazon S3용 게이트웨이 VPC 엔드포인트를 배포
Well-Architected 프레임워크 - 새 IAM 정책을 만듭니다, 허용되는 인스턴스 유형을 지정
클라우드 인프라 비용을 소유 프로젝트에 할당, 태그가 없음을 발견 - AWS Config 규칙을 생성, ec2:RunInstances + SCP를 생성, AWS Config 집계자
★114번 패스
★115번 패스
★116번 패스
새 IAM 사용자가 생성되면 해당 사용자에 대한 모든 액세스 권한이 자동으로 제거, 사용자를 승인하라는 알림 - Amazon EventBridge, AWS Step Functions, Amazon SNS를 사용하여 보안 팀
★118번 패스
개발팀과 테스팅팀은 업무시간 중에도 근무, 연중무휴 24시간 운영, 환경 태그로 태그가 지정 -  Amazon EventBridge, AWS Lambda, 매일 아침에 실행되는 두 번째 EventBridge 규칙을 만듭니다
429개의 너무 많은 요청 오류 응답을 받았다고 보고 - API 게이트웨이 계정의 초당 호출 한도에 도달
★121번 패스
모든 기기에는 IoT 센서, 분석을 위해 레코드를 관계형 데이터베이스에 저장 - AWS IoT Core에 연결, AWS Glue, Amazon Athena 및 Amazon QuickSight
★123번 패스
★124번 패스
장애 조치 테스트로 인해 애플리케이션이 40초 동안 중단, 중단 시간을 20초 미만으로 줄이기 - RDS Proxy를 사용, Amazon Aurora
API 또는 명령줄 도구를 사용하여 고객 계정에 대한 최소 권한 보안 접근을 설정 - 고객은 IAM 역할을 생성하고 IAM 역할에 필요한 권한을 할당, IAM 역할의 신뢰 정책에 있는 외부 ID를 포함하여 IAM 역할의 Amazon 리소스 이름(ARN)
지원되는 Docker 이미지를 제공, 고유한 Docker 컨테이너 집합을 사용, 실행 중인 컨테이너 수에 따라 리소스를 비용 효율적 - Fargate, Amazon ECS, enableECSManagedTags
10.10.0.0/16, 10.10.10.0/24 - 두 VPC의 IPv4 CIDR 범위, 피어 수락자 계정의 IAM 역할에 올바른 권한이 없습니다
너무 많은 권한을 부여하는 IAM 정책, 최소한의 권한만 갖기 - CloudTrail, AWS IAM Access Analyzer
리소스를 효율적으로 사용하고 있는지 확인, 
암호를 수동으로 공유할 필요가 없도록 하는 솔루션 - 애플리케이션 계정에서 DBA-Secret이라는 IAM 역할을 생성
Research 및 DataOps라는 두 개의 OU - SCP를 생성합니다. aws:RequestedRegion + 루트 OU에 SCP를 적용, SCP를 생성합니다. ec2:InstanceType + SCP를 DataOps OU에 적용
다른 지역에서 각 URL을 처리, URL은 기존 리전에서 게시, 결과는 현재 리전의 기존 S3 버킷에 기록 - Lambda 함수와 함께 SQS 대기열, 각 리전의 SQS 대기열을 SNS 주제에 구독
독점 상태 비저장 ETL 애플리케이션 - Fargate, EventBridge
대기 시간을 줄이고 안정성을 개선, 다중 리전 솔루션 - S3 교차 리전 복제, 두 개의 오리진으로 오리진 장애 조치를 구성, Amazon DynamoDB Streams
NoSQL MongoDB 데이터베이스, 고가용성을 위해 배포, 응용 프로그램을 변경할 수 없습니다 - Amazon DocumentDB(MongoDB와 호환)를 구성, Auto Scaling 그룹에 Amazon EC2 인스턴스를 배포
★137번 패스
데이터 분석 워크플로를 관리, 고속 AWS Direct Connect 연결, 데이터를 처리하는 데 몇 시간 - AWS DataSync, AWS Step Functions, Amazon ECR, AWS Batch
Windows ACL을 구현, 모든 인스턴스에서 정확히 동일한 콘텐츠를 유지 - Windows 파일 서버 파일 시스템용 Amazon FSx를 생성
독립형 SMTP - Amazon SES, SendTemplatedEmail
비디오를 처리하는 데 30분이 소요, maxReceiveCount를 1로 지정 - 처리 중에 인스턴스에 대한 축소 보호를 구성
공용 액세스가 필요하지 않은 API 세트, VPC에서만 API 세트에 액세스할 수 있도록, 모든 API는 인증된 사용자로 호출 - API 게이트웨이에서 리전에서 프라이빗으로 API 엔드포인트를 업데이트, VPC에서인터페이스 VPC 엔드포인트 생성리소스 정책을 생성하고 API에 연결
신규 사용자는 각각의 날씨 지도 보기가 때때로 느리다고 - us-east-1에서 새 S3 버킷을 생성 + S3 교차 리전 복제를 구성, Lambda@Edge를 사용 + us-east-1의 S3 버킷을 사용
파일 시스템이 최대 용량에 도달, 사용자가 다시 액세스할 수 있는지 확인, 문제가 다시 발생하지 않도록 방지 - update-file-system 명령
핸드헬드 장치, 연결 끊김 및 메모리 문제로 인해 FTP 서버에 문제 - AWS Transfer Family를 사용,  Amazon S3에 배치하는 FTP 서버를 생성
애플리케이션이 별도의 AWS 리전으로 복구, 장애가 발생해도 데이터가 손실되지 않습니다 - 다른 리전에서 Aurora 복제본을 프로비저닝
기본 계정 번호(PAN) 데이터가 포함 - AWS Glue 크롤러, AWS Glue ETL
비즈니스 연속성 솔루션을 생성, 애플리케이션은 다른 애플리케이션도 실행하는 물리적 서버 - AWS Replication Agent , AWS Elastic Disaster Recovery , 장애 조치(failover) 및 폴백(fallback)을 자주 수행
외부 감사자는 회사의 AWS 계정에 액세스, 안전한 읽기 전용 액세스 권한을 제공 - IAM 역할을 생성, 권한이 있는 IAM 정책을 생성, 정책을 역할에 연결
지연 시간에 민감한 거래 플랫폼, 고가용성을 보장 - 3노드 DynamoDB Accelerator(DAX) 클러스터, DAX를 사용하여 데이터를 읽고 DynamoDB 테이블에 직접 데이터를 쓰도록 애플리케이션을 구성
★151번 패스
이벤트 티켓팅 플랫폼, 드물게 최고 수요를 경험, 수요 급증은 이벤트 날짜에 따라 , 가장 비용 효율적 - Compute Savings Plans, 온디맨드 용량 예약으로 클러스터를 확장, 일시적으로 데이터베이스 읽기 전용 복제본을 확장
일상적인 유지 관리를 위해 응용 프로그램을 서비스에서 제외, CloudFront 오류 메시지 대신 정보 메시지를 받기 - 정적 정보 콘텐츠를 S3 버킷에 업로드, CloudFront + S3 버킷을 두 번째 오리진 + 원본 액세스 ID(OAI), S3 오리진을 사용하도록 기본 캐시 동작을 편집, 유지 관리가 완료되면 변경 사항을 되돌립니다
새 기능 버전 ARN을 호출하기 위해 사용자 지정 애플리케이션을 자주 변경, 매개변수를 테스트하고 결과를 확인한 후 업데이트된 환경 변수로 새 기능 버전을 게시 - Lambda 함수 별칭을 생성, 테스트를 완료하면 함수의 새 버전을 가리키도록 Lambda 별칭을 재구성
다중 지역 배포를 계획, 두 대륙에서 일관된 사용자 경험을 유지, 퍼블릭 DNS는 회사에서 내부적으로 관리 - 적절한 AWS 리전의 엔드포인트를 대상으로 하는 여러 엔드포인트 그룹으로 AWS Global Accelerator 액셀러레이터를 생성
서버리스 API, 배포를 단순화하고 코드 재사용을 최적화 - API의 Lambda 함수, Amazon ECR
공장의 인터넷 연결이 끊어진 경우에도 이 피드백을 제공 - 로컬 서버에 AWS IoT Greengrass를 배포
온프레미스 데이터 센터를 AWS 클라우드로 마이그레이션, 구성 관리 데이터베이스(CMDB) 내보내기를 사용하여 사례를 생성 - Migration Evaluator를 사용하여 분석을 수행, CMDB 내보내기에서 데이터를 업로드
웹 사이트는 종종 응용 프로그램 계층에서 공격에 직면 - AWS WAF 외에 AWS Shield Advanced를 배포합니다. ALB를 보호 리소스로 추가합니다
★160번 패스
★161번 패스
ALB는 Amazon CloudFront 배포의 오리진, ALB에 직접 액세스하지 못하도록 하는 솔루션 - ALB에 보안 그룹 규칙을 추가, CloudFront에 대해서만 AWS 관리형 접두사 목록의 트래픽을 허용
회사는 전송 중 암호화를 사용하도록 ElastiCache를, 구성하지 않았습니다, 사용자 인증을 요구하고 회사가 엔드투엔드 암호화 - AUTH 토큰을 생성, AWS Secrets Manager에 토큰을 저장
시스템 사용자의 대기 시간이 길어지는 Auto Scaling 인스턴스 시작 실패를 보고 - 속성 기반 인스턴스 유형 선택을 사용하는 새로운 시작 템플릿 버전을 생성
문서를 생성하는 처리 서버를 즉시 업데이트할 수 없음을 발견, 파일에 대한 빠른 로컬 액세스가 필요, 파일을 30분 이내에 다운로드할 수 있도록 - Amazon S3 파일 게이트웨이, RefreshCache API 호출
★166번 패스
외부 고객은 웹 애플리케이션에 연결해야 합니다. 회사는 모든 외부 고객에게 IP 주소를 제공 - AWS Global Accelerator 표준 가속기를 생성, 액셀러레이터의 IP 주소를 고객에게 제공
AWS 계정이 몇 개 있고 프로덕션 애플리케이션을 AWS로 이동, Amazon EBS 암호화를 현재 프로덕션 계정과 향후 프로덕션 계정에만 적용, 빌트인 청사진과 가드레일을 포함 - 회사의 마스터 계정에서 새로운 AWS Control Tower 랜딩 존, AWS Organizations에서 조직에 가입하도록 기존 계정을 초대, 프로덕션 OU에 대한 가드레일을 생성하여 EBS 암호화를 감지
애플리케이션 계층: RPO 2분. 30분의 RTO, 데이터베이스 계층: 5분의 RPO. 30분의 RTO, 최적의 대기 시간을 보장 - AWS Elastic Disaster Recovery를 사용
▲비용을 최적화하고 단일 AWS 계정에서 Amazon EC2 인스턴스의 크기를 적절하게 조정, 인스턴스가 CPU, 메모리 및 네트워크 메트릭을 기반으로 최적화되었는지 확인 - Amazon CloudWatch 에이전트, AWS Compute Optimizer (130번과 같은문제)
AWS CodeCommit 리포지토리를 사용, 백업 복사본을 저장 - AWS CodeBuild를 호출하는 Amazon EventBridge 규칙을 생성, CodeBuild를 사용하여 리포지토리를 복제, 콘텐츠의 .zip 파일을 만듭니다
사업부는 CIDR 범위가 겹치는 여러 VPC로 자체 네트워크를 관리, 사설 IP 주소만 사용 - AWS PrivateLink 엔드포인트 서비스를 생성
S3 버킷이 공개적으로 노출될 때만 알림을 요구 - AWS Identity and Access Management Access Analyzer에서 분석기, "isPublic: true"
포트폴리오를 AWS로 마이그레이션하기 위한 비즈니스 사례를 생성, 데이터 센터는 잘 문서화되어 있지 않습니다, 포트폴리오를 더 잘 이해 - Migration Evaluator, AWS Migration Hub, WS Application Discovery Service
★175번 패스
전화를 받고 자동으로 모든 고객에게 문자 메시지를 통해 관리되는 양방향 양방향 경험 설문 조사를 보내는 고객 서비스 센터를 운영 - Amazon Connect, Amazon Pinpoint
★177번 패스
결과를 Amazon Redshift 테이블에 저장, 데이터를 파일로 다운로드하고 FTP를 사용, 게시할 때 최신 데이터에 액세스 - 데이터를 생산하는 회사의 AWS 계정에서 AWS Data Exchange를 Redshift 클러스터에 연결
이벤트 수에 따라 확장 및 축소할 수 있는 기능, 처리 오류가 발생하면 이벤트는 검토를 위해 별도의 대기열 - Amazon SQS, ApproximateAgeOfOldestMessage
RESTful API를 통해 처리 엔진에 정보를 보냅니다, 데이터 손실은 허용되지 않습니다 - RESTful API를 구현하는 Amazon API Gateway HTTP API를 생성, Amazon SQS
★181번 패스
데이터는 내구성과 가용성이 높아야, 저장 및 전송 중에 데이터를 항상 암호화, 암호화 키는 회사에서 관리하고 주기적으로 교체 - Amazon S3, AWS KMS
SQL 인젝션 공격이 ECS API 서비스에 도달하지 못하도록 방지하는 솔루션, 합법적인 트래픽을 허용해야 하며 운영 효율성을 극대화 - 새로운 AWS WAF 웹 ACL을 생성, SQL 데이터베이스 규칙 그룹과 일치하는 요청을 차단하는 새 규칙을 추가
AWS IoT Core에 연결, 시계열 데이터 판독값, 비즈니스 연속성 - AWS IoT Core에 대한 도메인 구성을 생성, 장애 조치 라우팅 정책, DynamoDB
★185번 패스
★186번 패스
MongoDB 클러스터, 120-600초 -  AWS IoT Core, Amazon DocumentDB, AWS Step Functions
온프레미스, 클라우드 또는 하이브리드 아키텍처에 배포할 수 있도록, 제한된 네트워크 인프라가 존재하는 일부 공장 사이트에서 호스팅 - AWS Outposts를 설치,  AWS Snowball Edge Compute Optimized
★189번 패스
HTTP 503 서비스, 오류 코드에 대해 페이지가 즉시 표시 - 두 개의 오리진이 있는 CloudFront 오리진 그룹을 생성, CloudFront 배포에 대한 오리진 장애 조치를 설정
NFS 버전 4 파일 공유, 기본 인프라의 프로비저닝 또는 관리가 필요하지 않은 안전하고 확장 가능한 컨테이너화된 솔루션을 설계 - Fargate 시작 유형, Amazon ECS, Amazon EFS
★192번 패스
처리량이 16MBps, HDD 스토리지에 파일 시스템을 만들었습니다 - 사용자 연결을 끊습니다, 32MBps로 업데이트, SSD로 업데이트, 다시 연결
★194번 패스
고성능 컴퓨팅(HPC) 처리, Ubuntu - ALB, c5.large Amazon, ElastiCache를
★196번 패스
모든 활동을 기록, 5년 동안 로그를 유지, 데이터를 삭제하려는 시도가 있을 때마다 이메일 알림을 받아야 - S3 + CloudTrail, Amazon SNS, S3 수명 주기 정책
★198번 패스
AWS Organizations의 조직을 사용하여 수백 개의 AWS 계정을 관리, OWASP(Open Web Application Security Project) , 취약성에 대한 기본 보호를 제공, 모든 기존 및 신규 Amazon CloudFront 배포에 AWS WAF를 사용 - 모든 계정에서 AWS Config를 활성화, 조직의 모든 기능을 활성화, AWS Firewall Manager
★200번 패스
애플리케이션이 현재 연결 로드를 처리할 수 있도록, 자격 증명을 안전하게 유지하고 정기적으로 자격 증명을 자동으로 교체 - DB 인스턴스 앞에 Amazon RDS 프록시 계층을 배포, AWS Secrets Manager
t3.large, RPO 30초 및 RTO 10분, 보조 환경으로 장애 조치 - DB 인스턴스에 대한 리전 간 읽기 전용 복제본, Amazon Route 53 장애 조치 라우팅 정책을 사용
60TB, 가장 짧은 시간 내에 데이터베이스를 마이그레이션 - AWS Snowball Edge 디바이스, AWS DMS
별도의 AWS 리전에서 백업을 유지 관리, 데이터 손실 없이 영업일 기준 1일 이내에 EC2 인스턴스와 해당 구성을 복구, 직원이 제한되어 있으며 운영 효율성과 비용을 최적화 - AWS Backup, 보조 리전의 볼트에 백업을 복사하도록 백업 작업을 구성
★205번 패스
프로덕션 데이터베이스의 자격 증명은 IT 보안 팀의 IAM 사용자 그룹 구성원만 액세스할 수 있는 키로 암호화, . 이 키는 정기적으로 순환 - AWS Secrets Manager, AWS KMS
부하가 분산된 프런트엔드 웹 서버, 부하가 분산된 애플리케이션 서버 및 Microsoft SQL Server 데이터베이스, 애플리케이션을 다시 작성하고 싶지 않습니다 - Babelfish, ALB, EC2
LINK, UNLINK, LOCK 및 UNLOCK, 비표준 REST 메서드 - AWS Global Accelerator에 액셀러레이터
iot.example.com, 데이터 양이 MQTT 브로커에 과부하를 일으켜 센서 데이터가 손실 - AWS IoT Core
★210번 패스
VMware ESXi 환경, 비용 효율적인 마이그레이션을 계획 - Migration Evaluator 에이전트 없는 수집기를 ESXi 하이퍼바이저
제한된 수의 동시 연결을 지원하는 온프레미스,  Lambda 함수 호출 수가 너무 많으면 데이터베이스가 충돌하고 애플리케이션 가동 중지 시간 - Amazon SQS
Grafana 데이터 시각화 솔루션, 대시보드는 가용성이 높아야 하며 10분 이상 다운될 수 없습니다. 회사는 지속적인 유지 관리를 최소화 - Amazon 관리형 Grafana 작업 공간을 생성, CloudWatch
온프레미스에서 AWS로 마이그레이션, Oracle DB 인스턴스, 매년 데이터베이스 암호를 순환 - Oracle용 Amazon RDS로 마이그레이션, AWS Secrets Manager, 자동 회전
여러 팀으로 구성된 회사의 AWS 계정 구조를 설계, 온프레미스 네트워크에서 들어오고 나가는 총 트래픽이 50Mbps 미만 - AWS CloudFormation + AWS RAM, AWS Site-to-Site VPN
★216번 패스
 일반적인 취약성 공격에 대해 인바운드 요청을 필터링,  거부된 요청은 타사 감사 응용 프로그램으로 보내야, 모든 리소스는 가용성 - 다중 AZ Auto Scaling 그룹을 구성, Amazon Kinesis Data Firehose, WAF에서 웹 ACL을 생성
★218번 패스
엔지니어가 EC2 인스턴스의 보안 설정을 비준수로 변경하면 시스템에서 알림을 보내야 - Amazon SNS
대도시 전체의 교통 패턴을 모니터링하는 IoT 센서, ReadProvisionedThroughputExceeded - 스트림의 샤드 수를 늘립니다, 팬아웃 기능, 지수 백오프 메커니즘
AWS Organizations를 사용하여 AWS 계정을 관리, CPU 또는 메모리 사용량이 충분히 활용되지 않은 모든 Amazon EC2 인스턴스 목록이 필요 - AWS Systems Manager, Amazon CloudWatch 에이전트, 조직의 마스터 계정, AWS 비용 탐색기
★222번 패스
HTTPS 프로토콜을 사용하는 ECS 서비스를 사용, 로드 밸런서를 통해 각 ECS 서비스에 트래픽을 분산, Amazon CloudWatch 경보에 대한 응답으로 작업 수를 자동으로 조정 - ALB, Service Auto Scaling
취약점 및 노출에 대해 새 이미지 버전을 검사, 심각도가 높거나 심각도가 높은 결과가 있는 새 이미지 태그를 자동으로 삭제, 삭제가 발생하면 개발 팀에 알려야 - Amazon EventBridge, AWS Step Functions, Amazon SNS
AWS Organizations를 사용하여 계정을 관리, 어떤 달에는 사용량이 많고 다른 달에는 사용량이 적습니다 - 마스터 계정 수준, Compute Savings Plan
AWS Organizations의 조직을 사용하여 모든 계정을 관리, 재무 팀이 AWS 비용에 대한 일일 예산을 할당, 이메일 알림 - 조직의 마스터 계정, AWS 예산, Amazon SNS
유럽 사용자들은 이미지 업로드 속도가 느리다고 보고 - S3 Transfer Acceleration
★228번 패스
Microsoft SQL Server 데이터베이스를 AWS로 마이그레이션, 다운타임이 거의 없이 데이터베이스를 마이그레이션 - 기본 데이터베이스 고가용성 도구를 사용
★230번 패스
백업을 Amazon S3의 보다 강력한 클라우드 스토리지, 온프레미스 데이터 센터와 AWS 간에 10Gbps AWS Direct Connect - 새 S3 버킷을 생성, AWS Storage Gateway 파일 게이트웨이
★232번 패스
마스터 계정에서 솔루션 설계자는 두 멤버 계정의 리소스를 중지하거나 종료할 수 있는 IAM 사용자를 생성 - 마스터 계정에서 IAM 사용자를 생성, 교차 계정 역할을 생성, 신뢰 정책을 사용
Windows 기반 서버, RTO는 15분이고 RPO는 5분, 기본 장애 조치 및 폴백 기능을 지원 - Elastic Disaster Recovery, Windows 파일 서버용 Amazon FSx 파일 시스템
HPC, EC2 인스턴스로 늘렸을 때 - 단일 가용 영역, EFA(Elastic Fabric Adapter), Lustre용 Amazon FSx
사용자가 새 리소스를 만들 때 특정 값이 있는 태그를 요구, 회사의 각 OU에는 고유한 태그 값 - 필요한 태그가 없는 리소스 생성을 거부하려면 SCP를 사용, 태그 정책을 OU에 연결
MQTT, 서버로 데이터를 보내는 10,000개 이상의 센서 - AWS IoT Core, Amazon Kinesis Data Firehose
사용자 정의 일일, 주간 및 월간 요구 사항에 따라 유지, 캡처 직후 하나 이상의 다른 AWS 리전에 복제, 백업 실패 시 즉시 알림을 보내야 - 백업 규칙을 사용하여 AWS Backup, 다른 지역으로 복사하도록 AWS Backup 계획, Amazon SNS, BACKUP_JOB_COMPLETED
데이터의 거의 실시간 분석, 데이터가 유연하고 병렬적이며 내구성, 처리 결과를 데이터 웨어하우스 - Amazon Kinesis Data Streams, Amazon EMR, Amazon Redshift 클러스터
NoSQL 데이터 계층, 리전 내 고가용성, 1분 안에 다른 AWS 리전으로 장애 조치 가능, 사용자 경험에 미치는 영향을 최소화 - TTL(Time to Live)을 30초, Amazon DynamoDB 내에서 전역 테이블, 상시 대기 모델
MQTT 프로토콜 - AWS IoT Core
액세스 키를 넣은 다음 AWS CodeCommit 리포지토리에 커밋, 자격 증명이 자동으로 적절하게 보호 - AWS Lambda 함수를 호출, 새 코드 제출을 스캔, 자격 증명이 발견되면 AWS IAM에서 비활성화
★243번 패스
애플리케이션 로그를 Amazon CloudWatch로 전송, EC2 인스턴스를 모니터링, Splunk를 사용하는 모니터링 - Amazon Kinesis Data Firehose 전송 스트림, VPC 흐름 로그를 활성화
★245번 패스
AWS 계정의 모든 계정에 대한 읽기 전용 액세스 권한 - OrganizationAccountAccessRole,  새 IAM 역할
허브 앤 스포크 - Transit Gateway를 생성, 기존 AWS 계정과 공유
서비스를 압도하는 로그인 시도 실패 횟수의 주간 급증을 감지, 매주 변경되는 약 500개의 서로 다른 IP 주소에서 시작 - 속도 기반 규칙, AWS WAF 웹 ACL을 생성
고객은 SFTP 끝점 IP 주소를 아웃바운드 트래픽에 대한 방화벽 허용 목록에 추가, SFTP 끝점 IP 주소에 대한 변경은 허용되지 않습니다 - 고객 소유의 IP 주소 블록을 등록, SFTP용 AWS 전송 엔드포인트에 할당
EC2 인스턴스 간에 높은 처리량과 낮은 지연 시간의 네트워크 연결이 필요 - 5개의 새로운 EC2 인스턴스를 클러스터 배치 그룹으로 시작
★251번 패스
모든 데이터베이스의 모든 데이터 활동을 모니터링 - Aurora DB 클러스터에서 데이터베이스 활동 스트림, Amazon S3에 전달하도록 Amazon Kinesis Data Firehose를 구성
r6g.16xlarge(메모리 최적화) - r6g.4xlarge(메모리 최적화) 인스턴스를 배포, 최소 용량 3개, 원하는 용량 3개, 최대 용량 12개를 구성
매일 자정에 한 번씩 수백만 개의 새 레코드가 테이블에 로드, 제한된 키 집합이 반복적으로 조회 - DynamoDB Accelerator(DAX), 프로비저닝된 용량 모드
★255번 패스
Amazon S3의 많은 요청으로 인해 AWS KMS 비용이 증가하고 있음을 확인 - Amazon S3 관리 키(SSE-S3)를 암호화 유형으로 사용
업로드된 사진이 제대로 처리되지 않는다는 사용자의 보고, 동시에 사진을 업로드할 때 Lambda가 사진 처리 문제를 겪고 있음을 발견 - DynamoDB 테이블에 대한 WCU, Amazon SQS
미국과 캐나다 전역의 사용자가 애플리케이션에 액세스, 인증된 사용자만 애플리케이션에 액세스하여 파일을 업로드할 수 있어야  - AWS Amplify, Amazon Cognito
애플리케이션 로그를 분석하여 애플리케이션 성능을 개선할 방법을 찾고자, 인스턴스가 축소된 후에는 더 이상 로그를 사용할 수 없습니다 - 통합 CloudWatch 에이전트 + Amazon CloudWatch Logs
www.example.com, Amazon API Gateway API 엔드포인트를 호출하여 페이로드를 처리 - API Gateway API 엔드포인트
★261번 패스
Java와 Node.js의 혼합, 단일 배포 방법론을 사용, 월말 처리 루틴의 일부이지만 때때로 다른 시간에 실행 - 75%의 메모리 사용률 + Auto Scaling + Amazon EC2 + Amazon ECS
EMRFS(EMR 파일 시스템), 실행을 완료하는 데 6시간, 처리를 완료하는 데 걸리는 시간은 우선순위가 아닙니다, 컴퓨팅 비용을 최소화 - 온디맨드 인스턴스에서 기본 및 코어 노드를 시작, 처리가 완료되면 모든 인스턴스를 포함하여 클러스터를 종료
★264번 패스
한 회사에서 AWS Organizations를 사용하여 1,000개가 넘는 AWS 계정을 관리, 모든 계정은 각 계정이 독립형 계정으로 운영될 수 있도록 - 마스터 계정 + RemoveAccountFromOrganization, 새 개발자 조직의 마스터 계정 + InviteAccountToOrganization, 각 개발자가 자신의 계정에 로그인하고 새 개발자 조직에 가입하도록 확인
타사 도구가 손상된 이미지를 S3 버킷으로 수집, 수집과 제공 사이의 대기 시간을 최소화 - AWS Lambda + S3 이벤트 알림을 사용
새 대상 EC2 인스턴스에 AWS CodeDeploy 에이전트를 설치하고 인스턴스를 CodeDeploy 배포 그룹과 연결 - CodeDeploy 에이전트가 설치된 새 AMI를 생성, CodeDeploy 배포 그룹을 EC2 인스턴스 대신 Auto Scaling 그룹과 연결
ALB가 EC2 인스턴스를 더 이상 사용할 수 없음을 감지하면 Amazon CloudWatch 경보가 ALARM 상태, EC2 인스턴스 교체를 자동으로 처리 - Auto Scaling 그룹을 기존 ALB에 연결, EC2 인스턴스를 Auto Scaling 그룹에 연결
개발자가 AWS 계정 내에 배포하는 모든 EC2 인스턴스 및 VPC 인프라에 대해 승인된 아키텍처 패턴을 사전에 시행, 속도에 부정적인 영향을 미치는 것을 원하지 않습니다 - AWS Service Catalog 포트폴리오를 생성, AWS Service Catalog 시작 제약 조건
AWS 리전에 있는 수백 개의 서로 다른 AWS 계정으로 분리할 계획, 특별히 지정된 지역 외부의 모든 작업에 대한 접근을 거부하는 솔루션을 권장 - AWS Control Tower 랜딩 존, 접근을 거부하는 SCP를 연결
실패한 주문을 유지하는 동시에 운영 비용을 최소화 - Amazon SQS 데드 레터 대기열
★272번 패스
규제 요구 사항으로 인해 회사는 리소스 배포가 허용되는 특정 AWS 리전으로 특정 멤버 계정을 제한 - 특정 회원 계정을 새 OU와 연결
파일이 공개되어 있으며 누구나 인증 없이 다운로드할 수 있음을 발견, 문제가 해결될 때까지 새로운 보고서 생성을 중단 - Amazon S3의 퍼블릭 액세스 차단 기능을 사용하여 버킷, IgnorePublicAcIs
★275번 패스
Amazon SQS 표준 대기열 - 새 SQS 표준 대기열을 배달 못한 편지 대기열로 구성하여 잘못된 메시지를 격리
재교육이 연속으로 여러 번 실패했음, 모든 유형의 실패에 대해 알림을 보내도록 - Amazon SNS 주제를 생성, SNS 주제로 전달하는 "이메일"이라는 작업,  "ErrorEquals": [ "States.ALL" ]
company.example, 서비스는 기존 온프레미스 서비스와 통신, 온프레미스 서비스는 company.example DNS 영역에 있는 호스트 이름을 사용하여 액세스 - VPC의 DNS 호스트 이름, 아웃바운드 엔드포인트
다른 VPC에 배포된 EC2 인스턴스와 통신할 수 있는 것, VPC 간의 트래픽을 제한, 각 VPC는 미리 정의되고 제한된 승인된 VPC 세트와만 통신 - 각 VPC 연결에 대한 전용 운송 게이트웨이(Transit Gateway) 라우팅 테이블을 생성
Linux 운영 체제가 설치된 시스템을 주로 사용하는 직원이 있는 다른 회사를 인수 - Amazon AppStream 2.0 이미지 빌더를 사용
HDFS(Hadoop Distributed File System), 쿼리는 많은 양의 데이터를 스캔, SQL 데이터 쿼리를 허용하는 가장 비용 효율적인 솔루션 - AWS Glue 데이터 카탈로그 및 Amazon Athena
전체에 일관된 태깅 전략은 없지만 일관된 태깅과 함께 AWS CloudFormation을 사용하여 모든 인프라를 배포, 모든 기존 및 향후 DynamoDB 테이블과 RDS 인스턴스에 대한 비용 센터 번호와 프로젝트 ID 번호가 필요 - Tag Editor를 사용하여 기존 리소스에 태그를 지정, SCP를 사용하여 리소스에 비용 센터 및 프로젝트 ID가 없는 리소스 생성을 제한
★283번 패스
DynamoDB 비용을 줄이고 IT 직원의 운영 오버헤드를 최소화 - Dynamo DB Auto Scaling
댓글 섹션에서 주제에 대해 적극적으로 논의하고 있음, 실시간으로 표시하여 사용자 참여 - AWS AppSync를 사용하고 WebSocket을 활용하여 의견을 전달
회사는 AWS Organizations의 조직에서 중앙 집중식으로 수백 개의 AWS 계정을 관리, S3 액세스 포인트는 인터넷이 아닌 VPC 내에서만 액세스 - 조직의 루트 수준에서 SCP를 생성 + AccessPointNetworkOrigin + CreateAccessPoint
블루/그린 배포 방법을 사용하여 AWS Elastic Beanstalk 내에서 애플리케이션 환경을 업데이트 - 환경 URL 교환 옵션
사용량이 가장 많을 때, 업로드된 이미지에 텍스트가 오버레이되어 회사 웹사이트에 게시 - Amazon SQS
★289번 패스
★290번 패스
스트리밍 시장 데이터를 수집하고 처리, 집계 통계를 계산하는 야간 프로세스는 완료하는 데 4시간, 통계 분석은 비즈니스에 중요하지 않으며 특정 실행이 실패하면 다음 반복 중에 데이터 포인트가 처리 - Amazon Kinesis Data Firehose + Amazon S3, 스팟 인스턴스와 함께 AWS Batch
★292번 패스
★293번 패스
AWS Organizations의 조직을 사용하여 회사의 AWS 계정을 관리, 새 리소스에 대해 프로젝트 태그 사용을 시행 - 조직의 마스터 계정, SCP를 각 OU에 연결
CPU 및 메모리 사용률 메트릭은 인스턴스가 충분히 활용되지 않음, EC2 비용을 영구적으로 줄이고 활용도를 높이는 솔루션 - Auto Scaling 그룹 시작 템플릿의 새 개정판에서 CPU 및 메모리 요구 사항을 지정, 구성에서 현재 인스턴스 유형을 제거
2시간의 RPO와 4시간의 RTO를 충족하는 DR(재해 복구) 전략을 구현, AWS CloudFormation을 사용하여 인프라 프로비저닝을 자동화, AWS CodePipeline을 사용하여 애플리케이션 배포를 자동화 - AWS Backup을 사용하여 보조 AWS 리전에서 Aurora 데이터베이스 및 DynamoDB 데이터베이스의 백업을 생성
대소문자 혼합 및 소문자로 지정됨 - Lambda@Edge
재해 복구 요구 사항을 충족하기 위해 Aurora 데이터베이스의 데이터를 다른 지역으로 복제, 가장 저렴한 비용 - AWS DMS,  DMS 변경 데이터 캡처(CDC) 
★299번 패스
★300번 패스
★301번 패스
★302번 패스
★303번 패스
VPC는 10.24.34.0/24, 프라이빗 호스팅 영역을 사용, 퍼블릭 IP 주소가 있는 인스턴스는 해당 퍼블릭 호스트 이름 - 프라이빗 호스팅 영역을 생성, VPC에 대한 활성화DnsSupport 속성 및 활성화DnsHostnames 속성을 활성화, AmazonProvidedDNS
심층 감사 분석 보고서를 작성하고 있기 때문에 클러스터에서 예기치 않은 사용량 급증이 발생, 항상 쿼리 읽기 및 쓰기 서비스를 제공 - Amazon Redshift 클러스터에 대한 동시성 확장 기능
과학자들이 서로의 작업에 접근할 수 있을지 걱정, 어떤 과학자가 어떤 문서에 접근하는지 보고할 엄격한 의무 - aws:username, S3 + AWS CloudTrail + Amazon Athena
회사 조직 내의 계정만 이미지에 액세스할 수 있어야 합니다, 태그가 지정된 모든 이미지를 유지, 회사는 태그가 지정되지 않은 가장 최근의 5개 이미지만 유지 - Amazon ECR에 프라이빗 리포지토리를 생성, aws:PrincipalOrglD, 수명 주기 규칙을 ECR 저장소에 추가
6시간마다 스냅샷을 만들고 30일 동안 스냅샷을 유지, 스냅샷의 상태에 대한 통합 보기가 필요 - AWS Backup에서 교차 계정 관리 기능, AWS Backup을 사용하여 백업 상태를 모니터링
회사는 다중 계정 아키텍처로 AWS Organizations를 사용, SCP, 리소스 기반 정책, ID 기반 정책, 신뢰 정책 및 세션 정책이 포함, 계정 A의 IAM 사용자가 계정 B의 역할을 맡도록 허용 - 계정 A에 대한 SCP를 구성, 계정 A의 사용자에 대한 자격 증명 기반 정책을 구성, 계정 B의 대상 역할에 대한 신뢰 정책을 구성
NFS를 지원, 해당 파일을 검색할 때까지 며칠 정도 기다릴 의향이 있습니다 - S3 버킷과 연결된 AWS Storage Gateway 파일 게이트웨이를 배포. 5일 후에 파일을 S3 Glacier Deep Archive로 이동하는 S3 수명 주기 규칙을 생성
인스턴스는 지속적이고 안정적인 로드를 경험, Lambda 함수는 다양하고 예측할 수 없는 로드를 경험, Amazon MemoryDB for Redis - EC2 Instance Savings Plan, Lambda용 컴퓨팅 절감 플랜을 구매
게임의 순위표, 플레이어 인벤토리 및 이벤트 상태는 여러 지역에서 사용, 모든 지역의 로드를 처리할 수 있도록 확장할 수 있는 기능을 모든 지역에 제공, 사용자는 지연 시간이 가장 짧은 지역에 자동으로 연결 - 지연 시간 기반 라우팅, 게임 메타데이터를 Amazon DynamoDB 전역 테이블에 저장
★313번 패스
MAC 주소와 연결된 라이센스 파일이 필요, 고정 IP 주소가 포함된 구성 파일을 사용하여 데이터베이스 호스트 이름에 액세스하는 것은 지원되지 않습니다 - ENI 풀을 생성 + 부트스트랩 자동화 스크립트, 부트스트랩 자동화 스크립트를 편집 + AWS 시스템 관리자 매개 변수 저장소
데이터베이스 트래픽의 90% 이상이 읽기 전용 트래픽, 보고서를 다운로드하는 사용자의 대기 시간을 최소화 - 데이터베이스에 대한 리전 간 읽기 전용 복제본을 구성, 지연 시간 기반 라우팅
★316번 패스
★317번 패스
★318번 패스
★319번 패스
Amazon EBS 볼륨이 암호화되지 않은 것으로 나타났습니다, EBS 볼륨을 암호화하는 솔루션 - 모든 AWS 리전에서 기본적으로 EBS 암호화를 활성화
클라우드 운영 엔지니어가 SSH를 통해 EC2 인스턴스에 연결하여 문제를 해결, 회사 정책에 따르면 EC2 인스턴스는 동일한 SSH 키를 사용할 수 없으며 모든 연결은 AWS CloudTrail에 기록 - 인스턴스에 대한 SSH 키를 설정하지 않고 새 EC2 인스턴스를 시작,  새 IAM 정책을 생성하고 SendSSHPublicKey 작업, EC2 콘솔에서 브라우저 기반 SSH 클라이언트를 사용
VPC에서 실행되는 애플리케이션은 데이터 센터에서 실행되는 온프레미스 Active Directory 도메인에 대한 DNS 요청을 확인 - Amazon Route 53 Resolver를 사용하여 DNS 엔드포인트
고정된 스키마가 필요하지 않은 데이터베이스, 데이터는 실시간으로 전송 -  Amazon Kinesis Data Streams, Amazon DynamoDB
MongoDB를 키-값 데이터베이스, 수요에 따라 확장할 수 있어야 - 온디맨드 용량의 DynamoDB 테이블을 생성, DynamoDB용 게이트웨이 VPC 엔드포인트
온프레미스 MongoDB 데이터베이스를 Amazon DocumentDB(MongoDB와 호환)로 마이그레이션 - AWS DMS, MongoDB + 소스 엔드포인트, Amazon DocumentDB + 대상 엔드포인트
모든 Windows EC2 인스턴스를 AWS의 Active Directory 도메인에 조인하도록 요구하는 정책을 구현, 다단계 인증(MFA)과 같은 향상된 보안 프로세스를 구현 - Microsoft Active Directory + AWS Directory Service,  EC2 인스턴스를 시작
구조화된 제품 데이터와 임시 사용자 세션 데이터를 저장 - Amazon RDS DB 인스턴스를 생성, DynamoDB 글로벌 테이블
회사는 AWS Control Tower를 사용하여 AWS에서 다중 계정 구조를 조정, 관련성이 없는 기타 서비스의 이용을 거부 - AWS Control Tower에서 사용자 지정 예방 제어(가드레일)를 생성
분석에 따르면 CloudFormation이 기존 S3 버킷을 삭제하지 못한 것으로 나타났습니다 - 특정 S3 버킷에서 모든 파일을 삭제하는 Lambda 함수를 구현, DependsOn 속성
여러 기능이 포함된 REST API를 사용하여 노출, 다양한 API 키를 사용, 게임 백엔드의 부하는 하루 종일 달라집니다 -  Amazon API Gateway를 사용하여 REST API를 구현, 온디맨드 용량으로 Amazon DynamoDB
매일 밤 마운트된 NFS 파일 시스템, AWS Direct Connect 연결을 설정, EFS 파일 시스템에 복제하는 프로세스 - AWS DataSync + 프라이빗 VIF를 사용 + PrivateLink
CloudFront와 ALB 엔드포인트를 모두 사용하여 웹 애플리케이션에 액세스, CloudFront 엔드포인트를 통해서만 웹 애플리케이션에 액세스할 수 있도록 요구 - CloudFront 관리형 접두사 목록
RTO가 24시간 이하, RPO가 8시간 이하, MySQL용 Amazon RDS에 저장되고 컨테이너 이미지는 ECR에 저장 - 두 지역의 ECR에 Docker 이미지를 저장, 스냅샷을 보조 지역에 복사하여 8시간마다 RDS 스냅샷을 예약, 오류가 발생하는 경우 AWS CloudFormation을 사용하여 보조 지역에 ALB, EC2, ECS 및 RDS 리소스를 배포
일관된 관리 및 보안 기준을 제공해야 하지만 다양한 AWS 계정 내의 다양한 규정 준수 요구 사항에 대한 유연성을 허용  - 조직에서 AWS Control Tower를 활성화,  AWS IAM Identity Center(AWS Single Sign-On)를 온프레미스 AD FS 서버에 연결
★335번 패스
인스턴스는 일년 내내 실행, 분석 애플리케이션은 문제 없이 중단되었다가 재개 - EC2 인스턴스 Savings Plan을 구매, 스팟 인스턴스
랜섬웨어 공격을 우려 - AWS Backup 볼트를 사용하여 교차 계정 백업,  AWS Backup 볼트 수정을 제한하는 SCP, AWS Backup Vault Lock을 구현
★338번 패스
가동 중지 시간을 최소화하면서 애플리케이션을 마이그레이션,  Microsoft SQL Server 데이터베이스 서버로 구성 - AWS SMS 복제 작업을 사용하여 애플리케이션 서버 VM을 AWS로 마이그레이션, AWS DMS(AWS Database Migration Service)
★340번 패스
장기간 사용되지 않은 후 갑자기 트래픽이 크게 증가하거나 감소, AWS Fargate에서 실행되는 AWS Lambda 함수와 Amazon ECS 컨테이너를 사용 - Aurora Serverless v1, Compute Savings Plan
★342번 패스
적절한 권한이 있는 AWS 사용자 또는 역할만 새로운 Amazon API Gateway 엔드포인트에 액세스할 수 있는지 확인, 요청의 대기 시간을 분석하고 서비스 맵을 생성하기 위해 각 요청에 대한 엔드투엔드 보기 - AWS_IAM으로 설정, api:Invoke 권한을 부여, AWS X-Ray를 사용
CloudFormation 템플릿의 최근 리소스 변경으로 인해 계획되지 않은 가동 중지 시간이 발생, 가동 중지 시간이 발생할 가능성을 줄이기 위해 CI/CD 파이프라인을 어떻게 개선 - CloudFormation 변경 세트를 사용하여 배포 전에 변경 사항을 평가, AWS CodeDeploy를 사용하면 블루/그린 배포 패턴을 활용
탄력성을 유지하기 위해 동적으로 확장, us-west-1 리전의 활성-수동 구성에서 재해 복구 기능 - ALB에서 제공하는 Auto Scaling 그룹의 일부로 여러 AZ에 EC2 인스턴스를 배포, 장애 조치 라우팅 정책
MSMQ(Microsoft Message Queuing)를 사용하여 비동기적으로 서로 통신 - Amazon SQS
배치 그룹에 새 인스턴스를 추가하려고 시도, 용량 부족 오류 - 배치 그룹의 모든 인스턴스를 중지하고 시작합니다. 다시 실행해 보세요
★348번 패스
PyPI 저장소에 대한 접근을 제공 - AWS CodeArtifact 도메인 및 리포지토리를 생성
Amazon EBS 스냅샷은 2개 이상의 추가 AWS 리전에 저장 - Amazon DLM
회사 조직에 속할 수 없습니다, t3.small EC2 인스턴스를 시작하는 것만 허용 - us-east-2에서 t3.small EC2 인스턴스만 시작하도록 허용, IAM 정책을 생성
데이터 앞에는 레이더 스테이션 식별 번호, 업로드한 후 30분 이내에 완료되도록 모니터링 - 레이더 스테이션의 접두사를 사용하는 키를 필터링, S3 복제 시간 제어(S3 RTC)
수천 개의 가상화된 Linux 및 Microsoft Windows ~~~ 클라우드 마이그레이션을 계획 - AWS Application Discovery Service, AWS 클라우드 채택 준비 도구(CART), AWS Migration Hub 
3개의 가용 영역에 구성된 서브넷이 있으며 단일 NAT 게이트웨이로 구성 - 다른 가용 영역에 추가 NAT 게이트웨이를 배포, Auto Scaling 그룹의 최소 용량과 최대 용량을 3으로 설정
Docker 호스팅 환경을 계속 관리할 수 없습니다, Docker 컨테이너에는 애플리케이션이 트랜잭션 데이터를 기록하는 공유 스토리지 - Amazon ECS용 AWS Fargate로 마이그레이션, Amazon EFS 파일 시스템을 생성
물리적 서버이고 일부 서버는 가상 서버, 네트워크 연결 및 애플리케이션 관계에 대한 정보, 마이그레이션 계획을 개발 - AWS Application Discovery Agent를 설치, Migration Hub 전략 권장 사항
AWS Organizations의 조직에서 관리되는 여러 AWS 계정을 사용, 규정 준수를 위해 AWS 리소스에 대한 모든 API 호출을 감사하고, 변경 사항을 추적하고, 내구성 있고 안전한 데이터 저장소에 저장 - 조직의 마스터 계정, AWS CloudTrail, 버전 관리가 활성화된 새 Amazon S3
작업자 노드는 서로 통신하여 데이터 파티션을 복제 - 클러스터 배치 그룹에서 메모리 최적화 EC2 인스턴스를 시작
1백만 개의.csv 파일, AWS 클라우드에 대한 데이터 백업을 자동화 - AWS DataSync 에이전트를 온프레미스 하이퍼바이저에서 실행되는 VM으로 설치
Hive 쿼리 - AWS Service Catalog
★361번 패스
Amazon S3 버킷 수를 모니터링 - S3 Storage Lens 기본 대시보드 + S3 콘솔
취약점이 발견될 경우 가동 중지 시간을 최소화하면서 애플리케이션에 대한 패치 배포가 가능한 한 빨리 이루어질 수 있도록 요청, 오류가 발생할 경우 변경 사항을 신속하게 롤백 - 블루/그린 배포용으로 구성된 AWS CodeDeploy, CodeDeploy를 사용하여 수동 롤백을 트리거
모든 EC2 인스턴스에는 BusinessUnit 태그, 일부 인스턴스에 이 태그가 누락 - SCP를 조직의 루트에 연결
IPv6를 사용하기 위해 전체 EC2 인스턴스 플릿을 마이그레이션, 퍼블릭 인터넷에서 액세스할 수 없어야 - Amazon 제공 IPv6 CIDR 블록을 VPC 및 모든 서브넷과 연결, 
★366번 패스
모든 AWS 계정에 대한 청구 및 액세스 정책을 중앙에서 관리, 모든 회원 계정에 초대를 보내 AWS Organizations를 구성 - OrganizationAccountAccessRoIe IAM 역할을 생성, 마스터 계정에 부여
여러 Amazon EC2 인스턴스에 컨테이너화 및 배포, Apache Kafka 클러스터가 EC2 인스턴스에 배포 - AWS Fargate + Amazon EKS, pache Kafka용 Amazon Managed Streaming 클러스터
직원들은 현재 VPN에 연결하여, Windows 홈 디렉터리에 있는 파일에 액세스, 원격으로 근무 - Windows 파일 서버용 Amazon FSx로 마이그레이션, AWS Client VPN으로 마이그레이션
나중에 암호화되지 않은 볼륨이 자동으로 감지되도록, 여러 AWS 계정을 중앙에서 관리, 암호화되지 않은 볼륨을 암호화 - AWS Organizations에서 조직을 생성 + 강력히 권장되는 가드레일, 암호화되지 않은 각 볼륨의 스냅샷을 생성 + 기존 볼륨을 분리하고 암호화된 볼륨으로 교체
기존 Microsoft Active Directory용 AWS Directory Service 디렉터리를 사용하여 애플리케이션에 대해 사용자를 인증, ALB 뒤에 있는 Amazon EC2 인스턴스에서 인트라넷 웹 애플리케이션을 호스팅 - Amazon Cognito 사용자 풀을 구성, 리스너 규칙에 대한 authenticate-cognito 작업을 지정
기본 AWS 지역과 재해 복구(DR) 지역에 웹사이트용 백엔드 서비스를 배포, 현재 장애 조치에는 1분 이상 소요 - 두 개의 오리진을 포함하는 CloudFront 오리진 그룹을 생성,  오리진 장애 조치를 구성
★373번 패스
예정된 일회성 이벤트, 데이터베이스 계층에 PostgreSOL을 사용 - EC2 인스턴스에 대해 예약된 확장 정책을 사용, Amazon Aurora PostgreSQL 다중 AZ DB 클러스터에서 데이터베이스를 호스팅, 더 큰 Aurora 복제본으로 장애 조치
★375번 패스
파일을 최대 6개월 동안 Amazon S3 버킷에 저장, 수요의 상당한 변화를 처리, 장애 발생 시 처리 작업을 재실행 - Amazon SQS + S3 Glacier Deep Archive로 이동
컴퓨팅 비용을 줄이고 부서 전체에서 비용을 적절하게 관리, 개별 부서의 청구에 대한 가시성을 향상, 유연성을 잃고 싶지 않습니다 - 부서를 식별하는 태그 지정 전략을 구현, Compute Savings Plan을 구매
100MB보다 큰 개체의 업로드 시간이 느리다고 보고, 인증된 사용자만 콘텐츠 - S3 Transfer Acceleration 엔드포인트를 활성화, 미리 서명된 URL을 생성할 때 엔드포인트를 사용
★379번 패스
데이터가 손실되지 않도록 하고 오류가 발생하면 나중에 데이터를 처리할 수 있는지 확인, 탄력성을 향상 - Amazon SQS + 기본 대기열에 대한 새로운 통합을 사용하도록 API를 업데이트
★381번 패스
Amazon DynamoDB를 데이터 스토어 - 백엔드 서비스에 Auto Scaling 그룹을 사용 +  DynamoDB Auto Scaling
메모리, 디스크 사용률 및 각 인스턴스에서 실행 중인 프로세스에 대한 인벤토리가 필요, 네트워크 연결을 모니터링하여 서버 간의 통신을 매핑 - AWS Application Discovery Service, 데이터 센터의 각 가상 머신에 데이터 수집
고객이 IP 주소를 허용 목록에 추가할 수 있도록 애플리케이션에 대한 고정 IP 주소를 고객에게 제공, NLB 뒤의 Amazon EC2 인스턴스에서 실행, 가장 가까운 지역으로 자동 라우팅 - AWS Global Accelerator 표준 액셀러레이터를 생성, 표준 가속기 엔드포인트
SAML과의 연동을 사용하여 개발자에게 AWS 계정의 리소스를 관리할 수 있는 권한을 부여, 유사한 사고가 발생하지 않도록 방지 - SAML + AWS STS, aws:PrincipalTag/DevelopmentUnit + StringNotEquals
중앙 계정을 사용하여 인프라 서비스 생성을 관리, 여러 계정에 인프라 서비스를 배포, 모든 인프라에 태그를 적용, 승인되지 않은 서비스를 프로비저닝할 수 없도록 - AWS Service Catalog(ServiceCatalog)
매일 한 번 실행되어 지난 24시간 동안의 AWS WAF 로그 데이터를 반환하는 Amazon Athena 쿼리, 시간이 지남에 따라 동일한 쿼리를 실행하는데 더 많은 시간이 걸립니다 - Kinesis Data Firehose + Athena
특정 국가의 사용자만 애플리케이션에 액세스, 차단된 액세스 요청을 기록하는 기능 - AWS WAF 웹 ACL을 생성, 지정된 국가에서 발생하지 않는 요청을 차단하는 규칙, 웹 ACL을 ALB와 연결
데이터는 공용 인터넷을 통해 이동해서는 안 됩니다, 재해 복구(DR) 목적으로 데이터를 다른 AWS 리전에 복사 - VPC 피어링을 사용하여 기본 지역의 VPC와 DR 지역의 VPC 간의 연결을 설정, AWS PrivateLink
5분 미만의 RPO와 10분 미만의 RTO가 필요, 데이터베이스가 약 10TB의 데이터, 보조 지역으로 장애 조치할 수 있는 기능 - 보조 지역에 지역 간 읽기 전용 복제본이 있는 Amazon RDS 인스턴스, 오류가 발생하면 읽기 전용 복제본을 기본 복제본으로 승격
회사는 AWS Organizations를 사용하여 계정을 관리, Finance1@example.com, IAM 사용자 Supportl을 사용 - 마스터 계정에서 역할을 전환, 새 회원 계정의 계정 ID로 OrganizationAccountAccessRole 역할
산발적인 데이터베이스 메모리 오류가 발생, 동일한 쿼리에 대해 여러 HTTP GET - Redis 캐시용 Amazon ElastiCache를 구현
가동 중지 시간을 최소화하면서 데이터를 AWS로 마이그레이션, 데이터는 인터넷을 통해 전송되어서는 안 됩니다 - AWS DMS, AWS DMS용 VPC 엔드포인트
POSIX(이동식 운영 체제 인터페이스) - 최대 I/O 성능 모드
AWS Serverless Application Model(AWS SAM)을 사용, RTO는 5분, RPO는 1분 - Aurora Serverless v1 데이터베이스, Aurora MySQL 글로벌 데이터베이스, 활성&수동 구성
Amazon DynamoDB를 기본 데이터 스토어, EC2 인스턴스 및 캐싱 솔루션의 로드가 급격히 증가, 콘텐츠는 매년 4회 업데이트 - DynamoDB Accelerator(DAX)를 인 메모리 캐시로 설정, EC2 인스턴스에 대한 예약된 조정
분당 수천 건의 업로드, 이미지 처리가 완료되면 사용자에게 알림이 전송, 로드를 처리할 수 있도록 이미지 처리를 확장 - Amazon SQS, AWS Lambda, Amazon SNS
개발자 중 일부는 집에서 일, 데이터는 VPC 내에 저장 - AWS 클라이언트 VPN 엔드포인트를 구성하고 설정, VPC의 서브넷과 연결
네트워크 권한이 모범 사례에 따라 최소 권한을 사용하여 구성 - awsvpc 네트워크 모드 , 작업에 보안 그룹을 적용하고 작업에 IAM 역할을 사용하여 다른 리소스에 액세스
Amazon Neptune DB 클러스터에 액세스 -  Neptune VPC에 3개의 프라이빗 서브넷을 생성,  Neptune VPC에 3개의 프라이빗 서브넷을 생성
메타데이터 파일과 이미지 파일이라는 두 가지 유형의 파일을 사용, 재해가 발생할 경우 SMB를 사용, 데이터 사본은 거의 액세스되지 않지만 5분 이내에 사용 가능 - Amazon S3 파일 게이트웨이, 메타데이터 파일 및 이미지 파일에 Amazon S3 Standard-Infrequent Access(S3 Standard-IA)를 사용
Windows와 Linux 운영 체제가 혼합, 솔루션은 다중 인증(MFA)을 제공 - 클라우드 데스크톱 서비스에는 Amazon WorkSpaces를 사용, MFA용 RADIUS 서버를 구성
상담원이 해당 통화를 스팸으로 표시하고 향후 상담원에게 전달되는 번호를 자동으로 차단 - UpdateContactAttributes, CCP(Contact Control Panel)를 사용자 지정
실시간으로 스트리밍하고 분석, 공장 운영팀은 즉시 알림을 받아야 - Amazon Kinesis 데이터 스트림으로 스트리밍, Amazon SNS
예측할 수 없는 수의 상태 비저장 포드를 지원 - 토폴로지 분산 제약 조건
★406번 패스
AWS Organizations의 조직에 속한 AWS 계정, 사용량을 지표로 추적 - 조직의 마스터 계정에서 AWS 비용 이상 탐지
느슨하게 결합된 주문 처리 - Amazon SQS 대기열에서 주문
애플리케이션 코드 내에서 자격 증명을 노출해서는 안 되며 비밀번호를 자동으로 교체 - AWS Secrets Manager
회사에는 계정이 포함된 OU가 있습니다, EC2 인스턴스가 퍼블릭 IP 주소를 얻지 못하도록 방지 - 공용 IP 주소가 있는 인스턴스의 시작을 방지하는 SCP를 생성, SCP를 OU에 연결
★411번 패스
이전에 사용되지 않은 여러 AWS 리전에 새로운 보안 도구를 배포할 준비, 스택 세트의 템플릿에는 사용자 지정 이름이 있는 IAM 역할 - 모든 관련 계정에서 새 지역을 활성화, CAPABILITY_NAMED_IAM
데이터베이스에서 너무 많은 연결이 설정, 읽기 전용 작업을 수행하기 위해 데이터베이스의 복제본 인스턴스에 대한 단기 연결을 여러 개 만듭니다 - Amazon RDS 프록시, 프록시에 대한 읽기 전용 끝점을 구성
고유 일련 번호가 포함된 X.509 인증서 - 일련번호를 검증할 수 있는 AWS Lambda 함수를 생성, AWS IoT Core,  Allow-auto-registration
단위 테스트에 Jenkins를 사용 - AWS CodeBuild용 Jenkins 플러그인을 사용하여 단위 테스트를 수행
테넌트가 스토리지 계층을 위해 공유하는 Amazon DynamoDB 테이블을 사용, 리소스 소비에 맞춰 DynamoDB 비용을 각 테넌트에 할당, 각 테넌트의 DynamoDB 비용에 대한 세부적인 보기를 제공 - DynamoDB에서 소비된 테넌트 ID와 RCU 및 WCU 수를 Amazon CloudWatch Logs에 기록, Lambda 함수, 기록된 용량 단위와 AWS Cost Explorer API의 전체 DynamoDB 비용을 사용
회사는 모든 데이터를 1년간 보관, 공격자가 유출된 장기 자격 증명을 통해 AWS 계정에 액세스할 수 있다는 점을 우려 - 보안 팀만 액세스할 수 있는 새 AWS 계정을 생성, 기본 보존 기간을 1년으로 구성
JWT(JSON Web Token) 권한 부여자, OIDC(OpenID Connect) ID 공급자(IdP)와 통합 - ALB를 IdP와 통합하여 인증 및 권한 부여를 시행하도록 ALB를 구성
예방 제어 및 탐지 제어를 배포하여 모든 계정에서 AWS 서비스를 모니터링 - AWS Organizations의 조직에 대해 AWS Security Hub를 활성화
유럽의 온프레미스에 60TB의 소프트웨어 이미지를 저장, ap-northeast-1 리전의 Amazon S3 버킷으로 이미지를 전송 - AWS DataSync 에이전트를 배포
오류가 발생하면 DynamoDB가 호출, 응답 시간을 개선하기 위해 솔루션 - 테이블에 DynamoDB 자동 조정을 구현
중복성을 위해 3개의 Linux VM에서 실행, HTTP 요청 기반 라우팅을 갖춘 로드 밸런서, 중요한 데이터를 위한 파일 스토리지에 대한 액세스가 필요 -  Amazon EC2 + Amazon EFS + ALB
VM 간의 네트워크 종속성에 대한 정보를 수집, 호스트 IP 주소, 호스트 이름 및 네트워크 연결 정보를 자세히 설명하는 다이어그램 형식 - AWS Application Discovery Agent를 설치, Migration Hub 네트워크 다이어그램을 사용
MySQL 다중 AZ 데이터베이스용 Amazon RDS, 피크 기간 동안 응답 시간이 느려지는 것을 발견, 확장 가능한 성능과 가용성을 개선 - Amazon Aurora로 마이그레이션, Aurora 복제본을 추가, Amazon RDS 프록시를 구성
코드가 다시 작성될때까지 애플리케이션은 SMB를 통해 데이터에 계속 액세스 - AWS Storage Gateway 파일 게이트웨이를 배포
백엔드 API를 호출하여 데이터베이스의 데이터와 비교하여 바코드 데이터의 유효성을 검사, 전 세계 3개 AWS 지역에서 데이터베이스를 호스팅할 예정 - Amazon DynamoDB 글로벌 테이블, Lambda@Edge
★427번 패스
미국을 포함하여 여러 공개 AWS 지역에 회사의 중요 데이터를 저장할 솔루션, 공용 인터넷을 통과해서는 안 된다고 규정, 비용 효율적인 고가용성 솔루션 - AWS Direct Connect, Direct Connect Gateway
VMware vSphere VM에서 Windows Server를 실행, RPO는 5분 - AWS Elastic Disaster Recovery + EBS
★430번 패스
★431번 패스
온프레미스 자체 관리형 Kubernetes 클러스터, 모든 데이터는 PostgreSQL 데이터베이스에 저장, 오픈 소스 컨테이너 이미지 저장소 - Amazon EKS, Amazon ECR, Amazon Aurora PostgreSQL
콘테스트의 데이터를 보관할 필요가 없습니다　－DynamoDB TTL 속성을 설정
프라이빗 서브넷에 Amazon EC2 인스턴스 세트를 배포하여 투명한 프록시 역할, 프록시 소프트웨어가 포함 - 프록시 소프트웨어를 실행, 소스/대상 확인을 비활성화
수동으로 생성된 VPC, 모든 인프라를 자동으로 관리, 최소한의 노력 - 기존 VPC 리소스 및 구성을 엄격하게 프로비저닝하는 새 CloudFormation 템플릿을 생성
공개 다운로드, 새 릴리스 패키지의 크기는 약 5GB, 전 세계 사용자가 새 릴리스를 다운로드, 사용자의 위치에 관계없이 향상된 다운로드 성능 -  Amazon S3 버킷,  Amazon CloudFront를 사용
★437 패스
✖438 패스(10번과 같은문제)
★439 패스
50개의 VPC에서 호스팅, 50개 VPC 모두가 서로 통신할 수 있어야 , 라이선스를 검증하는 컴퓨팅 리소스 - 전송 게이트웨이를 생성, 라이선스 검증을 위해 컴퓨팅 리소스 + NLB
★441 패스
★442 패스
센서는 지속적인 데이터 업데이트를 보내며, 데이터 분석가는 간단한 SQL 쿼리를 사용 - Amazon Kinesis Data Firehose, Amazon Athena
★444 패스
Kubernetes 관리를 위한 AWS 관리형 솔루션, EKS 제어 플레인과 데이터 플레인은 온프레미스에 있어야 - AWS Outposts 서버, 로컬 클러스터 구성을 사용하여 Amazon EKS
각 계정에는 겹치지 않는 단일 VPC 및 CIDR 블록 - 공유 서비스 계정에 전송 게이트웨이를 생성
비용 증가를 유발하는 리소스를 식별하는 데 도움, 사용되지 않은 리소스를 찾는 프로세스를 자동화 - AWS 비용 이상 탐지를 사용 + 모니터 유형이 AWS 서비스
총 225MiBps의 읽기 처리량이 필요 - 75MiBps
인터넷에 연결되지 않은 원격 위치, 6TB의 데이터를, FTP 서버가 없습니다, AWS 클라우드의 객체 스토리지로 옮겨야 - Amazon Linux 2 AMI를 포함한 AWS Snowcone 디바이스, FTP 서버를 설치하고 구성
■AWS 비용 및 사용 보고서 설정 기능을 관리하는 IAM 정책이 마련되어 있습니다 - 각 회원 계정에서 비용 및 사용 보고서 데이터를 저장할 새 S3 버킷을 생성(정답이 알고보니 D였음)
회사는 연결을 위해 BGP를 구성 - AWS Site-to-Site VPN, Direct Connect, MACsec
MySQL 데이터베이스의 단일 테이블에 텍스트로 저장, 최대 4GB 크기의 비디오 파일을 업로드, 신속한 확장을 제공하는 비디오 스토리지, 애플리케이션 성능에 영향을 주어서는 안 됩니다 - AWS SCT, AWS DMS, DynamoDB 항목에 S3 키를 저장
삭제된 문서를 RPO 100분 이내에 복구, 파일 시스템은 AWS KMS 키로 암호화, 자동 백업은 AWS Backup 기본 백업 계획 - 새로운 IAM 역할을 생성, 새 백업 계획, 시간별 백업 일정을 구현,
AWS CLI를 사용하여 객체를 Amazon S3 버킷에 업로드할 수 있는 안전한 방법을 제공, 클라우드 엔지니어는 MFA를 사용하여 Amazon S3에서 모든 작업을 수행 - MFA가 존재하지 않는 한 모든 S3 작업을 거부하도록 정책을 S3 액세스 그룹에 연결, AWS STS
마이그레이션 시간을 최소화하고 애플리케이션 코드 변경이 필요하지 않은 솔루션이 필요 - Elastic Beanstalk를 사용
대규모 일괄 처리 작업, 프로세스는 중단을 견딜 수 있습니다 - 스팟 인스턴스, AWS Batch 컴퓨팅 환경
온프레미스에 Microsoft Hyper-V 환경을 보유, 1주일 이내에 보관된 데이터를 검색 - AWS DataSync, 온프레미스에 Hyper-V VM으로 배포, Amazon S3 Glacier Deep Archive로 파일 배치를 복사
모든 로그 파일을 Amazon CloudWatch에 저장, 일일, 주간, 월간 고유 사용자 수를 파악 - Amazon CloudWatch Logs 지표 필터, 사용자 이름과 클라이언트 이름을 메트릭에 대한 차원으로 구성
GitHub Actions를 사용, 더 이상 수명이 긴 비밀 키를 사용할 수 없다, 단기 솔루션으로 교체 - AWS IAM에서 IAM OpenID Connect(OIDC) 자격 증명 공급자(IdP)를 생성
별도의 시스템이 드물게 SQS 대기열에 URL을 추가, 인스턴스는 10초 이내에 각 URL을 크롤링, 결과를 Amazon EFS 볼륨에 .csv 파일로 기록 - 웹 크롤링 프로세스를 AWS Lambda 함수로 변환 + AWS SQS, 결과를 Amazon S3에 저장
CMS에는 파일 시스템용 영구 NFS 호환 스토리지가 필요, 웹사이트를 변경할 필요가 없어야 하며 데이터 손실을 방지 - Amazon EFS 파일 시스템을 생성, Elastic Beanstalk
★462 패스
Direct Connect(DX) 및 IPSec VPN을 사용하여 AWS에 연결, 연결이 인터넷을 통과할 수 없습니다 - TCP 트래픽을 허용하는 VPC 종단점 서비스를 생성하고 이를 Network Load Balancer 뒤에서 호스팅
회사 전체의 모든 AWS 계정에 액세스할 수 없습니다, 관리자 역할만 IAM 작업을 사용할 수 있도록 허용되는 솔루션 - 모든 AWS 계정에 적용되는 SCP를 생성, 관리자 역할이 있는 사용자를 제외한 모든 사용자에 대한 IAM 작업을 거부, 루트 OU에 SCP를 적용
★465 패스
총 소유 비용(TCO) 보고서를 생성 - EC2 인스턴스에 Migration Evaluator 에이전트 없는 수집기를 설치, 마이그레이션 평가기를 구성
가장 가까운 지역에서 게임 자산을 가져와야 합니다 - Route 53 지연 별칭 레코드를 생성
VPC 흐름 로그를 쿼리, 시간이 지남에 따라 쿼리 성능이 저하, VPC 흐름 로그가 사용하는 저장 공간을 줄여야 - Apache Parquet 형식, VPC 흐름 로그, 시간별 파티션을 지정
Direct Connect 연결을 사용하여 전송 VIF를 통해 VPC 리소스에 연결 - 전송 VIF를 통해 온프레미스 네트워크 접두사, 전송 VIF를 통해 Direct Connect 게이트웨이
애플리케이션에 대한 액세스는 회사 지점으로만 제한, 지점을 추가로 추가하는 것을 고려 - 지점의 공용 주소 목록을 사용하여 IP 액세스 제어 그룹 규칙
★471 패스
★472 패스
Lambda 호출 및 데이터베이스 연결이 크게 증가 - Lambda 콘솔을 사용하여 RDS 프록시
Oracle OLAP 분석 데이터베이스, 거의 실시간으로 업데이트된 분석을 제공, 서버리스 서비스를 사용하는 이벤트 기반 솔루션으로 아키텍처 - AWS Fargate, Amazon EKS, Amazon Aurora Serverless MySQL로 마이그레이션, Amazon Redshift Serverless, Amazon EventBridge
AWS 조직 내에서 관리되는 여러 AWS 계정을 사용할 계획, 처음에 소수의 계정 비용을 지불하고 필요에 따라 계정을 추가, CloudTrail 활성화 - 조직 마스터 계정에 새 CloudTrail 추적을 생성, 모든 이벤트를 기록하도록 추적을 구성
원격으로 작업, VPC에 배포된 모든 내부 비공개 서비스가 VPN을 통해 액세스, VPN에 액세스하려면 다중 요소 인증(MFA)을 사용 - WS 클라이언트 VPN 엔드포인트를 생성, AD 커넥터에 대해 MFA를 활성화, AWS 클라이언트 VPN을 사용하여 VPN 연결을 설정
★477 패스
AWS의 모든 리소스에 보안 취약성이 있는지 지속적으로 검사 - Amazon Inspector를 활성화
ECS 클러스터의 단일 ECS 서비스는 CloudFront 배포의 오리진, JWT(JSON 웹 토큰), 대기실의 부하로 인해 애플리케이션 가용성이 저하 - ECS 클러스터에 별도의 서비스, 대기실 서비스에 요청을 적절하게 전달하는 CloudFront 함수를 생성
CloudFormation 템플릿에서 역할을 다시 생성하고 동일한 역할 이름을 사용, 하위 계정에서 시작되면 권한이 부족하여 EC2 인스턴스가 더 이상 상위 계정의 역할을 맡을 수 없습니다 - 상위 계정에서 EC2 인스턴스, sts:AssumeRole 작업을 허용하는 기존 문의 대상 역할 ARN
Amazon RDS for MySQL 데이터베이스에서 읽기 집약적인 작업을 수행, 부하가 높으면 애플리케이션이 응답하지 않게 되며 EC2 인스턴스를 수동으로 다시 시작 - Auto Scaling 그룹, ELB, Amazon Aurora로 교체
데이터는 PGP(Pretty Good Privacy) 암호화 -  Secrets Manager에 PGP 개인 키를 저장, 명목상의 단계를 추가
마이크로초 읽기 및 한 자릿수 밀리초의 쓰기 지연 시간이 필요, 기본 노드 오류가 발생할 경우 1분 이내에 쓰기를 허용 - Muit-AZ 모드, Redis용 Amazon MemoryDB 클러스터
AWS Organizations의 조직에 있는 여러 AWS 계정, BusinessUnit이라는 태그, 비용을 시각화 - 조직의 마스터 계정에서 BusinessUnit이라는 비용 할당 태그, 시각화를 위해 Amazon QuickSight
PUT 작업을 수행하는 동안 ProvisionedThroughputExceededException 오류가 많이 발생하고, Lambda에서도 TooManyRequestsException 오류가 많이 발생, 새로운 유형의 지표가 수집 - DynamoDB 테이블의 쓰기 용량 단위, API Gateway에서 Amazon Kinesis 데이터 스트림
Amazon WorkSpaces는 장애 조치 지역에 배포되고, 호스팅 영역은 Amazon Route 53에 배포 - 기본 지역과 장애 조치 지역에서 연결 별칭을 생성,  Route 53 장애 조치 라우팅 정책을 생성
VM에서 실행되는 애플리케이션 간의 종속성을 시각화, 평가를 제공하는 보고서를 요구, 아무런 제약 없이 온프레미스 환경에 수집기 소프트웨어를 설치할 수 있는 능력 - Application Discovery Agent를 설치, Migration Hub를 사용하여 애플리케이션 종속성을 확인, Migration Evaluator에서 Quick Insights
Amazon API Gateway API, 레거시 API에도 액세스, 거부(DoS) 공격을 더 효과적으로 방지하고, 취약성을 확인하고, 일반적인 악용으로부터 보호하기 위해 이러한 API에 대한 보안을 강화 - AWS WAF + API Gateway API를 보호, 레거시 API를 분석 + Amazon Inspector, 모니터링 + Amazon GuardDuty를 구성
웹 트래픽이 갑자기 증가하여 API 성능이 저하되고 데이터베이스 연결 오류가 발생, Lambda 기능의 지연 시간을 최소화하고 트래픽 급증을 지원 - 데이터베이스에 대한 RDS Proxy 엔드포인트, Lambda 함수에 대한 프로비저닝된 동시성
서비스 이름이 공용 IP 주소로 확인되고 내부 서비스가 인터페이스 엔드포인트에 연결할 수 없음을 확인 - VPC 속성에서 프라이빗 DNS 옵션을 활성화
대기 시간에 민감한 애플리케이션, 고유 ID를 생성하기 위한 핸들러 외부의 초기화 코드를 포함 - 사전 스냅샷 후크를 추가, 고유 ID를 생성하는 코드를 핸들러로 이동, Lambda SnapStart를 활성화
★492 패스
단위 테스트 및 보안 검색을 자동화, 실패하면 개발자에게 경고,  애플리케이션 기능을 켜거나 끄고 CI/CD의 일부로 배포를 동적으로 사용자 정의, 배포하기 전에 수석 개발자의 승인 - AWS CodeBuild를 사용, Amazon EventBridge, Amazon SNS, AWS Cloud Development Kit(AWS CDK)
iSCSI - AWS Storage Gateway 볼륨 게이트웨이
애플리케이션이 여러 지역에서 데이터를 암호화하고 해독할 수 있도록 솔루션을 설계, 애플리케이션은 동일한 키를 사용하여 각 리전의 데이터를 해독 - KMS 다중 지역 기본 키를 생성
무한 루프의 Auto Scaling 이벤트로 인해 EC2 인스턴스가 계속 시작되고 종료 - Auto Scaling 그룹의 상태 확인 유예 기간을 늘립니다
Oracle 데이터베이스를 AWS로 이전,  공간 데이터가 포함, 유지 관리를 위해 cron 작업 - AWS SCT, AWS DMS, PostgreSQL 기본 공간 데이터 지원
✖498 패스(중복)
처음 180일 동안 동영상에 자주 액세스, 180일 이후에는 액세스할 수 없습니다, 인터넷 연결 상태가 좋지 않아 업로드에 실패하는 경우가 많습니다 - S3 수명 주기 구성을 생성 + 7일이 지나면 불완전한 멀티파트 업로드가 만료, 180일 후에 객체를 S3 Standard-IA
웹사이트에서는 SQL 인젝션과 웹 익스플로잇 시도가 발생 - AWS WAF를 CloudFront와 통합하여 SQL 삽입 및 웹 악용 시도로부터 보호
최대 사용 시간 동안 애플리케이션 성능 저하, 인스턴스를 시작하는 프로세스는 몇 분 정도, 애플리케이션 지연 시간을 줄여야  - 동적 조정 정책, Auto Scaling 그룹에 대해 웜 풀을 활성화
온프레미스 데이터베이스를 Amazon RDS로 마이그레이션, 사용자 정의 스키마와 저장 프로시저 - AWS SCT, AWS DMS
NAS(Network-Attached Storage) 서버의 파일 공유를 통해 제공, 가능한 한 빨리 200TB의 보관 데이터 - Amazon EFS, AWS Snowball Edge Storage Optimized 디바이스
소스 코드에 액세스할 수 없지만 애플리케이션 JAR(Java Archive) 파일을 배포할 수 있습니다 -  AWS Elastic Beanstalk
✖505 패스(중복)
Amazon API Gateway API를 생성, 외부 개발팀은 API의 유일한 소비자, Lambda 기능을 재작업하지 않고도 비용과 사용량을 제한 - API Gateway API Key 및 사용 계획을 수립, 사용량 계획에서 제한 및 할당량을 정의, API 키를 외부 개발팀과 공유
EC2 인스턴스는 때때로 고객에게 잘못된 요금을 부과할 수 있는 오래된 가격 정보 - Amazon S3용 탑재 지점
테스터가 자신의 환경을 시작할 수 있도록 허용하고 싶지만 각 사용자에게 광범위한 권한을 부여하고 싶지 않습니다 - 환경 템플릿에서 AWS Service Catalog 제품을 생성
★509 패스
✖510 패스(중복)
★511 패스
MAM 솔루션 비디오 콘텐츠를 현재 파일 시스템에서 직접 이동, 자동화된 방식으로 이러한 비디오의 메타데이터를 강화 - AWS Storage Gateway, 파일 게이트웨이 어플라이언스를 설정, Amazon Rekognition에서 컬렉션을 구축
3년 전에 비용 최적화 활동을 수행했으며 최근 만료된 Amazon EC2 표준 예약 인스턴스를 구입, 3년 더 EC2 인스턴스가 필요 - 전체 선결제로 추가 3년 기간 동안 동일한 예약 인스턴스를 구매
지리적으로 고객과 가장 가까운 AWS 리전의 콘텐츠를 제공하여 플랫폼의 성능과 안정성을 향상, 회사는 최소한의 지연 시간과 공용 인터넷 노출 없이 온프레미스 데이터를 Amazon S3로 라우팅 - S3 다중 지역 액세스 포인트 구현,  AWS PrivateLink 및 AWS Direct Connect를 사용
VM은 공통 공유 파일이 포함된 공유 Windows 폴더로 구성, 가장 짧은 시간 내에 마이그레이션을 완료 - AWS Application Migration Service 에이전트 없는 어플라이언스, Amazon FSx for Windows File Server 파일 시스템에 복사
AWS Organizations의 조직에 여러 AWS 계정, AWS 계정 활동을 저장하고 SQL을 사용하여 중앙 위치에서 데이터를 쿼리 - 위임된 관리자 계정을 사용, AWS CloudTrail Lake 데이터 스토어를 생성, CloudTrail Lake에서 데이터를 쿼리
★517 패스
EBS 볼륨을 암호화하기 위한 자동화된 솔루션을 구현, 암호화되지 않은 EBS 볼륨을 생성하지 못하도록 방지 - AWS Config 관리 규칙, 새 EBS 볼륨을 암호화하도록 EBS 암호화에 대한 AWS 계정 설정을 수정
최대 작업 수의 80%에 도달하면 개발 팀에 알리는 솔루션 - metric/SERVICE_QUOTA(metric)*100
CVE를 식별하기 위해 Lambda 기능과 Lambda 계층의 자동 스캔을 구현, 잠재적인 데이터 유출 및 기타 취약점을 감지하기 위해 자동화된 코드 스캔, 선택한 Lambda 함수에 대해서만 수행 - . Amazon Inspector + 자동화된 CVE 스캔, Amazon Inspector + Lambda 표준 스캐닝 및 Lambda 코드 스캐닝, Lambda 함수에 태그 + InspectorCodeExclusion 키와 LambdaCodeScanning 값
★521 패스
★522 패스
이메일 전달 문제를 해결하는 데 도움이 되도록 로깅을 활성화, 수신자, 제목, 보낸 시간을 기준으로 검색 - Amazon Data Firehose + Amazon SES 구성 세트 + Amazon S3, Amazon Athena + Amazon S3
활용도가 낮은 개발 EC2 인스턴스를 감지하고 중지, CPU 사용률이 10% 이하이고 네트워크 I/O가 5MB 이하인 인스턴스는 활용도 - AWS Trusted Advisor + Amazon EventBridge
CPU 사용률이 100%로 증가하며 일반적으로 몇 시간 동안 지속 - 최소 용량을 4로, 최대 용량을 28로 설정합니다. 4개의 인스턴스에 대한 예약 인스턴스
5초마다 센서 데이터를 전송, 데이터를 수집한 후 30분 이내에 Amazon S3에서 새로운 센서 데이터를 사용 - AWS IoT Core, Kinesis Data Firehose, 900초
★527 패스
총 소유 비용(TCO) - Migration Evaluator에 대한 액세스, Migration Evaluator에서 Quick Insights 보고서
회사는 각 고객의 행사 날짜와 시간을 알고 있습니다, 트래픽은 NAT 게이트웨이를 통해 흐릅니다 - S3 버킷에 대한 게이트웨이 VPC 엔드포인트를 생성, 예측적 조정 정책을 예약된 이벤트에 대한 예약된 조정 정책