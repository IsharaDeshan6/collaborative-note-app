# Start Note App - Complete Setup Script

Write-Host "🚀 Starting Note App..." -ForegroundColor Cyan
Write-Host ""

# Check if backend is running
$backendRunning = Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "*backend*" }

if (-not $backendRunning) {
    Write-Host "📡 Starting Backend Server..." -ForegroundColor Yellow
    Start-Process pwsh -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; npm run dev" -WindowStyle Normal
    Start-Sleep -Seconds 3
} else {
    Write-Host "✅ Backend already running" -ForegroundColor Green
}

# Check if frontend is running
$frontendRunning = netstat -ano | Select-String ":5173.*LISTENING"

if (-not $frontendRunning) {
    Write-Host "🎨 Starting Frontend Server..." -ForegroundColor Yellow
    Start-Process pwsh -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run dev" -WindowStyle Normal
    Start-Sleep -Seconds 5
} else {
    Write-Host "✅ Frontend already running" -ForegroundColor Green
}

Write-Host ""
Write-Host "✨ Application starting! Check the new terminal windows." -ForegroundColor Green
Write-Host ""
Write-Host "📋 URLs:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "   Backend:  http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "🧪 Test Steps:" -ForegroundColor Yellow
Write-Host "   1. Open http://localhost:5173 in your browser"
Write-Host "   2. Register a new account"
Write-Host "   3. Click 'New Note' button"
Write-Host "   4. Enter title and description"
Write-Host "   5. Click into the note to edit"
Write-Host "   6. Test Save, Delete, and Collaborators buttons"
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
