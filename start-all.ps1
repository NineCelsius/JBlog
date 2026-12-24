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

function Test-ApiReady([int]$TimeoutSec = 8) {
  try {
    $r = Invoke-WebRequest $apiReady -TimeoutSec $TimeoutSec -UseBasicParsing
    return ($r.StatusCode -eq 200)
  } catch { return $false }
}

function Test-SiteReady([int]$TimeoutSec = 3) {
  try {
    $r = Invoke-WebRequest $siteUrl -TimeoutSec $TimeoutSec -UseBasicParsing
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

$apiOk = Test-ApiReady
$siteOk = $false
if ($apiOk) {
  Say 'backend already ready, skip start'
} else {
  Say 'starting dev stack in background (first compile can take minutes on this USB disk)'
  Say 'live progress every 5s; detailed logs: .artifacts\dev'
  Stop-DevStack
  Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $startDev -WindowStyle Hidden
  $startedAt = Get-Date
  $deadline = $startedAt.AddMinutes(15)
  $lastNotice = $startedAt
  $apiReadyAt = $null
  while ((Get-Date) -lt $deadline) {
    Start-Sleep -Seconds 2
    $elapsed = [int]((Get-Date) - $startedAt).TotalSeconds
    $apiOk = Test-ApiReady -TimeoutSec 2
    if (-not $apiOk) {
      if (((Get-Date) - $lastNotice).TotalSeconds -ge 5) {
        Say ("waiting {0}s | API starting | frontend queued" -f $elapsed)
        $lastNotice = Get-Date
      }
      continue
    }
    if (-not $apiReadyAt) {
      $apiReadyAt = Get-Date
      Say ("API ready in {0}s; waiting for frontend" -f $elapsed)
      $lastNotice = Get-Date
    }
    $siteOk = Test-SiteReady
    if ($siteOk) { break }
    if (((Get-Date) - $lastNotice).TotalSeconds -ge 5) {
      Say ("waiting {0}s | API ready | site starting" -f $elapsed)
      $lastNotice = Get-Date
    }
    if (((Get-Date) - $apiReadyAt).TotalSeconds -ge 180) {
      Say 'site still not ready 3 min after API; check .artifacts\dev logs'
      break
    }
  }
  if ($apiOk -and $siteOk) {
    Say ("dev stack ready in {0}s" -f $elapsed)
  } elseif ($apiOk) {
    Say ("API is ready after {0}s; site may still be compiling" -f $elapsed)
  } else {
    Say 'API still not ready after 15 min; check .artifacts\dev logs'
  }
}

if (-not $siteOk) { $siteOk = Test-SiteReady -TimeoutSec 10 }
if ($siteOk) {
  Say ("site {0} -> 200" -f $siteUrl)
} else {
  Say ("site {0} -> not ready yet (nuxt may still be compiling)" -f $siteUrl)
}
Say 'admin: http://192.168.31.168:3456/admin/login  (user admin)'

if ($Watchdog -and -not (Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -match 'watchdog-dev\.ps1' })) {
  Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $watchdogScript -WindowStyle Hidden
  Say 'watchdog started'
}
