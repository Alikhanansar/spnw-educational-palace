$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendDir = Split-Path -Parent $ScriptDir
$VbsPath = Join-Path $ScriptDir 'start-backend-hidden.vbs'
$WscriptExe = Join-Path $env:WINDIR 'System32\wscript.exe'
$TaskName = 'SPNW-Educational-Palace-Backend'
$CurrentUser = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name

if (-not (Test-Path $VbsPath)) {
  throw "Missing launcher script: $VbsPath"
}

$action = New-ScheduledTaskAction `
  -Execute $WscriptExe `
  -Argument "//B //Nologo `"$VbsPath`"" `
  -WorkingDirectory $BackendDir

$trigger = New-ScheduledTaskTrigger -AtLogOn -User $CurrentUser

$principal = New-ScheduledTaskPrincipal `
  -UserId $CurrentUser `
  -LogonType Interactive `
  -RunLevel Limited

$settings = New-ScheduledTaskSettingsSet `
  -AllowStartIfOnBatteries `
  -DontStopIfGoingOnBatteries `
  -StartWhenAvailable `
  -MultipleInstances IgnoreNew `
  -ExecutionTimeLimit ([TimeSpan]::Zero) `
  -RestartCount 999 `
  -RestartInterval (New-TimeSpan -Minutes 1) `
  -Hidden

Register-ScheduledTask `
  -TaskName $TaskName `
  -Action $action `
  -Trigger $trigger `
  -Principal $principal `
  -Settings $settings `
  -Description 'Automatically starts and supervises the SPNW Educational Palace Node.js backend on Windows login.' `
  -Force | Out-Null

Write-Host "Registered Windows Scheduled Task '$TaskName' for user '$CurrentUser'."
Get-ScheduledTask -TaskName $TaskName | Select-Object TaskName, State
