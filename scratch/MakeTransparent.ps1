Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile("public\logo.png")
$bmp = new-object System.Drawing.Bitmap($img)
$img.Dispose()
$bmp.MakeTransparent([System.Drawing.Color]::White)
$bmp.Save("public\logo.png", [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Host "Logo successfully made transparent!"
