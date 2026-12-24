# Production verification for the ASP Information Technologies website.
# Run from the project folder in Windows PowerShell:
#
#   cd D:\Projects\asp-infotech
#   powershell -ExecutionPolicy Bypass -File scripts\verify.ps1
#
# It changes nothing outside this project folder and uploads nothing.
# Steps:
#   0. Check .env.local: set the site address, and stop if the Web3Forms key
#      is missing (the key is read from .env.local only, never stored here)
#   1. npm audit
#   2. npx tsc --noEmit
#   3. npm run lint
#   4. npm run build with inline CSS ON  -> copied to out-inline (comparison only)
#   5. npm run build with inline CSS OFF -> out (the version to deploy)
#   6. Checks on the build output
# Everything is written to deploy\verify-report.txt.

$ErrorActionPreference = "Continue"
Set-Location (Split-Path -Parent $PSScriptRoot)
$report = Join-Path (Get-Location) "deploy\verify-report.txt"
$siteUrl = "https://aspinfotechs.com"

function Log([string]$text) {
  Write-Host $text
  Add-Content -Path $report -Value $text -Encoding UTF8
}

function Step([string]$title, [string]$command) {
  Log ""
  Log "===== $title ====="
  Log "> $command"
  $output = cmd /c "$command 2>&1"
  $code = $LASTEXITCODE
  $output | ForEach-Object { Add-Content -Path $report -Value $_ -Encoding UTF8 }
  $output | Select-Object -Last 15 | ForEach-Object { Write-Host $_ }
  Log "----- exit code: $code -----"
  return $code
}

Set-Content -Path $report -Value "Verification report - $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')" -Encoding UTF8
Log ("node " + (cmd /c "node -v") + " | npm " + (cmd /c "npm -v"))

# --- 0. .env.local -----------------------------------------------------------
Log ""
Log "===== 0. .env.local ====="
$envFile = ".env.local"
$lines = @()
if (Test-Path $envFile) { $lines = @(Get-Content $envFile) }
# The Web3Forms key stays in .env.local (which Git ignores); read it from there.
$web3formsKey = ""
foreach ($line in $lines) {
  if ($line -match '^\s*NEXT_PUBLIC_WEB3FORMS_KEY\s*=\s*(.*?)\s*$') { $web3formsKey = $Matches[1].Trim('"', "'") }
}
if ($web3formsKey -eq "") {
  Log "NEXT_PUBLIC_WEB3FORMS_KEY is missing or empty in .env.local."
  Log "Add the line  NEXT_PUBLIC_WEB3FORMS_KEY=<your Web3Forms access key>  to .env.local and run this script again."
  Log "Stopped before building: without the key the contact form would not send enquiries."
  exit 1
}
# Only the site address is (re)written; every other line, the key included, is kept as it is.
$lines = @($lines | Where-Object { $_ -notmatch '^\s*NEXT_PUBLIC_SITE_URL\s*=' })
$lines += "NEXT_PUBLIC_SITE_URL=$siteUrl"
# ASCII: no byte-order mark, which would break the first variable's name
Set-Content -Path $envFile -Value $lines -Encoding Ascii
Log ".env.local sets NEXT_PUBLIC_SITE_URL=$siteUrl and has NEXT_PUBLIC_WEB3FORMS_KEY (key ends ...$($web3formsKey.Substring([Math]::Max(0, $web3formsKey.Length - 6))))"

# --- 1-3. audit, types, lint ---------------------------------------------------
$audit = Step "1. npm audit" "npm audit"
$tsc   = Step "2. TypeScript (npx tsc --noEmit)" "npx tsc --noEmit"
$lint  = Step "3. ESLint (npm run lint)" "npm run lint"

# --- 4. build with inline CSS (comparison) ---------------------------------
$env:ASP_INLINE_CSS = "1"
$buildInline = Step "4. Build with inlineCss ON (comparison)" "npm run build"
Remove-Item Env:\ASP_INLINE_CSS
if (Test-Path "out-inline") { Remove-Item "out-inline" -Recurse -Force }
if ($buildInline -eq 0) { Copy-Item "out" "out-inline" -Recurse; Log "Copied to out-inline" }

# --- 5. build without inline CSS (deploy version) ---------------------------
$build = Step "5. Build with inlineCss OFF (deploy version)" "npm run build"

# --- 6. checks -----------------------------------------------------------------
Log ""
Log "===== 6. Build output checks ====="
if (Test-Path "out\index.html") {
  # The enquiry form is on the Contact Us page (/contact/) since December 2026.
  $keyHits = (Select-String -Path "out\contact\index.html","out\contact\index.txt" -Pattern $web3formsKey -SimpleMatch).Count
  Log "Web3Forms key found in out\contact\index.html + out\contact\index.txt: $keyHits time(s) (expected 2)"
  $files = Get-ChildItem "out" -Recurse -File
  Log "out: $($files.Count) files, $([math]::Round(($files | Measure-Object Length -Sum).Sum / 1KB)) KB"
  foreach ($dir in @("out", "out-inline")) {
    if (Test-Path "$dir\index.html") { Log "$dir\index.html: $([math]::Round((Get-Item "$dir\index.html").Length / 1KB, 1)) KB" }
  }
  $buildId = (Get-ChildItem "out\_next\static" -Directory | Where-Object { $_.Name -notin @("chunks", "media") }).Name
  Log "Build ID: $buildId"
} else {
  Log "out\index.html is missing: the build did not finish."
}

Log ""
Log "===== Summary ====="
Log "npm audit exit: $audit | tsc exit: $tsc | lint exit: $lint | build (inline) exit: $buildInline | build exit: $build"
Log "Report saved to $report"
