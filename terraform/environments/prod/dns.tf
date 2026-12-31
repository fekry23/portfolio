locals {
  domain_names = ["fekrysaharudins.com", "www.fekrysaharudins.com"]
}

# A new zone gets different nameservers, which would take the site offline
resource "aws_route53_zone" "main" {
  name = local.domain_names[0]

  lifecycle {
    prevent_destroy = true
  }
}

# Points both names to CloudFront
resource "aws_route53_record" "site" {
  for_each = toset(local.domain_names)

  zone_id = aws_route53_zone.main.zone_id
  name    = each.value
  type    = "A"

  alias {
    name                   = module.static_site.distribution_domain_name
    zone_id                = module.static_site.distribution_zone_id
    evaluate_target_health = false
  }
}
