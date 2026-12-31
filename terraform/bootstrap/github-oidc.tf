# Lets GitHub Actions sign in to AWS without stored keys (OIDC)
resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]
}

# Who can sign in to the deploy role: only the main branch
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

# Who can sign in to the plan role: pull requests and the main branch
data "aws_iam_policy_document" "github_plan_trust" {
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

    # The numbers are GitHub's permanent IDs
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values = [
        "repo:fekry23@73611267/portfolio@1514663020:pull_request",
        "repo:fekry23@73611267/portfolio@1514663020:ref:refs/heads/main",
      ]
    }
  }
}

# Who can sign in to the apply role: only jobs that were approved in the production environment
data "aws_iam_policy_document" "github_apply_trust" {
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

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:fekry23@73611267/portfolio@1514663020:environment:production"]
    }
  }
}

resource "aws_iam_role" "github_deploy" {
  name               = "portfolio-github-deploy"
  description        = "Lets GitHub Actions deploy the portfolio from the main branch"
  assume_role_policy = data.aws_iam_policy_document.github_trust.json
}

resource "aws_iam_role" "github_plan" {
  name               = "portfolio-github-plan"
  description        = "Lets GitHub Actions run terraform plan"
  assume_role_policy = data.aws_iam_policy_document.github_plan_trust.json
}

resource "aws_iam_role" "github_apply" {
  name               = "portfolio-github-apply"
  description        = "Lets GitHub Actions run terraform apply for prod after approval"
  assume_role_policy = data.aws_iam_policy_document.github_apply_trust.json
}
