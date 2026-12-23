$ErrorActionPreference = 'SilentlyContinue'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendDir = Split-Path -Parent $ScriptDir
$LogFile = Join-Path $BackendDir 'logs\backend.log'
$TaskName = 'SPNW-Educational-Palace-Backend'
$Port = 5000

Write-Host '=== Scheduled Task ==='
$task = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
if ($task) {
  $info = Get-ScheduledTaskInfo -TaskName $TaskName -ErrorAction SilentlyContinue
  Write-Host "TaskName : $($task.TaskName)"
  Write-Host "State    : $($task.State)"
  Write-Host "LastRun  : $($info.LastRunTime)"
  Write-Host "LastCode : $($info.LastTaskResult)"
} else {
  Write-Host "Scheduled task '$TaskName' is not registered."
}

Write-Host ''
Write-Host "=== Port $Port Listener ==="
$listeners = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
if ($listeners) {
  foreach ($l in $listeners) {
    $proc = Get-CimInstance Win32_Process -Filter "ProcessId = $($l.OwningProcess)" -ErrorAction SilentlyContinue
    Write-Host "PID $($l.OwningProcess) ($($proc.Name)): $($proc.CommandLine)"
  }
} else {
  Write-Host "No process listening on port $Port."
}

Write-Host ''
Write-Host '=== /api/health ==='
try {
  $health = Invoke-RestMethod -Uri "http://localhost:$Port/api/health" -TimeoutSec 5
  $health | ConvertTo-Json -Depth 4
} catch {
  Write-Host "Health endpoint unreachable: $($_.Exception.Message)"
}

if (Test-Path $LogFile) {
  Write-Host ''
  Write-Host '=== Recent backend.log (last 15 lines) ==='
  Get-Content -Path $LogFile -Tail 15
}
