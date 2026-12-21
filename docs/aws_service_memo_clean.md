# AWS 서비스 핵심 메모

`aws_service_memo.md`의 내용을 중복 없이 다시 정리한 학습용 요약입니다. 문제를 읽을 때 먼저 **요구사항 트리거**를 찾고, 그다음 서비스의 역할을 대입합니다.

## 1. 네트워크 기본

| 서비스 | 핵심 역할 | 문제에서 찾을 표현 |
|---|---|---|
| Amazon VPC | AWS 안의 논리적으로 격리된 네트워크 | VPC, CIDR, 서브넷, 사설망 |
| Subnet | VPC 안의 네트워크 구역 | 퍼블릭/프라이빗 서브넷, AZ 분리 |
| Route Table | 목적지별 네트워크 경로 | 라우팅 추가, 연결된 VPC/게이트웨이 |
| Security Group | 인스턴스/ENI 단위의 Stateful 방화벽 | 인바운드/아웃바운드 허용 |
| Network ACL | 서브넷 단위의 Stateless 방화벽 | 특정 IP를 명시적으로 거부 |
| Internet Gateway | 퍼블릭 리소스와 인터넷의 양방향 연결 | 퍼블릭 IP, 인터넷에서 직접 접근 |
| NAT Gateway | 프라이빗 리소스의 아웃바운드 인터넷 연결 | 업데이트/외부 API 호출, 인바운드 차단 |
| Egress-Only Internet Gateway | IPv6 프라이빗 리소스의 아웃바운드 연결 | IPv6, 외부에서 시작한 연결 차단 |
| VPC Peering | 두 VPC의 1:1 사설 연결 | 소수의 VPC, CIDR 중복 불가 |
| VPC Endpoint | 인터넷 없이 AWS 서비스에 연결 | AWS 서비스로 프라이빗 통신 |
| Gateway Endpoint | S3와 DynamoDB 전용 VPC 엔드포인트 | S3/DynamoDB, 추가 비용 없는 경로 |
| Interface Endpoint / PrivateLink | ENI 기반의 프라이빗 서비스 연결 | SQS, Kinesis, SaaS, 다른 계정 서비스 |

## 2. 대규모 네트워크와 하이브리드

| 서비스 | 핵심 역할 | 문제에서 찾을 표현 |
|---|---|---|
| AWS Transit Gateway | 여러 VPC와 온프레미스의 중앙 허브 | 수십~수백 VPC, 허브 앤 스포크 |
| Transit Gateway Route Table | TGW 연결 간 통신 경로를 분리 | VPC별 통신 허용 범위 제한 |
| AWS RAM | 계정 간 서브넷, TGW, 접두사 목록 공유 | 중앙 네트워크 계정, 여러 AWS 계정 |
| AWS Site-to-Site VPN | 인터넷 위 암호화 IPsec 연결 | 빠른 구축, 낮은 비용, 암호화 터널 |
| AWS Client VPN | 사용자 PC의 VPC 접근 | 재택근무, 원격 직원, MFA |
| AWS Direct Connect | 전용 회선 기반의 사설 연결 | 인터넷 미통과, 높은 대역폭/안정성 |
| Direct Connect Gateway | 여러 리전/VPC와 DX 연결 확장 | 동일 DX 연결을 다른 리전에서도 사용 |
| Route 53 Resolver | VPC와 온프레미스 DNS 질의 연결 | 하이브리드 DNS, 인바운드/아웃바운드 |
| Route 53 Private Hosted Zone | VPC 내부 전용 DNS | 내부 도메인, 프라이빗 IP 이름 해석 |
| AWS Global Accelerator | 고정 Anycast IP와 AWS 글로벌 경로 | 고정 IP, 전 세계 사용자, 빠른 장애 조치 |

## 3. 로드 밸런싱과 콘텐츠 전송

