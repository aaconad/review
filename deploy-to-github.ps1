# 一键推送并触发 GitHub Pages 部署脚本（目标地址：https://aaconad.github.io/review/）
# 使用前提：已在 GitHub 账号 aaconad 下新建名为 review 的公开仓库

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "1/3 检查生产构建..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "2/3 配置系统代理并推送 main 分支到 https://github.com/aaconad/review.git ..." -ForegroundColor Cyan
$proxySettings = Get-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings'
if ($proxySettings.ProxyEnable -eq 1 -and $proxySettings.ProxyServer) {
    $proxyUrl = if ($proxySettings.ProxyServer -match '^https?://') { $proxySettings.ProxyServer } else { "http://$($proxySettings.ProxyServer)" }
    Write-Host "检测到系统代理：$proxyUrl" -ForegroundColor Yellow
    $env:HTTP_PROXY = $proxyUrl
    $env:HTTPS_PROXY = $proxyUrl
    git -c http.sslBackend=openssl -c http.version=HTTP/1.1 -c "http.proxy=$proxyUrl" -c "https.proxy=$proxyUrl" push -u origin main
} else {
    git -c http.sslBackend=openssl -c http.version=HTTP/1.1 push -u origin main
}

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "3/3 推送成功！请打开仓库设置开启 GitHub Pages：" -ForegroundColor Green
    Write-Host "    https://github.com/aaconad/review/settings/pages" -ForegroundColor White
    Write-Host "    在 Build and deployment -> Source 选择 'GitHub Actions'，约 1 分钟后即可访问：" -ForegroundColor Green
    Write-Host "    https://aaconad.github.io/review/" -ForegroundColor Yellow
}
