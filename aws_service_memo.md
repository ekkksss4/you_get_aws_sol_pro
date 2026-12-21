
개념정리
인터넷을 통하지 않는다 - VPC, PrivateLink
QuickSight는 보통 사용 비용내역과 같은 내역이나 시각화에 도움을 준다
AWS RAM(Resource Access Manager)은 여러 AWS 계정 간에 자원을 안전하고 쉽게 공유해야 할 때 사용
Transit Gateway(전송 게이트웨이)의 필요성: 온프레미스 인프라에서 중간 교두보를 거쳐 두 VPC 모두와 직접적이고 안전하게 통신
App2Container는 보통 ECS랑 연관 + RDS와 답일경우도 있음
AWS Application Discovery Service - 온프레미스 서버에서 구성, 사용량 및 네트워크 종속성 데이터를 자동으로 수집
비즈니스의 연속성 - 장애 조치 라우팅
AWS Outposts는 아마존 웹 서비스(AWS)의 인프라, 서비스, API, 도구를 고객의 온프레미스(자체 데이터 센터)나 엣지 로케이션으로 확장해 주는 완전관리형 하이브리드 클라우드 서비스
AWS Snowball Edge Compute Optimized는 네트워크 연결이 제한되거나 없는 환경에서 고성능 연산(컴퓨팅)과 대용량 데이터 처리를 수행할 수 있도록 설계된 AWS의 물리적 엣지 컴퓨팅 및 데이터 마이그레이션 디바이스
Amazon EKS(Elastic Kubernetes Service)는 오픈소스 컨테이너 오케스트레이션 툴인 쿠버네티스(Kubernetes)를 AWS 클라우드에서 쉽게 시작, 운영, 확장할 수 있도록 도와주는 완전 관리형 서비스
Amazon API Gateway HTTP API는 AWS Lambda 함수나 HTTP 엔드포인트(ALB, EC2 등)로 요청을 중계(Proxy)하는 가볍고 빠르며 비용 효율적인 서버리스 API 게이트웨이 서비스
AWS Compute Optimizer는 머신러닝 기술을 기반으로 여러분이 사용 중인 AWS 리소스를 분석하여, 비용을 아끼고 성능을 높일 수 있는 최적의 크기(사양)를 추천해 주는 인공지능(AI) 기반 비용 최적화 서비스
AWS DataSync는 온프레미스 저장소(서버, NAS 등)와 AWS 클라우드 서비스 간, 또는 AWS 클라우드 서비스 간에 대용량 데이터를 쉽고 빠르게 안전하게 이동할 수 있도록 도와주는 대규모 데이터 전송 서비스(수백만 개의 파일, 대규모 파일, 매일/매주 자동화)
Amazon DLM(Amazon Data Lifecycle Manager) EBS 볼륨의 백업(스냅샷) 생성을 자동으로 관리해 주는 스케줄러
게이트웨이 엔드포인트 (Gateway Endpoint): 오직 Amazon S3와 DynamoDB 전용
인터페이스 엔드포인트 (Interface Endpoint / AWS PrivateLink): S3/DynamoDB를 제외한 수많은 AWS 서비스(SQS, Kinesis 등)나, 앞서 문제에서 풀었던 "타 계정의 마케팅 애플리케이션"을 내 VPC 안으로 프라이빗하게 끌고 들어올 때 사용
인터넷 게이트웨이 (Internet Gateway, IGW): VPC 내부의 리소스(EC2 등)가 인터넷과 양방향으로 통신할 수 있게 해주는 문
NAT 게이트웨이 (NAT Gateway): 프라이빗 서브넷에 있는 서버들이 인터넷(예: 오픈소스 업데이트 등)으로 나갈 수는 있지만, 외부 인터넷에서는 내부로 직접 들어오지 못하게 차단하는 일방통행 문입니다.
VPC 피어링 (VPC Peering): 두 개의 VPC를 1:1로 직접 연결하여, 서로 다른 VPC 간에 사설(Private) IP로 통신할 수 있게 해줍니다. (단, 앞서 문제처럼 IP 대역이 겹치면 안 된다는 제약이 있습니다.)
AWS Site-to-Site VPN: 질문하신 기능입니다. 인터넷 망을 사용하지만 암호화된 터널(IPsec)을 뚫어서 회사와 AWS VPC를 안전하게 연결하는 가성비 좋은 방식입니다.
AWS Direct Connect (DX): 인터넷 망을 거치지 않고, 통신사 회선을 통해 회사와 AWS를 물리적인 전용선으로 직접 연결하는 방식입니다. 대형 기업에서 높은 보안성과 압도적인 대역폭(속도)이 필요할 때 씁니다.
AWS Transit Gateway (TGW): 수십, 수백 개의 VPC와 회사 네트워크(VPN, Direct Connect)를 중앙에서 단 하나의 허브처럼 묶어서 관리해 주는 거대한 가상 라우터입니다. (VPC가 너무 많아져서 관리하기 힘들 때 씁니다.)
AWS Elastic Disaster Recovery (AWS DRS)는 온프레미스(또는 다른 클라우드)의 서버를 AWS로 실시간 복제하여 재해 복구(DR) 환경을 구축하는 관리형 서비스
Amazon AppStream 2.0은 사용자의 PC에 프로그램을 직접 설치하지 않고, AWS 클라우드에서 애플리케이션을 구동하여 브라우저나 전용 클라이언트를 통해 화면만 스트리밍해 주는 웹 기반 애플리케이션 가상화 서비스
NFS나오면 무조건 파일 게이트웨이는 아님 EFS가 엮인경우가 더 많음 + DataSync
접두사: 특정 AWS 서비스나 신뢰할 수 있는 대상만 내 프라이빗한 자원에 들어올 수 있도록 접근을 안전하게 제한(격리)할 때