| 서비스 | 핵심 역할 | 문제에서 찾을 표현 |
|---|---|---|
| ALB | HTTP/HTTPS Layer 7 로드 밸런서 | 경로/호스트 기반 라우팅, WAF 연동 |
| NLB | TCP/UDP Layer 4 로드 밸런서 | 고정 IP/EIP, 초고성능, 비표준 프로토콜 |
| Elastic Load Balancing | ALB/NLB 등을 포함한 관리형 부하 분산 | 여러 대상에 트래픽 분산 |
| Amazon CloudFront | 엣지 캐시 기반 콘텐츠 전송 | 정적 콘텐츠, 전 세계 사용자, 오리진 장애 조치 |
| CloudFront Functions | 간단한 요청/응답 엣지 처리 | 헤더, URL 리디렉션, 경량 로직 |
| Lambda@Edge | 엣지에서 실행하는 Lambda | 복잡한 요청 변환, 지역별 처리 |
| Amazon Route 53 | DNS와 트래픽 라우팅 | 도메인, 장애 조치, 지연 시간, 가중치 |
| AWS WAF | 웹 요청 필터링 | SQL injection, 국가 차단, 속도 기반 규칙 |
| AWS Shield Advanced | DDoS 방어와 보호 리소스 | 애플리케이션 계층 공격, ALB/CloudFront 보호 |
| AWS Firewall Manager | 여러 계정의 보안 정책 중앙 관리 | Organizations, 모든 CloudFront에 WAF 적용 |

## 4. 컴퓨팅과 컨테이너

| 서비스 | 핵심 역할 | 문제에서 찾을 표현 |
|---|---|---|
| Amazon EC2 | OS와 서버를 직접 제어하는 가상 서버 | VM 이전, OS/커널 제어, 커스텀 구성 |
| EC2 Auto Scaling | EC2 용량 자동 확장/축소 | CPU/메모리, 장애 인스턴스 교체 |
| Amazon ECS | AWS 관리형 컨테이너 오케스트레이션 | Docker, 마이크로서비스, ECS 서비스 |
| AWS Fargate | 서버 관리 없는 ECS/EKS 실행 환경 | 운영 오버헤드 최소화, 서버리스 컨테이너 |
| Amazon EKS | 관리형 Kubernetes | Kubernetes, 자체 컨테이너 플랫폼 |
| Amazon ECR | 컨테이너 이미지 저장소 | Docker 이미지, ECS/EKS, 이미지 스캔 |
| AWS Lambda | 이벤트 기반 서버리스 함수 | 짧은 처리, S3 이벤트, API 백엔드 |
| AWS Batch | 대규모 배치 작업 실행 | 중단 허용, Spot, 작업 큐 |
| AWS Elastic Beanstalk | 애플리케이션 배포/환경 관리 | 소스 변경 최소화, Blue/Green 환경 |
| AWS App2Container | 기존 애플리케이션의 컨테이너화 | VM 기반 Java/.NET 앱을 ECS로 이동 |
| EC2 Savings Plan / Compute Savings Plan | 장기 사용량 기반 컴퓨팅 비용 절감 | 지속적 사용, 유연한 인스턴스 선택 |
| Spot Instance | 중단 가능한 저비용 컴퓨팅 | 배치, 재시도 가능, 유연한 처리 |
| AWS Outposts | AWS 인프라를 온프레미스에 확장 | 로컬 데이터 처리, 하이브리드 환경 |
| Amazon AppStream 2.0 | 브라우저로 애플리케이션 화면 스트리밍 | PC 설치 없이 Linux/Windows 앱 제공 |
| Amazon WorkSpaces | 관리형 클라우드 데스크톱 | 원격 근무, MFA, 업무용 가상 데스크톱 |

## 5. 스토리지와 데이터 이동

