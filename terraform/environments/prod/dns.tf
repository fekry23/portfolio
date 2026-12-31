# A new zone gets different nameservers, which would take the site offline
resource "aws_route53_zone" "main" {
  name = "fekrysaharudins.com"

  lifecycle {
    prevent_destroy = true
  }
}