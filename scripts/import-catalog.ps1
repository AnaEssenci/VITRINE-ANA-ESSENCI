$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$outputPath = Join-Path $projectRoot 'assets\data\catalog.local.json'
$extensions = @('.webp', '.png', '.jpg', '.jpeg', '.avif')
$brandNames = @{ oboticario = ('O Botic' + [char]0xE1 + 'rio'); oui = 'O.U.i'; avon = 'Avon'; eudora = 'Eudora'; natura = 'Natura' }
$kitBrands = @{
  'kit-coffee-woman-seduction-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-egeo-choc-3-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-egeo-dolce-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-elysee-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-floratta-red-passion-nativa-spa-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-lily-acetinados-3-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-liz-3-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-liz-sublime-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-eudora-rose-3-itens' = 'Eudora'
  'kit-her-code-2-itens' = 'Eudora'
  'kit-her-code-touch-2-itens' = 'Eudora'
  'kit-imensi' = 'Eudora'
  'kit-magnific-rouge-camelia-2-itens' = 'Eudora'
  'kit-niina-secrets-3-itens' = 'Eudora'
  'kit-kaiak-classico-feminino' = 'Natura'
  'kit-kriska-drama' = 'Natura'
  'kit-meu-primeiro-humor' = 'Natura'
  'kit-natura-cuidados-feminino' = 'Natura'
  'kit-natura-tododia' = 'Natura'
  'kit-boticollection-portinari-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-celebre-agora-masculino-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-clash-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-egeo-blue-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-egeo-bomb-black-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-egeo-bomb-black-2-itens-v2' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-malbec-3-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-malbec-black-3-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-malbec-eau-de-parfum-3-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-malbec-gold-3-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-quasar-classic-2-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-uomini-black-3-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-zaad-3-itens' = ('O Botic' + [char]0xE1 + 'rio')
  'kit-essencial-tradicional-masculino' = 'Natura'
  'kit-kaiak-aventura-masculino' = 'Natura'
  'kit-kaiak-classico-masculino' = 'Natura'
  'kit-natura-homem-coragio-e-homem-3-itens' = 'Natura'
  'kit-eudora-h' = 'Eudora'
}

function Label([string]$value) {
  if ([string]::IsNullOrWhiteSpace($value)) { return $null }
  (($value -split '-') | ForEach-Object { if ($_.Length) { $_.Substring(0,1).ToUpperInvariant() + $_.Substring(1) } }) -join ' '
}
function Key([string]$value) { if ($null -eq $value) { return '' }; return (($value.ToLowerInvariant()) -replace '[^a-z0-9]', '') }
function CanonicalPath([string]$path) { return $path.ToLowerInvariant().Replace('avon-m', 'avon').Replace('nina-secrets-bloom', 'niina-secrets-bloom') }
function Existing($item, [string]$name, $fallback = $null) { if ($null -ne $item -and $null -ne $item.PSObject.Properties[$name]) { return $item.PSObject.Properties[$name].Value }; return $fallback }
function ImageFiles([string]$directory) { @(Get-ChildItem -LiteralPath $directory -File -Force | Where-Object { $extensions -contains $_.Extension.ToLowerInvariant() } | Sort-Object Name) }

$existing = @()
if (Test-Path -LiteralPath $outputPath) { $existing = @(Get-Content -LiteralPath $outputPath -Raw -Encoding UTF8 | ConvertFrom-Json) }
$byImage = @{}
foreach ($item in $existing) { foreach ($image in @($item.images)) { if ($image) { $byImage[(CanonicalPath $image)] = $item } } }
$records = [System.Collections.Generic.List[object]]::new()
$seen = @{}
$roots = @(
  [ordered]@{ Path = Join-Path $projectRoot 'perfumes'; Kind = 'perfume' },
  [ordered]@{ Path = Join-Path $projectRoot 'kits'; Kind = 'kit' }
)