| 서비스 | 핵심 역할 | 문제에서 찾을 표현 |
|---|---|---|
| Amazon S3 | 내구성 높은 객체 스토리지 | 정적 웹, 백업, 데이터 레이크 |
| S3 Intelligent-Tiering | 접근 패턴에 따른 자동 계층화 | 접근 빈도 예측 불가 |
| S3 Standard-IA | 드문 접근과 빠른 검색 | 재해 복구 파일, 자주 쓰지 않는 객체 |
| S3 Glacier Deep Archive | 가장 저렴한 장기 보관 | 수개월 보관, 검색 시간 중요하지 않음 |
| S3 Transfer Acceleration | 엣지를 통한 업로드 가속 | 먼 지역, 대용량/느린 업로드 |
| S3 Cross-Region Replication | 리전 간 객체 복제 | DR, 다른 리전 데이터 사본 |
| S3 Storage Lens | S3 사용량과 추세 분석 | 저장 클래스/사용 패턴 분석 |
| Amazon EBS | EC2 블록 스토리지 | 부팅 디스크, 암호화, 스냅샷 |
| Amazon EFS | 관리형 NFS 파일 시스템 | 여러 EC2/ECS가 공유, NFS |
| Amazon FSx for Windows File Server | SMB와 Windows ACL 파일 공유 | Windows 홈 디렉터리, SMB |
| Amazon FSx for Lustre | 고성능 병렬 파일 시스템 | HPC, 대규모 처리, EFA |
| AWS Storage Gateway | 온프레미스와 AWS 스토리지 연결 | 기존 애플리케이션 수정 없이 S3 활용 |
| AWS DataSync | 대규모 파일/스토리지 자동 전송 | 수백만 파일, 정기 동기화, 온프레미스 이전 |
| AWS Backup | 중앙 백업 정책과 리전/계정 복사 | RPO/RTO, 교차 계정/리전 백업 |
| Amazon DLM | EBS 스냅샷 수명주기 자동화 | 정기 스냅샷, 보존 기간 |
| Snowball Edge / Snowcone | 오프라인 대용량 데이터 전송 | 네트워크 제한, 수십~수백 TB |

## 6. 데이터베이스와 분석

| 서비스 | 핵심 역할 | 문제에서 찾을 표현 |
|---|---|---|
| Amazon RDS | 관리형 관계형 데이터베이스 | MySQL, PostgreSQL, Oracle, SQL Server |
| Amazon Aurora | 고성능 관리형 MySQL/PostgreSQL 호환 DB | RDS 성능/확장성 개선, Aurora Replica |
| Aurora Global Database | 리전 간 DB 복제와 DR | 낮은 RPO, 다른 리전 장애 조치 |
| Amazon RDS Proxy | DB 연결 풀링과 장애 조정 | Lambda 연결 폭증, 자격 증명 관리 |
| Amazon DynamoDB | 서버리스 NoSQL 키-값/문서 DB | 고정 스키마 없음, 자동 확장 |
| DynamoDB Global Tables | 리전 간 다중 활성 복제 | 여러 리전, 짧은 장애 조치 |
| DynamoDB TTL | 만료 데이터 자동 삭제 | 일정 기간 후 삭제, 세션/이벤트 데이터 |
| DynamoDB Accelerator (DAX) | DynamoDB 인메모리 캐시 | 마이크로초 읽기, 반복 조회 |
| Amazon ElastiCache for Redis | 인메모리 캐시 | 동일 GET 반복, DB 부하 감소 |
| Amazon MemoryDB for Redis | 내구성 있는 Redis 호환 DB | 빠른 쓰기와 고가용성 |
| Amazon DocumentDB | MongoDB 호환 관리형 DB | MongoDB 호환성, 코드 변경 최소화 |
| Amazon Neptune | 그래프 데이터베이스 | 관계/그래프 탐색 |
| Amazon Redshift | 데이터 웨어하우스 | 분석 쿼리, 대량 집계 |
| Amazon OpenSearch Service | 검색/로그 분석 클러스터 | 로그 검색, UltraWarm, S3 아카이브 |
| Amazon Athena | S3 데이터를 SQL로 질의 | 서버리스 분석, 파일 데이터 조회 |
| AWS Glue | ETL과 데이터 카탈로그 | 비정형 데이터 준비, 스키마 검색 |
| Amazon EMR | Hadoop/Spark 대규모 처리 | HDFS, Hive, EMRFS, 배치 분석 |
| Kinesis Data Streams | 실시간 스트림 수집 | 센서, 샤드, 실시간 처리 |
| Kinesis Data Firehose | 스트림을 S3/Redshift 등으로 전달 | 거의 실시간 적재, 운영 부담 최소화 |
| Amazon MSK | 관리형 Apache Kafka | Kafka 클러스터 운영 |
| Amazon MQ | RabbitMQ/ActiveMQ 호환 메시징 | 기존 메시지 브로커 변경 최소화 |

