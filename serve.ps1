# Zero-dependency local static HTTP server for CJ Multimedia Portfolio (HTML Edition)
# Run in PowerShell: .\serve.ps1
param(
  [int]$Port = 8080
)

$Root = (Get-Location).Path
$Listener = New-Object System.Net.HttpListener
$Prefix = "http://localhost:$Port/"
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".svg"  = "image/svg+xml"
  ".mp4"  = "video/mp4"
  ".webm" = "video/webm"
  ".mp3"  = "audio/mpeg"
  ".wav"  = "audio/wav"
}

Write-Host "CJ Portfolio (HTML Edition) running at $Prefix"
Write-Host "Press Ctrl+C to stop."

try {
  while ($Listener.IsListening) {
    $Ctx = $Listener.GetContext()
    $Req = $Ctx.Request
    $Res = $Ctx.Response
    $Fs = $null

    try {
      $RelPath = [Uri]::UnescapeDataString($Req.Url.AbsolutePath.TrimStart('/'))
      if ([string]::IsNullOrWhiteSpace($RelPath)) { $RelPath = "index.html" }
      $FullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $RelPath))

      if (-not $FullPath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $FullPath -PathType Leaf)) {
        $Res.StatusCode = 404
        $Res.Close()
        continue
      }

      $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
      $Res.ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
      $Res.AddHeader("Accept-Ranges", "bytes")

      $FileInfo = Get-Item $FullPath
      $TotalLen = $FileInfo.Length
      $RangeHeader = $Req.Headers["Range"]

      if ($RangeHeader -and $RangeHeader -match "bytes=(\d+)-(\d*)") {
        $Start = [int64]$Matches[1]
        $End = if ($Matches[2]) { [int64]$Matches[2] } else { $TotalLen - 1 }
        if ($End -ge $TotalLen) { $End = $TotalLen - 1 }
        if ($Start -gt $End) {
          $Res.StatusCode = 416
          $Res.Close()
          continue
        }
        $Count = $End - $Start + 1

        $Res.StatusCode = 206
        $Res.AddHeader("Content-Range", "bytes $Start-$End/$TotalLen")
        $Res.ContentLength64 = $Count

        $Fs = [System.IO.File]::OpenRead($FullPath)
        $Fs.Seek($Start, [System.IO.SeekOrigin]::Begin) | Out-Null
        $Buf = New-Object byte[] 65536
        $Remaining = $Count
        while ($Remaining -gt 0) {
          $ToRead = [Math]::Min($Buf.Length, $Remaining)
          $Read = $Fs.Read($Buf, 0, $ToRead)
          if ($Read -le 0) { break }
          $Res.OutputStream.Write($Buf, 0, $Read)
          $Remaining -= $Read
        }
      } else {
        $Res.StatusCode = 200
        $Res.ContentLength64 = $TotalLen
        $Fs = [System.IO.File]::OpenRead($FullPath)
        $Fs.CopyTo($Res.OutputStream)
      }

      $Res.OutputStream.Close()
    } catch {
      # Browsers frequently abort mid-stream video range requests when seeking
      try { $Res.Abort() } catch {}
    } finally {
      if ($Fs) {
        try { $Fs.Dispose() } catch {}
      }
    }
  }
} finally {
  $Listener.Stop()
}
