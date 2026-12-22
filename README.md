# Pilisszentkereszt – bemutató oldal

Statikus, backend nélküli bemutató weboldal (Next.js, Tailwind CSS), a `site-template` települési sablonjából.
Nem hivatalos oldal, minden adata minta. Brief: `docs/brief.md`, a fotók forrása: `docs/kepek.md`.

## Megnézés helyben

```
npm install
npm run dev
```

Ezután: http://localhost:3000 (magyar) és http://localhost:3000/sk (második nyelv).

A hivatali felület (bemutató): http://localhost:3000/admin

A kész, feltölthető oldalt az `npm run build` az `out/` mappába teszi.

## Tartalom átírása

A komponensekhez nem kell nyúlni, ezeket kell átírni:

| Fájl | Mi van benne |
|---|---|
| `content/site.ts` | Az ügyfél összes szövege és adata, a szekciók sorrendje és ki/be kapcsolása, a második nyelv |
| `content/theme.ts` | Színek, betűtípusok, lekerekítés |
| `content/admin.ts` | A hivatali felület szövegei, a sürgős közlemények sablonjai |
| `content/demo.ts` | A bemutató elején jóváhagyásra váró minta események |
| `content/ui.ts` | Közös feliratok (gombok, űrlapmezők, hibaüzenetek), ritkán kell módosítani |
| `public/` | Képek (WebP/AVIF, előre méretezve) és letölthető fájlok |
| `assets/fonts/` | A két betűtípus (OFL licenc), a magyar és a szlovák betűkre szűkítve |
| `docs/brief.md` | Az ügyfél briefje |

- **Szekció ki- és bekapcsolása:** `sections` lista, `enabled: true / false`. A menüpontja és a rá mutató
  gombok is eltűnnek. A sorrend a lista sorrendje; a lábléc mindig alul marad.
- **Második nyelv:** `secondLanguage`. A szöveg `{ hu: "...", sk: "..." }` alakú; ha nincs fordítás, a magyar jelenik meg.
- **Mintaadatok:** az üzleti oldal kérésére (#1 issue) itt kitalált mintaadat van a `[HELYKITÖLTŐ: ...]` helyett.
  Amíg ez így van, a felső sáv nem kapcsolható ki.
- **Illusztráció:** `illustration: true` a képnél, ha nem a helyszínen készült. Ez teszi rá a feliratot.
- **Hiányzó kép:** ha nincs `src`, vagy a kép nem töltődik be, semleges rajz jelenik meg.
- **Minta tartalom:** `sample: true` az eseménynél és a hírnél. Élesítéskor vegye ki: a minta események a
  dátumuk után is látszanak, a valódiak maguktól eltűnnek.
- **Betűtípus:** a fájlokban csak a latin alapbetűk, U+00A0–U+017F és a gyakori írásjelek vannak. Más nyelvhez
  vagy betűhöz a Google Fonts eredetijéből új szűkített WOFF2 kell (pl. `subset-font` csomag, 400–700 vastagság).
- **Telefonszám:** a látható szöveget (`display`) és a hívott számot (`number`) is át kell írni.
- **Időpontfoglalás:** a külső foglaló címe egy helyen, a `bookingUrl` mezőben állítható be, a bemutató figyelmeztetés pedig a `bookingDemoWarning` mezővel kapcsolható ki/be. Ha nincs megadva cím, a foglalás gombok helyett a hivatal telefonszáma látszik.

## Hivatali felület (bemutató)

Az `/admin/` oldalon a hivatal elbírálja a beküldött eseményeket, lemondhatja a közzétett események egy-egy alkalmát,
sürgős közleményt tesz ki, és megnézi a heti hírlevél előnézetét. Nincs jelszó és nincs adatbázis: minden a böngésző
tárhelyén (`localStorage`) marad, ezért csak abban a böngészőben látszik, ahol készült. A kezelése a `lib/demoStore.ts`
fájlban van.

## Élesítés előtt

1. Minden mintaadat (elérhetőség, nyitvatartás, események, hírek, képek) valódira cserélve.
2. `sampleBanner.enabled: false`.
3. Az ügyfél jóváhagyta: `approvedByClient: true` (addig `noindex`, a Google nem listázza) és `url` kitöltve.
4. A demó űrlapok (esemény-beküldés, hírlevél) kikapcsolva vagy valódi szolgáltatásra cserélve, a `bookingUrl` éles foglaló oldalra állítva, és `bookingDemoWarning: false`.
5. A hivatali felület (`app/admin/`) és a láblécben a linkje (`adminLink`) törölve, vagy valódi belépéssel és
   adatbázissal kiváltva.

## Ellenőrzés

`npm run lint`, `npx tsc --noEmit`, `npm run build`
