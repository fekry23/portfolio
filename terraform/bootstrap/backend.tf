# First-time setup: this bucket is created by main.tf, so on a new account
# comment out this block, run init and apply, then restore the block and run
# `terraform init -migrate-state`.
terraform {
  backend "s3" {
    bucket       = "fekry-portfolio-tfstate"
    key          = "bootstrap/terraform.tfstate"
    region       = "ap-south-1"
    use_lockfile = true
  }
}
