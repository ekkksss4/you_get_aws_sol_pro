# hint_memo.md AWS 서비스 목록

`hint_memo.md`에 등장한 AWS 서비스와 주요 기능을 중복 제거해 분야별로 정리한 인덱스입니다. 제품명, 약어, 서비스 기능은 같은 항목 아래에 묶었습니다.

## 컴퓨팅 및 컨테이너

- Amazon EC2
- Amazon EC2 Auto Scaling
- Amazon ECS
- AWS Fargate
- Amazon EKS
- AWS Lambda
- Lambda@Edge
- CloudFront Functions
- AWS Elastic Beanstalk
- AWS Batch
- AWS App2Container
- EC2 Savings Plans
- Compute Savings Plans
- Spot Instances
- Reserved Instances
- On-Demand Instances
- EC2 Capacity Reservations
- EC2 Placement Groups
- Elastic Fabric Adapter (EFA)
- AWS Outposts
- Amazon AppStream 2.0
- Amazon WorkSpaces

## 네트워킹 및 콘텐츠 전송

- Amazon VPC
- Subnet
- Route Table
- Security Group
- Network ACL (NACL)
- Internet Gateway (IGW)
- NAT Gateway
- Egress-Only Internet Gateway (EIGW)
- VPC Peering
- VPC Endpoint
- Gateway Endpoint
- Interface Endpoint
- AWS PrivateLink
- AWS Transit Gateway
- Transit Gateway Route Table
- AWS Resource Access Manager (RAM)
- AWS Site-to-Site VPN
- AWS Client VPN
- AWS Direct Connect
- Direct Connect Gateway
- Direct Connect Gateway Transit VIF
- AWS Network Load Balancer (NLB)
- AWS Application Load Balancer (ALB)
- Elastic Load Balancing (ELB)
- AWS Global Accelerator
- Amazon CloudFront
- Amazon Route 53
- Route 53 Hosted Zone
- Route 53 Private Hosted Zone
- Route 53 Resolver
- Route 53 Resolver Inbound Endpoint
- Route 53 Resolver Outbound Endpoint
- Route 53 Routing Policies: Failover, Latency, Weighted, Multivalue
- AWS-managed Prefix Lists
- Customer-managed Prefix Lists
- Amazon API Gateway REST API
- Amazon API Gateway HTTP API
- Amazon API Gateway Private API
- API Gateway Usage Plans and API Keys

## 스토리지 및 데이터 전송

- Amazon S3
- S3 Standard
- S3 Standard-IA
- S3 Intelligent-Tiering
- S3 Glacier
- S3 Glacier Deep Archive
- S3 Transfer Acceleration
- S3 Cross-Region Replication
- S3 Replication Time Control (S3 RTC)
- S3 Storage Lens
- S3 Access Points
- S3 Multi-Region Access Points
- Amazon EBS
- EBS Snapshots
- Amazon EFS
- Amazon FSx for Windows File Server
- Amazon FSx for Lustre
- AWS Storage Gateway
- File Gateway
- Volume Gateway
- AWS DataSync
- AWS Backup
- AWS Backup Vault Lock
- Amazon Data Lifecycle Manager (DLM)
- AWS Snowball Edge Storage Optimized
- AWS Snowball Edge Compute Optimized
- AWS Snowcone

## 데이터베이스 및 분석

- Amazon RDS
- Amazon Aurora
- Aurora Read Replicas
- Aurora Global Database
- Aurora Serverless
- Amazon RDS Proxy
- Amazon DynamoDB
- DynamoDB Auto Scaling
- DynamoDB TTL
- DynamoDB Global Tables
- DynamoDB Accelerator (DAX)
- Amazon DocumentDB
- Amazon Neptune
- Amazon ElastiCache for Redis
- Amazon MemoryDB for Redis
- Amazon Redshift
- Amazon Redshift Serverless
- Amazon OpenSearch Service
- Amazon Athena
- AWS Glue
- AWS Glue Data Catalog
- Amazon EMR
- Amazon Kinesis Data Streams
- Amazon Kinesis Data Firehose
- Amazon MSK (Managed Streaming for Apache Kafka)
- Amazon MQ
- AWS Database Migration Service (DMS)
- AWS Schema Conversion Tool (SCT)
- AWS Data Exchange
- Amazon QuickSight

## 메시징, 이벤트 및 애플리케이션 통합

- Amazon SQS
- SQS Dead-Letter Queue
- Amazon SNS
- Amazon EventBridge
- AWS Step Functions
- AWS AppSync
- AWS IoT Core
- AWS IoT Greengrass
- Amazon Connect
- Amazon Pinpoint
- Amazon SES
- Amazon SES Configuration Sets
- AWS Transfer Family

## 보안, 자격 증명 및 거버넌스

- AWS Identity and Access Management (IAM)
- IAM Users, Groups, Roles and Policies
- IAM Access Analyzer
- AWS Security Token Service (STS)
- AWS Key Management Service (KMS)
- KMS Multi-Region Keys
- AWS Secrets Manager
- Amazon Cognito
- AWS Directory Service
- AD Connector
- AWS IAM Identity Center (AWS Single Sign-On)
- AWS Organizations
- Service Control Policies (SCPs)
- Tag Policies
- AWS IAM Identity Center
- AWS Control Tower
- AWS Resource Access Manager (RAM)
- AWS CloudTrail
- CloudTrail Lake
- AWS Config
- AWS Config Aggregator
- AWS Security Hub
- Amazon GuardDuty
- Amazon Inspector
- AWS WAF
- AWS Shield Advanced
- AWS Firewall Manager
- AWS Trusted Advisor

## 관리, 모니터링 및 개발자 도구

- Amazon CloudWatch
- CloudWatch Logs
- CloudWatch Agent
- CloudWatch Metrics and Alarms
- AWS X-Ray
- AWS Systems Manager
- Systems Manager Session Manager
- Systems Manager Run Command
- Systems Manager Parameter Store
- AWS CloudFormation
- CloudFormation StackSets
- CloudFormation Change Sets
- AWS Serverless Application Model (SAM)
- AWS CodeCommit
- AWS CodeBuild
- AWS CodeDeploy
- AWS CodePipeline
- AWS CodeArtifact
- AWS Service Catalog
- AWS Compute Optimizer
- AWS Cost Explorer
- AWS Budgets
- AWS Cost Anomaly Detection
- AWS Migration Evaluator
- AWS Migration Hub
- AWS Application Discovery Service
- AWS Application Migration Service
- AWS Elastic Disaster Recovery (DRS)

## AI 및 특수 목적 서비스

- Amazon Textract
- Amazon Comprehend
- Amazon Rekognition

## 참고

- `Answer:` 문구, IAM 액션, 리소스 유형, 스토리지 클래스, 라우팅 정책은 독립 AWS 서비스가 아니지만 문제에서 반복적으로 정답을 결정하는 핵심 기능이므로 함께 기록했습니다.
- `ALB`, `NLB`, `EFS`, `ECR`, `DAX`, `DMS`, `SCT`, `RAM`, `SCP`, `DX`, `TGW` 같은 약어는 정식 명칭과 함께 표기했습니다.
