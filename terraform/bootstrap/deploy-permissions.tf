data "aws_caller_identity" "current" {}

locals {
  site_bucket_arn       = "arn:aws:s3:::fekry-portfolio-site"
  site_distribution_arn = "arn:aws:cloudfront::${data.aws_caller_identity.current.account_id}:distribution/ENHZ6MUJ872FA"
}

data "aws_iam_policy_document" "deploy_permissions" {
  statement {
    effect    = "Allow"
    actions   = ["s3:ListBucket"]
    resources = [local.site_bucket_arn]
  }

  statement {
    effect    = "Allow"
    actions   = ["s3:PutObject", "s3:DeleteObject"]
    resources = ["${local.site_bucket_arn}/*"]
  }

  statement {
    effect    = "Allow"
    actions   = ["cloudfront:CreateInvalidation"]
    resources = [local.site_distribution_arn]
  }
}

resource "aws_iam_role_policy" "deploy_permissions" {
  name   = "deploy-site"
  role   = aws_iam_role.github_deploy.name
  policy = data.aws_iam_policy_document.deploy_permissions.json
}

# Moved here from prod, so the apply role never needs to change permissions.
# This block can be removed once it has been applied.
import {
  to = aws_iam_role_policy.deploy_permissions
  id = "portfolio-github-deploy:deploy-site"
}
