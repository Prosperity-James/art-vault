# Builds the app and copies dist/ into the portfolio's public folder so the
# running portfolio dev server serves it at /projects/art-vault/.
$ErrorActionPreference = 'Stop'
$env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
Set-Location $PSScriptRoot
npm run build
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
$out = Join-Path (Split-Path (Split-Path $PSScriptRoot)) 'phantom-artz\public\projects\art-vault'
New-Item -ItemType Directory -Force $out | Out-Null
Get-ChildItem -Force $out | Remove-Item -Recurse -Force
Copy-Item (Join-Path $PSScriptRoot 'dist\*') $out -Recurse -Force
"Published to $out"
