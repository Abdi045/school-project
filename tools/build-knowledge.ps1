# =====================================================================
#  build-knowledge.ps1
#  Makes knowledge.json: the facts the AI chatbot is allowed to use.
#
#  It reads two files from the website folder:
#    - data.js          (the internships and the survey answers)
#    - careertips.html  (the career tips)
#  and writes knowledge.json next to index.html.
#
#  Run it again every time you change data.js or careertips.html.
#  How to run (from the website folder, in PowerShell):
#    powershell -ExecutionPolicy Bypass -File tools\build-knowledge.ps1
#
#  Only English text goes into knowledge.json.
#  The AI translates to Dutch by itself when the user picks Dutch.
# =====================================================================

# Stop at the first error, so we never write a half-finished file.
$ErrorActionPreference = "Stop"

# The website folder is one folder up from this script (tools\..).
$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$dataPath = Join-Path $root "data.js"
$tipsPath = Join-Path $root "careertips.html"
$outPath  = Join-Path $root "knowledge.json"

# Read both files as UTF-8 (so characters like the euro sign stay correct).
$utf8 = New-Object System.Text.UTF8Encoding($false)   # $false = no BOM
$dataText = [System.IO.File]::ReadAllText($dataPath, $utf8)
$tipsText = [System.IO.File]::ReadAllText($tipsPath, $utf8)


# ---------------------------------------------------------------------
#  Helper: take a JavaScript array from data.js and turn it into objects.
#  data.js is JavaScript, not JSON. The difference here is that the
#  keys have no quotes:  company: "..."  instead of  "company": "..."
#  So we cut out the array and put quotes around the keys.
# ---------------------------------------------------------------------
function Get-JsArray($text, $name) {
    # Find "const NAME = [" and the "];" at the start of a line after it.
    $start = $text.IndexOf("const $name = [")
    if ($start -lt 0) { throw "Could not find 'const $name = [' in data.js" }
    $start = $text.IndexOf("[", $start)
    $end = $text.IndexOf("`n];", $start)
    if ($end -lt 0) { throw "Could not find the end '];' of $name in data.js" }
    $js = $text.Substring($start, $end - $start + 2)   # +2 keeps "`n]"

    # Remove // comments (JSON has no comments). We only remove a comment
    # at the start of a line or right after a comma, so the "//" inside
    # links like "https://..." is not touched.
    $js = $js -replace '(?m)(^|,)[ \t]*//[^\r\n]*', '$1'

    # Put quotes around keys at the start of a line:  title:  ->  "title":
    $json = $js -replace '(?m)^(\s*)([a-zA-Z]+):', '$1"$2":'

    # JSON does not allow a comma right before } or ], so remove those.
    $json = $json -replace ',(\s*[\]}])', '$1'

    return ($json | ConvertFrom-Json)
}


# ---------------------------------------------------------------------
#  1. The date the listings were last checked (English version)
#     data.js has:  const LAST_CHECKED = { en: "11 December 2026", ... };
# ---------------------------------------------------------------------
$match = [regex]::Match($dataText, 'const LAST_CHECKED\s*=\s*\{\s*en:\s*"([^"]*)"')
if (-not $match.Success) { throw "Could not find LAST_CHECKED in data.js" }
$updated = $match.Groups[1].Value


# ---------------------------------------------------------------------
#  2. The internships (English fields only, we skip the "nl" part)
# ---------------------------------------------------------------------
$internships = @()
foreach ($job in (Get-JsArray $dataText "INTERNSHIPS")) {

    # Make one readable pay text, for example "Paid, 775 euro / month" (with the euro sign).
    $pay = $job.payType
    if ($job.payAmount) { $pay = "$pay, $($job.payAmount)" }

    # [ordered] keeps the fields in this order in the JSON file.
    $internships += [ordered]@{
        company      = $job.company
        title        = $job.title
        field        = $job.field
        location     = $job.location
        level        = $job.level
        pay          = $pay
        language     = $job.language
        start        = $job.start
        duration     = $job.duration
        deadline     = $job.deadline
        description  = $job.description
        requirements = @($job.requirements)   # @() = always a list
        howToApply   = $job.howToApply
        url          = $job.url
    }
}


# ---------------------------------------------------------------------
#  3. Survey facts
#     We only COUNT the answers. No company names, no review texts,
#     nothing that could tell who a student is.
# ---------------------------------------------------------------------
$reviews = @(Get-JsArray $dataText "REVIEWS")
$total = $reviews.Count

