resource "aws_s3_bucket" "site" {
  bucket = var.bucket_name
}

# Visitors will go through CloudFront, never straight to the bucket
resource "aws_s3_bucket_public_access_block" "site" {
  bucket = aws_s3_bucket.site.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# Create an Origin Access Control for the S3 bucket
resource "aws_cloudfront_origin_access_control" "site" {
  name        = "${var.bucket_name}-oac"
  description = "Origin Access Control for ${var.bucket_name}"

  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

data "aws_cloudfront_cache_policy" "optimized" {
  name = "Managed-CachingOptimized"
}

resource "aws_cloudfront_function" "www_redirect" {
  name    = "${var.bucket_name}-www-redirect"
  comment = "Sends www to the main domain"
  runtime = "cloudfront-js-2.0"
  code    = file("${path.module}/www-redirect.js")
}

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  aliases             = var.domain_names
  default_root_object = "index.html"
  price_class         = "PriceClass_200" # leaves out the most expensive regions, keeps Asia

  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = "s3-site"
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  default_cache_behavior {
    target_origin_id       = "s3-site"
    viewer_protocol_policy = "redirect-to-https"
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]
    cache_policy_id        = data.aws_cloudfront_cache_policy.optimized.id
    compress               = true

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.www_redirect.arn
    }
  }

  # S3 answers 403 for a missing file, because CloudFront isn't allowed to list the bucket
  custom_error_response {
    error_code         = 403
    response_code      = 404
    response_page_path = "/404/index.html"
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn      = var.certificate_arn
    ssl_support_method       = "sni-only" # the other option costs about $600 a month
    minimum_protocol_version = "TLSv1.2_2025"
  }
}

# Only this distribution may read the files, not other people's CloudFront
data "aws_iam_policy_document" "cloudfront_read" {
  statement {
    effect    = "Allow"
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.site.arn}/*"]

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.site.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "site" {
  bucket = aws_s3_bucket.site.id
  policy = data.aws_iam_policy_document.cloudfront_read.json
}
