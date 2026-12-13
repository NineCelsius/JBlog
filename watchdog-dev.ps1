$ErrorActionPreference = 'SilentlyContinue'
$log = Join-Path $env:TEMP 'watchdog-dev.log'
$startScript = 'E:\Blog\TixXinBlog\start-dev.ps1'

function Write-Log([string]$msg) {
  $line = "[{0}] {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $msg
  Add-Content -LiteralPath $log -Value $line -Encoding UTF8
}

function Test-Ready {
  try {
    $r = Invoke-WebRequest 'http://127.0.0.1:3457/ready' -TimeoutSec 8 -UseBasicParsing
    return ($r.StatusCode -eq 200)
  } catch {
    return $false
  }
}

function Stop-DevStack {
  $procs = Get-CimInstance Win32_Process -Filter "Name='node.exe'"
  foreach ($p in $procs) {
    $cmd = $p.CommandLine
    if (-not $cmd) { continue }
    if ($cmd -notmatch 'TixXinBlog') { continue }
    if ($cmd -match 'scripts/dev\.mjs|nest\.js.*start.*--watch|nuxt\.mjs.*dev|@nuxt\+cli|pnpm\.cjs.*dev:all') {
      Write-Log ("stopping pid {0}" -f $p.ProcessId)
      Stop-Process -Id $p.ProcessId -Force
    }
  }
}

Write-Log 'watchdog started'
$fails = 0
while ($true) {
  if (Test-Ready) {
    if ($fails -gt 0) { Write-Log 'backend healthy again' }
    $fails = 0
  } else {
    $fails++
    Write-Log ("backend not ready (attempt {0})" -f $fails)
    if ($fails -ge 3) {
      Write-Log 'restarting dev stack'
      Stop-DevStack
      Start-Sleep -Seconds 5
      Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $startScript -WindowStyle Hidden
      $fails = 0
      Start-Sleep -Seconds 120
    }
  }
  Start-Sleep -Seconds 20
}
