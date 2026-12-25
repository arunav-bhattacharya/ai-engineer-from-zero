# w13/old_key.sh: a key in a Dockerfile, then the same file without it. No model, no cost.
printf 'FROM python:3.13.17-slim\nENV ANTHROPIC_API_KEY=sk-ant-EXAMPLE-NOT-A-REAL-KEY\n' | docker build -q -t old-key:demo -
printf 'FROM python:3.13.17-slim\n' | docker build -q -t no-key:demo -
echo "old image: $(docker run --rm old-key:demo printenv ANTHROPIC_API_KEY)"
echo "new image: $(docker run --rm no-key:demo printenv ANTHROPIC_API_KEY || echo no key)"
docker history --no-trunc --format '{{.CreatedBy}}' old-key:demo | grep API_KEY
