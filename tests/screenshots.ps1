# Saves screenshots of key screens to tests\screenshots\ using headless Edge.
$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
$outDir = Join-Path $PSScriptRoot 'screenshots'
New-Item -ItemType Directory -Force $outDir | Out-Null
$base = 'file:///' + ((Resolve-Path (Join-Path $PSScriptRoot 'preview.html')).Path -replace '\\', '/')

$shots = @(
  @{ name = 'desktop-empty';     q = '?state=empty';               size = '1440,900'; t = 1500 },
  @{ name = 'desktop-board';     q = '?state=full';                size = '1440,900'; t = 1500 },
  @{ name = 'desktop-celebrate'; q = '?state=full&show=celebrate&still=1'; size = '1440,900'; t = 500 },
  @{ name = 'desktop-milestone'; q = '?state=full&show=milestone&still=1'; size = '1440,900'; t = 500 },
  @{ name = 'custom-modal';      q = '?state=full&show=custom';    size = '1440,900'; t = 800 },
  @{ name = 'tablet';            q = '?state=full';                size = '820,1180'; t = 1500 },
  @{ name = 'mobile';            q = '?state=full';                size = '390,1600'; t = 1500; frame = $true },
  @{ name = 'mobile-celebrate';  q = '?state=full&show=celebrate&still=1'; size = '390,844';  t = 600; frame = $true }
)
foreach ($s in $shots) {
  $profile = Join-Path $env:TEMP ('rb-shot-' + [guid]::NewGuid())
  $file = Join-Path $outDir ($s.name + '.png')
  $target = $base + $s.q
  $size = $s.size
  if ($s.frame) {
    # Desktop Edge cannot make a window narrower than ~500px, so phones are shown in an exact-width iframe.
    $w, $h = $s.size -split ','
    $target = ($base -replace 'preview\.html', 'frame.html') + '?w=' + $w + '&h=' + $h + '&q=' + [uri]::EscapeDataString($s.q.TrimStart('?'))
    $size = "600,$h"
  }
  & $edge --headless --disable-gpu --no-first-run --hide-scrollbars --user-data-dir="$profile" "--window-size=$size" "--virtual-time-budget=$($s.t)" "--screenshot=$file" $target 2>$null | Out-Null
  Remove-Item -Recurse -Force $profile -ErrorAction SilentlyContinue
  Write-Output "$($s.name): $(Test-Path $file)"
}
