variable "resource_group_name" {
  description = "Resource group for the deployment"
  type        = string
  default     = "rg-shopquick-prod"
}

variable "location" {
  description = "Azure region"
  type        = string
  default     = "eastus"
}

variable "postgres_server_name" {
  description = "Azure PostgreSQL flexible server name"
  type        = string
  default     = "shopquick-psql-prod"
}

variable "db_admin_username" {
  description = "Database admin username"
  type        = string
  default     = "pgadmin"
}

variable "db_admin_password" {
  description = "Database admin password"
  type        = string
  sensitive   = true
}

variable "acr_name" {
  description = "Azure Container Registry name"
  type        = string
  default     = "shopquickacrprod"
}
