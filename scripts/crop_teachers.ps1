Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\dell\.gemini\antigravity-ide\brain\ddf41480-f99d-490b-9043-adfb05cb7d83\.user_uploaded\media_1793207499406.jpg"
$destDirDirectors = "d:\new website\public\images\directors"
$destDirTeachers = "d:\new website\public\images\teachers"

New-Item -ItemType Directory -Force -Path $destDirDirectors | Out-Null
New-Item -ItemType Directory -Force -Path $destDirTeachers | Out-Null

$img = [System.Drawing.Bitmap]::FromFile($srcPath)
$W = $img.Width
$H = $img.Height
Write-Host "Image Dimensions: Width=$W, Height=$H"

function Crop-Image($x, $y, $w, $h, $outputPath) {
    $rect = New-Object System.Drawing.Rectangle([int]$x, [int]$y, [int]$w, [int]$h)
    $cropped = $img.Clone($rect, $img.PixelFormat)
    $cropped.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $cropped.Dispose()
    Write-Host "Saved: $outputPath"
}

# 1. Hero Classroom Image
# Hero is roughly y: 4.5% to 21.5%, x: 42% to 98%
$heroX = [math]::Round($W * 0.42)
$heroY = [math]::Round($H * 0.045)
$heroW = [math]::Round($W * 0.56)
$heroH = [math]::Round($H * 0.17)
Crop-Image $heroX $heroY $heroW $heroH "d:\new website\public\images\teachers_hero_classroom.jpg"

# 2. Managing Directors (5 cards)
# Directors section: y is approx 28.5% to 35.8% for photo
# Let's crop each director photo
$dirY = [math]::Round($H * 0.287)
$dirH = [math]::Round($H * 0.071)
$dirW = [math]::Round($W * 0.152)

$dirXList = @(
    [math]::Round($W * 0.062),
    [math]::Round($W * 0.245),
    [math]::Round($W * 0.428),
    [math]::Round($W * 0.611),
    [math]::Round($W * 0.794)
)

$dirNames = @("rehan-khan", "faizan-ali", "ayesha-khan", "imran-shah", "bilal-ahmad")
for ($i = 0; $i -lt 5; $i++) {
    Crop-Image $dirXList[$i] $dirY $dirW $dirH "$destDirDirectors\$($dirNames[$i]).jpg"
}

# 3. Teachers (18 cards: 3 rows of 6)
$tW = [math]::Round($W * 0.125)
$tH = [math]::Round($H * 0.063)

$tRowY = @(
    [math]::Round($H * 0.513), # Row 1
    [math]::Round($H * 0.642), # Row 2
    [math]::Round($H * 0.763)  # Row 3
)

$tColX = @(
    [math]::Round($W * 0.060),
    [math]::Round($W * 0.212),
    [math]::Round($W * 0.364),
    [math]::Round($W * 0.518),
    [math]::Round($W * 0.665),
    [math]::Round($W * 0.817)
)

$tNames = @(
    # Row 1
    "sana-khan", "usman-ali", "ayesha-malik", "bilal-ahmed", "zara-khan", "hamza-tariq",
    # Row 2
    "saira-farooq", "fahad-khan", "neelam-shah", "asad-ullah", "hina-gul", "waqas-ahmad",
    # Row 3
    "rubina-khan", "faisal-javed", "tahira-bano", "shahzad-ali", "amina-riaz", "kamran-khan"
)

$idx = 0
for ($r = 0; $r -lt 3; $r++) {
    for ($c = 0; $c -lt 6; $c++) {
        Crop-Image $tColX[$c] $tRowY[$r] $tW $tH "$destDirTeachers\$($tNames[$idx]).jpg"
        $idx++
    }
}

$img.Dispose()
Write-Host "All cropping completed successfully!"
