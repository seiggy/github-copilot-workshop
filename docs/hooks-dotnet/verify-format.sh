#!/usr/bin/env bash
# agentStop hook: emit block/allow decision based on `dotnet format --verify-no-changes`.
set -uo pipefail

script_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
repo_root=$(cd "$script_dir/../.." && pwd)
cd "$repo_root/dotnet"

json_escape() {
  local s=$1
  s=${s//\\/\\\\}
  s=${s//\"/\\\"}
  s=${s//$'\t'/\\t}
  s=${s//$'\r'/\\r}
  s=${s//$'\n'/\\n}
  printf '%s' "$s"
}

output=".NET Linting and analysis tools found the following issues in the project. Please fix them before proceeding:\n\n$(dotnet format --verify-no-changes 2>&1)"

if [ -z "${output//[$' \t\r\n']/}" ]; then
  printf '{"decision":"allow"}\n'
else
  printf '{"decision":"block","reason":"%s"}\n' "$(json_escape "$output")"
fi

exit 0