$paid        = @($reviews | Where-Object { $_.pay -eq "Paid" }).Count
$notPaid     = $total - $paid
$jobOffer    = @($reviews | Where-Object { $_.returnOffer -like "Yes*" }).Count
$recommend   = @($reviews | Where-Object { $_.recommend -eq "Yes" }).Count
$viaNetwork  = @($reviews | Where-Object { $_.foundVia -match "LinkedIn|personal network" }).Count

# Average rating with one decimal. InvariantCulture makes sure we get
# "4.3" and not "4,3" on a Dutch computer.
$average = ($reviews | Measure-Object -Property rating -Average).Average
$averageText = $average.ToString("0.0", [System.Globalization.CultureInfo]::InvariantCulture)

$facts = @(
    "$paid of $total students had a paid internship",
    "$notPaid of $total students had an unpaid internship or only an expense allowance",
    "Average rating of their internship: $averageText out of 5",
    "$jobOffer of $total got a job offer from their internship company",
    "$viaNetwork of $total found their internship through LinkedIn or their personal network",
    "$recommend of $total would recommend their internship company"
)


# ---------------------------------------------------------------------
#  4. Career tips from careertips.html
#     Each section looks like:  <section ... id="land"> ... </section>
#     Each tip looks like:
#       <div class="tip"><p><span class="en">TEXT</span><span class="nl">...
# ---------------------------------------------------------------------
function Get-Tips($html, $id) {
    # Cut out only this section.
    $start = $html.IndexOf("id=""$id""")
    if ($start -lt 0) { throw "Could not find section id=""$id"" in careertips.html" }
    $end = $html.IndexOf("</section>", $start)
    $section = $html.Substring($start, $end - $start)

    $list = @()
    $pattern = '<div class="tip"><p><span class="en">(.*?)</span>'
    foreach ($m in [regex]::Matches($section, $pattern)) {
        # Turn &amp; into &, &quot; into " and so on.
        $tip = [System.Net.WebUtility]::HtmlDecode($m.Groups[1].Value)
        # Remove curly quotes around the whole tip, if there are any.
        $tip = $tip.Trim().Trim([char]0x201C, [char]0x201D, '"').Trim()
        $list += $tip
    }
    return ,$list   # the comma keeps it a list, even with one tip
}

$tips = [ordered]@{
    land     = Get-Tips $tipsText "land"
    advice   = Get-Tips $tipsText "advice"
    mistakes = Get-Tips $tipsText "mistakes"
    during   = Get-Tips $tipsText "during"
}


# ---------------------------------------------------------------------
#  5. Put everything together and write knowledge.json
# ---------------------------------------------------------------------
$knowledge = [ordered]@{
    updated     = $updated
    internships = $internships
    tips        = $tips
    survey      = [ordered]@{ respondents = $total; facts = $facts }
    site        = [ordered]@{
        pages = [ordered]@{
            "Home"        = "index.html"
            "Internships" = "Internships.html"
            "Career Tips" = "careertips.html"
            "My Chatbot"  = "Mychatbot.html"
            "My Account"  = "Myaccount.html"
        }
    }
}

# -Compress = no extra spaces, so the file is smaller for the AI.
# -Depth 6  = also write the lists inside the objects.
$json = $knowledge | ConvertTo-Json -Depth 6 -Compress

# PowerShell 5.1 writes the characters & ' < > as codes (backslash, u, 0026 for &).
# That is valid JSON, but harder to read, so we change them back.
foreach ($c in @('&', "'", '<', '>')) {
    $code = '\u{0:x4}' -f [int][char]$c     # makes the code for this character
    $json = $json.Replace($code, $c)
}

# Write as UTF-8 without BOM (a BOM can break JSON readers).
[System.IO.File]::WriteAllText($outPath, $json, $utf8)

Write-Host "knowledge.json written:"
Write-Host "  internships: $($internships.Count)"
Write-Host "  tips: land $($tips.land.Count), advice $($tips.advice.Count), mistakes $($tips.mistakes.Count), during $($tips.during.Count)"
Write-Host "  survey: $total answers, $($facts.Count) facts"
Write-Host "  size: $([math]::Round((Get-Item $outPath).Length / 1KB, 1)) KB"
