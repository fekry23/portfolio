# CloudFront only accepts certificates from us-east-1
resource "aws_acm_certificate" "site" {
  region                    = "us-east-1"
  domain_name               = "fekrysaharudins.com"
  subject_alternative_names = ["www.fekrysaharudins.com"]
  validation_method         = "DNS"

  # Make the new certificate before removing the old one
  lifecycle {
    create_before_destroy = true
  }
}

# Proves to AWS that we control the domain
resource "aws_route53_record" "certificate" {
  for_each = {
    for option in aws_acm_certificate.site.domain_validation_options : option.domain_name => option
  }

  zone_id = aws_route53_zone.main.zone_id
  name    = each.value.resource_record_name
  type    = each.value.resource_record_type
  records = [each.value.resource_record_value]
  ttl     = 300
}

# Waits until AWS has issued the certificate
resource "aws_acm_certificate_validation" "site" {
  region                  = "us-east-1"
  certificate_arn         = aws_acm_certificate.site.arn
  validation_record_fqdns = [for record in aws_route53_record.certificate : record.fqdn]
}
