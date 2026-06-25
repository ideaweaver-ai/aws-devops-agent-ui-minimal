import type {
  AwsAccountSummary,
  AwsInvestigationResponse,
  AwsIssueType,
  AwsRegionInfo,
} from "@/types/aws";
import type { DiagnosisResult } from "@/types/investigation";

export const DEMO_ACCOUNTS: AwsAccountSummary[] = [
  { account_id: "696364089559", account_name: "Ideaweaver Demo" },
  { account_id: "123456789012", account_name: "Staging (Demo)" },
];

export const DEMO_REGIONS: AwsRegionInfo[] = [
  { region: "us-west-2", opt_in_status: "opt-in-not-required" },
  { region: "us-east-1", opt_in_status: "opt-in-not-required" },
  { region: "ap-northeast-1", opt_in_status: "opt-in-not-required" },
];

const NOW = new Date().toISOString();

function baseResponse(
  accountId: string,
  region: string,
  issueType: AwsIssueType,
  query: string | null,
): Omit<AwsInvestigationResponse, "resources" | "topology" | "cloudwatch" | "cloudtrail" | "diagnosis"> {
  return {
    status: "success",
    account: {
      account_id: accountId,
      account_name: DEMO_ACCOUNTS.find((a) => a.account_id === accountId)?.account_name ?? "Demo Account",
      enabled_regions: DEMO_REGIONS.map((r) => r.region),
      credential_source: "demo",
      caller_arn: `arn:aws:iam::${accountId}:role/demo-readonly`,
      user_id: "AIDADEMOEXAMPLE",
    },
    aws_config: {
      enabled: false,
      recent_changes: [],
      error: "AWS Config not enabled in demo data",
    },
    deployment_correlation: { enabled: false },
    investigation: {
      account_id: accountId,
      region,
      collected_at: NOW,
      issue_type: issueType,
      query,
      resource_counts: {},
      notes: ["Demo mode — sample data for UI preview. No live AWS API calls."],
    },
  };
}

function lambdaDiagnosis(query: string | null): DiagnosisResult {
  return {
    root_cause:
      "Function lambdademo exceeds its 3-second timeout because handler sleeps 5 seconds while configured timeout is 3s.",
    summary:
      "Lambda function lambdademo is timing out on every invocation. CloudWatch shows max duration at 3000ms and REPORT logs with Status: timeout.",
    evidence: [
      {
        source: "lambda",
        detail:
          "Function lambdademo (python3.14) — Active state but 3 invocation error(s); max duration 3000ms vs 3s timeout; 3 timeout log event(s) (REPORT Status: timeout).",
      },
      {
        source: "cloudwatch",
        detail:
          "AWS/Lambda Errors sum=3, Duration Maximum=3000ms in last 24h for FunctionName=lambdademo.",
      },
    ],
    suggested_fix:
      "Increase the function timeout to at least 6 seconds, or reduce handler work so it completes under 3s. Example: aws lambda update-function-configuration --function-name lambdademo --timeout 10",
    kubectl_commands: [
      "aws lambda get-function-configuration --function-name lambdademo --region us-west-2",
      "aws logs filter-log-events --log-group-name /aws/lambda/lambdademo --filter-pattern '\"Status: timeout\"'",
      "aws lambda update-function-configuration --function-name lambdademo --timeout 10",
    ],
    validation_steps: [
      "Invoke lambdademo from the AWS console or CLI",
      "Confirm CloudWatch Duration max is below configured timeout",
      "Verify no new timeout events in /aws/lambda/lambdademo logs",
    ],
    prevention_recommendation:
      "Set timeouts above p99 duration with headroom; add CloudWatch alarm on Errors and Duration metrics.",
    confidence_score: 94,
    confidence_reason:
      "Timeout confirmed by CloudWatch Errors metric, max Duration at configured limit, and matching REPORT log lines.",
    needs_more_data: false,
    additional_data_needed: [],
    llm_provider: "anthropic",
  };
}