## 7. 통합, 메시징, 개발 도구

| 서비스 | 핵심 역할 | 문제에서 찾을 표현 |
|---|---|---|
| Amazon SQS | 비동기 메시지 큐 | 느슨한 결합, 재시도, 폭주 흡수 |
| SQS Dead-Letter Queue | 처리 실패 메시지 격리 | maxReceiveCount, 실패 분석 |
| Amazon SNS | Pub/Sub 알림과 팬아웃 | 이메일/SMS, 여러 소비자 알림 |
| Amazon EventBridge | 이벤트 기반 서비스 연결 | 일정 실행, AWS API 이벤트 |
| AWS Step Functions | 상태 기반 워크플로와 재시도 | 순서/분기/실패 처리 |
| Amazon API Gateway | REST/HTTP API 프런트 도어 | Lambda 연동, 인증, 사용량 제한 |
| AWS AppSync | GraphQL와 실시간 WebSocket | 댓글/실시간 클라이언트 동기화 |
| AWS CloudFormation | 인프라를 코드로 관리 | 반복 배포, 변경 세트 |
| CloudFormation StackSets | 여러 계정/리전에 스택 배포 | Organizations 전체 배포 |
| AWS SAM | 서버리스 애플리케이션 정의 | Lambda/API 배포, CodeDeploy 연동 |
| CodeCommit | Git 저장소 | 소스 저장, 백업 |
| CodeBuild | 빌드/테스트 | 단위 테스트, 패키징 |
| CodeDeploy | 배포와 Blue/Green/Canary | 빠른 롤백, 트래픽 전환 |
| CodePipeline | CI/CD 파이프라인 | 빌드-테스트-배포 자동화 |
| CodeArtifact | 패키지 저장소/프록시 | PyPI/npm 사설 의존성 |
| AWS Service Catalog | 승인된 제품/템플릿만 배포 | 표준화, 권한 제한, 셀프서비스 |

## 8. 보안, 거버넌스, 모니터링