foreach ($rootInfo in $roots) {
  if (-not (Test-Path -LiteralPath $rootInfo.Path -PathType Container)) { continue }
  $leaves = Get-ChildItem -LiteralPath $rootInfo.Path -Directory -Recurse -Force | Where-Object { @(Get-ChildItem -LiteralPath $_.FullName -Directory -Force).Count -eq 0 }
  foreach ($directory in $leaves) {
    $relative = $directory.FullName.Substring($rootInfo.Path.Length).TrimStart('\')
    $parts = $relative -split '\\'
    if ($rootInfo.Kind -eq 'perfume' -and $parts.Count -lt 3) { continue }
    if ($rootInfo.Kind -eq 'kit' -and $parts.Count -lt 2) { continue }

    if ($rootInfo.Kind -eq 'kit') {
      $category = 'kit'; $kitGender = $parts[0].ToLowerInvariant(); $brandKey = $null; $lineKey = ''; $productKey = ($parts[1..($parts.Count - 1)] -join '-').ToLowerInvariant(); $brand = if ($kitBrands.ContainsKey($productKey)) { $kitBrands[$productKey] } else { 'Marca em revisão' }; $id = "kit-$kitGender-$productKey"
    } else {
      $category = $parts[0].ToLowerInvariant(); $kitGender = $null; $brandKey = $parts[1].ToLowerInvariant(); $hasLine = $parts.Count -ge 4; $lineKey = if ($hasLine) { $parts[2].ToLowerInvariant() } else { '' }; $productKey = if ($hasLine) { ($parts[3..($parts.Count - 1)] -join '-').ToLowerInvariant() } else { $parts[2].ToLowerInvariant() }; $brand = if ($brandNames.ContainsKey($brandKey)) { $brandNames[$brandKey] } else { Label $brandKey }; $id = if ($hasLine) { "$category-$brandKey-$lineKey-$productKey" } else { "$category-$brandKey-$productKey" }
    }
    if ($seen.ContainsKey($id)) { throw "ID duplicado durante a importação: $id" }
    $seen[$id] = $true
    $images = @(ImageFiles $directory.FullName | ForEach-Object { $_.FullName.Substring($projectRoot.Length + 1).Replace('\','/') })
    $old = $null
    foreach ($image in $images) { if ($byImage.ContainsKey((CanonicalPath $image))) { $old = $byImage[(CanonicalPath $image)]; break } }
    if ($null -eq $old) { $old = @($existing | Where-Object { $_.id -eq $id })[0] }
    if ($null -eq $old) { $old = @($existing | Where-Object { $_.category -eq $category -and $_.kit_gender -eq $kitGender -and (Key $_.name) -eq (Key (Label $productKey)) })[0] }
    $record = [ordered]@{
      id = $id; name = Existing $old 'name' (Label $productKey); brand = Existing $old 'brand' $brand; line = if ($rootInfo.Kind -eq 'kit') { Existing $old 'line' '' } else { if ($lineKey) { Existing $old 'line' (Label $lineKey) } else { Existing $old 'line' '' } }; category = Existing $old 'category' $category; kit_gender = if ($rootInfo.Kind -eq 'kit') { $kitGender } else { Existing $old 'kit_gender' $null }; family = Existing $old 'family' ''; volume = Existing $old 'volume' ''; price = Existing $old 'price' $null; sale_price = Existing $old 'sale_price' $null; description = Existing $old 'description' ''; notes_top = Existing $old 'notes_top' ''; notes_heart = Existing $old 'notes_heart' ''; notes_base = Existing $old 'notes_base' ''; published = Existing $old 'published' $false; developmentOnly = $true; review_status = if ($old) { Existing $old 'review_status' 'pending' } else { 'pending' }; available = Existing $old 'available' $false; images = $images
    }
    [void]$records.Add($record)
  }
}

$records | Sort-Object category, kit_gender, brand, line, name, id | ConvertTo-Json -Depth 12 | Set-Content -LiteralPath $outputPath -Encoding UTF8
$withImages = @($records | Where-Object { @($_.images).Count -gt 0 }).Count
$withoutImages = @($records | Where-Object { @($_.images).Count -eq 0 }).Count
$kitCount = @($records | Where-Object { $_.category -eq 'kit' }).Count
$perfumeCount = @($records | Where-Object { $_.category -ne 'kit' }).Count
Write-Host "Catálogo local gerado: $($records.Count) produtos ($perfumeCount perfumes + $kitCount kits); $withImages com imagens; $withoutImages sem imagens."
