<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-market-sizing-tam-sam-som.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-market-sizing-tam-sam-som'
)

$ErrorActionPreference = 'Stop'
$SkillId = '457'
$SkillSlug = 'res-market-sizing-tam-sam-som'
$RepoUrl = 'https://github.com/vbc-official/res-market-sizing-tam-sam-som.git'

$RequiredInputs = @(
    @{ Field = 'Product & Value Proposition'; Detail = 'What is being sold, pricing model (SaaS, transactional, hardware), and expected ACV/ARPU.' },
    @{ Field = 'Target Customer Segments'; Detail = 'Ideal customer profiles (company size, vertical, persona, or consumer demographic).' },
    @{ Field = 'Geographic & Delivery Scope'; Detail = 'Target regions, languages, compliance certifications, and distribution channels.' },
    @{ Field = 'Time Horizon'; Detail = 'Target year(s) for SOM capture (typically Year 1-3 or Year 5).' }
)
$Checklist = @(
    'Bottoms-up TAM, SAM, and SOM calculation model with explicit formulas.',
    'Top-down vs. bottoms-up reconciliation note explaining any variance.',
    'Bear / Base / Bull sensitivity table on ACV and adoption rate.',
    'Cited assumption register linking every count and benchmark to its source.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Defensible Top-Down and Bottoms-Up TAM, SAM, and SOM Market Sizing'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
