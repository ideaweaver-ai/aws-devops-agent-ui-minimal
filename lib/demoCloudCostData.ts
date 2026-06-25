import type { CloudCostInvestigationResponse } from "@/types/cloudCost";

export const DEMO_CLOUD_COST_ACCOUNT = {
  account_id: "696364089559",
  account_name: "Ideaweaver Demo",
};

export const DEMO_CLOUD_COST_REGIONS = ["us-west-2", "us-east-1", "eu-west-1"];

export function buildCloudCostResult(region: string): CloudCostInvestigationResponse {
  return {
    status: "success",
    account_id: DEMO_CLOUD_COST_ACCOUNT.account_id,
    account_name: DEMO_CLOUD_COST_ACCOUNT.account_name,
    region,
    collected_at: new Date().toISOString(),
    resources: {
      ec2: [
        {
          instance_id: "i-0stoppeddemo01",
          name: "legacy-batch-worker",
          instance_type: "t3.large",
          state: "stopped",
          tags: { Name: "legacy-batch-worker", Team: "data" },
        },
        {
          instance_id: "i-0runningdemo02",
          name: "api-server",
          instance_type: "t3.medium",
          state: "running",
          private_ip: "10.0.2.15",
          tags: { Name: "api-server" },
        },
      ],
      ebs: [
        {
          volume_id: "vol-unattached01",
          size_gb: 100,
          volume_type: "gp3",
          state: "available",
        },
      ],
      elastic_ips: [
        {
          allocation_id: "eipalloc-demo01",
          public_ip: "54.123.45.67",
        },
      ],
      vpcs: [{ vpc_id: "vpc-demo", cidr_block: "10.0.0.0/16", tags: { Name: "demo-vpc" } }],
      subnets: [],
      security_groups: [],
      load_balancers: [],
      auto_scaling_groups: [],
    },
    summary: {
      ec2_count: 2,
      ebs_count: 1,
      elastic_ip_count: 1,
      vpc_count: 1,
      subnet_count: 0,
      security_group_count: 0,
      load_balancer_count: 0,
      auto_scaling_group_count: 0,
    },
    findings: {
      total_findings: 3,
      unused_count: 2,
      underutilized_count: 1,
      by_resource_type: { ec2: 1, ebs: 1, elastic_ip: 1 },
      findings: [
        {
          finding_id: "f1",
          category: "unused",
          resource_type: "ec2",
          resource_id: "i-0stoppeddemo01",
          resource_name: "legacy-batch-worker",
          severity: "high",
          reason: "EC2 instance stopped for 14+ days with no recent activity",
          monthly_savings_usd: 62.4,
        },
        {
          finding_id: "f2",
          category: "unused",
          resource_type: "ebs",
          resource_id: "vol-unattached01",
          severity: "medium",
          reason: "EBS volume available (unattached) for 30+ days",
          monthly_savings_usd: 8.0,
        },
        {
          finding_id: "f3",
          category: "unused",
          resource_type: "elastic_ip",
          resource_id: "eipalloc-demo01",
          severity: "medium",
          reason: "Elastic IP not associated with a running instance",
          monthly_savings_usd: 3.6,
        },
      ],
    },
    cost_savings: {
      total_monthly_savings_usd: 74.0,
      currency: "USD",
      confidence: "medium",
      note: "Demo estimates based on on-demand pricing heuristics.",
      resource_estimates: [
        {
          resource_id: "i-0stoppeddemo01",
          resource_type: "ec2",
          monthly_savings_usd: 62.4,
          confidence: "medium",
          calculation_method: "stopped_instance",
          note: "Terminate or snapshot if no longer needed",
        },
      ],
      regional_spend: {
        period_start: "2026-05-01",
        period_end: "2026-05-31",
        total_usd: 842.15,
        by_service: { EC2: 412.0, S3: 128.5, RDS: 201.65, CloudWatch: 100.0 },
        available: true,
      },
    },
    analysis: {
      summary:
        "Three unused resources identified with ~$74/month potential savings. Highest impact: stopped EC2 instance legacy-batch-worker.",
      overall_risk: "low",
      estimated_monthly_savings: {
        amount: 74.0,
        currency: "USD",
        confidence: "medium",
        note: "Demo analysis",
      },
      findings: [
        {
          title: "Stopped EC2 instance incurring EBS cost",
          severity: "high",
          status: "unused",
          resource_type: "ec2",
          resource_id: "i-0stoppeddemo01",
          reason: "Instance stopped 14+ days; attached volumes still billed",
          estimated_savings: { amount: 62.4, currency: "USD", confidence: "medium" },
          recommendation: "Terminate instance and volumes if decommissioned, or start if still needed",
          validation_steps: ["Confirm with owner tag Team=data", "Snapshot before terminate"],
          aws_cli_commands: ["aws ec2 describe-instances --instance-ids i-0stoppeddemo01"],
          safe_to_delete: false,
        },
      ],
      data_gaps: [],
      next_steps: ["Review stopped instances with owners", "Release unattached EIPs"],
      llm_provider: "anthropic",
    },
    notes: ["Demo mode — sample cost optimization data."],
  };
}
