#!/usr/bin/env bash
# Turns the change Claude wrote into a pull request from the bot.
# Used by .github/workflows/claude-write.yml. Claude's work is treated as
# untrusted: it is checked here and never run.
set -euo pipefail

stop() {
  echo "$1" | tee "$RUNNER_TEMP/reason" >&2
  exit 1
}

# Takes one text field from Claude's answer, without mentions, links or HTML.
field() {
  jq -r --arg name "$1" --argjson max "$2" '
    .[$name] // "" | tostring
    | gsub("[\\[\\]<>`]"; "") | gsub("@"; "@​") | gsub("#"; "#​") | gsub("://"; ":​//")
    | if length > $max then .[0:$max] + "..." else . end' <<< "$RESULT"
}

[ -n "$RESULT" ] || stop "Claude did not give an answer, so no pull request was opened."

question=$(field question 2000)
if [ -n "$question" ] || [ ! -s "$PATCH" ]; then
  {
    echo "**Claude did not open a pull request.**"
    echo
    echo "${question:-$(field summary 2000)}"
    echo
    echo "_To answer, write a new comment that includes the word @claude._"
  } > "$RUNNER_TEMP/comment.md"
  gh issue comment "$ISSUE" --repo "$REPO" --body-file "$RUNNER_TEMP/comment.md"
  exit 0
fi

# --cached stages the change without touching the files this script runs from.
git apply --cached --binary "$PATCH" || stop "Claude's change no longer fits the main branch. Please ask again."

# Only normal files in these places. Git puts unusual names in quotes, so they are refused too.
refused=$(git diff --cached --raw --no-renames | awk -F '\t' '
  { split($1, info, " ") }
  $2 !~ /^(site\/|tests\/|README\.md$)/ || (info[2] != "100644" && info[2] != "000000") { print $2 }')
if [ -n "$refused" ]; then
  echo "Refused: $refused" >&2
  stop "Claude changed files it is not allowed to change, so no pull request was opened."
fi

title=$(field title 70 | tr '\r\n' '  ')
[ -n "${title// /}" ] || title="Change for issue $ISSUE"

bot="${APP_SLUG}[bot]"
bot_id=$(gh api "users/$APP_SLUG%5Bbot%5D" --jq .id)
git config user.name "$bot"
git config user.email "$bot_id+$bot@users.noreply.github.com"
git commit --quiet -m "$title" -m "Written by Claude for issue #$ISSUE"

{
  field summary 3000
  echo
  echo "Closes #$ISSUE"
  echo
  echo "_Written by Claude. Nothing is merged or published until the owner does it._"
} > "$RUNNER_TEMP/body.md"

# From here on, act as the bot.
issue_token=$GH_TOKEN
export GH_TOKEN=$APP_TOKEN
gh auth setup-git
git push --quiet "${PUSH_URL:-https://github.com/$REPO.git}" "HEAD:refs/heads/$BRANCH"
url=$(gh pr create --repo "$REPO" --base main --head "$BRANCH" --title "$title" --body-file "$RUNNER_TEMP/body.md")

GH_TOKEN=$issue_token gh issue comment "$ISSUE" --repo "$REPO" \
  --body "Claude opened a pull request for you to check: $url"
