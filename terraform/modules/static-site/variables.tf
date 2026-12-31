variable "bucket_name" {
  description = "Name of the S3 bucket that holds the website files"
  type        = string
}

variable "domain_names" {
  description = "Domain names the site answers to, main one first"
  type        = list(string)
}

variable "certificate_arn" {
  description = "ARN of the us-east-1 certificate that covers the domain names"
  type        = string
}
