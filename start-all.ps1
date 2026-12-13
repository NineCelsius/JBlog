param(
  [switch]$Stop,
  [switch]$Watchdog
)

# TixXinBlog local dev helper (ASCII only: -File runs without BOM).
# Start:  powershell -NoProfile -ExecutionPolicy Bypass -File start-all.ps1
# Stop:   ... -File start-all.ps1 -Stop
# Plus watchdog: ... -File start-all.ps1 -Watchdog

$docker      = 'C:\Users\nine\AppData\Local\Programs\DockerDesktop\resources\bin\docker.exe'
$dockerApp   = 'C:\Users\nine\AppData\Local\Programs\DockerDesktop\Docker Desktop.exe'
$container   = 'tixxin-blog-postgres'
$root        = 'E:\Blog\TixXinBlog'
$startDev    = Join-Path $root 'start-dev.ps1'
$watchdogScript = Join-Path $root 'watchdog-dev.ps1'
$apiReady    = 'http://127.0.0.1:3457/ready'
$siteUrl     = 'http://192.168.31.168:3456/'

function Say($msg) { Write-Host ("[{0}] {1}" -f (Get-Date -Format 'HH:mm:ss'), $msg) }

function Get-DevStackProcesses {
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object {
    $_.CommandLine -and
    $_.CommandLine -match 'TixXinBlog' -and
    $_.CommandLine -match 'scripts/dev\.mjs|nest\.js.*start.*--watch|nuxt\.mjs.*dev|@nuxt\+cli|pnpm\.cjs.*dev:all'
  }
}

function Stop-DevStack {
  foreach ($p in Get-DevStackProcesses) {
    Say ("stop pid {0}" -f $p.ProcessId)
    Stop-Process -Id $p.ProcessId -Force -ErrorAction SilentlyContinue
  }
  Start-Sleep -Seconds 4
}

function Test-ApiReady {
  try {
    $r = Invoke-WebRequest $apiReady -TimeoutSec 8 -UseBasicParsing
    return ($r.StatusCode -eq 200)
  } catch { return $false }
}

function Ensure-Docker {
  & $docker ps *> $null
  if ($LASTEXITCODE -ne 0) {
    Say 'Docker engine is down, starting Docker Desktop'
    if (-not (Get-Process -Name 'Docker Desktop' -ErrorAction SilentlyContinue)) {
      Start-Process -FilePath $dockerApp
    }
    $ok = $false
    for ($i = 0; $i -lt 40; $i++) {
      Start-Sleep -Seconds 6
      & $docker ps *> $null
      if ($LASTEXITCODE -eq 0) { $ok = $true; break }
    }
    if (-not $ok) { Say 'Docker engine still not ready after 4 min'; return $false }
    Say 'Docker engine ready'
  }
  return $true
}

function Ensure-Database {
  $state = & $docker inspect $container --format '{{.State.Running}}' 2>$null
  if ($state -ne 'true') {
    Say 'starting postgres container'
    & $docker start $container *> $null
    Start-Sleep -Seconds 6
  } else {
    Say 'postgres container already running'
  }
  $state = & $docker inspect $container --format '{{.State.Running}}'
  if ($state -ne 'true') { Say 'postgres container failed to start'; return $false }
  return $true
}

if ($Stop) {
  Stop-DevStack
  Say 'dev stack stopped (postgres and Docker left running)'
  return
}

if (-not (Ensure-Docker)) { return }
if (-not (Ensure-Database)) { return }

if (Test-ApiReady) {
  Say 'backend already ready, skip start'
} else {
  Say 'starting dev stack (nuxt first compile takes minutes on this disk)'
  Stop-DevStack
  Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $startDev -WindowStyle Hidden
  $ok = $false
  for ($i = 0; $i -lt 90; $i++) {
    Start-Sleep -Seconds 10
    if (Test-ApiReady) { $ok = $true; break }
  }
  if ($ok) { Say 'backend ready' } else { Say 'backend still not ready after 15 min, check .artifacts\dev logs' }
}

try {
  $r = Invoke-WebRequest $siteUrl -TimeoutSec 60 -UseBasicParsing
  Say ("site {0} -> {1}" -f $siteUrl, $r.StatusCode)
} catch {
  $code = 'n/a'
  if ($_.Exception.Response) { $code = [int]$_.Exception.Response.StatusCode }
  Say ("site {0} -> {1} (nuxt may still be compiling, retry in a minute)" -f $siteUrl, $code)
}
Say 'admin: http://192.168.31.168:3456/admin/login  (user admin)'

if ($Watchdog -and -not (Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -match 'watchdog-dev\.ps1' })) {
  Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $watchdogScript -WindowStyle Hidden
  Say 'watchdog started'
}
