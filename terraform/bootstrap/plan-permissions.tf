# Only what terraform plan reads. Pull request code isn't reviewed yet, and its logs are public.
data "aws_iam_policy_document" "plan_permissions" {
  statement {
    sid       = "ReadState"
    effect    = "Allow"
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.terraform_state.arn}/*/terraform.tfstate"]
  }

  # Bucket settings only, not the files inside
  statement {
    sid    = "ReadBucketSettings"
    effect = "Allow"
    actions = [
      "s3:GetAccelerateConfiguration",
      "s3:GetBucket*",
      "s3:GetEncryptionConfiguration",
      "s3:GetLifecycleConfiguration",
      "s3:GetReplicationConfiguration",
      "s3:ListBucket",
      "s3:ListTagsForResource",
    ]
    resources = [
      aws_s3_bucket.terraform_state.arn,
      "arn:aws:s3:::fekry-portfolio-site",
    ]
  }

  # CloudFront can't limit its List actions to one distribution
  statement {
    sid       = "ReadCloudFront"
    effect    = "Allow"
    actions   = ["cloudfront:DescribeFunction", "cloudfront:Get*", "cloudfront:List*"]
    resources = ["*"]
  }

  statement {
    sid     = "ReadGitHubRoles"
    effect  = "Allow"
    actions = ["iam:Get*", "iam:List*"]
    resources = [
      aws_iam_openid_connect_provider.github.arn,
      aws_iam_role.github_deploy.arn,
      aws_iam_role.github_plan.arn,
      aws_iam_role.github_apply.arn,
    ]
  }

  statement {
    sid       = "ReadRoute53"
    effect    = "Allow"
    actions   = ["route53:Get*", "route53:List*"]
    resources = ["arn:aws:route53:::hostedzone/*"]
  }

  statement {
    sid       = "ReadACM"
    effect    = "Allow"
    actions   = ["acm:DescribeCertificate", "acm:ListTagsForCertificate"]
    resources = ["arn:aws:acm:us-east-1:*:certificate/*"]
  }
}

resource "aws_iam_role_policy" "plan_permissions" {
  name   = "terraform-plan"
  role   = aws_iam_role.github_plan.name
  policy = data.aws_iam_policy_document.plan_permissions.json
}