AWS SAP(Solutions Architect Professional) 시험에서 각 서비스가 어떤 상황(핵심 트리거 문구)일 때 정답으로 선택되는지 핵심 위주로 명확하게 정리해 드립니다.
------------------------------
## 📦 Container & Compute (컨테이너 및 컴퓨팅)## 1. Amazon ECS (Elastic Container Service)

* 간단 설명: AWS의 완전 관리형 도커(Docker) 컨테이너 오케스트레이션 서비스입니다.
* SAP 정답 트리거 문구:
* "기존 레거시 애플리케이션을 컨테이너화(Containerize/Docker)하여 마이그레이션"
   * "마이크로서비스 아키텍처로 전환하며 복잡한 컨테이너 오케스트레이션(배포/조율)이 필요"
   * Fargate 시작 유형과 묶여 "서버 관리 공수 최소화(No EC2, Serverless Container)" 요구 시 정답.

## 2. Amazon EC2 (Elastic Compute Cloud)

* 간단 설명: 클라우드에서 실행되는 가상 서버(가상 머신)입니다.
* SAP 정답 트리거 문구:
* "밑단의 운영체제(OS), 커널, 네트워크 파일 시스템을 완전히 제어(Full Control)해야 함"
   * ECS나 EKS 사용 시 "호스트 구성을 커스텀하게 제어"해야 해서 Fargate 대신 사용할 때 정답.
   * 기존 온프레미스의 가상 머신(VM)을 가장 수정 없이 그대로(Lift-and-Shift) 신속히 옮길 때 정답.

## 3. Amazon ECR (Elastic Container Registry)

* 간단 설명: 도커 컨테이너 이미지를 안전하게 보관하고 관리하는 컨테이너 이미지 저장소(Registry)입니다.
* SAP 정답 트리거 문구:
* "ECS 또는 EKS에서 사용할 Docker 이미지를 안전하고 확장성 있게 프라이빗 저장해야 함"
   * "CI/CD 파이프라인(CodePipeline)에서 빌드된 컨테이너 아티팩트를 보관 및 취약점 검사" 요구 시 정답.

------------------------------
## 🌐 Networking & Load Balancing (네트워킹 및 로드 밸런싱)## 4. ALB (Application Load Balancer)

* 간단 설명: HTTP, HTTPS 트래픽(Layer 7)을 처리하는 애플리케이션 계층 전용 로드 밸런서입니다.
* SAP 정답 트리거 문구:
* "경로 기반(Path-based)" 또는 "호스트 기반(Host-based)" 라우팅(예: /api는 API 서버로, /static은 웹 서버로 전송)
   * "ECS 컨테이너 환경에서 단일 인스턴스 내 여러 포트로 트래픽을 분산하는 동적 포트 매핑(Dynamic Port Mapping) 필요"
   * "웹 애플리케이션 보안을 위해 AWS WAF(Web Application Firewall)를 연동"해야 할 때 100% 정답.

