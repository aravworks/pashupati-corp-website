#!/usr/bin/env bash
set -euo pipefail

cd "$GCP_DEPLOY_PATH"

if [ ! -f .env ]; then
  echo "Missing .env file in $GCP_DEPLOY_PATH. Copy .env.example and configure required values first."
  exit 1
fi

git fetch origin main
git reset --hard origin/main

docker compose --env-file .env -f deploy/docker-compose.yml up -d --build --remove-orphans

for i in $(seq 1 20); do
  if curl -fsS http://127.0.0.1:3000/api/health; then
    echo ""
    echo "Health check passed."
    exit 0
  fi
  sleep 2
done

echo "Health check timed out."
docker compose --env-file .env -f deploy/docker-compose.yml logs --tail=50 web
exit 1
