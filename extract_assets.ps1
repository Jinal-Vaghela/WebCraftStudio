Add-Type -AssemblyName System.Drawing

$sourcePath = (Resolve-Path "assets/design-full-ref.jpg").Path
$img = [System.Drawing.Image]::FromFile($sourcePath)

# 1. Hero Device Stage (Laptop, potted plant, smartphone, marble plinth)
$w1 = [int]($img.Width * 0.60)
$h1 = [int]($img.Height * 0.26)
$x1 = [int]($img.Width * 0.40)
$y1 = [int]($img.Height * 0.045)

$crop1 = New-Object System.Drawing.Bitmap $w1, $h1
$g1 = [System.Drawing.Graphics]::FromImage($crop1)
$g1.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$srcRect1 = New-Object System.Drawing.Rectangle $x1, $y1, $w1, $h1
$dstRect1 = New-Object System.Drawing.Rectangle 0, 0, $w1, $h1
$g1.DrawImage($img, $dstRect1, $srcRect1, [System.Drawing.GraphicsUnit]::Pixel)
$crop1.Save("assets/hero-device-stage.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g1.Dispose()
$crop1.Dispose()

# 2. Modern Development Studio Workspace (About section)
$w2 = [int]($img.Width * 0.36)
$h2 = [int]($img.Height * 0.165)
$x2 = [int]($img.Width * 0.04)
$y2 = [int]($img.Height * 0.32)

$crop2 = New-Object System.Drawing.Bitmap $w2, $h2
$g2 = [System.Drawing.Graphics]::FromImage($crop2)
$g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$srcRect2 = New-Object System.Drawing.Rectangle $x2, $y2, $w2, $h2
$dstRect2 = New-Object System.Drawing.Rectangle 0, 0, $w2, $h2
$g2.DrawImage($img, $dstRect2, $srcRect2, [System.Drawing.GraphicsUnit]::Pixel)
$crop2.Save("assets/about-studio.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g2.Dispose()
$crop2.Dispose()

# 3. Project Mockups
# E-Commerce Platform
$w3 = [int]($img.Width * 0.25)
$h3 = [int]($img.Height * 0.125)
$x3 = [int]($img.Width * 0.05)
$y3 = [int]($img.Height * 0.72)

$crop3 = New-Object System.Drawing.Bitmap $w3, $h3
$g3 = [System.Drawing.Graphics]::FromImage($crop3)
$g3.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$srcRect3 = New-Object System.Drawing.Rectangle $x3, $y3, $w3, $h3
$dstRect3 = New-Object System.Drawing.Rectangle 0, 0, $w3, $h3
$g3.DrawImage($img, $dstRect3, $srcRect3, [System.Drawing.GraphicsUnit]::Pixel)
$crop3.Save("assets/project-ecommerce.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g3.Dispose()
$crop3.Dispose()

# Business Web App
$x4 = [int]($img.Width * 0.32)
$crop4 = New-Object System.Drawing.Bitmap $w3, $h3
$g4 = [System.Drawing.Graphics]::FromImage($crop4)
$g4.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$srcRect4 = New-Object System.Drawing.Rectangle $x4, $y3, $w3, $h3
$dstRect4 = New-Object System.Drawing.Rectangle 0, 0, $w3, $h3
$g4.DrawImage($img, $dstRect4, $srcRect4, [System.Drawing.GraphicsUnit]::Pixel)
$crop4.Save("assets/project-business.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g4.Dispose()
$crop4.Dispose()

# Mobile App
$x5 = [int]($img.Width * 0.59)
$crop5 = New-Object System.Drawing.Bitmap $w3, $h3
$g5 = [System.Drawing.Graphics]::FromImage($crop5)
$g5.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$srcRect5 = New-Object System.Drawing.Rectangle $x5, $y3, $w3, $h3
$dstRect5 = New-Object System.Drawing.Rectangle 0, 0, $w3, $h3
$g5.DrawImage($img, $dstRect5, $srcRect5, [System.Drawing.GraphicsUnit]::Pixel)
$crop5.Save("assets/project-mobile.jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g5.Dispose()
$crop5.Dispose()

$img.Dispose()
Write-Output "Assets successfully extracted from design!"
