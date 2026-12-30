output "site_url" {
  description = "Public address of the website"
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}
