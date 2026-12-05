Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile((Resolve-Path "assets/Webcraft Studio Smartphone Mockup.png").Path)
$bmp = New-Object System.Drawing.Bitmap $img

# Look at 4 quadrants
Write-Output "Image size: $($bmp.Width) x $($bmp.Height)"
# Sample top-left, center, bottom-right
Write-Output "Pixel at (100, 100): A=$($bmp.GetPixel(100, 100).A)"
Write-Output "Pixel at (768, 512): A=$($bmp.GetPixel(768, 512).A)"
Write-Output "Pixel at (1200, 700): A=$($bmp.GetPixel(1200, 700).A)"

$img.Dispose()
$bmp.Dispose()
