#!/usr/bin/env bash
# factory-508: Developer Certificate of Origin (DCO) sign-off check.
#
# Usage: dco-check.sh <revision-range>      e.g. dco-check.sh "$BASE..$HEAD"
#
# Every non-merge commit in the range must carry a trailer
#   Signed-off-by: Full Name <email>
# whose email matches the commit author's email (case-insensitive), which is
# what `git commit -s` produces. Commits authored by GitHub bot accounts
# (…[bot]@users.noreply.github.com) are exempt. Exits 1 and lists the
# offending commits if any commit fails. See CONTRIBUTING.md.
set -euo pipefail

range="${1:?usage: dco-check.sh <revision-range>}"
failed=0
checked=0

while IFS= read -r sha; do
  [ -n "$sha" ] || continue
  author_email="$(git log -1 --format='%ae' "$sha")"
  subject="$(git log -1 --format='%s' "$sha")"
  case "$author_email" in
    *"[bot]@users.noreply.github.com")
      echo "skip  ${sha:0:10} (bot author $author_email)"
      continue
      ;;
  esac
  checked=$((checked + 1))
  signoffs="$(git log -1 --format='%(trailers:key=Signed-off-by,valueonly)' "$sha")"
  want="$(printf '%s' "$author_email" | tr '[:upper:]' '[:lower:]')"
  ok=0
  while IFS= read -r line; do
    email="$(printf '%s' "$line" | sed -n 's/.*<\([^>]*\)>.*/\1/p' | tr '[:upper:]' '[:lower:]')"
    if [ -n "$email" ] && [ "$email" = "$want" ]; then ok=1; break; fi
  done <<< "$signoffs"
  if [ "$ok" = 1 ]; then
    echo "ok    ${sha:0:10} $subject"
  else
    echo "FAIL  ${sha:0:10} $subject (author <$author_email>; no matching Signed-off-by)"
    failed=$((failed + 1))
  fi
done < <(git rev-list --no-merges --reverse "$range")

echo "dco-check: $checked commit(s) checked, $failed without a matching sign-off"
if [ "$failed" -gt 0 ]; then
  cat >&2 <<'MSG'
dco-check: every commit must be signed off under the Developer Certificate of
Origin (https://developercertificate.org). Sign off with `git commit -s`. To fix
existing commits on your branch:
    git rebase --signoff <base-branch>
    git push --force-with-lease
The Signed-off-by email must match the commit author email. See CONTRIBUTING.md.
MSG
  exit 1
fi
