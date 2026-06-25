import type { PrReviewDetail, PrReviewHistoryItem } from "@/types/prReviewer";

export const DEMO_PR_REVIEW: PrReviewDetail = {
  id: "demo-review-001",
  owner: "ideaweaver-ai",
  repository: "devops-testing",
  pull_request_number: 42,
  pull_request_title: "Add Terraform module for EKS cluster",
  pull_request_author: "demo-user",
  base_branch: "main",
  head_branch: "feature/eks-module",
  commit_sha: "a1b2c3d4e5f6",
  overall_risk: "medium",
  findings_count: 3,
  final_recommendation: "comment",
  status: "completed",
  progress_percentage: 100,
  github_comment_url: "https://github.com/ideaweaver-ai/devops-testing/pull/42#issuecomment-demo",
  created_at: new Date().toISOString(),
  review_markdown: `## DevOps PR Review (Demo)

**Overall risk:** medium · **Recommendation:** comment

### Findings

1. **Security (medium)** — \`variables.tf\`: \`cluster_endpoint_public_access\` defaults to \`true\`. Consider restricting to known CIDRs in production.

2. **Reliability (low)** — Missing pod disruption budget for critical workloads in the EKS module.

3. **Cost (low)** — Node group instance type \`m5.4xlarge\` may be oversized for dev clusters.

### Positive observations

- IAM roles follow least-privilege pattern
- Terraform state backend configured with encryption
`,
  review: {
    summary: "Terraform EKS module is well-structured but has a public API endpoint default worth addressing.",
    overall_risk: "medium",
    should_block_merge: false,
    final_recommendation: "comment",
    positive_observations: [
      "IAM roles follow least-privilege pattern",
      "Terraform state backend configured with encryption",
    ],
    findings: [
      {
        severity: "medium",
        category: "security",
        file: "variables.tf",
        line_reference: "L24",
        issue: "cluster_endpoint_public_access defaults to true",
        why_it_matters: "Public EKS API increases attack surface",
        recommendation: "Default to false for production; use private endpoint + VPN/bastion",
        example_fix: "default = false",
      },
    ],
  },
};

export const DEMO_PR_HISTORY: PrReviewHistoryItem[] = [
  {
    id: "demo-review-001",
    owner: "ideaweaver-ai",
    repository: "devops-testing",
    pull_request_number: 42,
    pull_request_title: "Add Terraform module for EKS cluster",
    overall_risk: "medium",
    findings_count: 3,
    final_recommendation: "comment",
    status: "completed",
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-review-002",
    owner: "ideaweaver-ai",
    repository: "open-devops-agent",
    pull_request_number: 18,
    pull_request_title: "Fix Lambda timeout detection",
    overall_risk: "low",
    findings_count: 1,
    final_recommendation: "approve",
    status: "completed",
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

export const PR_REVIEW_STEPS = [
  "Fetching PR metadata",
  "Loading changed files",
  "DevOps rule analysis",
  "AI review synthesis",
  "Formatting review",
] as const;
