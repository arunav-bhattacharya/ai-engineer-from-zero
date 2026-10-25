# w10d9: CI/CD with eval gates and deploy (research notes, read 25 Oct 2026)

## Current GitHub Actions versions

### Takeaway
Latest tags (from `git ls-remote --tags`, 25 Oct 2026): actions/checkout v7.0.1, actions/setup-python v7.1.0, actions/upload-artifact v7.0.2, actions/download-artifact v8.0.2, docker/build-push-action v7.4.0, docker/login-action v4.7.0, docker/metadata-action v6.2.0, docker/setup-buildx-action v4.4.1, google-github-actions/auth v3.0.0, google-github-actions/setup-gcloud v3.0.1, google-github-actions/deploy-cloudrun v3.0.1, dorny/paths-filter v4.0.3, aws-actions/configure-aws-credentials v6.3.0, aws-actions/amazon-ecr-login v2.1.7, amazon-ecs-render-task-definition v1.9.1, amazon-ecs-deploy-task-definition v2.6.4, rhysd/actionlint v1.7.12. Major tags v7/v7/v7/v8/v7/v4/v6/v3/v3/v4/v6 exist.

### Cited Findings
- GitHub's own GHCR publishing example still shows `actions/checkout@v6` and recommends pinning third-party actions to a commit SHA — [Publishing a package with GitHub Actions](https://docs.github.com/en/packages/managing-github-packages-using-github-actions-workflows/publishing-and-installing-a-package-with-github-actions)
- GHCR with GITHUB_TOKEN needs `packages: write`; a package created by a workflow with GITHUB_TOKEN "inherits the visibility and permissions model of the repository" — same page.
- docker/login-action README: GHCR login with `${{ secrets.GITHUB_TOKEN }}`; Artifact Registry login with `google-github-actions/auth@v3` + `token_format: access_token`, username `oauth2accesstoken` — [docker/login-action](https://github.com/docker/login-action)
- docker/metadata-action lowercases image names automatically — [docker/metadata-action](https://github.com/docker/metadata-action)
- dorny/paths-filter v4: job-level example with `outputs` and `pull-requests: read` — [dorny/paths-filter](https://github.com/dorny/paths-filter)
- Required checks: a workflow skipped by path filtering leaves checks "Pending" and blocks merging; a job skipped by a job-level `if` "reports Success" — [Troubleshooting required status checks](https://docs.github.com/en/enterprise-server@3.19/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/troubleshooting-required-status-checks)
- Secrets: "secrets are not passed to the runner when a workflow is triggered from a forked repository" (GITHUB_TOKEN excepted); "Secrets cannot be directly referenced in `if:` conditionals"; not passed automatically to reusable workflows — [Using secrets in GitHub Actions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)
- Validated by running: actionlint 1.7.12 (+ shellcheck) passes both workflow files; hadolint passes the Dockerfile.

## Google Cloud: auth, registry, deploy, rollback

### Cited Findings
- auth README: "Workload Identity Federation is recommended over Service Account Keys"; direct WIF is preferred, but "To generate OAuth 2.0 access tokens ... you must provide a service account email" (WIF through a service account); needs `id-token: write` — [google-github-actions/auth](https://github.com/google-github-actions/auth)
- deploy-cloudrun inputs: `service, image, region, env_vars, secrets (KEY=secret:latest), tag, no_traffic, flags, revision_traffic, tag_traffic`; output `url` is the tag URL when `tag` is set (source: output-parser.ts) — [google-github-actions/deploy-cloudrun](https://github.com/google-github-actions/deploy-cloudrun)
- Cloud Run deploys Artifact Registry images, or "public images from Docker Hub or GitHub Container Registry"; private GHCR images need an Artifact Registry remote repository; Google recommends remote repos "For higher availability"; tags resolve to a digest — [Deploying container images](https://docs.cloud.google.com/run/docs/deploying)
- `gcloud run deploy --no-traffic --tag`, tag URL `https://green---myservice-abcdef.a.run.app`, `update-traffic --to-revisions REV=PCT`, `--to-latest`; rollbacks route immediately "without re-running deployment health checks"; splits persist until `--to-latest` — [Rollouts, rollbacks and traffic migration](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration)
- `gcloud run deploy --port`: "Container port to receive requests at. Also sets the $PORT environment variable." (gcloud 570.0.0 help)

## Evals in CI, cost and model pinning

### Cited Findings
- "Since CI tests are run frequently, the cost of each test has to be carefully considered"; "Favor assertions or other deterministic checks over LLM-as-judge evaluators" — [Hamel Husain and Shreya Shankar, evals FAQ](https://hamel.dev/blog/posts/evals-faq/how-are-evaluations-used-differently-in-cicd-vs-monitoring-production.html)
- Promptfoo CI guide: run on `pull_request` paths for prompt files, fail on a pass-rate threshold, cache to cut cost — [Promptfoo CI/CD](https://www.promptfoo.dev/docs/integrations/ci-cd/)
- Claude workspaces: "Spend limits: Cap monthly spending for a workspace"; cannot set on the Default Workspace; API keys can be scoped to one workspace; docs suggest separate dev/staging/prod workspaces — [Workspaces](https://platform.claude.com/docs/en/build-with-claude/workspaces)
- Model IDs: "For the 4.6 generation and later, the dateless ID is the canonical model ID ... It maps to a single, fixed model snapshot"; older models have aliases that move; "infrastructure updates produce minor differences in observable behavior even when the model ID and weights have not changed" — [Model IDs and versions](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions)
- OpenAI models page names GPT-6 Astra as flagship and GPT-6 Luna as cheapest, but says nothing about snapshots — [OpenAI models](https://developers.openai.com/api/docs/models). (Conflicts with the brief's "gpt-6.1-sol is stronger"; lesson avoids naming OpenAI's strongest model.)
- Practitioner posts on shadow/canary for LLM releases exist (e.g. tianpan.co, featbit) but are not primary sources; the lesson uses Cloud Run's traffic split docs instead.

## AWS alternative (verified only)

### Cited Findings
- configure-aws-credentials README: "Quick Start (OIDC, recommended)", needs `id-token: write` — [aws-actions/configure-aws-credentials](https://github.com/aws-actions/configure-aws-credentials)
- GitHub's ECS guide uses amazon-ecr-login, amazon-ecs-render-task-definition (task-definition, container-name, image), amazon-ecs-deploy-task-definition (task-definition, service, cluster, wait-for-service-stability) — [Deploying to Amazon ECS](https://docs.github.com/en/actions/how-tos/deploy/deploy-to-third-party-platforms/amazon-elastic-container-service)
- ECS task definition `secrets: [{name, valueFrom: <Secrets Manager ARN>}]`; values injected at container start; rotation needs a new deployment; Fargate platform 1.3.0+ — [ECS secrets via Secrets Manager](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html)
- Deployment circuit breaker with rollback returns to the last COMPLETED deployment; rolling update controller only — [ECS deployment circuit breaker](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html)

### Gaps
- Not verified: whether `--no-traffic` works on the very first deploy of a new service (lesson says to create the service once by hand).
- Docker daemon not available here, so the image was not built; Cloud Run/GHCR steps not run end to end.
