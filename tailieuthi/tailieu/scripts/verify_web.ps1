<#
.SYNOPSIS
    Kiểm tra tính toàn vẹn của HTML, CSS, JS và 100% ảnh tham chiếu trong tailieuthi/tailieu/
#>
$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$tailieuDir = Split-Path -Parent $scriptDir
$errors = 0

Write-Host "=== VERIFY WEB (HTML / CSS / JS / ASSETS) ===" -ForegroundColor Cyan

# 1. Kiem tra index.html
$indexPath = Join-Path $tailieuDir "index.html"
if (-not (Test-Path $indexPath)) {
    Write-Host "[ERROR] Thieu index.html!" -ForegroundColor Red
    $errors++
} else {
    $idxContent = Get-Content $indexPath -Raw -Encoding UTF8
    if ($idxContent -notmatch '<!DOCTYPE html>' -or $idxContent -notmatch '</html>') {
        Write-Host "[ERROR] index.html thieu DOCTYPE hoac the dong </html>" -ForegroundColor Red
        $errors++
    } else {
        Write-Host "  [OK] index.html cau truc hop le" -ForegroundColor Green
    }
}

# 2. Kiem tra css/style.css (can bang ngoac nhon)
$cssPath = Join-Path $tailieuDir "css\style.css"
if (-not (Test-Path $cssPath)) {
    Write-Host "[ERROR] Thieu css/style.css!" -ForegroundColor Red
    $errors++
} else {
    $css = Get-Content $cssPath -Raw -Encoding UTF8
    $openC = ([regex]::Matches($css, '\{')).Count
    $closeC = ([regex]::Matches($css, '\}')).Count
    if ($openC -ne $closeC) {
        Write-Host "[ERROR] css/style.css lech ngoac {} ($openC vs $closeC)" -ForegroundColor Red
        $errors++
    } else {
        Write-Host "  [OK] css/style.css ngoac {} can bang ($openC cap)" -ForegroundColor Green
    }
}

# 3. Kiem tra js/app.js
$appPath = Join-Path $tailieuDir "js\app.js"
if (-not (Test-Path $appPath)) {
    Write-Host "[ERROR] Thieu js/app.js!" -ForegroundColor Red
    $errors++
} else {
    Write-Host "  [OK] js/app.js ton tai" -ForegroundColor Green
}

# 4. Kiem tra cac file slides/*.js: module push, backtick chan, anh ton tai
$slidesDir = Join-Path $tailieuDir "slides"
$imgCount = 0
if (Test-Path $slidesDir) {
    $slideFiles = Get-ChildItem -Path $slidesDir -Filter "*.js" | Sort-Object Name
    foreach ($sf in $slideFiles) {
        $js = Get-Content $sf.FullName -Raw -Encoding UTF8
        if ($js -notmatch 'window\.ML_MODULES\.push') {
            Write-Host "[ERROR] $($sf.Name): Khong goi window.ML_MODULES.push(...)" -ForegroundColor Red
            $errors++
        }
        $btCount = ([regex]::Matches($js, '`')).Count
        if ($btCount % 2 -ne 0) {
            Write-Host "[ERROR] $($sf.Name): So dau backtick (`) bi le ($btCount)" -ForegroundColor Red
            $errors++
        }
        # Kiem tra tat ca src="assets/..."
        $imgMatches = [regex]::Matches($js, 'src="(assets/[^"]+)"')
        foreach ($im in $imgMatches) {
            $imgCount++
            $rel = $im.Groups[1].Value -replace '/', '\'
            $fullImg = Join-Path $tailieuDir $rel
            if (-not (Test-Path $fullImg)) {
                Write-Host "[ERROR] $($sf.Name): Anh tham chieu khong ton tai: $rel" -ForegroundColor Red
                $errors++
            }
        }
    }
    Write-Host "  [OK] Da kiem tra $($slideFiles.Count) file slides/*.js va $imgCount anh nhung." -ForegroundColor Green
}

Write-Host "--------------------------------------------------"
if ($errors -gt 0) {
    Write-Host "KET QUA: THAT BAI ($errors loi)" -ForegroundColor Red
    exit 1
} else {
    Write-Host "KET QUA: HOP LE 100% (0 loi)" -ForegroundColor Green
    exit 0
}
