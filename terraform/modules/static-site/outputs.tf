output "site_url" {
  description = "Public address of the website"
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}

output "bucket_arn" {
  description = "ARN of the S3 bucket"
  value       = aws_s3_bucket.site.arn
}

output "distribution_arn" {
  description = "ARN of the CloudFront distribution"
  value       = aws_cloudfront_distribution.site.arn
}
