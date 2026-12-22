# Creates the workflow labels in the current GitHub repo.
# Run from the repo root in PowerShell:  .\scripts\setup-github.ps1
# Needs: gh auth login

$labels = @(
  @{ name = "jovahagyasra-var"; color = "FBCA04"; desc = "Az uzleti elemzo megirta, emberi jovahagyasra var" },
  @{ name = "jovahagyva";       color = "0E8A16"; desc = "Ember jovahagyta, indulhat a fejlesztes" },
  @{ name = "fejlesztes-alatt"; color = "1D76DB"; desc = "Agent dolgozik rajta" },
  @{ name = "elakadt";          color = "B60205"; desc = "Az agent elakadt, ember kell" },
  @{ name = "ember-review";     color = "5319E7"; desc = "PR kesz, emberi atnezesre es merge-re var" },
  @{ name = "funkcio";          color = "A2EEEF"; desc = "Uj funkcio" },
  @{ name = "hiba";             color = "D73A4A"; desc = "Hiba" },
  @{ name = "prioritas-magas";  color = "E99695"; desc = "Ezzel kezdjen a karmester" }
)

foreach ($l in $labels) {
  gh label create $l.name --color $l.color --description $l.desc --force
}

Write-Host "Labels ready."
