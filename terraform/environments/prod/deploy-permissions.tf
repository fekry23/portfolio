# Moved to bootstrap. Prod stops managing it, but it stays in AWS.
# This file can be deleted once it has been applied.
removed {
  from = aws_iam_role_policy.deploy_permissions

  lifecycle {
    destroy = false
  }
}
