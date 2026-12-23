$ErrorActionPreference = 'SilentlyContinue'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendDir = Split-Path -Parent $ScriptDir
$LogDir = Join-Path $BackendDir 'logs'
$PidFile = Join-Path $LogDir 'backend.pid'
$StopMarker = Join-Path $LogDir 'backend.stop'
$LauncherLog = Join-Path $LogDir 'launcher.log'
$TaskName = 'SPNW-Educational-Palace-Backend'
$Port = 5000

New-Item -ItemType Directory -Path $LogDir -Force | Out-Null
Set-Content -Path $StopMarker -Value (Get-Date).ToString('o') -Encoding UTF8

$ts = (Get-Date).ToString('yyyy-MM-ddTHH:mm:ss.fffK')
Add-Content -Path $LauncherLog -Value "[$ts] Stop requested via stop-backend.ps1" -Encoding UTF8

$task = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
if ($task -and $task.State -eq 'Running') {
  Stop-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
}

# Stop hidden launcher / PowerShell supervisor processes for this backend
$escapedDir = [regex]::Escape($BackendDir)
Get-CimInstance Win32_Process | Where-Object {
  ($_.Name -eq 'wscript.exe' -and $_.CommandLine -match 'start-backend-hidden\.vbs') -or
  ($_.Name -eq 'powershell.exe' -and $_.CommandLine -match 'start-backend\.ps1')
} | ForEach-Object {
  Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
}

# Stop node.exe running SPNW backend server.js or listening on port 5000
$targetPids = New-Object System.Collections.Generic.HashSet[int]

if (Test-Path $PidFile) {
  $pidText = (Get-Content $PidFile -ErrorAction SilentlyContinue).Trim()
  if ($pidText -match '^\d+$') {
    [void]$targetPids.Add([int]$pidText)
  }
}

Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | ForEach-Object {
  $proc = Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue
  if ($proc -and $proc.ProcessName -eq 'node') {
    [void]$targetPids.Add([int]$_.OwningProcess)
  }
}

Get-CimInstance Win32_Process -Filter "Name = 'node.exe'" -ErrorAction SilentlyContinue | Where-Object {
  $_.CommandLine -and $_.CommandLine -match 'server\.js' -and (
    $_.CommandLine -match $escapedDir -or $targetPids.Contains([int]$_.ProcessId)
  )
} | ForEach-Object {
  [void]$targetPids.Add([int]$_.ProcessId)
}

foreach ($procId in $targetPids) {
  $p = Get-Process -Id $procId -ErrorAction SilentlyContinue
  if ($p) {
    Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
    Write-Host "Stopped SPNW backend Node process (PID $procId)."
  }
}

Start-Sleep -Milliseconds 500
Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
Remove-Item $StopMarker -Force -ErrorAction SilentlyContinue

$remaining = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
if ($remaining) {
  Write-Warning "Port $Port is still held by PID $($remaining.OwningProcess)."
} else {
  Write-Host "SPNW backend stopped cleanly and port $Port is free."
}
