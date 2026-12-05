Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile("C:/Users/DELL/.gemini/antigravity/brain/e803cc82-698a-400e-b0aa-7a9e686ea326/.user_uploaded/media_1795520722893_e554334a.jpg")
$bmp = New-Object System.Drawing.Bitmap $img

# Look at points across row y=100
for ($x = 100; $x -lt $bmp.Width; $x += 40) {
    $c = $bmp.GetPixel($x, 100)
    $hex = "#{0:X2}{1:X2}{2:X2}" -f $c.R, $c.G, $c.B
    Write-Output "x=$x, y=100: $hex (R=$($c.R), G=$($c.G), B=$($c.B))"
}

$img.Dispose()
$bmp.Dispose()
