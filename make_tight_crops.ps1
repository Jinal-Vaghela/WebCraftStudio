Add-Type -AssemblyName System.Drawing

# Crop Smartphone tightly to content
$phonePath = (Resolve-Path "assets/Webcraft Studio Smartphone Mockup.png").Path
$phoneImg = [System.Drawing.Image]::FromFile($phonePath)
$cropPhone = New-Object System.Drawing.Bitmap 640, 1000
$gPhone = [System.Drawing.Graphics]::FromImage($cropPhone)
$gPhone.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$srcPhone = New-Object System.Drawing.Rectangle 464, 0, 640, 1000
$dstPhone = New-Object System.Drawing.Rectangle 0, 0, 640, 1000
$gPhone.DrawImage($phoneImg, $dstPhone, $srcPhone, [System.Drawing.GraphicsUnit]::Pixel)
$cropPhone.Save("assets/phone-tight.png", [System.Drawing.Imaging.ImageFormat]::Png)
$gPhone.Dispose()
$cropPhone.Dispose()
$phoneImg.Dispose()

# Crop Laptop tightly to content
$laptopPath = (Resolve-Path "assets/Webcraft Studio Dashboard Laptop Cutout.png").Path
$laptopImg = [System.Drawing.Image]::FromFile($laptopPath)
$cropLaptop = New-Object System.Drawing.Bitmap 1400, 930
$gLaptop = [System.Drawing.Graphics]::FromImage($cropLaptop)
$gLaptop.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$srcLaptop = New-Object System.Drawing.Rectangle 60, 60, 1400, 930
$dstLaptop = New-Object System.Drawing.Rectangle 0, 0, 1400, 930
$gLaptop.DrawImage($laptopImg, $dstLaptop, $srcLaptop, [System.Drawing.GraphicsUnit]::Pixel)
$cropLaptop.Save("assets/laptop-tight.png", [System.Drawing.Imaging.ImageFormat]::Png)
$gLaptop.Dispose()
$cropLaptop.Dispose()
$laptopImg.Dispose()

Write-Output "Tight crops generated successfully!"
