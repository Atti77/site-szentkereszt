# Brief: Pilisszentkereszt bemutató oldala

Forrás: #1 issue. Látványterv: `NetVibe-Pilisszentkereszt-koncepcio.zip`, `pilisszentkereszt-koncepcio.html`.

## Kinek készül
- Név: Pilisszentkereszt (szlovákul Mlynky) község önkormányzata
- Típus: település
- Kik a látogatók: elsőként a hivatal döntéshozói, később a lakosok és a kirándulók

## Fő cél
Megmutatni a döntéshozóknak, milyen lenne egy helyen az ügyintézés, az események és a turizmus.

## Szekciók (sorrend és kapcsolás: `content/site.ts`)
Nyitókép, gyorsgombok, közlemény, események, esemény-beküldés, Dobogókő (látnivalók és helyi partnerek),
időpontfoglalás, hírek, hírlevél, hivatal.

Kikapcsolva: élő adatok (nincs valódi adatforrás), vélemények, galéria, térkép, dokumentumok.

## Nyelvek
- Magyar és szlovák. Hiányzó szlovák szövegnél a magyar jelenik meg.
- Ki ellenőrzi a fordítást: még nyitott.

## Hangulat
- Színek: erdőzöld, törtfehér, narancs kiemelés (`content/theme.ts`)
- Valódi címer nem kerül fel. Fotók: szabadon használhatók, „Illusztráció” felirattal (`docs/kepek.md`)

## Adatok
Minden adat **minta**, az üzleti oldal kérésére (2026-12-22), sárga helykitöltők nélkül. Ezt a felső sáv jelzi.

## Demók
- Időpontfoglalás (#5 issue): minden foglalás gomb új lapon a település külső foglalójára mutat (`site.bookingUrl`, jelenleg `https://booking.netvibe.hu/pilisszentkereszt`), a gombok mellett bemutató figyelmeztetéssel. Ha nincs beállítva cím, a gombok helyett a hivatal telefonszáma látszik.
- Hírlevél-feliratkozás: nem küld és nem tárol adatot.
- Esemény-beküldés és hivatali felület (`/admin/`, #2 és #6 issue): működik, de minden adat csak az adott böngészőben
  marad (`localStorage`). Másik gépen vagy telefonon beküldött esemény nem látszik. E-mail és SMS nem megy ki.
- Esemény egy alkalmának lemondása (#6 issue): az admin „Események” fülén egy ismétlődő (heti, kétheti, havi) vagy
  egyszeri esemény egy-egy alkalma lemondható (opcionális indokkal) és visszavonható. A főoldalon az elmaradt alkalom
  áthúzva, „ELMARAD” jelzéssel és a következő megtartott alkalommal jelenik meg, valamint a hírlevél előnézetében is
  elmaradtként szerepel. Minta ismétlődő esemény: Fociedzés (minden csütörtök 17:00, Sportpálya, 2027. jan. 14-től).
- A bemutató menete: beküldés a főoldalon → elfogadás, javítás vagy elutasítás a hivatali felületen → az esemény
  megjelenik a naptárban → az „Események” fülön egy alkalom lemondható. Bemutató előtt érdemes megnyomni a „Bemutató
  visszaállítása” gombot.

## Élesítéshez elkérendő valódi adatok
- A hivatal címe, telefonszáma, e-mail-címe, ügyfélfogadási rendje
- Címer (használati engedéllyel) és helyi fotók
- Valódi események, hírek, ügytípusok és időtartamuk
- Dobogókői leírások, partnerek (hozzájárulással)
- Letölthető nyomtatványok, az E-önkormányzat portál, a rendeletek és a jegyzőkönyvek elérhetősége
- Adatkezelési tájékoztató, impresszum
