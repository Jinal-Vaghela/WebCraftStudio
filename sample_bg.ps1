Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile((Resolve-Path "assets/hero-banner-ref.jpg").Path)
$bmp = New-Object System.Drawing.Bitmap $img

Write-Output "Image size: $($bmp.Width) x $($bmp.Height)"

# Sample points in the background area
# 1. Left of plant / top left of arch
# 2. Behind plant
# 3. Peak of arch
# 4. Right side sunlight area
# 5. Far right outside arch

function Get-Hex($color) {
    return "#{0:X2}{1:X2}{2:X2}" -f $color.R, $color.G, $color.B
}

$p1 = $bmp.GetPixel([int]($bmp.Width * 0.45), [int]($bmp.Height * 0.15))
$p2 = $bmp.GetPixel([int]($bmp.Width * 0.48), [int]($bmp.Height * 0.35))
$p3 = $bmp.GetPixel([int]($bmp.Width * 0.52), [int]($bmp.Height * 0.12))
$p4 = $bmp.GetPixel([int]($bmp.Width * 0.85), [int]($bmp.Height * 0.20))
$p5 = $bmp.GetPixel([int]($bmp.Width * 0.95), [int]($bmp.Height * 0.10))
$pBase = $bmp.GetPixel(50, 50)

Write-Output "Base background: $(Get-Hex $pBase) (RGB: $($pBase.R), $($pBase.G), $($pBase.B))"
Write-Output "Arch upper-left: $(Get-Hex $p1) (RGB: $($p1.R), $($p1.G), $($p1.B))"
Write-Output "Arch behind plant: $(Get-Hex $p2) (RGB: $($p2.R), $($p2.G), $($p2.B))"
Write-Output "Arch top peak: $(Get-Hex $p3) (RGB: $($p3.R), $($p3.G), $($p3.B))"
Write-Output "Arch right side: $(Get-Hex $p4) (RGB: $($p4.R), $($p4.G), $($p4.B))"
Write-Output "Arch far right: $(Get-Hex $p5) (RGB: $($p5.R), $($p5.G), $($p5.B))"

$img.Dispose()
$bmp.Dispose()
