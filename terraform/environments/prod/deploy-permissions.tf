data "aws_iam_policy_document" "deploy_permissions" {
  statement {
    effect    = "Allow"
    actions   = ["s3:ListBucket"]
    resources = [module.static_site.bucket_arn]
  }

  statement {
    effect    = "Allow"
    actions   = ["s3:PutObject", "s3:DeleteObject"]
    resources = ["${module.static_site.bucket_arn}/*"]
  }

  statement {
    effect    = "Allow"
    actions   = ["cloudfront:CreateInvalidation"]
    resources = [module.static_site.distribution_arn]
  }
}

resource "aws_iam_role_policy" "deploy_permissions" {
  name   = "deploy-site"
  role   = "portfolio-github-deploy"
  policy = data.aws_iam_policy_document.deploy_permissions.json
}
