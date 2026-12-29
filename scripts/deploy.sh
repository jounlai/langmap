#!/usr/bin/env bash
#
# Deploy LangMap on the production server: fast-forward the checkout to
# origin/main. Nothing else — the site is static and every generated file
# (.br, fonts, SEO data) is committed, so the pull alone is the deploy.
#
# Usage (as the deploy user; ubuntu has a NOPASSWD sudoers rule for exactly
# this invocation, see /etc/sudoers.d/langmap-deploy):
#   sudo -u deploy -H /srv/www/langmap.heuron.com/scripts/deploy.sh
#
# Safety:
#   - fast-forward only. If the server's history has diverged from origin
#     (e.g. after a history rewrite), stop and change nothing.
#   - refuses to run with local modifications to tracked files.
#   - never runs `git clean`: untracked files that live only on the server
#     (basemap_key.js, marketing/) must survive. They are checked afterwards.
#
set -euo pipefail

REPO=/srv/www/langmap.heuron.com
cd "$REPO"

before=$(git rev-parse --short HEAD)

if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "ABORT: tracked files are modified on the server:" >&2
  git status --short --untracked-files=no >&2
  exit 2
fi

git fetch --quiet origin main

if ! git merge-base --is-ancestor HEAD origin/main; then
  echo "ABORT: server HEAD $before is not an ancestor of origin/main — histories diverged." >&2
  echo "Nothing was changed. Inspect with: git log --oneline origin/main..HEAD" >&2
  exit 3
fi

if [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ]; then
  echo "Already up to date at $before."
else
  git merge --ff-only --quiet origin/main
  after=$(git rev-parse --short HEAD)
  echo "Deployed $before -> $after ($(git rev-list --count "$before..$after") commit(s))."
  git log --oneline "$before..$after" | head -20
fi

missing=0
for f in basemap_key.js; do
  if [ ! -e "$f" ]; then
    echo "WARNING: $f is missing (server-only file, not in git) — map tiles will be watermarked." >&2
    missing=1
  fi
done
echo "HEAD $(git rev-parse --short HEAD)"
exit $missing
