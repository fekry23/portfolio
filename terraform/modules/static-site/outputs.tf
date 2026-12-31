output "site_url" {
  description = "Public address of the website"
  value       = "https://${var.domain_names[0]}"
}

output "distribution_domain_name" {
  description = "CloudFront address that DNS records point to"
  value       = aws_cloudfront_distribution.site.domain_name
}

output "distribution_zone_id" {
  description = "CloudFront zone ID that DNS alias records need"
  value       = aws_cloudfront_distribution.site.hosted_zone_id
}
