#!/usr/bin/env bash
#
# Deploy LangMap to production from the dev machine.
#
#   bash tools/deploy_prod.sh
#
# 1. Checks that local main is clean and pushed (the server pulls origin/main,
#    so anything not pushed would not be deployed).
# 2. Runs scripts/deploy.sh on the server as the deploy user over SSH
#    (fast-forward only; never git clean).
# 3. Confirms the server HEAD equals local HEAD.
#
# Needs: SSH access as ubuntu@langmap.heuron.com, and the sudoers rule
#   ubuntu ALL=(deploy) NOPASSWD: /srv/www/langmap.heuron.com/scripts/deploy.sh
# in /etc/sudoers.d/langmap-deploy on the server.
#
set -euo pipefail

HOST=${LANGMAP_DEPLOY_HOST:-ubuntu@langmap.heuron.com}
REMOTE_SCRIPT=/srv/www/langmap.heuron.com/scripts/deploy.sh

cd "$(git rev-parse --show-toplevel)"

branch=$(git rev-parse --abbrev-ref HEAD)
if [ "$branch" != "main" ]; then
  echo "ABORT: on branch $branch, not main." >&2; exit 1
fi
if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "note: uncommitted local changes exist; they are NOT deployed (the server pulls origin/main)." >&2
fi
git fetch --quiet origin main
local_head=$(git rev-parse HEAD)
if [ "$local_head" != "$(git rev-parse origin/main)" ]; then
  echo "ABORT: local main ($(git rev-parse --short HEAD)) is not what origin/main is ($(git rev-parse --short origin/main)). Push or pull first." >&2
  exit 1
fi

echo "Deploying $(git rev-parse --short HEAD) to $HOST ..."
ssh -o BatchMode=yes "$HOST" "sudo -n -u deploy -H $REMOTE_SCRIPT"

remote_head=$(ssh -o BatchMode=yes "$HOST" "git -C /srv/www/langmap.heuron.com -c safe.directory=/srv/www/langmap.heuron.com rev-parse HEAD")
if [ "$remote_head" = "$local_head" ]; then
  echo "OK: server is at $(git rev-parse --short HEAD)."
else
  echo "MISMATCH: server at ${remote_head:0:9}, local at ${local_head:0:9}." >&2
  exit 1
fi
