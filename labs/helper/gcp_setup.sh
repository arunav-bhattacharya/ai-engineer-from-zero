# helper/gcp_setup.sh: one-time Google Cloud setup for the helper on Cloud Run.
# Run from the repo root: zsh helper/gcp_setup.sh
# First: brew install --cask gcloud-cli, then gcloud init (pick a project that has billing turned on).
# If you did the optional Google Cloud steps in Week 10 Lesson 9, the "already there" lines are expected.
set -uo pipefail
PROJECT=$(gcloud config get-value project)
REGION=us-central1
SA=bill-pay-helper@$PROJECT.iam.gserviceaccount.com
SECRETS=(anthropic-api-key openai-api-key helper-demo-key)

gcloud services enable run.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com
gcloud artifacts repositories create bots --repository-format=docker --location="$REGION" \
  || echo "  repository bots: already there"
gcloud auth configure-docker "$REGION-docker.pkg.dev" --quiet       # lets docker push to Artifact Registry

# Each key goes straight from your Keychain into Secret Manager: no file, no shell history.
for name in $SECRETS; do
  security find-generic-password -a "$USER" -s "$name" -w | gcloud secrets create "$name" --data-file=- \
    || echo "  secret $name: already there, or not in your Keychain yet"
done

# The service runs as its own account, which may read these three secrets and nothing else.
gcloud iam service-accounts create bill-pay-helper --display-name="Bill-pay helper on Cloud Run" \
  || echo "  service account: already there"
for name in $SECRETS; do
  gcloud secrets add-iam-policy-binding "$name" --member="serviceAccount:$SA" \
    --role=roles/secretmanager.secretAccessor --quiet > /dev/null && echo "  $SA can read $name"
done