## 5. NLB (Network Load Balancer)

* 간단 설명: TCP, UDP 트래픽(Layer 4)을 처리하는 네트워크 계층 전용 초고성능 로드 밸런서입니다.
* SAP 정답 트리거 문구:
* "갑작스러운 트래픽 폭발(Sudden Volatile Traffic, Flash Traffic)"이 발생하여 ALB의 사전 확장(Pre-warming) 시간조차 부족할 때 [5]
   * "고정된 IP 주소(Static IP)" 또는 "탄력적 IP(EIP)"를 로드 밸런서 전면에 고정해야 할 때 (ALB는 IP 고정이 안 됨)
   * "밀리초 이하(Ultra-low latency)의 극도의 고성능/저지연 성능이 요구되는 프로토콜" 처리 시 정답.

## 6. NAT Gateway (Network Address Translation)

* 간단 설명: 프라이빗 서브넷의 서버들이 인터넷으로 나갈 수만 있게(아웃바운드) 해주고, 외부에서 들어오는 것(인바운드)은 막아주는 보안 관문입니다.
* SAP 정답 트리거 문구:
* "프라이빗 서브넷(Private Subnet)"에 있는 EC2나 컨테이너가 "패치 업데이트 또는 외부 API 호출을 위해 인터넷에 연결"되어야 할 때
   * SAP에서는 "인터넷에 완전히 격리되어야 함"이라는 단서가 있으면 NAT Gateway가 포함된 보기를 지우는(소거법) 용도로 매우 자주 쓰입니다.

## 7. Amazon VPC (Virtual Private Cloud)

* 간단 설명: AWS 내에서 완벽하게 격리된 사용자만의 가상 네트워크 독립 공간입니다.
* SAP 정답 트리거 문구:
* 모든 AWS 인프라 구축의 대전제(기반 인프라)로 등장합니다.
   * SAP에서는 단일 VPC보다 "멀티 계정 환경에서 수백 개의 VPC를 어떻게 효율적으로 연결(Transit Gateway)"할 것인가, 혹은 "VPC 간의 트래픽을 어떻게 중앙에서 감시/미러링(VPC Traffic Mirroring)"할 것인가와 같은 심화 주제로 출제됩니다.


네, 정확히 보셨습니다! AWS에는 이름 뒤에 '~ 게이트웨이(Gateway)'가 붙는 네트워크 핵심 서비스들이 아주 많습니다. 이 서비스들은 주로 "VPC 내부와 외부(인터넷, 온프레미스, 다른 AWS 서비스 등)를 연결하는 대문" 역할을 합니다.
AWS SAP 시험에서 이 게이트웨이들을 구별하는 문제는 단골 출제 항목입니다. 어떤 상황에서 각각이 정답이 되는지 완벽하게 정리해 드릴게요.
------------------------------
## 🚪 '~ 게이트웨이' 시리즈 핵심 정리 및 SAP 트리거## 1. 인터넷 게이트웨이 (Internet Gateway - IGW)

* 간단 설명: VPC와 공개 인터넷(Internet)을 양방향으로 연결해 주는 완전 기본 대문입니다.
* SAP 정답 트리거 문구:
* "퍼블릭 서브넷(Public Subnet)"을 구성할 때 필수.
   * "웹 서버가 외부 전 세계 사용자들로부터 양방향(Inbound/Outbound) 통신을 직접 수신"해야 할 때 정답.

## 2. 전송 게이트웨이 (Transit Gateway - TGW)

* 간단 설명: 수많은 VPC와 온프레미스 네트워크를 한곳으로 모아 연결해 주는 중앙 집중식 클라우드 라우터(허브)입니다.
* SAP 정답 트리거 문구:
* "수백 개의 VPC", "수십 개의 AWS 계정(AWS Organizations)" 환경을 연결할 때 정답.
   * 기존 "VPC 피어링(Peering)의 그물망(Mesh) 구조로 인한 운영 복잡성 및 한계 극복" 요구 시 100% 정답.
   * "모든 VPC 트래픽을 중앙 방화벽(Inspection VPC)을 거치도록 중앙 집중식 라우팅 제어"가 필요할 때 정답.

