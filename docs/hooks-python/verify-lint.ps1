#Requires -Version 5.1
# agentStop hook: block with fix instructions when `ruff check --diff` reports lint issues in the python project.

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..\..')
Set-Location (Join-Path $repoRoot 'python')

if (Get-Command ruff -ErrorAction SilentlyContinue) {
    $runner = @('ruff')
}
elseif (Get-Command uv -ErrorAction SilentlyContinue) {
    $runner = @('uv', 'run', 'ruff')
}
else {
    $runner = @('python', '-m', 'ruff')
}

$ruffArgs = @()
if ($runner.Length -gt 1) { $ruffArgs += $runner[1..($runner.Length - 1)] }
$ruffArgs += @('check', '--diff', '.')

$output = (& $runner[0] @ruffArgs 2>$null | Out-String).Trim()
$code = $LASTEXITCODE

if ($code -eq 0) {
    [pscustomobject]@{ decision = 'allow' } | ConvertTo-Json -Compress
}
else {
    $reason = "Ruff found lint issues in the python project. Apply the following fixes (unified diff from ``ruff check --diff``) and resolve the linter suggestions:`n`n" + $output
    [pscustomobject]@{ decision = 'block'; reason = $reason } | ConvertTo-Json -Compress
}

exit 0