function fullScanDiagnosis(): DiagnosisResult {
  return {
    root_cause:
      "Multiple infrastructure issues: Lambda timeout on lambdademo, stopped EC2 instances, open SSH/security-group exposure, and S3 bucket without versioning.",
    summary:
      "Full scan found 1 Lambda timeout, 3 stopped EC2 instances, critical security-group exposure on port 22, and medium S3 posture gaps.",
    evidence: [
      {
        source: "lambda",
        detail: "lambdademo — 3 timeout events; duration reached 3000ms configured limit.",
      },
      {
        source: "ec2",
        detail: "3 instances stopped (ideaweaver-web-server, devops-agent-new, devops-open-agent); no StopInstances CloudTrail event in lookback.",
      },
      {
        source: "security_groups",
        detail: "sg-06a510a2a072effc6 — SSH (22) open to 0.0.0.0/0; ports 3000/8000 open to internet.",
      },
      {
        source: "s3",
        detail: "ideaweaver-aws-s3-bucket-123455 — versioning disabled (medium severity posture finding).",
      },
    ],
    suggested_fix:
      "Fix Lambda timeout first, restrict security group ingress to known CIDRs, enable S3 versioning, and investigate why EC2 instances are stopped.",
    kubectl_commands: [
      "aws lambda update-function-configuration --function-name lambdademo --timeout 10",
      "aws ec2 revoke-security-group-ingress --group-id sg-06a510a2a072effc6 --protocol tcp --port 22 --cidr 0.0.0.0/0",
      "aws s3api put-bucket-versioning --bucket ideaweaver-aws-s3-bucket-123455 --versioning-configuration Status=Enabled",
    ],
    validation_steps: [
      "Re-run Lambda test invocation",
      "Review security group rules in VPC console",
      "Confirm S3 versioning status",
    ],
    prevention_recommendation:
      "Use least-privilege security groups, lifecycle policies for stopped instances, and baseline Config rules for S3.",
    confidence_score: 88,
    confidence_reason: "Multiple corroborating signals across Lambda metrics, EC2 state, SG rules, and S3 config.",
    needs_more_data: false,
    additional_data_needed: [],
    llm_provider: "anthropic",
  };
}

function s3Diagnosis(): DiagnosisResult {
  return {
    root_cause: "S3 bucket ideaweaver-aws-s3-bucket-123455 has versioning disabled and lacks access logging.",
    summary: "S3 posture review found versioning off and no server access logging configured.",
    evidence: [
      {
        source: "s3",
        detail:
          "ideaweaver-aws-s3-bucket-123455 — versioning Suspended; encryption AES256 enabled; public access blocked.",
      },
    ],
    suggested_fix:
      "Enable versioning and access logging: aws s3api put-bucket-versioning --bucket ideaweaver-aws-s3-bucket-123455 --versioning-configuration Status=Enabled",
    kubectl_commands: [
      "aws s3api get-bucket-versioning --bucket ideaweaver-aws-s3-bucket-123455",
      "aws s3api put-bucket-versioning --bucket ideaweaver-aws-s3-bucket-123455 --versioning-configuration Status=Enabled",
    ],
    validation_steps: ["Confirm versioning status shows Enabled in S3 console"],
    prevention_recommendation: "Apply organization SCP or Config rule requiring versioning on all buckets.",
    confidence_score: 91,
    confidence_reason: "Direct bucket configuration inspection.",
    needs_more_data: false,
    additional_data_needed: [],
    llm_provider: "anthropic",
  };
}

const LAMBDA_FN = {
  function_name: "lambdademo",
  function_arn: "arn:aws:lambda:us-west-2:696364089559:function:lambdademo",
  runtime: "python3.14",
  handler: "lambda_function.lambda_handler",
  memory_size: 128,
  timeout: 3,
  state: "Active",
  last_update_status: "Successful",
  role: "arn:aws:iam::696364089559:role/lambda-demo-role",
  vpc_id: null,
  subnet_ids: [],
  security_group_ids: [],
  environment_keys: [],
  event_sources: [],
  tags: { Project: "demo" },
};

