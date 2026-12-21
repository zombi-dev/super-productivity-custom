#!/usr/bin/env bash
# Installed as a user service. Only GitHub Actions can update the review branch.
set -euo pipefail

state=${STATE_DIRECTORY:?}/last-dispatched
upstream=https://github.com/super-productivity/super-productivity.git
tip=$(git -c credential.helper= ls-remote --exit-code --refs "$upstream" refs/heads/master | cut -f1)
[[ $tip =~ ^[0-9a-f]{40}$ ]] || exit 1
if [[ -f $state && $(<"$state") == "$tip" ]]; then
  exit 0
fi

# The workflow fetches the latest upstream head itself. A failed dispatch
# leaves the last successful revision intact, so the next tick retries.
gh workflow run upstream-sync.yml --repo zombi-dev/super-productivity-custom --ref master
printf '%s\n' "$tip" > "$state.tmp"
mv "$state.tmp" "$state"
echo "Requested upstream review for $tip"
