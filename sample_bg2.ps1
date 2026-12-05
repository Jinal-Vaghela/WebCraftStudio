Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile("C:/Users/DELL/.gemini/antigravity/brain/e803cc82-698a-400e-b0aa-7a9e686ea326/.user_uploaded/media_1795520722893_e554334a.jpg")
$bmp = New-Object System.Drawing.Bitmap $img

Write-Output "Image size: $($bmp.Width) x $($bmp.Height)"

function Get-Hex($color) {
    return "#{0:X2}{1:X2}{2:X2}" -f $color.R, $color.G, $color.B
}

# Left background (off the arch)
$pBase = $bmp.GetPixel(30, 200)

# Arch curve edge (around left)
$pArchLeft = $bmp.GetPixel(180, 260)

# Inside arch behind plant
$pArchPlant = $bmp.GetPixel(240, 350)

# Arch top center
$pArchTop = $bmp.GetPixel(330, 160)

# Arch background behind laptop top
$pArchCenter = $bmp.GetPixel(450, 200)

# Right background
$pArchRight = $bmp.GetPixel(600, 180)

Write-Output "Base left background: $(Get-Hex $pBase) (RGB: $($pBase.R), $($pBase.G), $($pBase.B))"
Write-Output "Arch boundary left: $(Get-Hex $pArchLeft) (RGB: $($pArchLeft.R), $($pArchLeft.G), $($pArchLeft.B))"
Write-Output "Arch behind plant: $(Get-Hex $pArchPlant) (RGB: $($pArchPlant.R), $($pArchPlant.G), $($pArchPlant.B))"
Write-Output "Arch top center: $(Get-Hex $pArchTop) (RGB: $($pArchTop.R), $($pArchTop.G), $($pArchTop.B))"
Write-Output "Arch center behind laptop: $(Get-Hex $pArchCenter) (RGB: $($pArchCenter.R), $($pArchCenter.G), $($pArchCenter.B))"
Write-Output "Arch right side: $(Get-Hex $pArchRight) (RGB: $($pArchRight.R), $($pArchRight.G), $($pArchRight.B))"

$img.Dispose()
$bmp.Dispose()
