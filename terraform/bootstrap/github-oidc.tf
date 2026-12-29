resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]
}

data "aws_iam_policy_document" "github_trust" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    # Only the main branch of this repo. The numbers are GitHub's permanent IDs.
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:fekry23@73611267/portfolio@1514663020:ref:refs/heads/main"]
    }
  }
}

resource "aws_iam_role" "github_deploy" {
  name               = "portfolio-github-deploy"
  description        = "Lets GitHub Actions deploy the portfolio from the main branch"
  assume_role_policy = data.aws_iam_policy_document.github_trust.json
}

output "github_deploy_role_arn" {
  description = "Role that the GitHub Actions workflow signs in to"
  value       = aws_iam_role.github_deploy.arn
}
