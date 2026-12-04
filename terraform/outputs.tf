output "cloud_run_service_url" {
  description = "Public HTTPS URL of the deployed Chess Mastery + AI Coach Cloud Run service."
  value       = google_cloud_run_v2_service.chess_coach.uri
}

output "artifact_registry_repository" {
  description = "Artifact Registry repository path for pushing container images."
  value       = "${var.region}-docker.pkg.dev/${var.project_id}/${google_artifact_registry_repository.chess_coach_repo.repository_id}"
}

output "gemini_api_key_secret_name" {
  description = "Resource name of the Secret Manager secret for the Gemini API key."
  value       = google_secret_manager_secret.gemini_api_key.name
}

output "cloud_run_service_account_email" {
  description = "Email of the least-privilege service account used by Cloud Run."
  value       = google_service_account.cloud_run_sa.email
}