const EC2_INSTANCES = [
  {
    instance_id: "i-0910dcb7d868d789b",
    name: "ideaweaver-web-server",
    tags: { Name: "ideaweaver-web-server", Environment: "demo" },
    instance_type: "t3.micro",
    private_ip: "10.0.1.10",
    vpc_id: "vpc-0demo111",
    security_groups: ["sg-00cfd6e0a1ce89f31"],
    state: "stopped",
    state_transition_reason:
      "User initiated shutdown. No CloudTrail StopInstances event found in the lookback window.",
    volumes: [],
    status_checks: {},
  },
  {
    instance_id: "i-085de7bfe9b5f131d",
    name: "devops-agent-new",
    tags: { Name: "devops-agent-new", Environment: "demo" },
    instance_type: "t3.small",
    private_ip: "10.0.1.20",
    vpc_id: "vpc-0demo111",
    security_groups: ["sg-0f5fba8703658d326"],
    state: "stopped",
    state_transition_reason:
      "User initiated shutdown. No CloudTrail StopInstances event found in the lookback window.",
    volumes: [],
    status_checks: {},
  },
  {
    instance_id: "i-03eab157e47904d70",
    name: "devops-open-agent",
    tags: { Name: "devops-open-agent", Environment: "demo" },
    instance_type: "t3.medium",
    private_ip: "10.0.1.30",
    vpc_id: "vpc-0demo111",
    security_groups: ["sg-06a510a2a072effc6"],
    state: "stopped",
    state_transition_reason:
      "User initiated shutdown. No CloudTrail StopInstances event found in the lookback window.",
    volumes: [],
    status_checks: {},
  },
];

const SECURITY_GROUPS = [
  {
    security_group_id: "sg-06a510a2a072effc6",
    name: "launch-wizard-3",
    description: "launch-wizard-3",
    vpc_id: "vpc-0demo111",
    ingress_rules: [
      { protocol: "tcp", from_port: 22, to_port: 22, cidr_blocks: ["0.0.0.0/0"] },
      { protocol: "tcp", from_port: 3000, to_port: 3000, cidr_blocks: ["0.0.0.0/0"] },
      { protocol: "tcp", from_port: 8000, to_port: 8000, cidr_blocks: ["0.0.0.0/0"] },
    ],
    egress_rules: [{ protocol: "-1", cidr_blocks: ["0.0.0.0/0"] }],
    attached_resource_ids: ["i-03eab157e47904d70"],
  },
  {
    security_group_id: "sg-0f5fba8703658d326",
    name: "launch-wizard-4",
    vpc_id: "vpc-0demo111",
    ingress_rules: [
      { protocol: "tcp", from_port: 22, to_port: 22, cidr_blocks: ["0.0.0.0/0"] },
      { protocol: "tcp", from_port: 3000, to_port: 3000, cidr_blocks: ["0.0.0.0/0"] },
      { protocol: "tcp", from_port: 8000, to_port: 8000, cidr_blocks: ["0.0.0.0/0"] },
    ],
    egress_rules: [{ protocol: "-1", cidr_blocks: ["0.0.0.0/0"] }],
    attached_resource_ids: ["i-085de7bfe9b5f131d"],
  },
  {
    security_group_id: "sg-00cfd6e0a1ce89f31",
    name: "launch-wizard-2",
    vpc_id: "vpc-0demo111",
    ingress_rules: [
      { protocol: "tcp", from_port: 80, to_port: 80, cidr_blocks: ["0.0.0.0/0"] },
      { protocol: "tcp", from_port: 443, to_port: 443, cidr_blocks: ["0.0.0.0/0"] },
    ],
    egress_rules: [{ protocol: "-1", cidr_blocks: ["0.0.0.0/0"] }],
    attached_resource_ids: ["i-0910dcb7d868d789b"],
  },
];

const S3_BUCKET = {
  bucket_name: "ideaweaver-aws-s3-bucket-123455",
  region: "us-west-2",
  encryption_enabled: true,
  encryption_type: "AES256",
  versioning_status: "Suspended",
  policy_is_public: false,
  logging_enabled: false,
  public_access_block: {
    BlockPublicAcls: true,
    IgnorePublicAcls: true,
    BlockPublicPolicy: true,
    RestrictPublicBuckets: true,
  },
  notifications: [],
};

const LAMBDA_METRICS = [
  {
    function_name: "lambdademo",
    configured_timeout_sec: 3,
    errors: 3,
    throttles: 0,
    max_duration_ms: 3000,
    avg_duration_ms: 3000,
    timeout_log_events: 3,
    duration_at_timeout: true,
  },
];

