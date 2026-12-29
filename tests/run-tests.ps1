# Runs tests/test.html in headless Microsoft Edge and prints the results.
# Usage:  powershell -ExecutionPolicy Bypass -File tests\run-tests.ps1
$ErrorActionPreference = 'Stop'
$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Microsoft Edge not found.' }

$page = (Resolve-Path (Join-Path $PSScriptRoot 'test.html')).Path
$url = 'file:///' + ($page -replace '\\', '/')
$profile = Join-Path $env:TEMP ('rb-test-' + [guid]::NewGuid())

$ErrorActionPreference = "Continue"
$dom = & $edge --headless --disable-gpu --no-first-run --user-data-dir="$profile" --window-size=1366,900 --virtual-time-budget=240000 --dump-dom $url 2>$null | Out-String
Remove-Item -Recurse -Force $profile -ErrorAction SilentlyContinue

if ($dom -match '(?s)<pre id="results"[^>]*>(.*?)</pre>') {
  $text = [System.Net.WebUtility]::HtmlDecode($Matches[1])
  Write-Output $text
  if ($text -notmatch 'ALL PASSED') { exit 1 }
} else {
  Write-Output 'Could not read test results.'
  exit 1
}
