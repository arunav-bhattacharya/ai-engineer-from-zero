# helper/gcp_setup.sh: one-time Google Cloud setup for the helper on Cloud Run.
# Run from the repo root: zsh helper/gcp_setup.sh (it asks for each key with hidden input; no key is needed for the course)
# First: brew install --cask gcloud-cli, then gcloud init (pick a project that has billing turned on).
# If you did the optional Google Cloud steps in w10d9, the "already there" lines are expected.
set -uo pipefail
PROJECT=$(gcloud config get-value project)
REGION=us-central1
SA=bill-pay-helper@$PROJECT.iam.gserviceaccount.com
SECRETS=(anthropic-api-key openai-api-key helper-demo-key)

gcloud services enable run.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com
gcloud artifacts repositories create bots --repository-format=docker --location="$REGION" \
  || echo "  repository bots: already there"
gcloud auth configure-docker "$REGION-docker.pkg.dev" --quiet       # lets docker push to Artifact Registry

# Each value goes from hidden input (or from the variable that you exported in this shell) straight into
# Secret Manager: no file, no shell history, nothing on the screen. Press Enter to skip a secret that you do not use.
typeset -A VARS=(anthropic-api-key ANTHROPIC_API_KEY openai-api-key OPENAI_API_KEY helper-demo-key HELPER_DEMO_KEY)
for name in $SECRETS; do
  val=${(P)VARS[$name]:-}
  if [[ -z $val ]]; then read -rs "val?  $name (${VARS[$name]}, hidden, Enter to skip): "; echo; fi
  if [[ -z $val ]]; then echo "  secret $name: skipped"; continue; fi
  printf '%s' "$val" | gcloud secrets create "$name" --data-file=- > /dev/null \
    && echo "  secret $name: stored" || echo "  secret $name: already there"
  unset val
done

# The service runs as its own account, which may read these three secrets and nothing else.
gcloud iam service-accounts create bill-pay-helper --display-name="Bill-pay helper on Cloud Run" \
  || echo "  service account: already there"
for name in $SECRETS; do
  gcloud secrets add-iam-policy-binding "$name" --member="serviceAccount:$SA" \
    --role=roles/secretmanager.secretAccessor --quiet > /dev/null && echo "  $SA can read $name"
done
