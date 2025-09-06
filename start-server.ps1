# Simple HTTP Server for testing Google OAuth
# This script creates a basic web server on port 8080

$port = 8080
$url = "http://localhost:$port/"

Write-Host "🚀 Starting TechBlog Local Server..." -ForegroundColor Green
Write-Host "📂 Serving files from: $(Get-Location)" -ForegroundColor Cyan
Write-Host "🌐 Server URL: $url" -ForegroundColor Yellow
Write-Host "🔐 Google OAuth testing ready!" -ForegroundColor Magenta
Write-Host ""
Write-Host "✨ Open these URLs to test:" -ForegroundColor White
Write-Host "   🏠 Homepage: ${url}index.html" -ForegroundColor Gray
Write-Host "   🔑 Login Page: ${url}login.html" -ForegroundColor Gray
Write-Host ""
Write-Host "⏹️  Press Ctrl+C to stop the server" -ForegroundColor Red
Write-Host "===============================================" -ForegroundColor Green

# Create HTTP listener
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)
$listener.Start()

Write-Host "✅ Server is running on $url" -ForegroundColor Green
Write-Host ""

# Auto-open browser to login page
try {
    Start-Process "${url}login.html"
    Write-Host "🌐 Opening login page in your default browser..." -ForegroundColor Yellow
} catch {
    Write-Host "⚠️  Please manually open: ${url}login.html" -ForegroundColor Yellow
}

Write-Host ""

# Server loop
while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $localPath = $request.Url.LocalPath
        if ($localPath -eq '/') { $localPath = '/index.html' }
        
        $filePath = Join-Path (Get-Location) $localPath.TrimStart('/')
        
        Write-Host "📄 Request: $($request.HttpMethod) $localPath" -ForegroundColor Cyan
        
        if (Test-Path $filePath -PathType Leaf) {
            $content = Get-Content $filePath -Raw -Encoding UTF8
            $bytes = [System.Text.Encoding]::UTF8.GetBytes($content)
            
            # Set content type based on file extension
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            switch ($ext) {
                '.html' { $response.ContentType = 'text/html; charset=utf-8' }
                '.css'  { $response.ContentType = 'text/css; charset=utf-8' }
                '.js'   { $response.ContentType = 'application/javascript; charset=utf-8' }
                '.json' { $response.ContentType = 'application/json; charset=utf-8' }
                '.svg'  { $response.ContentType = 'image/svg+xml' }
                '.png'  { $response.ContentType = 'image/png' }
                '.jpg'  { $response.ContentType = 'image/jpeg' }
                '.ico'  { $response.ContentType = 'image/x-icon' }
                default { $response.ContentType = 'text/plain; charset=utf-8' }
            }
            
            $response.StatusCode = 200
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $errorBytes = [System.Text.Encoding]::UTF8.GetBytes("404 - File Not Found: $localPath")
            $response.OutputStream.Write($errorBytes, 0, $errorBytes.Length)
            Write-Host "❌ File not found: $filePath" -ForegroundColor Red
        }
        
        $response.OutputStream.Close()
    } catch {
        Write-Host "❌ Server error: $($_.Exception.Message)" -ForegroundColor Red
        break
    }
}

$listener.Stop()
Write-Host "Server stopped." -ForegroundColor Red