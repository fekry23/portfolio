# This resource allows GitHub Actions to authenticate with AWS using OpenID Connect (OIDC).
resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]
}

# This policy allows GitHub Actions to deploy the portfolio from the main branch.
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

# This policy allows GitHub Actions to run terraform plan on pull requests.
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

    # Only pull requests in this repo. The numbers are GitHub's permanent IDs.
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:fekry23@73611267/portfolio@1514663020:pull_request"]
    }
  }
}

# This role allows GitHub Actions to deploy the portfolio from the main branch.
resource "aws_iam_role" "github_deploy" {
  name               = "portfolio-github-deploy"
  description        = "Lets GitHub Actions deploy the portfolio from the main branch"
  assume_role_policy = data.aws_iam_policy_document.github_trust.json
}

# This role allows GitHub Actions to run terraform plan on pull requests.
resource "aws_iam_role" "github_plan" {
  name               = "portfolio-github-plan"
  description        = "Lets GitHub Actions run terraform plan on pull requests"
  assume_role_policy = data.aws_iam_policy_document.github_plan_trust.json
}

resource "aws_iam_role_policy_attachment" "github_plan_read_only" {
  role       = aws_iam_role.github_plan.name
  policy_arn = "arn:aws:iam::aws:policy/ReadOnlyAccess"
}
