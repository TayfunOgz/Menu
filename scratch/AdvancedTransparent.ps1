$code = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;

public class ImageProcessor {
    public static void MakeTransparent(string srcPath, string destPath) {
        using (Bitmap src = new Bitmap(srcPath)) {
            using (Bitmap dest = new Bitmap(src.Width, src.Height, PixelFormat.Format32bppArgb)) {
                for (int y = 0; y < src.Height; y++) {
                    for (int x = 0; x < src.Width; x++) {
                        Color c = src.GetPixel(x, y);
                        
                        // We want to make the white background transparent.
                        if (c.R > 210 && c.G > 210 && c.B > 210) {
                            int avg = (c.R + c.G + c.B) / 3;
                            int alpha = 0;
                            
                            // Anti-aliasing soft edge
                            if (avg < 250) {
                                alpha = 255 - ((avg - 210) * (255 / 40));
                            }
                            
                            if (alpha < 0) alpha = 0;
                            if (alpha > 255) alpha = 255;
                            
                            // To prevent white halo, set the rgb to the gold color but lower the alpha
                            // Gold is roughly 201, 169, 110
                            dest.SetPixel(x, y, Color.FromArgb(alpha, 201, 169, 110));
                        } else {
                            dest.SetPixel(x, y, Color.FromArgb(c.A, c.R, c.G, c.B));
                        }
                    }
                }
                dest.Save(destPath, ImageFormat.Png);
            }
        }
    }
}
"@

Add-Type -TypeDefinition $code -ReferencedAssemblies "System.Drawing"

$sourceImage = "C:\Users\tayfu\.gemini\antigravity\brain\a3f0d196-cd5a-4b6b-a967-0264f286af63\media__1778345819229.png"
$tmpImage = "c:\Users\tayfu\OneDrive\Masaüstü\Yeni klasör\maza-menu\scratch\logo_tmp.png"
$targetImage = "c:\Users\tayfu\OneDrive\Masaüstü\Yeni klasör\maza-menu\public\logo.png"

# Process it to temporary file to avoid locks
[ImageProcessor]::MakeTransparent($sourceImage, $tmpImage)

# Copy to final destination
Copy-Item -Path $tmpImage -Destination $targetImage -Force

Write-Host "Advanced transparency applied successfully!"
