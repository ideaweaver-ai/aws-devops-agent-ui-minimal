export interface InvestigationStatusResponse {
  id: string;
  status: string;
  current_step: string | null;
  progress_percentage: number;
  error?: string | null;
}

export interface DiagnosisEvidence {
  source: string;
  detail: string;
}

export interface PodIssueDiagnosis {
  pod: string;
  namespace: string;
  status: string;
  reason: string;
  root_cause: string;
  summary: string;
  evidence: DiagnosisEvidence[];
  suggested_fix: string;
  kubectl_commands: string[];
  validation_steps: string[];
  confidence_score: number;
}

export interface InvestigationPayload {
  status: string;
  investigation?: Record<string, unknown>;
}

export interface DiagnosisResult {
  root_cause: string;
  summary: string;
  evidence: DiagnosisEvidence[];
  suggested_fix: string;
  kubectl_commands: string[];
  validation_steps: string[];
  prevention_recommendation: string;
  confidence_score: number;
  confidence_reason: string;
  needs_more_data: boolean;
  additional_data_needed: string[];
  issue_diagnoses?: PodIssueDiagnosis[];
  llm_provider?: string | null;
  llm_error?: string | null;
}

export const INVESTIGATION_STEPS = [
  "Cluster Discovery",
  "Resource Discovery",
  "AI Diagnosis",
] as const;

export const AWS_INVESTIGATION_STEPS = [
  "Account Discovery",
  "EC2 Discovery",
  "Lambda Discovery",
  "S3 Discovery",
  "Network Discovery",
  "Security Groups",
  "Load Balancers",
  "Topology",
  "CloudWatch",
  "CloudTrail",
  "AWS Config",
  "AI Diagnosis",
] as const;

export const AWS_LAMBDA_INVESTIGATION_STEPS = [
  "Account Discovery",
  "Lambda Discovery",
  "CloudWatch",
  "AI Diagnosis",
] as const;

export const AWS_S3_INVESTIGATION_STEPS = [
  "Account Discovery",
  "S3 Discovery",
  "AI Diagnosis",
] as const;

export const CLOUD_COST_INVESTIGATION_STEPS = [
  "Account Discovery",
  "Resource Discovery",
  "Unused Resource Analysis",
  "Cost Estimation",
  "AI Cost Analysis",
] as const;
