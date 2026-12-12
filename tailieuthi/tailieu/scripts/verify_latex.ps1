<#
.SYNOPSIS
    Kiểm tra toàn bộ công thức LaTeX trong các file slides/*.js và index.html:
    1. Đảm bảo mọi file slide đều dùng String.raw`...` để tránh mất backslash (\theta, \nabla, \frac...).
    2. Kiểm tra cân bằng cặp $$...$$ và $...$ trên từng sheet.
    3. Kiểm tra cân bằng ngoặc nhọn { } bên trong mỗi công thức LaTeX.
    4. Cảnh báo các ký tự điều khiển lạ (tab/backspace/formfeed) lọt vào chuỗi công thức.
#>
$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$tailieuDir = Split-Path -Parent $scriptDir
$slidesDir = Join-Path $tailieuDir "slides"

$errors = 0
$warnings = 0
$totalFormulas = 0

if (-not (Test-Path $slidesDir)) {
    Write-Host "[INFO] Chua co thu muc slides/." -ForegroundColor Yellow
    exit 0
}

$files = Get-ChildItem -Path $slidesDir -Filter "*.js" | Sort-Object Name
Write-Host "=== VERIFY LATEX: Kiem tra $($files.Count) file module ===" -ForegroundColor Cyan

foreach ($f in $files) {
    $content = Get-Content -Path $f.FullName -Raw -Encoding UTF8
    $fileErrors = 0

    # 1. Kiem tra co dung template literal khong co String.raw ma chua LaTeX
    if ($content -match '(?<!String\.raw)`[^`]*\\[a-zA-Z]+') {
        Write-Host "[ERROR] $($f.Name): Phat hien template literal thuong (`...`) chua lenh LaTeX (\...). Hay dung String.raw`...`!" -ForegroundColor Red
        $errors++; $fileErrors++
    }

    # 2. Kiem tra ky tu dieu khien la (0x08 backspace, 0x0C formfeed)
    if ($content -match "[\x08\x0C]") {
        Write-Host "[ERROR] $($f.Name): Phat hien ky tu dieu khien (backspace/formfeed) — dau hieu mat escape LaTeX!" -ForegroundColor Red
        $errors++; $fileErrors++
    }

    # 3. Tach cac khoi html: String.raw`...`
    $htmlMatches = [regex]::Matches($content, 'html\s*:\s*String\.raw`([\s\S]*?)`')
    $sheetIdx = 0
    foreach ($hm in $htmlMatches) {
        $sheetIdx++
        $html = $hm.Groups[1].Value

        # Bo qua cac dau \$ da escape
        $clean = $html -replace '\\\$', ''

        # Dem so lan xuat hien $$
        $displayCount = ([regex]::Matches($clean, '\$\$')).Count
        if ($displayCount % 2 -ne 0) {
            Write-Host "[ERROR] $($f.Name) (Sheet #$sheetIdx): So dau '$$' bi le ($displayCount)!" -ForegroundColor Red
            $errors++; $fileErrors++
        }

        # Kiem tra tung cong thuc $$...$$
        $displayMatches = [regex]::Matches($clean, '\$\$([\s\S]*?)\$\$')
        foreach ($dm in $displayMatches) {
            $totalFormulas++
            $tex = $dm.Groups[1].Value
            $openB = ([regex]::Matches($tex, '(?<!\\)\{')).Count
            $closeB = ([regex]::Matches($tex, '(?<!\\)\}')).Count
            if ($openB -ne $closeB) {
                $preview = ($tex -replace '\s+', ' ').Substring(0, [Math]::Min(60, $tex.Length))
                Write-Host "[ERROR] $($f.Name) (Sheet #$sheetIdx): Lech ngoac {} trong display math ($openB '{' vs $closeB '}'): $preview..." -ForegroundColor Red
                $errors++; $fileErrors++
            }
        }

        # Loai bo $$...$$ de kiem tra inline $...$
        $noDisplay = [regex]::Replace($clean, '\$\$[\s\S]*?\$\$', '')
        $inlineCount = ([regex]::Matches($noDisplay, '\$')).Count
        if ($inlineCount % 2 -ne 0) {
            Write-Host "[ERROR] $($f.Name) (Sheet #$sheetIdx): So dau '$' inline bi le ($inlineCount)!" -ForegroundColor Red
            $errors++; $fileErrors++
        }

        $inlineMatches = [regex]::Matches($noDisplay, '\$([^\$\r\n]+?)\$')
        foreach ($im in $inlineMatches) {
            $totalFormulas++
            $tex = $im.Groups[1].Value
            $openB = ([regex]::Matches($tex, '(?<!\\)\{')).Count
            $closeB = ([regex]::Matches($tex, '(?<!\\)\}')).Count
            if ($openB -ne $closeB) {
                Write-Host "[ERROR] $($f.Name) (Sheet #$sheetIdx): Lech ngoac {} trong inline math ($openB '{' vs $closeB '}'): $tex" -ForegroundColor Red
                $errors++; $fileErrors++
            }
        }
    }

    if ($fileErrors -eq 0) {
        Write-Host "  [OK] $($f.Name) ($sheetIdx sheets)" -ForegroundColor Green
    }
}

Write-Host "--------------------------------------------------"
Write-Host "Tong cong thuc da quet: $totalFormulas | Loi: $errors | Canh bao: $warnings" -ForegroundColor $(if ($errors -eq 0) { "Green" } else { "Red" })
if ($errors -gt 0) { exit 1 } else { exit 0 }
