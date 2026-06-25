# DevOps Open Agent — UI Demo

Interactive **demo UI** for all four agents in the [DevOps Open Agent](https://github.com/ideaweaver-ai/open-devops-agent) platform. Deploy to Vercel to showcase the full product without a live backend or credentials.

## All 4 agents included

| Agent | Route | Demo action |
|-------|-------|-------------|
| **Kubernetes Debugging Agent** | `/` | Investigate cluster → CrashLoopBackOff diagnosis |
| **AWS DevOps Agent** | `/aws` | Troubleshoot Lambda timeout, Full Scan, S3, etc. |
| **Cloud Cost Detector** | `/cloud-cost` | Analyze unused EC2, EBS, Elastic IPs |
| **PR Reviewer** | `/pr-reviewer` | Review a GitHub PR with DevOps findings |

Use the **top navigation tabs** to switch between agents. Each agent includes Investigate/Analyze flows, progress animation, and sample results.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Import [ideaweaver-ai/aws-devops-agent-ui-minimal](https://github.com/ideaweaver-ai/aws-devops-agent-ui-minimal) in Vercel
2. Framework: **Next.js** or **Services** (see `vercel.json`)
3. No environment variables required
4. Deploy

## Full product

This repo is UI-only with sample data. For live investigations, use the full [open-devops-agent](https://github.com/ideaweaver-ai/open-devops-agent) with backend + credentials.

## License

Apache-2.0 — see [LICENSE](LICENSE).
