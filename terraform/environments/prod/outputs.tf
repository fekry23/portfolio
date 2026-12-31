output "site_url" {
  description = "Public address of the website"
  value       = module.static_site.site_url
}

output "name_servers" {
  description = "Nameservers for the Route53 zone"
  value       = aws_route53_zone.main.name_servers
}
