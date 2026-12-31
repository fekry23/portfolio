# Portfolio

[![Deploy site](https://github.com/fekry23/portfolio/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/fekry23/portfolio/actions/workflows/deploy.yml)
[![Terraform apply](https://github.com/fekry23/portfolio/actions/workflows/terraform-apply.yml/badge.svg?branch=main)](https://github.com/fekry23/portfolio/actions/workflows/terraform-apply.yml)
[![CodeQL](https://github.com/fekry23/portfolio/actions/workflows/github-code-scanning/codeql/badge.svg?branch=main)](https://github.com/fekry23/portfolio/actions/workflows/github-code-scanning/codeql)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Ffekrysaharudins.com&label=website)](https://fekrysaharudins.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

My personal portfolio site, live at **[fekrysaharudins.com](https://fekrysaharudins.com)**. It's a static Angular site on AWS, built with Terraform and deployed by GitHub Actions without any stored AWS keys.

## Contents

- [Architecture](#architecture)
- [How changes go live](#how-changes-go-live)
- [Design decisions](#design-decisions)
- [Project structure](#project-structure)
- [Run it locally](#run-it-locally)
- [Infrastructure](#infrastructure)
- [License](#license)

## Architecture

![A visitor's browser asks Route 53 for the address of fekrysaharudins.com, then opens CloudFront, which uses a certificate from Certificate Manager and gets the page from S3. When I merge a change, GitHub Actions uses an IAM role to upload new files to S3 and clear the CloudFront cache. For AWS changes, I approve the plan and Terraform updates AWS.](frontend/public/diagrams/website-architecture.webp)

| Part | Tools |
| --- | --- |
| Frontend | Angular, TypeScript, SCSS, Vitest |
| Hosting | S3, CloudFront, Route 53, Certificate Manager |
| Infrastructure as code | Terraform, with state in S3 |
| CI/CD | GitHub Actions, signing in to AWS with OIDC |
| Code checks | ESLint, CodeQL, Claude code review |

## How changes go live

```mermaid
flowchart LR
  pr[Pull request] --> checks[Lint, tests, build<br/>Terraform checks and plan]
  checks --> merge[Merge to main]
  merge -->|frontend changed| build[Test and build] --> deploy[Upload to S3<br/>Clear CloudFront cache]
  merge -->|prod Terraform changed| plan[Terraform plan] --> approve{Approval} --> apply[Terraform apply]
```

| Workflow | Runs on | What it does |
| --- | --- | --- |
| [PR checks](.github/workflows/pr-checks.yml) | Pull requests | Tests the frontend, checks Terraform and shows the plan |
| [Claude review](.github/workflows/claude-review.yml) | New pull requests | Comments on bugs, security problems and cost risks |
| [Deploy site](.github/workflows/deploy.yml) | Merges that change `frontend/` | Builds the site, uploads it and clears the cache |
| [Terraform apply](.github/workflows/terraform-apply.yml) | Merges that change `prod` or its modules | Plans, waits for approval, then applies that exact plan |

## Design decisions

- **No stored AWS keys.** GitHub Actions gets short-lived credentials through OIDC.
- **One role per job.** The plan role can only read, the deploy role can only update the site, and the apply role only works after approval. None of them can change IAM permissions.
- **The bucket is private.** Only this CloudFront distribution can read it, using Origin Access Control.
- **Approve the plan, not just the code.** The apply job uses the saved plan, so nothing unapproved gets applied.
- **The certificate is in `us-east-1`.** CloudFront only accepts certificates from that region. The bucket is in Mumbai (`ap-south-1`).
- **`www` redirects at the edge.** A small CloudFront Function sends `www` to the main domain, so there's no server to run.
- **Actions that touch AWS are pinned to a commit.** A changed tag can't bring in new code.

## Project structure

```text
.
├── .github/workflows/      CI/CD pipelines
├── frontend/               Angular site
│   ├── public/             Images and diagrams
│   └── src/app/data/       Experience, skills, projects and education
└── terraform/
    ├── bootstrap/          State bucket, OIDC and GitHub roles (applied by hand)
    ├── environments/prod/  The live site, its domain and certificate
    └── modules/            Reusable parts
```

## Run it locally

You need [Node.js 24](https://nodejs.org).

```sh
cd frontend
npm ci
npm start      # http://localhost:4200
```

Before pushing:

```sh
npm run lint
npm test -- --watch=false
npm run build
```

## Infrastructure

You need [Terraform 1.17](https://developer.hashicorp.com/terraform/install) and access to the AWS account.

- **`terraform/environments/prod`** is applied by GitHub Actions after approval.
- **`terraform/bootstrap`** is applied by hand, because it creates the roles that the pipelines use.

To see what a change would do:

```sh
cd terraform/environments/prod
terraform init
terraform plan
```

Bucket names, IDs and the domain belong to this site, so change them before using this code in another account. [`bootstrap/backend.tf`](terraform/bootstrap/backend.tf) explains the first-time setup.

## License

The [MIT License](LICENSE) covers the code only. My photo (`frontend/public/portrait.webp`) and personal details are all rights reserved.