## 3. 가상 사설 게이트웨이 (Virtual Private Gateway - VGW)

* 간단 설명: 온프레미스 데이터 센터와 VPC를 안전하게 연결할 때, VPC 대문 쪽에 달아두는 전용 자물쇠 게이트웨이입니다.
* SAP 정답 트리거 문구:
* 단일 VPC 환경에서 "AWS Site-to-Site VPN"이나 "AWS Direct Connect(전용선)"를 온프레미스와 직접 연결할 때 정답.
   * (최신 SAP 트렌드): 연결할 VPC가 너무 많아지면 VGW 대신 위에 있는 Transit Gateway(TGW)로 대체되는 오답 소거용 단서로 자주 쓰입니다.

## 4. 고객 게이트웨이 (Customer Gateway - CGW)

* 간단 설명: 이건 AWS 서비스가 아니라, 온프레미스(회사 데이터 센터) 쪽에 있는 물리적 방화벽/라우터 장비를 뜻합니다.
* SAP 정답 트리거 문구:
* "온프레미스와 AWS 간에 VPN을 뚫기 위해 회사 측의 IP 주소와 장비 정보를 AWS에 등록(CGW 생성)"해야 할 때 단서로 등장합니다.

## 5. API 게이트웨이 (API Gateway)

* 간단 설명: 앞서 문제에서도 보셨듯이, 전면에 나서서 개발자들의 API 서버 문지기 역할을 해주는 완전 관리형 서비스입니다 (네트워크 장비가 아닌 애플리케이션 서비스).
* SAP 정답 트리거 문구:
* "서버리스(Lambda) 백엔드 전면에서 인증, 권한 부여(IAM/Cognito), 트래픽 스로틀링(속도 제한), 속도 제어를 통합 관리" [2]
   * "기존 레거시 API에 대한 조정/라우팅 및 모니터링 레이어 구축"

## 6. 스토리지 게이트웨이 (Storage Gateway)

* 간단 설명: 온프레미스 서버들이 AWS S3 저장소를 마치 자기 집 하드디스크(공유 폴더, iSCSI 볼륨 등)처럼 사용할 수 있게 연결해 주는 가상 장비입니다.
* SAP 정답 트리거 문구:
* "온프레미스 애플리케이션의 수정 없이 S3를 백업 저장소로 활용(File Gateway / Tape Gateway)"
   * "온프레미스 로컬에서 지연 시간 없이 데이터를 쓰면서, 백업은 AWS S3로 실시간 동기화"

------------------------------
## 💡 3초 구별 공식 요약:

* 인터넷과 연결하고 싶다 ➡️ 인터넷 게이트웨이(IGW) [1]
* 프라이빗 서버를 인터넷에 내보내기만 하겠다 ➡️ NAT 게이트웨이
* 수백 개의 VPC를 중앙 통제하겠다 ➡️ 전송 게이트웨이(TGW)
* 온프레미스와 VPN/전용선을 연결하겠다 ➡️ 가상 사설 게이트웨이(VGW)
* 오픈소스 패키지(PyPI, npm)를 인터넷 격리 상태로 쓰겠다 ➡️ 이때는 게이트웨이가 아니라 지난번 정답인 'CodeArtifact + VPC 엔드포인트'!

AWS Application Discovery Agent: 온프레미스 물리/가상 서버에 직접 설치되어 내부 CPU/메모리 사용량, 실행 프로세스, 서버 간의 세부 네트워크 연결 관계(종속성)를 실시간으로 수집하는 정보 수집기입니다.

AWS Migration Hub: 수집된 인프라 데이터를 분석하여 최적의 리소스 크기(Right-sizing)와 이관 전략을 제안하고, 여러 마이그레이션 도구의 진행 상황을 한곳에서 모니터링하는 중앙 대시보드입니다.

AWS Service Catalog는 기업 내 관리자가 "이것만 사용해라"고 미리 승인해 둔 안전한 AWS 인프라 템플릿(포트폴리오)을 모아놓은 전용 사내 앱스토어(카탈로그)입니다.

Amazon S3 Storage Lens는 AWS 조직 또는 계정 전체의 S3 객체 스토리지 사용량과 활동 트렌드를 한눈에 분석하고 시각화해 주는 클라우드 스토리지 분석 도구

