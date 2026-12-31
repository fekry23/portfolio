output "github_deploy_role_arn" {
  description = "Role that the deploy workflow signs in to"
  value       = aws_iam_role.github_deploy.arn
}

output "github_plan_role_arn" {
  description = "Read-only role that pull requests use to run terraform plan"
  value       = aws_iam_role.github_plan.arn
}
