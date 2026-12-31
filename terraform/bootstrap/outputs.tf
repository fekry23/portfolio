output "github_deploy_role_arn" {
  description = "Role that the deploy workflow signs in to"
  value       = aws_iam_role.github_deploy.arn
}

output "github_plan_role_arn" {
  description = "Read-only role that runs terraform plan"
  value       = aws_iam_role.github_plan.arn
}

output "github_apply_role_arn" {
  description = "Role that applies prod after approval"
  value       = aws_iam_role.github_apply.arn
}
