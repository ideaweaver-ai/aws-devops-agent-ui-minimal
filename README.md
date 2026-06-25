# AWS DevOps Agent — UI Demo

Interactive **demo UI** for the [AWS DevOps Agent](https://github.com/ideaweaver-ai/open-devops-agent). Deploy to Vercel to showcase troubleshooting workflows without a live backend or AWS credentials.

## Features (demo data)

- AWS account & region selection
- Issue types: Full Scan, Lambda, S3, EC2, Security, Network, and more
- Simulated investigation progress
- AI diagnosis card with evidence and CLI commands
- Results tabs: EC2, Lambda (timeout detection), S3, Network, Topology, CloudWatch

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Import this repository in [Vercel](https://vercel.com/new)
2. Framework preset: **Next.js** (or **Services** — `vercel.json` declares the web service)
3. No environment variables required for the demo
4. Deploy

If you see `Project framework is set to "services", but no services are declared`, ensure `vercel.json` is present in the repo root (it defines the Next.js `web` service).

## Demo tips

- **Lambda** mode shows `lambdademo` timeout (3s limit, 3000ms duration, REPORT Status: timeout)
- **Full Scan** shows EC2, Lambda, S3, and security group findings
- **S3** mode focuses on bucket posture only

## Full product

This repo is UI-only with sample data. For live AWS investigations, use the full [open-devops-agent](https://github.com/ideaweaver-ai/open-devops-agent) platform with backend + AWS credentials.

## License

Apache-2.0 — see [LICENSE](LICENSE).
