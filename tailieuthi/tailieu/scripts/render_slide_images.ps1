<#
.SYNOPSIS
    Xuất các trang chỉ định từ file PDF slide sang ảnh PNG sắc nét (1600px width)
    đặt vào thư mục tailieuthi/tailieu/assets/slides/
.EXAMPLE
    .\render_slide_images.ps1 -PdfName "Principal Component Analysis.pdf" -Prefix "s02_pca" -Pages 2,5,10,18
#>
param(
    [Parameter(Mandatory = $true)]
    [string]$PdfName,

    [Parameter(Mandatory = $true)]
    [string]$Prefix,

    [Parameter(Mandatory = $true)]
    [int[]]$Pages,

    [int]$WidthPx = 1400
)

$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$tailieuDir = Split-Path -Parent $scriptDir
$slideDir = Join-Path (Split-Path -Parent $tailieuDir) "slide"
$outDir = Join-Path $tailieuDir "assets\slides"

if (-not (Test-Path $outDir)) {
    New-Item -ItemType Directory -Path $outDir -Force | Out-Null
}

$pdfPath = Join-Path $slideDir $PdfName
if (-not (Test-Path $pdfPath)) {
    throw "Khong tim thay file PDF: $pdfPath"
}

Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
})[0]
$asTaskAction = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction'
})[0]

function AwaitOp($WinRtTask, $ResultType) {
    $asTask = $asTaskGeneric.MakeGenericMethod($ResultType)
    $netTask = $asTask.Invoke($null, @($WinRtTask))
    $netTask.Wait(-1) | Out-Null
    return $netTask.Result
}

function AwaitAct($WinRtAction) {
    $netTask = $asTaskAction.Invoke($null, @($WinRtAction))
    $netTask.Wait(-1) | Out-Null
}

[void][Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
[void][Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf, ContentType = WindowsRuntime]
[void][Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]

$fs = [System.IO.File]::OpenRead($pdfPath)
$ras = [System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($fs)

try {
    $doc = AwaitOp ([Windows.Data.Pdf.PdfDocument]::LoadFromStreamAsync($ras)) ([Windows.Data.Pdf.PdfDocument])
    Write-Host "[PDF] $PdfName ($($doc.PageCount) trang)" -ForegroundColor Cyan

    foreach ($p in $Pages) {
        if ($p -lt 1 -or $p -gt $doc.PageCount) {
            Write-Warning "Bo qua trang $p (ngoai pham vi 1..$($doc.PageCount))"
            continue
        }
        $page = $doc.GetPage([uint32]($p - 1))
        $opts = New-Object Windows.Data.Pdf.PdfPageRenderOptions
        $opts.DestinationWidth = [uint32]$WidthPx

        $memStream = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
        AwaitAct ($page.RenderToStreamAsync($memStream, $opts))

        $outPath = Join-Path $outDir ("{0}_p{1:D3}.png" -f $Prefix, $p)
        $netStream = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($memStream)
        $netStream.Position = 0
        $outFs = [System.IO.File]::Create($outPath)
        $netStream.CopyTo($outFs)
        $outFs.Close()
        $netStream.Dispose()
        $memStream.Dispose()
        $page.Dispose()

        Write-Host "  -> Da xuat: $outPath" -ForegroundColor Green
    }
} finally {
    $ras.Dispose()
    $fs.Dispose()
}
