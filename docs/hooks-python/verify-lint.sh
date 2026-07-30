#!/usr/bin/env bash
# agentStop hook: block with fix instructions when `ruff check --diff` reports lint issues in the python project.
set -uo pipefail

script_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
repo_root=$(cd "$script_dir/../.." && pwd)
cd "$repo_root/python"

json_escape() {
  local s=$1
  s=${s//\\/\\\\}
  s=${s//\"/\\\"}
  s=${s//$'\t'/\\t}
  s=${s//$'\r'/\\r}
  s=${s//$'\n'/\\n}
  printf '%s' "$s"
}

if command -v ruff >/dev/null 2>&1; then
  ruff_cmd=(ruff)
elif command -v uv >/dev/null 2>&1; then
  ruff_cmd=(uv run ruff)
else
  ruff_cmd=(python -m ruff)
fi

output=$("${ruff_cmd[@]}" check --diff . 2>/dev/null)
code=$?

if [ "$code" -eq 0 ]; then
  printf '{"decision":"allow"}\n'
else
  reason="Ruff found lint issues in the python project. Apply the following fixes (unified diff from \`ruff check --diff\`) and resolve the linter suggestions:"$'\n\n'"$output"
  printf '{"decision":"block","reason":"%s"}\n' "$(json_escape "$reason")"
fi

exit 0
