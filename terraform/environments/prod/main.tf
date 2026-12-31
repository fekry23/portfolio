module "static_site" {
  source = "../../modules/static-site"

  bucket_name     = "fekry-portfolio-site"
  domain_names    = local.domain_names
  certificate_arn = aws_acm_certificate_validation.site.certificate_arn
}
