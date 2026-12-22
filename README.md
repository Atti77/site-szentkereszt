# Weboldal-sablon

Statikus, backend nélküli weboldal helyi ügyfeleknek (Next.js, Tailwind CSS). Az első típus: **település**.
A sablon egy kitalált települést, Mintafalvát mutatja be.

## Megnézés helyben

```
npm install
npm run dev
```

Ezután: http://localhost:3000 (magyar) és http://localhost:3000/sk (második nyelv).

A kész, feltölthető oldalt az `npm run build` az `out/` mappába teszi. A buildhez internet kell, mert ekkor
tölti le a betűtípusokat (a látogató böngészője már nem fordul a Google-höz).

## Új ügyfél oldala

A komponensekhez nem kell nyúlni, ezeket kell átírni:

| Fájl | Mi van benne |
|---|---|
| `content/site.ts` | Az ügyfél összes szövege és adata, a szekciók sorrendje és ki/be kapcsolása, a második nyelv |
| `content/theme.ts` | Színek, betűtípusok, lekerekítés |
| `content/ui.ts` | Közös feliratok (gombok, űrlapmezők, hibaüzenetek), ritkán kell módosítani |
| `public/` | Képek (WebP/AVIF, előre méretezve) és letölthető fájlok |
| `docs/brief.md` | Az ügyfél briefje |

- **Szekció ki- és bekapcsolása:** `sections` lista, `enabled: true / false`. A menüpontja és a rá mutató
  gombok is eltűnnek. A sorrend a lista sorrendje; a lábléc mindig alul marad.
- **Második nyelv:** `secondLanguage`. A szöveg `{ hu: "...", sk: "..." }` alakú; ha nincs fordítás, a magyar jelenik meg.
- **Hiányzó adat:** `[HELYKITÖLTŐ: mi hiányzik]`. Az oldalon sárga kiemeléssel látszik.
- **Hiányzó kép:** ha nincs `src`, vagy a kép nem töltődik be, semleges rajz jelenik meg.
- **Minta tartalom:** `sample: true` az eseménynél és a hírnél. Élesítéskor vegye ki: a minta események a
  dátumuk után is látszanak, a valódiak maguktól eltűnnek.
- **Telefonszám:** a látható szöveget (`display`) és a hívott számot (`number`) is át kell írni.

## Élesítés előtt

1. Nincs az oldalon `[HELYKITÖLTŐ: ...]` és minta tartalom.
2. `sampleBanner.enabled: false`.
3. Az ügyfél jóváhagyta: `approvedByClient: true` (addig `noindex`, a Google nem listázza) és `url` kitöltve.
4. A demó űrlapok (időpontfoglalás, esemény-beküldés, hírlevél) kikapcsolva vagy valódi szolgáltatásra cserélve.

## Ellenőrzés

`npm run lint`, `npx tsc --noEmit`, `npm run build`
