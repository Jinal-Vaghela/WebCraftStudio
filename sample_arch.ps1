Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile("C:/Users/DELL/.gemini/antigravity/brain/e803cc82-698a-400e-b0aa-7a9e686ea326/.user_uploaded/media_1795520722893_e554334a.jpg")
$bmp = New-Object System.Drawing.Bitmap $img

# Look above the laptop screen (around x=480, y=80)
$cTop = $bmp.GetPixel(480, 80)
# Look at top-left curve (x=240, y=90)
$cCurveLeft = $bmp.GetPixel(240, 90)
# Look at left edge (x=160, y=200)
$cEdgeLeft = $bmp.GetPixel(160, 200)
# Look outside arch left (x=80, y=80)
$cOutLeft = $bmp.GetPixel(80, 80)
# Look top right (x=650, y=80)
$cTopRight = $bmp.GetPixel(650, 80)

function Get-Hex($color) {
    return "#{0:X2}{1:X2}{2:X2}" -f $color.R, $color.G, $color.B
}

Write-Output "Outside Arch (Warm off-white): $(Get-Hex $cOutLeft)"
Write-Output "Arch Left Boundary: $(Get-Hex $cEdgeLeft)"
Write-Output "Arch Curve Left: $(Get-Hex $cCurveLeft)"
Write-Output "Arch Above Laptop: $(Get-Hex $cTop)"
Write-Output "Sunlight Area Right: $(Get-Hex $cTopRight)"

$img.Dispose()
$bmp.Dispose()