| 서비스 | 핵심 역할 | 문제에서 찾을 표현 |
|---|---|---|
| IAM | 사용자/역할/정책 기반 권한 | 최소 권한, 교차 계정 역할 |
| AWS STS | 임시 자격 증명 | AssumeRole, MFA, OIDC/SAML |
| AWS KMS | 키 생성과 암호화 제어 | SSE-KMS, GenerateDataKey, 키 순환 |
| AWS Secrets Manager | 비밀 저장과 자동 교체 | DB 자격 증명, RotationSchedule |
| Amazon Cognito | 사용자 가입/로그인과 연동 | 인증 사용자, 사용자 풀 |
| AWS Organizations | 다중 계정 관리 | 조직, OU, 통합 결제 |
| SCP | 계정/OU에서 최대 권한 제한 | 특정 리전/서비스/태그 강제 |
| IAM Identity Center | 계정 통합 SSO | 여러 계정, AD/외부 IdP 연동 |
| AWS Control Tower | 다중 계정 랜딩 존과 가드레일 | 예방/탐지 제어, 계정 온보딩 |
| AWS RAM | 계정 간 리소스 공유 | 공유 서브넷, TGW, 접두사 목록 |
| AWS CloudTrail / CloudTrail Lake | API 활동 기록과 SQL 분석 | 감사, 변경 추적, 장기 보관 |
| AWS Config | 리소스 구성 준수 평가 | 암호화/태그/보안 설정 탐지 |
| IAM Access Analyzer | 과도한 외부 접근 분석 | 퍼블릭 S3, 최소 권한 검토 |
| Amazon Inspector | 취약점 자동 검사 | EC2/ECR/Lambda CVE |
| Amazon GuardDuty | 위협 탐지 | 의심스러운 계정/네트워크 활동 |
| AWS Security Hub | 보안 결과 중앙 집계 | 여러 계정의 보안 표준 |
| AWS WAF / Shield / Firewall Manager | 웹 방어와 중앙 정책 | SQL injection, DDoS, 계정 전체 적용 |
| Amazon CloudWatch | 메트릭, 로그, 경보 | CPU, Lambda 오류, 알림 |
| CloudWatch Agent | 메모리/디스크/프로세스 수집 | EC2 상세 모니터링 |
| AWS X-Ray | 분산 추적과 서비스 맵 | API 지연 시간, 엔드투엔드 추적 |
| AWS Systems Manager | 서버 운영/명령/패치 | Session Manager, Run Command, Parameter Store |
| AWS Compute Optimizer | 리소스 크기 추천 | CPU/메모리/네트워크 기반 비용 최적화 |
| Cost Explorer / Budgets | 비용 분석과 예산 알림 | 계정/태그/서비스별 비용 |
| Cost Anomaly Detection | 비정상 비용 탐지 | 평소보다 급증한 AWS 비용 |
| AWS Trusted Advisor | 비용/보안/성능 권고 | 유휴 리소스, 최적화 점검 |

## 9. 마이그레이션과 특수 서비스

| 서비스 | 핵심 역할 | 문제에서 찾을 표현 |
|---|---|---|
| AWS Application Discovery Service | 온프레미스 구성/사용량/종속성 수집 | 서버 인벤토리, 네트워크 맵 |
| AWS Migration Hub | 마이그레이션 진행/종속성 통합 보기 | 여러 마이그레이션 도구 중앙 관리 |
| AWS Migration Evaluator | 마이그레이션 TCO와 비즈니스 사례 | TCO, Quick Insights |
| AWS Application Migration Service | 서버를 AWS로 복제/이전 | 다운타임 최소화, Lift-and-Shift |
| AWS Elastic Disaster Recovery | 서버 실시간 복제 기반 DR | 낮은 RPO/RTO, 장애 조치/폴백 |
| AWS Database Migration Service | DB 지속 복제와 마이그레이션 | 다운타임 최소화, CDC |
| AWS Schema Conversion Tool | 이기종 DB 스키마 변환 | Oracle/SQL Server에서 다른 엔진으로 이전 |
| AWS Transfer Family | SFTP/FTP/FTPS 관리형 이전 | 기존 SFTP 엔드포인트 유지 |
| Amazon SES | 애플리케이션 이메일 발송 | SMTP, 템플릿, 구성 세트 |
| Amazon Connect | 클라우드 콜센터 | 고객 통화, 상담원 화면 |
| Amazon Pinpoint | 고객 대상 메시지/캠페인 | SMS, 설문, 사용자 참여 |
| AWS IoT Core | MQTT 디바이스 연결과 메시징 | 센서, X.509, MQTT |
| AWS IoT Greengrass | 엣지/오프라인 IoT 처리 | 인터넷 단절 공장, 로컬 처리 |
| Amazon Textract | 문서에서 텍스트/양식 추출 | 양식, 표, 문서 필드 |
| Amazon Comprehend | 텍스트 의미/엔터티 분석 | 추출 데이터의 의미 분석 |
| Amazon Rekognition | 이미지/비디오 분석 | 영상 메타데이터, 얼굴/객체 분석 |
