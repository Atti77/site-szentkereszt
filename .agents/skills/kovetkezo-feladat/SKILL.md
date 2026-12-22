---
name: kovetkezo-feladat
description: Karmester. Fogja a legrégebbi jóváhagyott GitHub issue-t (vagy a megadottat), és végigviszi a fejlesztés, tesztelés és review láncon, egészen a merge-re kész PR-ig. Használd, ha azt kérik, hogy dolgozz a következő feladaton, vagy egy issue-t vigyél végig.
---

# Következő feladat (karmester)

A lánc: jóváhagyott issue → fejlesztés → tesztek → review egy másik modellel → javítás → merge-re kész PR.
A merge és a deploy mindig emberi döntés. Ezeket soha ne csináld.

## 1. Feladat kiválasztása

- Ha kaptál issue-számot, azt használd.
- Különben: `gh issue list --label jovahagyva --state open --json number,title,createdAt,labels`
  - Ha van `prioritas-magas` címkéjű, az az első; egyébként a legrégebbi.
  - Ha nincs jóváhagyott issue: mondd ezt, és állj meg.
- Írd ki, melyik issue-t választottad.

## 2. Fejlesztés

Kövesd a `$fejleszto` skill lépéseit, a draft PR-ig.

## 3. Tesztek és ellenőrzés

- Ha a repóban van `$tesztelo` skill: kövesd.
- Ha nincs (pl. statikus weboldal): futtasd az `AGENTS.md` „Ellenőrzés” részében előírt parancsokat.

Ha valami piros, javítsd (max. 3 kör). Ha így sem zöld, írj kommentet a PR-ra a helyzetről,
tedd rá az `elakadt` címkét az issue-ra, és állj meg.

## 4. Review másik modellel

- Ha elérhető a `delegate_task` eszköz: add ki a review-t egy **másik szolgáltatónak**
  (pl. Antigravity / Gemini, ha te Claude vagy; Claude, ha te Gemini vagy) ezzel a feladattal:
  „Használd a `$reviewer` skillt a #<PR-szám> pull requestre.”
- Ha nem elérhető: állj meg, és kérd meg a felhasználót, hogy indítson egy Gemini threadet ezzel:
  `$reviewer #<PR-szám>`.

## 5. Javítás

- Minden BLOKKOLÓ és FONTOS pontot javíts, vagy válaszolj rá a PR-on, miért nem.
- Tesztek és build újra. Max. 2 review-kör; utána ami nyitott, az kerüljön a PR leírás „Nyitott” részébe.

## 6. Átadás az embernek

```
gh pr ready <PR-szám>
gh pr edit <PR-szám> --add-label ember-review
gh issue edit <issue-szám> --remove-label fejlesztes-alatt
```
Írj egy rövid összefoglalót a chatbe és a PR-ra (`gh pr comment`): mi készült, mit kell kézzel
kipróbálni, mi maradt nyitva. A végén: „Merge-re vár: <PR link>”.

## Soha

- `gh pr merge`, push a `main`-re, deploy.
- `jovahagyva` címke rárakása bármire.
- Egyszerre több issue-n dolgozni egy threadben.
