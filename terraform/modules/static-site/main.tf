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
