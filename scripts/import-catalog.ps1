$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$catalogRoot = Join-Path $projectRoot 'perfumes'
$outputPath = Join-Path $projectRoot 'assets\data\catalog.local.json'
$brandNames = @{ oboticario = ('O Botic' + [char]0xE1 + 'rio'); oui = 'O.U.i'; avon = 'Avon'; eudora = 'Eudora'; natura = 'Natura' }

function Label([string]$value) {
  if ([string]::IsNullOrWhiteSpace($value)) { return $null }
  (($value -split '-') | ForEach-Object { if ($_.Length) { $_.Substring(0,1).ToUpperInvariant() + $_.Substring(1) } }) -join ' '
}
function Key([string]$value) { if ($null -eq $value) { return '' }; return (($value.ToLowerInvariant()) -replace '[^a-z0-9]', '') }
function CanonicalPath([string]$path) {
  ($path.ToLowerInvariant() -replace 'avon-m', 'avon' -replace 'lyra-happy', 'lyra-happy' -replace 'nina-secrets-bloom', 'niina-secrets-bloom')
}
function Existing($item, [string]$name, $fallback = $null) {
  if ($null -ne $item -and $null -ne $item.PSObject.Properties[$name]) { return $item.PSObject.Properties[$name].Value }
  return $fallback
}

$existing = @()
if (Test-Path $outputPath) { $existing = @(Get-Content -Raw -Encoding UTF8 $outputPath | ConvertFrom-Json) }
$byImage = @{}
foreach ($item in $existing) { foreach ($image in @($item.images)) { if ($image) { $byImage[(CanonicalPath $image)] = $item } } }
$records = @()
$seen = @{}
$extensions = @('.webp', '.png', '.jpg', '.jpeg', '.avif')

Get-ChildItem $catalogRoot -Directory -Recurse | Where-Object { @(Get-ChildItem $_.FullName -Directory).Count -eq 0 } | ForEach-Object {
  $relative = $_.FullName.Substring($catalogRoot.Length).TrimStart('\')
  $parts = $relative -split '\\'
  if ($parts.Count -lt 3) { return }
  $category = $parts[0].ToLowerInvariant(); $brandKey = $parts[1].ToLowerInvariant()
  $hasLine = $parts.Count -ge 4
  $lineKey = if ($hasLine) { $parts[2].ToLowerInvariant() } else { $null }
  $productKey = if ($hasLine) { ($parts[3..($parts.Count - 1)] -join '-') } else { $parts[2] }
  $id = if ($hasLine) { "$category-$brandKey-$lineKey-$productKey" } else { "$category-$brandKey-$productKey" }
  if ($seen.ContainsKey($id)) { return }; $seen[$id] = $true
  $images = @(Get-ChildItem $_.FullName -File | Where-Object { $extensions -contains $_.Extension.ToLowerInvariant() } | Sort-Object Name | ForEach-Object { $_.FullName.Substring($projectRoot.Length + 1).Replace('\','/') })
  $old = $null
  foreach ($image in $images) { if ($byImage.ContainsKey((CanonicalPath $image))) { $old = $byImage[(CanonicalPath $image)]; break } }
  if ($null -eq $old) { $old = @($existing | Where-Object { $_.category -eq $category -and (Key $_.name) -eq (Key (Label $productKey)) })[0] }
  $brand = if ($brandNames.ContainsKey($brandKey)) { $brandNames[$brandKey] } else { Label $brandKey }
  $records += [ordered]@{
    id = $id; name = Existing $old 'name' (Label $productKey); brand = $brand
    line = if ($hasLine) { Existing $old 'line' (Label $lineKey) } else { Existing $old 'line' '' }
    category = Existing $old 'category' $category; family = Existing $old 'family' ''; volume = Existing $old 'volume' ''
    price = Existing $old 'price' $null; sale_price = Existing $old 'sale_price' $null; description = Existing $old 'description' ''
    notes_top = Existing $old 'notes_top' ''; notes_heart = Existing $old 'notes_heart' ''; notes_base = Existing $old 'notes_base' ''
    published = Existing $old 'published' $false; developmentOnly = $true; review_status = if ($old) { Existing $old 'review_status' 'pending' } else { 'pending' }
    available = Existing $old 'available' $false; images = $images
  }
}
$records | Sort-Object category, brand, line, name, id | ConvertTo-Json -Depth 12 | Set-Content -Encoding UTF8 $outputPath
$withImages = @($records | Where-Object { @($_.images).Count -gt 0 }).Count
$withoutImages = @($records | Where-Object { @($_.images).Count -eq 0 }).Count
Write-Host "Catálogo local gerado: $($records.Count) produtos; $withImages com imagens; $withoutImages pendentes sem imagens."