export function buildDemoInvestigationResult(
  accountId: string,
  region: string,
  issueType: AwsIssueType,
  query: string | null,
): AwsInvestigationResponse {
  const base = baseResponse(accountId, region, issueType, query);

  if (issueType === "lambda") {
    return {
      ...base,
      resources: {
        ec2_instances: [],
        lambda_functions: [LAMBDA_FN],
        s3_buckets: [],
        vpcs: [],
        security_groups: [],
        load_balancers: [],
        target_groups: [],
        auto_scaling_groups: [],
        ebs_volumes: [],
        elastic_ips: [],
      },
      topology: {
        relationships: [],
        nodes: ["lambdademo"],
        graph_nodes: [
          { id: "lambdademo", kind: "lambda", name: "lambdademo", region },
        ],
      },
      cloudwatch: {
        collected: true,
        window: "24h",
        metrics: [],
        lambda_metrics: LAMBDA_METRICS,
        alarms: [],
      },
      cloudtrail: {
        collected: false,
        lookback_hours: 24,
        events: [],
        tracked_event_names: [],
      },
      investigation: {
        ...base.investigation,
        resource_counts: { lambda_functions: 1 },
        notes: [
          "Demo mode — sample Lambda investigation.",
          "Skipped EC2 discovery for focused troubleshooting mode: lambda.",
          "Skipped S3 discovery for focused troubleshooting mode: lambda.",
        ],
      },
      diagnosis: lambdaDiagnosis(query),
    };
  }

  if (issueType === "s3") {
    return {
      ...base,
      resources: {
        ec2_instances: [],
        lambda_functions: [],
        s3_buckets: [S3_BUCKET],
        vpcs: [],
        security_groups: [],
        load_balancers: [],
        target_groups: [],
        auto_scaling_groups: [],
        ebs_volumes: [],
        elastic_ips: [],
      },
      topology: {
        relationships: [],
        nodes: [S3_BUCKET.bucket_name],
        graph_nodes: [
          {
            id: S3_BUCKET.bucket_name,
            kind: "s3",
            name: S3_BUCKET.bucket_name,
            region,
          },
        ],
      },
      cloudwatch: { collected: false, window: "24h", metrics: [], alarms: [] },
      cloudtrail: {
        collected: false,
        lookback_hours: 24,
        events: [],
        tracked_event_names: [],
      },
      investigation: {
        ...base.investigation,
        resource_counts: { s3_buckets: 1 },
        notes: ["Demo mode — sample S3 investigation."],
      },
      diagnosis: s3Diagnosis(),
    };
  }

  return {
    ...base,
    resources: {
      ec2_instances: EC2_INSTANCES,
      lambda_functions: [LAMBDA_FN],
      s3_buckets: [S3_BUCKET],
      vpcs: [
        {
          vpc_id: "vpc-0demo111",
          name: "demo-vpc",
          cidr_block: "10.0.0.0/16",
          state: "available",
          subnets: [
            {
              subnet_id: "subnet-demo1",
              vpc_id: "vpc-0demo111",
              cidr_block: "10.0.1.0/24",
              availability_zone: `${region}a`,
            },
          ],
          route_tables: [],
          internet_gateways: [{ internet_gateway_id: "igw-demo" }],
          nat_gateways: [],
          network_acls: [],
        },
      ],
      security_groups: SECURITY_GROUPS,
      load_balancers: [],
      target_groups: [],
      auto_scaling_groups: [],
      ebs_volumes: [],
      elastic_ips: [],
    },
    topology: {
      relationships: [
        { source: "i-03eab157e47904d70", target: "sg-06a510a2a072effc6", type: "uses", region },
        { source: "lambdademo", target: S3_BUCKET.bucket_name, type: "triggers", region },
      ],
      nodes: ["lambdademo", S3_BUCKET.bucket_name, "i-03eab157e47904d70"],
      graph_nodes: [
        { id: "lambdademo", kind: "lambda", name: "lambdademo", region },
        { id: S3_BUCKET.bucket_name, kind: "s3", name: S3_BUCKET.bucket_name, region },
        { id: "i-03eab157e47904d70", kind: "ec2", name: "devops-open-agent", region },
        { id: "sg-06a510a2a072effc6", kind: "security_group", name: "launch-wizard-3", region },
      ],
    },
    cloudwatch: {
      collected: true,
      window: "24h",
      metrics: [],
      lambda_metrics: LAMBDA_METRICS,
      alarms: [],
    },
    cloudtrail: {
      collected: true,
      lookback_hours: 24,
      events: [],
      instance_events: [],
      tracked_event_names: ["StopInstances", "TerminateInstances"],
    },
    investigation: {
      ...base.investigation,
      resource_counts: {
        ec2_instances: 3,
        lambda_functions: 1,
        s3_buckets: 1,
        security_groups: 3,
        vpcs: 1,
      },
      notes: ["Demo mode — full scan sample data across EC2, Lambda, S3, and security groups."],
    },
    diagnosis: fullScanDiagnosis(),
  };
}
