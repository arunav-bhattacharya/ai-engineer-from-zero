# helper/deploy.sh: build the image on your Mac for Cloud Run, push it, deploy it, then smoke test it.
# Run from the repo root: zsh helper/deploy.sh      (once before: zsh helper/gcp_setup.sh)
# Week 10 Lesson 9's deploy.yml automates these same steps in CI.
set -euo pipefail
PROJECT=$(gcloud config get-value project)
REGION=us-central1
IMAGE=$REGION-docker.pkg.dev/$PROJECT/bots/bill-pay-helper:$(git rev-parse --short HEAD)

# Cloud Run runs linux/amd64 images only. Your M2 builds arm64 by default, so ask for amd64 (it runs under
# Rosetta, a little slower). The OpenAI key reaches the index step as a build secret, never as a layer.
docker buildx build --pull --platform linux/amd64 -f helper/Dockerfile \
  --secret id=openai,env=OPENAI_API_KEY -t "$IMAGE" --push .

# One instance at most: the in-memory rate limit then covers every visitor, and the bill has a ceiling.
gcloud run deploy bill-pay-helper --image "$IMAGE" --region "$REGION" \
  --service-account "bill-pay-helper@$PROJECT.iam.gserviceaccount.com" \
  --allow-unauthenticated --max-instances 1 --memory 1Gi \
  --set-secrets ANTHROPIC_API_KEY=anthropic-api-key:latest,OPENAI_API_KEY=openai-api-key:latest,HELPER_DEMO_KEY=helper-demo-key:latest

URL=$(gcloud run services describe bill-pay-helper --region "$REGION" --format='value(status.url)')
echo "Live at $URL"
HELPER_DEMO_KEY=$(security find-generic-password -a "$USER" -s helper-demo-key -w) \
  uv run python helper/smoke.py "$URL"
