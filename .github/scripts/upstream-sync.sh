#!/usr/bin/env bash
# GitHub-hosted runner. Only the dedicated review branch is writable here.
set -euo pipefail

repo=${GITHUB_REPOSITORY:?}
upstream=super-productivity/super-productivity
branch=sync/upstream
ref=refs/heads/$branch
bot='41898282+github-actions[bot]@users.noreply.github.com'

report() {
  echo "$*" | tee -a "${GITHUB_STEP_SUMMARY:-/dev/null}"
}

cd "$(mktemp -d)"
git init -q
git config user.name 'github-actions[bot]'
git config user.email "$bot"
git config "credential.https://github.com/$repo.git.helper" '!gh auth git-credential'
git remote add origin "https://github.com/$repo.git"
git remote add upstream "https://github.com/$upstream.git"
git remote set-url --push upstream DISABLED

# Include closed PRs so a dismissed update stays dismissed until upstream moves.
pr=$(gh api --method GET "repos/$repo/pulls" -f head="${repo%/*}:$branch" -f base=master \
  -f state=all -f sort=created -f direction=desc -F per_page=1)
state=$(jq -r '.[0].state // empty' <<<"$pr")
last=$(jq -r '.[0].head.sha // empty' <<<"$pr")
if [[ -n $last ]]; then
  # Every generated proposal has upstream as a direct parent, even on conflict.
  # Avoid fetching the whole history again on an unchanged hourly check.
  observed=$(git ls-remote --exit-code --refs upstream refs/heads/master | cut -f1)
  if gh api "repos/$repo/git/commits/$last" |
    jq -e --arg tip "$observed" 'any(.parents[]; .sha == $tip)' >/dev/null; then
    report "Upstream ${observed:0:10} already proposed in $(jq -r '.[0].html_url' <<<"$pr") ($state)."
    exit 0
  fi
fi

# Ancestry survives clock skew, fork-only commits and merge commits.
git fetch -q --no-tags --filter=blob:none origin refs/heads/master
base=$(git rev-parse FETCH_HEAD)
git fetch -q --no-tags upstream refs/heads/master
tip=$(git rev-parse FETCH_HEAD)
if git merge-base --is-ancestor "$tip" "$base"; then
  report "Already current. Fork ${base:0:10} contains upstream ${tip:0:10}."
  exit 0
fi
if ! git merge-base "$tip" "$base" >/dev/null; then
  echo '::error::Upstream and the fork have no common history.'
  exit 1
fi

previous=$(git ls-remote --heads origin "$ref" | cut -f1)
if [[ -n $previous ]]; then
  git fetch -q --no-tags origin "$ref"
  previous=$(git rev-parse FETCH_HEAD)
fi
if [[ $state == closed ]]; then
  if [[ $previous != "$last" ]]; then
    number=$(jq -r '.[0].number' <<<"$pr")
    git fetch -q --no-tags origin "refs/pull/$number/head"
    last=$(git rev-parse FETCH_HEAD)
  fi
  if git merge-base --is-ancestor "$tip" "$last"; then
    report "Upstream ${tip:0:10} was already proposed in the last closed PR."
    exit 0
  fi
fi

if [[ -n $previous ]] && git merge-base --is-ancestor "$tip" "$previous"; then
  # A failed PR creation can be retried without rewriting its branch.
  report "The review branch already contains upstream ${tip:0:10}."
else
  if [[ -n $previous ]] && ! git merge-base --is-ancestor "$previous" "$base" &&
    [[ $(git show -s --format='%ce %s' "$previous") != "$bot Sync Super Productivity upstream "* ]]; then
    echo "::error::Preserving manual work on $branch. Finish the current review first."
    exit 1
  fi

  # Build a merge without executing upstream code. For conflicts, expose the
  # upstream side in the PR so a reviewer can resolve it against master.
  parents=(-p "$tip")
  if result=$(git merge-tree --write-tree "$base" "$tip"); then
    git read-tree "$result"
    parents=(-p "$base" -p "$tip")
  else
    status=$?
    [[ $status == 1 ]] || exit "$status"
    git read-tree "$tip"
    report "There are merge conflicts. Resolve them on $branch before merging."
  fi
  # Do not import upstream automation or require a separate workflow-write token.
  git restore --staged --source="$base" -- .github/workflows
  head=$(git commit-tree "$(git write-tree)" "${parents[@]}" -m "Sync Super Productivity upstream $tip")
  git push --force-with-lease="$ref:$previous" origin "$head:$ref"
  report "Proposed [upstream ${tip:0:10}](https://github.com/$upstream/commit/$tip) against ${base:0:10}."
fi

if [[ $state == open ]]; then
  report "Review $(jq -r '.[0].html_url' <<<"$pr")"
else
  url=$(gh pr create --repo "$repo" --base master --head "$branch" \
    --title 'Sync Super Productivity from upstream' --body "$(cat <<'BODY'
Review the latest changes from [Super Productivity](https://github.com/super-productivity/super-productivity/commits/master/). The branch follows upstream until you start committing your own resolutions. The fork keeps its own GitHub Actions workflows.

- Resolve any conflicts on this branch and review changes to the custom timers and assistant access.
- Test the app and sync with disposable profiles before approving the update.
- Choose **Create a merge commit** to preserve upstream history.

This PR does not merge automatically or update installed apps.
BODY
)")
  report "Created $url"
fi
