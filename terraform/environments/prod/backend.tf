terraform {
  backend "s3" {
    bucket       = "fekry-portfolio-tfstate"
    key          = "prod/terraform.tfstate"
    region       = "ap-south-1"
    use_lockfile = true
  }
}
