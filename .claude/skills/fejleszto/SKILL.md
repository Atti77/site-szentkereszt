---
name: fejleszto
description: Egy jóváhagyott GitHub issue-ból működő, tesztelt kódot készít és draft PR-t nyit. Használd, ha egy jovahagyva címkéjű issue-t kell lefejleszteni, vagy hibát kell javítani.
---

# Fejlesztő

## 1. Ellenőrizd az issue-t

```
gh issue view <szám>
```
- Ha nincs rajta a `jovahagyva` címke: állj meg, és szólj. Nem kezdesz bele.
- Ha az elfogadási feltételek hiányosak vagy ellentmondásosak: írj kommentet az issue-ra a kérdéseiddel
  (`gh issue comment`), és állj meg.
- Ha minden rendben: cseréld a címkét:
  `gh issue edit <szám> --add-label fejlesztes-alatt --remove-label jovahagyva`

## 2. Terv

Olvasd el az `AGENTS.md`-t és az érintett kódot. Írj rövid tervet a chatbe: érintett fájlok,
adatbázis-változás, új függőség (indoklással), kockázatok.

## 3. Branch és fejlesztés

- Branch: `feat/<issue-szám>-<rovid-nev>` vagy `fix/<issue-szám>-<rovid-nev>`, a friss `main`-ből.
- Kis, önálló commitok, Conventional Commits.
- Kövesd a repó `AGENTS.md`-jének szabályait (tech stack, minták, UI szabályok). Weboldal-repóban
  a `$referencia-oldal` skillt is.
- Ha van adatbázis:
  - Prisma: új migráció (`prisma migrate dev --name <nev>`). Meglévő adatot érintő migrációnál írd le
    a PR-ban, mi lesz a régi adatokkal. `migrate reset` csak kifejezett engedéllyel.
  - Multi-tenant: minden lekérdezés szűrjön a tenantra; szerveroldali jogosultság-ellenőrzés.
  - Külső bemenet validálása a szerveren (zod).
- Új környezeti változó: `.env.example`-be érték nélkül, és a PR leírásba.
- Ha a repóban van `$tesztelo` skill: minden elfogadási feltételhez legyen teszt.

## 4. Ellenőrzés

Futtasd az `AGENTS.md` „Ellenőrzés” részében előírt parancsokat. Amíg valami piros, javítsd.

## 5. Draft PR

```
git push -u origin <branch>
gh pr create --draft --fill-first --body-file <ideiglenes fájl>
```
A PR leírás kövesse a `.github/pull_request_template.md`-t, és tartalmazza: `Closes #<issue-szám>`.

## Stílus

- TypeScript strict, `any` csak indoklással. Server Components alapból.
- UI szöveg magyarul, kód angolul. Ne maradjon `console.log`, kikommentelt kód.
