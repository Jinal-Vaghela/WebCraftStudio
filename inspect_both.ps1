Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile((Resolve-Path "assets/Webcraft Studio Smartphone Mockup.png").Path)
$bmp = New-Object System.Drawing.Bitmap $img

$minX = $bmp.Width
$minY = $bmp.Height
$maxX = 0
$maxY = 0

for ($y = 0; $y -lt $bmp.Height; $y += 4) {
    for ($x = 0; $x -lt $bmp.Width; $x += 4) {
        $pixel = $bmp.GetPixel($x, $y)
        if ($pixel.A -gt 50) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

Write-Output "Smartphone solid bounds (A > 50): x=$minX, y=$minY, w=$($maxX - $minX), h=$($maxY - $minY)"

$img2 = [System.Drawing.Image]::FromFile((Resolve-Path "assets/Webcraft Studio Dashboard Laptop Cutout.png").Path)
$bmp2 = New-Object System.Drawing.Bitmap $img2

$minX2 = $bmp2.Width
$minY2 = $bmp2.Height
$maxX2 = 0
$maxY2 = 0

for ($y = 0; $y -lt $bmp2.Height; $y += 4) {
    for ($x = 0; $x -lt $bmp2.Width; $x += 4) {
        $pixel = $bmp2.GetPixel($x, $y)
        if ($pixel.A -gt 50) {
            if ($x -lt $minX2) { $minX2 = $x }
            if ($x -gt $maxX2) { $maxX2 = $x }
            if ($y -lt $minY2) { $minY2 = $y }
            if ($y -gt $maxY2) { $maxY2 = $y }
        }
    }
}
Write-Output "Laptop solid bounds (A > 50): x=$minX2, y=$minY2, w=$($maxX2 - $minX2), h=$($maxY2 - $minY2)"

$img.Dispose()
$bmp.Dispose()
$img2.Dispose()
$bmp2.Dispose()
