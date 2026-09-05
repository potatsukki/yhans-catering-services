param([string]$BaseUrl = 'http://127.0.0.1:4173')
$ErrorActionPreference = 'Stop'
$measurements = @()
$routes = @(
  @{ Name = 'home'; Path = '/' },
  @{ Name = 'packages'; Path = '/packages' },
  @{ Name = 'events'; Path = '/events' },
  @{ Name = 'about-contact'; Path = '/about-contact' }
)
$reportDirectory = Join-Path (Get-Location) 'output/playwright/lighthouse'
New-Item -ItemType Directory -Path $reportDirectory -Force | Out-Null
foreach ($device in @('mobile', 'desktop')) {
  foreach ($route in $routes) {
    foreach ($run in 1..3) {
      $reportPath = Join-Path $reportDirectory "$($route.Name)-$device-$run.json"
      $arguments = @('--yes', 'lighthouse', ($BaseUrl.TrimEnd('/') + $route.Path), '--chrome-flags=--headless=new --no-sandbox', '--only-categories=performance,accessibility,best-practices,seo', '--output=json', "--output-path=$reportPath", '--quiet')
      if ($device -eq 'desktop') { $arguments += '--preset=desktop' }
      npx.cmd @arguments
      if ($LASTEXITCODE -ne 0) { throw "Lighthouse failed for $($route.Path) $device run $run" }
      $report = Get-Content -LiteralPath $reportPath -Raw | ConvertFrom-Json
      $entry = [ordered]@{
        route = $route.Path; device = $device; run = $run; version = $report.lighthouseVersion
        timestamp = $report.fetchTime
        performance = [math]::Round($report.categories.performance.score * 100)
        accessibility = [math]::Round($report.categories.accessibility.score * 100)
        bestPractices = [math]::Round($report.categories.'best-practices'.score * 100)
        seo = [math]::Round($report.categories.seo.score * 100)
        fcpMs = $report.audits.'first-contentful-paint'.numericValue
        lcpMs = $report.audits.'largest-contentful-paint'.numericValue
        tbtMs = $report.audits.'total-blocking-time'.numericValue
        cls = $report.audits.'cumulative-layout-shift'.numericValue
        totalBytes = $report.audits.'total-byte-weight'.numericValue
      }
      $measurements += $entry
      $measurements | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $reportDirectory 'measurements.json') -Encoding utf8
      Write-Output "$($route.Path) $device run $run : P $($entry.performance), A $($entry.accessibility), BP $($entry.bestPractices), SEO $($entry.seo), LCP $([math]::Round($entry.lcpMs)) ms"
    }
  }
}
