variable "project_id" {
  description = "Google Cloud project ID where the Chess Coach service will be deployed."
  type        = string
}

variable "region" {
  description = "Google Cloud region for Cloud Run and Artifact Registry."
  type        = string
  default     = "us-central1"
}

variable "service_name" {
  description = "Cloud Run v2 service name."
  type        = string
  default     = "chess-coach-studio"
}

variable "artifact_registry_repo_id" {
  description = "Artifact Registry Docker repository ID."
  type        = string
  default     = "chess-coach-repo"
}

variable "gemini_api_key_secret_id" {
  description = "Secret Manager secret ID storing the Gemini API key."
  type        = string
  default     = "gemini-api-key"
}

variable "container_image" {
  description = "Fully qualified container image URI in Artifact Registry."
  type        = string
}

variable "min_instances" {
  description = "Minimum Cloud Run instances."
  type        = number
  default     = 0
}

variable "max_instances" {
  description = "Maximum Cloud Run instances."
  type        = number
  default     = 3
}

variable "otel_to_cloud" {
  description = "Enable OpenTelemetry export to Google Cloud Trace."
  type        = bool
  default     = true
}
