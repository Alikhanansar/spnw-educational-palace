$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendDir = Split-Path -Parent $ScriptDir
$NodeExe = 'C:\Program Files\nodejs\node.exe'
$ServerJs = Join-Path $BackendDir 'server.js'
$EnvFile = Join-Path $BackendDir '.env'
$LogDir = Join-Path $BackendDir 'logs'
$LauncherLog = Join-Path $LogDir 'launcher.log'
$LauncherErrLog = Join-Path $LogDir 'launcher-stderr.log'
$PidFile = Join-Path $LogDir 'backend.pid'
$StopMarker = Join-Path $LogDir 'backend.stop'
$Port = 5000

New-Item -ItemType Directory -Path $LogDir -Force | Out-Null

function Write-LauncherLog {
  param([string]$Message)
  $ts = (Get-Date).ToString('yyyy-MM-ddTHH:mm:ss.fffK')
  Add-Content -Path $LauncherLog -Value "[$ts] $Message" -Encoding UTF8
}

function Get-ExistingBackendPid {
  $portConn = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($portConn) {
    return [int]$portConn.OwningProcess
  }

  $escapedDir = [regex]::Escape($BackendDir)
  $existingNode = Get-CimInstance Win32_Process -Filter "Name = 'node.exe'" -ErrorAction SilentlyContinue |
    Where-Object {
      $_.CommandLine -and
      $_.CommandLine -match 'server\.js' -and
      ($_.CommandLine -match $escapedDir -or (Test-Path $PidFile) -and [string]$_.ProcessId -eq (Get-Content $PidFile -ErrorAction SilentlyContinue).Trim())
    } |
    Select-Object -First 1

  if ($existingNode) {
    return [int]$existingNode.ProcessId
  }

  return $null
}

$createdNew = $false
$mutex = New-Object System.Threading.Mutex($false, 'Local\SPNW_Backend_Launcher_Mutex', [ref]$createdNew)
$hasHandle = $false

try {
  $hasHandle = $mutex.WaitOne(3000)
  if (-not $hasHandle) {
    Write-LauncherLog 'Another SPNW backend launcher instance holds the startup mutex. Exiting.'
    exit 0
  }

  if (-not (Test-Path $NodeExe)) {
    Write-LauncherLog "ERROR: Node.js executable not found at $NodeExe"
    exit 1
  }

  if (-not (Test-Path $ServerJs)) {
    Write-LauncherLog "ERROR: server.js not found at $ServerJs"
    exit 1
  }

  if (-not (Test-Path $EnvFile)) {
    Write-LauncherLog "ERROR: .env file not found at $EnvFile"
    exit 1
  }

  $existingPid = Get-ExistingBackendPid
  if ($existingPid) {
    Write-LauncherLog "SPNW backend already running (PID $existingPid on port $Port). Skipping duplicate launch."
    exit 0
  }

  if (Test-Path $StopMarker) {
    Remove-Item $StopMarker -Force -ErrorAction SilentlyContinue
  }

  Set-Location $BackendDir
  $backoffSeconds = 5

  while ($true) {
    if (Test-Path $StopMarker) {
      Remove-Item $StopMarker -Force -ErrorAction SilentlyContinue
      Write-LauncherLog 'Stop marker detected before launch. Exiting supervisor cleanly.'
      break
    }

    $existingPid = Get-ExistingBackendPid
    if ($existingPid) {
      Write-LauncherLog "Port $Port is already occupied by PID $existingPid. Stopping supervisor to prevent duplicate servers."
      break
    }

    $startedAt = Get-Date
    Write-LauncherLog "Starting SPNW backend via $NodeExe in $BackendDir"

    $proc = Start-Process -FilePath $NodeExe `
      -ArgumentList "`"$ServerJs`"" `
      -WorkingDirectory $BackendDir `
      -NoNewWindow `
      -PassThru `
      -Wait `
      -RedirectStandardError $LauncherErrLog

    $uptimeSeconds = ((Get-Date) - $startedAt).TotalSeconds

    if (Test-Path $StopMarker) {
      Remove-Item $StopMarker -Force -ErrorAction SilentlyContinue
      Write-LauncherLog "SPNW backend stopped intentionally (exit code $($proc.ExitCode))."
      break
    }

    $existingPid = Get-ExistingBackendPid
    if ($existingPid) {
      Write-LauncherLog "SPNW backend exited (code $($proc.ExitCode)) because port $Port is held by PID $existingPid. Exiting supervisor."
      break
    }

    if ($uptimeSeconds -ge 60) {
      $backoffSeconds = 5
    } else {
      $backoffSeconds = [Math]::Min($backoffSeconds * 2, 30)
    }

    Write-LauncherLog "SPNW backend exited unexpectedly with code $($proc.ExitCode) after $([Math]::Round($uptimeSeconds, 1))s. Restarting in ${backoffSeconds}s..."
    Start-Sleep -Seconds $backoffSeconds
  }
} finally {
  if ($hasHandle) {
    $mutex.ReleaseMutex()
  }
  $mutex.Dispose()
}
