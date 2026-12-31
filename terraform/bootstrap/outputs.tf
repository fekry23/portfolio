output "github_deploy_role_arn" {
  description = "Role that the GitHub Actions workflow signs in to"
  value       = aws_iam_role.github_deploy.arn
}

output "github_plan_role_arn" {
  description = "Role that the GitHub Actions workflow signs in to for planning"
  value       = aws_iam_role.github_plan.arn
}
