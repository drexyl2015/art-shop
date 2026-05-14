# add-images.ps1
# Run from the art-shop directory:
#   powershell -ExecutionPolicy Bypass -File add-images.ps1
#
# Opens Windows file-picker dialogs to select your photos and
# automatically copies + renames them into public/images/.

Add-Type -AssemblyName System.Windows.Forms

$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$IMAGES_DIR = Join-Path $ROOT "public\images"

function Copy-Selected {
    param(
        [string]$Title,
        [string]$DestFolder,
        [string[]]$Names,
        [bool]$MultiSelect = $true
    )

    Write-Host ""
    Write-Host "==================================================" -ForegroundColor Cyan
    Write-Host " $Title" -ForegroundColor Cyan
    Write-Host "  Destination : public\images\$DestFolder\" -ForegroundColor DarkCyan
    Write-Host "  Expected    : $($Names.Count) image(s)" -ForegroundColor DarkCyan
    Write-Host "==================================================" -ForegroundColor Cyan

    $dialog = New-Object System.Windows.Forms.OpenFileDialog
    $dialog.Title = $Title
    $dialog.Multiselect = $MultiSelect
    $dialog.Filter = "Images (*.jpg;*.jpeg;*.png;*.webp)|*.jpg;*.jpeg;*.png;*.webp|All files (*.*)|*.*"
    $dialog.InitialDirectory = [Environment]::GetFolderPath("MyPictures")

    $result = $dialog.ShowDialog()

    if ($result -ne [System.Windows.Forms.DialogResult]::OK) {
        Write-Host "  Skipped (dialog cancelled)." -ForegroundColor Yellow
        return
    }

    $files = @($dialog.FileNames)
    $dest  = Join-Path $IMAGES_DIR $DestFolder

    if (-not (Test-Path $dest)) {
        New-Item -ItemType Directory -Force $dest | Out-Null
    }

    $count = [Math]::Min($files.Count, $Names.Count)

    for ($i = 0; $i -lt $count; $i++) {
        $destFile = Join-Path $dest "$($Names[$i]).jpg"
        Copy-Item -Path $files[$i] -Destination $destFile -Force
        Write-Host "  Copied  $($Names[$i]).jpg  ←  $(Split-Path -Leaf $files[$i])" -ForegroundColor Green
    }

    if ($files.Count -lt $Names.Count) {
        $missing = $Names.Count - $files.Count
        Write-Host "  Warning: $missing image(s) not selected — gradient placeholders will show instead." -ForegroundColor Yellow
    }
    if ($files.Count -gt $Names.Count) {
        Write-Host "  Note: only the first $($Names.Count) selected image(s) were used." -ForegroundColor DarkYellow
    }
}

Write-Host ""
Write-Host "  SADIQ'S ART — Image Setup" -ForegroundColor White
Write-Host "  Three file pickers will open. Select your photos in each one." -ForegroundColor Gray
Write-Host ""

# ── 1. Artist portrait ────────────────────────────────────────────────────────
Copy-Selected `
    -Title      "Select your ARTIST PORTRAIT (1 photo — you in the studio)" `
    -DestFolder "artist" `
    -Names      @("portrait") `
    -MultiSelect $false

# ── 2. Hero grid (top of homepage) ───────────────────────────────────────────
Copy-Selected `
    -Title      "Select 4 HERO images (artworks shown at the top of the homepage)" `
    -DestFolder "hero" `
    -Names      @("artwork-1","artwork-2","artwork-3","artwork-4")

# ── 3. Instagram gallery section ─────────────────────────────────────────────
Copy-Selected `
    -Title      "Select 6 GALLERY images (shown in the 'From the Studio' grid)" `
    -DestFolder "gallery" `
    -Names      @("01","02","03","04","05","06")

Write-Host ""
Write-Host "Done! Restart your dev server to see the images:" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor Cyan
Write-Host ""
