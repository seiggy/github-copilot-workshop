#Requires -Version 5.1
# agentStop hook: emit block/allow decision based on `dotnet format --verify-no-changes`.

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..\..')
Set-Location (Join-Path $repoRoot 'dotnet')

$output = '.NET Linting and analysis tools found the following issues in the project. Please fix them before proceeding:`n`n' + (& dotnet format --verify-no-changes 2>&1 | Out-String).Trim()

if ([string]::IsNullOrEmpty($output)) {
    [pscustomobject]@{ decision = 'allow' } | ConvertTo-Json -Compress
}
else {
    [pscustomobject]@{ decision = 'block'; reason = $output } | ConvertTo-Json -Compress
}

exit 0
