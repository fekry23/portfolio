# Portfolio

Personal portfolio: an Angular site on AWS S3 and CloudFront, built with Terraform.
This repo is public.

## Checks
Run these in `frontend/` before every push:
- `npm run lint`
- `npm test -- --watch=false`
- `npm run build`

## Rules
- Experience, skills, projects and education content lives in `frontend/src/app/data`. Change it there, not in the templates.
- Never commit secrets, AWS keys, `.tfvars` files or Terraform state.
- Never add client names, internal project names or anything confidential from work.
- GitHub Actions applies `terraform/environments/prod` after I approve the plan. I apply `terraform/bootstrap` by hand. Don't apply or approve either one for me.
- AWS region is `ap-south-1`. Use `us-east-1` only for services that need it.

## Git
- Work on a branch and open a pull request. `main` only accepts squash merges.
- Commit format: `type(scope): summary`, in lowercase with no period.
