# Netvibe – szabályok agenteknek (site)

Ezt a fájlt minden agent (Claude, Gemini/Antigravity stb.) elolvassa, mielőtt dolgozik.
Az első rész minden repóban ugyanaz, a repóra jellemző szabályok a végén vannak.

# Közös rész

## Kik vagyunk

Netvibe: automatizációs szolgáltatások kisvállalkozásoknak. Kétfős csapat:
- **Fejlesztő**: kód, adatbázis, infrastruktúra, deploy.
- **Üzleti oldal**: ügyfelek, üzleti logika, megjelenés, új ötletek. Nem programozó: neki szóló
  szöveget (issue összefoglaló, PR összefoglaló) egyszerű magyar nyelven írj.

## Repók

Minden repó ugyanannak a GitHub-felhasználónak a nevén van. A tulajdonos nevét így kapod meg:
`gh repo view --json owner -q .owner.login`

| Repó | Mire való |
|---|---|
| `netvibe-hq` | Üzleti döntések, ötletek, ügyfélprojektek leírása. Nincs kód. Itt dolgozik az üzleti agent. |
| `site-template` | Weboldal-sablon. Ebből készül minden ügyfél-weboldal. |
| `site-<nev>` | Egy-egy ügyfél weboldala (pl. `site-szentkereszt`, `site-cukraszda`, `site-autoszerelo`). |
| `husegkartya` | Google Wallet alapú hűségkártya rendszer (MVP). |
| `booking` | Időpontfoglaló SaaS (booking.netvibe.hu). Jelenleg szünetel. |

## Nyelv

- Felhasználói felület szövegei: **magyar**, helyes ékezetekkel. Alapértelmezés: magázás, hacsak az issue mást nem mond.
- Kód, változónevek, kódkommentek, commit üzenetek: **angol**. Commit formátum: Conventional Commits.

## Munkafolyamat (GitHub)

A feladatok egyetlen forrása a **GitHub issue**. Az állapotot címkék mutatják:

```
jovahagyasra-var → (EMBER) jovahagyva → fejlesztes-alatt → PR: draft → ember-review → (EMBER) merge → (EMBER) deploy
                                              ↘ elakadt (ember kell)
```

1. **Előbb issue, utána kód.** Fejlesztés csak jóváhagyott (`jovahagyva`) issue alapján készül.
2. **A `jovahagyva` címkét csak ember teheti rá.** Agent soha.
3. **Egy issue = egy branch / worktree = egy PR.** Branch: `feat/<issue-szám>-<rovid-nev>` vagy
   `fix/<issue-szám>-<rovid-nev>`. A PR leírásban: `Closes #<issue-szám>`.
4. **Kész előtt mindig fusson** az, amit a repó „Ellenőrzés” része előír. Ha valami piros, nem vagy kész.
5. **Review másik modellel** (`$reviewer`), merge előtt.
6. **Merge és deploy csak ember.** Agent soha nem futtat `gh pr merge`-et, nem pushol a `main`-re,
   nem deployol, és nem ad `--approve` review-t.
7. Ha az issue hibásnak vagy hiányosnak bizonyul, ne térj el csendben: írj kommentet az issue-ra, és állj meg.

## GitHub parancsok

Az agentek a `gh` CLI-t használják. Hosszabb szöveget mindig ideiglenes fájlból adj át
(`--body-file`), és utána töröld a fájlt.

## Tilos, vagy csak kifejezett emberi jóváhagyással

- Titkok (`.env`, API kulcsok, service account JSON) commitolása, vagy kiírása a chatbe / logba.
- Közvetlen commit vagy force push a `main` ágra (kivéve, ha a repó szabályai mást mondanak).
- Deploy (Coolify) – mindig ember indítja.
- Új függőség indoklás nélkül. Ha kell, írd le miért, és mi a kisebb alternatíva.
- Valódi személyes adat (név, telefon, e-mail) tesztben, seedben, logban.
- Repó létrehozása, törlése, átnevezése.

## Ha bizonytalan vagy

Kérdezz, mielőtt üzleti szabályt, árat, jogi szöveget vagy ügyféladatot kitalálsz.
Ha a felhasználó azt mondja „döntsd el”, dönts, és jelöld `FELTÉTELEZÉS:` előtaggal.

# Ennek a repónak a szabályai

## Ez a repó: weboldal (site-template, vagy egy belőle készült site-<nev>)

Látványos, gyors, backend nélküli bemutató weboldal egy helyi vállalkozásnak vagy önkormányzatnak.
Ha a célszemély rábólint, ebből lesz az éles oldal. **Weboldal építésénél mindig kövesd a
`$referencia-oldal` skillt.**

### Tech stack

- Next.js 16 (App Router), **statikus export** (`output: 'export'`), TypeScript strict, `any` TILOS.
- Tailwind CSS + Lucide React ikonok.
- Képek: `next/image` statikus exporttal `unoptimized: true` mellett, ezért a képeket előre
  optimalizálva (WebP/AVIF, megfelelő méretben) tedd a `public/` mappába.
- Hosting: Coolify (statikus oldal).

### Szerkezet (sablon)

- `content/site.ts` – az oldal ÖSSZES szövege és adata (név, szolgáltatások, nyitvatartás, elérhetőség, szekciók
  ki/be kapcsolása). Új ügyfél oldalánál elsősorban ezt kell átírni.
- `content/theme.ts` – színek, betűtípus, lekerekítés. A komponensek ezekből dolgoznak, nem égetnek be színt.
- `components/sections/` – újrahasználható szekciók (Hero, Szolgáltatások, Galéria, Nyitvatartás, Térkép,
  Kapcsolat, Vélemények, Footer stb.).
- `docs/brief.md` – az ügyfél briefje: ki ő, mi a cél, hangulat, mit kell bemutatni. A sablonban üres minta.

### Szabályok

- **Nincs backend:** nincs adatbázis, API route, szerver action. Űrlap csak demó (egyértelműen jelölve),
  `mailto:` link, vagy külső szolgáltatásra (pl. booking.netvibe.hu) mutató gomb.
- **Prémium megjelenés:** letisztult, egységes térközök, finom border, `shadow-sm`, finom hover effektek.
  Ne használj natív böngészős dátumválasztót. Üres helyre ne kerüljön semmi „Lorem ipsum”.
- **Mobil először.** Kattintható telefonszám (`tel:`), útvonaltervezés link, nyitvatartás jól látható helyen.
- **Valódi adat helyett** `[HELYKITÖLTŐ: ...]` jelölés, amíg az ügyfél nem adta meg. Kitalált vélemény,
  díj, évszám, ár nem kerülhet az oldalra.
- **`noindex`** meta tag, amíg az ügyfél nem hagyta jóvá az oldalt.
- Akadálymentesség: alt szövegek, kontraszt, billentyűzettel bejárható menü.

### Ellenőrzés (kész előtt)

`npm run lint`, `npx tsc --noEmit`, `npm run build`. A PR-ba írd be, hogyan lehet helyben megnézni
(`npm run dev`), és csatolj képernyőképet mobil és asztali nézetről.
