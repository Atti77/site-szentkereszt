---
name: referencia-oldal
description: Látványos, backend nélküli bemutató weboldalt készít vagy módosít helyi vállalkozásnak vagy önkormányzatnak (pl. falu, autószerelő, cukrászda) a site-template alapján. Használd minden weboldal-repóban végzett munkánál.
---

# Referencia weboldal

Cél: gyorsan elkészülő, mobilon is hibátlan, látványos oldal, ami meggyőzi a célszemélyt.
Backend nincs. Ha rábólint, ebből lesz az éles oldal.

## Ha a site-template repóban dolgozol

A sablon célja, hogy egy új ügyfél oldala főleg a `content/site.ts` és a `content/theme.ts` átírásával elkészüljön.
- Minden szekció egy komponens a `components/sections/` mappában, adatot propként vagy a `content/site.ts`-ből kap.
- Semmilyen ügyfélspecifikus szöveg ne legyen a komponensekben.
- Szekció ki/bekapcsolható és sorrendezhető a `content/site.ts`-ben.
- Szín, betűtípus, lekerekítés csak a `content/theme.ts`-ből (CSS változók / Tailwind téma).
- Legyen benne egy kitalált, egyértelműen mintaként jelölt példa-vállalkozás, hogy a sablon önmagában is jól mutasson.
- A `docs/brief.md` egy kitöltendő minta legyen.

## Ha egy ügyfél oldalán dolgozol (site-<nev>)

1. Olvasd el az issue-t, és írd át a `docs/brief.md`-t az issue alapján.
2. Állítsd be a `content/theme.ts`-t a hangulathoz (szín, betű).
3. Töltsd ki a `content/site.ts`-t. Ami nincs megadva: `[HELYKITÖLTŐ: ...]`.
4. Ha olyan szekció kell, ami a sablonban nincs: készítsd el ugyanabban a stílusban, és a PR-ban jelezd,
   hogy érdemes visszavinni a sablonba.
5. Típus szerinti ötletek:
   - **Település**: hírek/események, ügyintézés (nyitvatartás, letölthető nyomtatványok), intézmények, galéria, kapcsolat.
   - **Autószerelő**: szolgáltatások és irányárak, időpontfoglalás gomb, nyitvatartás, térkép, vélemények helye.
   - **Cukrászda**: termékek kategóriánként, egyedi torta rendelés (demó űrlap), nyitvatartás, galéria.

## Tartalom és jogok

- Valódi logót, fotót, véleményt csak akkor használj, ha az issue-ban megadták és a felhasználó rendelkezik vele.
  Egyébként jogtiszta stock vagy egyértelmű helykitöltő kép (`public/placeholder/`).
- Kitalált vélemény, ár, díj, „X éve a piacon” állítás nem kerülhet az oldalra.
- Amíg az ügyfél nem hagyta jóvá: `noindex`.

## Minőség

- Lighthouse mobil: Performance, Accessibility, SEO legalább 90.
- Képek optimalizálva (WebP/AVIF, megfelelő méret).
- A PR-ban: képernyőkép mobil és asztali nézetről, és a helykitöltők listája, hogy az üzleti oldal
  tudja, milyen adatot kell elkérni az ügyféltől.
