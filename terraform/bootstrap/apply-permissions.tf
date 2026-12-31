# What terraform apply may change in prod. Left out on purpose, so do these by hand:
# IAM, deleting the bucket, domain or distribution, and turning off the bucket's public access block.
data "aws_iam_policy_document" "apply_permissions" {
  # Apply reads everything that plan reads
  source_policy_documents = [data.aws_iam_policy_document.plan_permissions.json]

  statement {
    sid     = "WriteProdState"
    effect  = "Allow"
    actions = ["s3:PutObject"]
    resources = [
      "${aws_s3_bucket.terraform_state.arn}/prod/terraform.tfstate",
      "${aws_s3_bucket.terraform_state.arn}/prod/terraform.tfstate.tflock",
    ]
  }

  statement {
    sid       = "LockProdState"
    effect    = "Allow"
    actions   = ["s3:GetObject", "s3:DeleteObject"]
    resources = ["${aws_s3_bucket.terraform_state.arn}/prod/terraform.tfstate.tflock"]
  }

  statement {
    sid       = "UpdateBucketPolicy"
    effect    = "Allow"
    actions   = ["s3:PutBucketPolicy"]
    resources = [local.site_bucket_arn]
  }

  statement {
    sid    = "UpdateCloudFront"
    effect = "Allow"
    actions = [
      "cloudfront:DeleteFunction",
      "cloudfront:PublishFunction",
      "cloudfront:TagResource",
      "cloudfront:UpdateDistribution",
      "cloudfront:UpdateFunction",
    ]
    resources = [
      local.site_distribution_arn,
      "arn:aws:cloudfront::${data.aws_caller_identity.current.account_id}:function/fekry-portfolio-site-*",
    ]
  }

  # AWS can't limit this one to a name
  statement {
    sid       = "CreateFunction"
    effect    = "Allow"
    actions   = ["cloudfront:CreateFunction"]
    resources = ["*"]
  }

  statement {
    sid       = "UpdateDNSRecords"
    effect    = "Allow"
    actions   = ["route53:ChangeResourceRecordSets"]
    resources = ["arn:aws:route53:::hostedzone/Z07821201RLGB0RLDZJRV"]

    # Only the records that point to the site, not the ones that renew the certificate
    condition {
      test     = "ForAllValues:StringEquals"
      variable = "route53:ChangeResourceRecordSetsRecordTypes"
      values   = ["A"]
    }
  }

  statement {
    sid       = "WaitForDNSChange"
    effect    = "Allow"
    actions   = ["route53:GetChange"]
    resources = ["arn:aws:route53:::change/*"]
  }
}

resource "aws_iam_role_policy" "apply_permissions" {
  name   = "terraform-apply"
  role   = aws_iam_role.github_apply.name
  policy = data.aws_iam_policy_document.apply_permissions.json
}
