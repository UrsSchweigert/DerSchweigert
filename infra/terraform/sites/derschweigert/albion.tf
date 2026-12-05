# /albion: a private, signed-in-only app. Its buckets, API and sign-in live in
# its own stack; this only routes the path to them. Nothing here is secret.
data "terraform_remote_state" "albion" {
  backend = "s3"
  config = {
    bucket = "derschweigert-terraform-state"
    key    = "albion/prod/terraform.tfstate"
    region = "eu-central-1"
  }
}

locals {
  albion = data.terraform_remote_state.albion.outputs

  # AWS managed policies.
  cache_optimized     = "658327ea-f89d-4fab-a63d-7e88639e58f6"
  cache_disabled      = "4135ea2d-6df8-44a3-9df3-4b5a84be39ad"
  all_viewer_but_host = "b689b0a8-53d0-40ab-baf2-68738e2966ac"

  albion_origins = [
    {
      origin_id                = "albion-app"
      domain_name              = local.albion.app_bucket_domain_name
      origin_access_control_id = local.albion.app_origin_access_control_id
    },
    {
      origin_id                = "albion-api"
      domain_name              = local.albion.api_domain_name
      origin_access_control_id = local.albion.api_origin_access_control_id
      https_only               = true
    },
  ]

  # Everything but the sign-in routes goes through the session check.
  albion_api = {
    origin_id                  = "albion-api"
    cache_policy_id            = local.cache_disabled
    origin_request_policy_id   = local.all_viewer_but_host
    response_headers_policy_id = local.albion.response_headers_policy_id
    writable                   = true
    compress                   = false # compression would weaken the save's ETag
  }
  albion_app = {
    origin_id                  = "albion-app"
    cache_policy_id            = local.cache_optimized
    response_headers_policy_id = local.albion.response_headers_policy_id
    function_arn               = local.albion.gate_function_arn
  }
  albion_behaviors = [
    merge(local.albion_api, { path_pattern = "/albion/auth/*", function_arn = null }),
    merge(local.albion_api, { path_pattern = "/albion/api/*", function_arn = local.albion.gate_function_arn }),
    merge(local.albion_app, { path_pattern = "/albion/*" }),
    merge(local.albion_app, { path_pattern = "/albion" }),
  ]
}
