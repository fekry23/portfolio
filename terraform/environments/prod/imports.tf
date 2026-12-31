# Made by the CloudFront console, because requesting the certificate from Terraform failed.
# These blocks can be removed once they have been applied.
import {
  to = aws_acm_certificate.site
  id = "arn:aws:acm:us-east-1:988436493136:certificate/354880f9-00cb-4ed6-b987-346a3d6700ec"
}

import {
  to = aws_route53_record.certificate["fekrysaharudins.com"]
  id = "Z07821201RLGB0RLDZJRV__fc3e765b2eceb6d4261c2353dbef54f6.fekrysaharudins.com_CNAME"
}

import {
  to = aws_route53_record.certificate["www.fekrysaharudins.com"]
  id = "Z07821201RLGB0RLDZJRV__b9db9dfc94ed242886dd6d617293d0be.www.fekrysaharudins.com_CNAME"
}