AWS Application Discovery Service는 온프레미스(사내) 데이터 센터를 AWS 클라우드로 마이그레이션(이관)하기 전에, "현재 우리 데이터 센터에 어떤 서버들이 있고, 그 서버들이 서로 어떻게 연결되어 통신하고 있는지"를 자동으로 조사하고 시각화해 주는 실사 분석 서비스


AWS Global Accelerator는 AWS의 글로벌 전용 네트워크망을 활용하여 전 세계 사용자들에게 제공되는 애플리케이션의 웹 트래픽 속도를 최대 60% 가속하고 가용성을 높여주는 글로벌 네트워크 서비스

Lambda@Edge는 전 세계 사용자들과 가장 가까운 AWS 에지 로케이션(CloudFront 에지 서버)에서 백엔드 소스 코드를 직접 실행하여 웹 애플리케이션의 속도를 극대화하는 에지 컴퓨팅 서비스



개념정리


네, AWS SAP 시험을 위해 머릿속에 바로 꽂히도록 "서비스명 - 핵심 설명" 형태로 깔끔하게 요약해 드립니다!

Amazon VPC - AWS 클라우드 내에 논리적으로 격리된 사용자 전용 가상 네트워크(사설망) 공간입니다.

서브넷 (Subnet) - VPC의 IP 주소 대역을 용도에 맞게 쪼갠 작은 네트워크 구역입니다. (퍼블릭/프라이빗으로 구분)

인터넷 게이트웨이 (IGW) - 퍼블릭 서브넷의 자원(EC2 등)이 인터넷과 '양방향'으로 통신할 수 있게 해주는 대문입니다.

NAT 게이트웨이 (NAT GW) - 프라이빗 서브넷의 자원이 외부 인터넷으로 '나갈 수만 있게(아웃바운드)' 해주는 일방통행 문입니다.

발신 전용 인터넷 게이트웨이 (EIGW) - NAT 게이트웨이와 역할이 같지만, 오직 'IPv6' 트래픽만을 위한 일방통행 문입니다.

라우팅 테이블 (Route Table) - 네트워크 트래픽이 목적지로 가기 위해 어떤 길로 가야 하는지 알려주는 이정표(경로 규칙)입니다.

보안 그룹 (Security Group, SG) - EC2 인스턴스(서버) 단위로 접근을 제어하며, 허용한 트래픽의 응답은 자동으로 통과시키는(Stateful) 방화벽입니다.

네트워크 ACL (NACL) - 서브넷 단위로 접근을 제어하며, 특정 악성 IP를 명시적으로 차단(Deny)할 수 있는(Stateless) 방화벽입니다.

VPC 피어링 (VPC Peering) - 두 개의 VPC를 인터넷을 거치지 않고 1:1로 직접 연결하는 가장 단순하고 저렴한 다리입니다.

AWS Transit Gateway (TGW) - 수십~수백 개의 VPC와 온프레미스 망을 중앙 집중식 허브 앤 스포크 형태로 묶어주는 거대한 환승 센터입니다.

VPC 엔드포인트 (VPC Endpoints) - 인터넷 망을 거치지 않고 VPC 내부에서 AWS 서비스(S3, DynamoDB 등)로 직접 연결하는 프라이빗 통로입니다.

AWS PrivateLink (인터페이스 엔드포인트) - IP 대역이 겹쳐도 충돌 없이 다른 VPC나 외부 SaaS 서비스와 안전하게 연결해 주는 고급 프라이빗 네트워크 기술입니다.

VPC 흐름 로그 (VPC Flow Logs) - VPC 네트워크 인터페이스를 오가는 모든 IP 트래픽 기록(통과/차단 여부 등)을 남기는 CCTV(감사/보안용)입니다.

가상 프라이빗 게이트웨이 (VGW) - VPC에 VPN이나 Direct Connect 전용선을 연결할 때, VPC 측에 달아두는 하이브리드 전용 출입문입니다.


ELB(Elastic Load Balancing)는 AWS에서 제공하는 완전 관리형 부하 분산(Load Balancing) 서비스


 AWS Step Functions는 주로 "여러 AWS 서비스를 정해진 순서대로 연결하고, 조건에 따라 분기하며, 에러를 처리해야 하는 복잡한 워크플로우(시나리오)를 관리할 때"
