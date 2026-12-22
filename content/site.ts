import type { SiteConfig } from "@/lib/types";

/**
 * EVERY client specific text and setting of the site.
 *
 * - Texts: "Hungarian only" or { hu: "...", sk: "..." }. A missing translation shows the Hungarian text.
 * - Unknown data: "[HELYKITÖLTŐ: what is missing]". Never invent data, prices or testimonials.
 * - `sample: true` puts a "Minta" badge on an event or a news item.
 *
 * The site below is a fictional settlement that shows what the template can do.
 */
export const site: SiteConfig = {
  // url: "https://www.example.hu",
  approvedByClient: false, // false = search engines are asked not to list the site
  sampleBanner: {
    enabled: true,
    text: {
      hu: "MINTAOLDAL – Mintafalva kitalált település, minden adat, hír és esemény példa.",
      sk: "UKÁŽKOVÁ STRÁNKA – Mintafalva je vymyslená obec, všetky údaje, správy a podujatia sú príklady.",
    },
  },

  // ---------------------------------------------------------------------------
  // Sections: `enabled` switches them on and off, the order here is the order on the page.
  // The footer always stays at the bottom.
  // ---------------------------------------------------------------------------
  sections: [
    { key: "hero", enabled: true },
    { key: "quickLinks", enabled: true },
    { key: "notice", enabled: true },
    { key: "events", enabled: true },
    { key: "submitEvent", enabled: true },
    { key: "sights", enabled: true },
    { key: "liveInfo", enabled: false }, // only with a real data source
    { key: "partners", enabled: true },
    { key: "booking", enabled: true },
    { key: "news", enabled: true },
    { key: "services", enabled: true },
    { key: "documents", enabled: true },
    { key: "gallery", enabled: true },
    { key: "testimonials", enabled: false }, // only with real, approved quotes
    { key: "newsletter", enabled: true },
    { key: "openingHours", enabled: true },
    { key: "contact", enabled: true },
    { key: "map", enabled: true },
    { key: "footer", enabled: true },
  ],

  // ---------------------------------------------------------------------------
  // General
  // ---------------------------------------------------------------------------
  secondLanguage: { enabled: true, code: "sk", name: "Slovenčina" },
  seo: {
    title: { hu: "Mintafalva – települési mintaoldal", sk: "Mintafalva – ukážková stránka obce" },
    description: {
      hu: "Események, hírek, ügyintézés és látnivalók egy helyen. Bemutató oldal egy kitalált településsel.",
      sk: "Podujatia, správy, vybavovanie a turistické ciele na jednom mieste. Ukážková stránka vymyslenej obce.",
    },
  },
  brand: {
    name: "Mintafalva",
    subtitle: { hu: "Község Önkormányzata", sk: "Obecná samospráva" },
    initial: "M",
    // logo: { src: "/logo.webp", alt: "Mintafalva címere" },
  },
  contact: {
    address: "[HELYKITÖLTŐ: a hivatal címe]",
    // Not a real number. Replace both the visible text and the number.
    phone: { display: "[HELYKITÖLTŐ: +36 1 000 0000]", number: "+3610000000" },
    email: { display: "[HELYKITÖLTŐ: a hivatal e-mail-címe]" }, // address: "hivatal@..."
  },

  // Labels can be renamed. The ids belong to the colors in content/theme.ts.
  eventCategories: [
    { id: "sport", icon: "trophy", label: { hu: "Sport és mozgás", sk: "Šport a pohyb" } },
    { id: "church", icon: "church", label: { hu: "Egyházi", sk: "Cirkevné" } },
    { id: "school", icon: "backpack", label: { hu: "Iskola és óvoda", sk: "Škola a škôlka" } },
    { id: "community", icon: "users", label: { hu: "Közösségi", sk: "Komunitné" } },
    { id: "heritage", icon: "flower", label: { hu: "Szlovák hagyomány", sk: "Slovenské tradície" } },
    { id: "public", icon: "landmark", label: { hu: "Közérdekű", sk: "Verejný záujem" } },
    { id: "other", icon: "sparkles", label: { hu: "Egyéb", sk: "Iné" } },
  ],

  // ---------------------------------------------------------------------------
  // Content of the sections
  // ---------------------------------------------------------------------------
  content: {
    hero: {
      id: "kezdolap",
      // In the other language on purpose: Slovak on the Hungarian page and the other way round.
      greeting: { hu: "Vitajte v Mintafalve", sk: "Üdvözöljük Mintafalván" },
      title: { hu: "Üdvözöljük Mintafalván", sk: "Vitajte v Mintafalve" },
      lead: {
        hu: "Ügyintézés időpontfoglalással, közösségi események és friss hírek – egy helyen.",
        sk: "Vybavovanie na termín, komunitné podujatia a čerstvé správy – na jednom mieste.",
      },
      // image: { src: "/hero.webp", alt: "..." },
      actions: [
        { label: { hu: "Időpontot foglalok", sk: "Rezervovať termín" }, href: "#ugyintezes", icon: "calendar" },
        { label: { hu: "Feliratkozom a hírlevélre", sk: "Odoberať novinky" }, href: "#hirlevel", icon: "bell" },
      ],
    },

    quickLinks: {
      id: "gyorsgombok",
      title: { hu: "Gyors elérés", sk: "Rýchly prístup" },
      items: [
        {
          label: { hu: "Időpontfoglalás", sk: "Rezervácia termínu" },
          description: { hu: "Hivatal, fogadóóra", sk: "Úrad, stránkové hodiny" },
          href: "#ugyintezes",
          icon: "calendar",
          highlighted: true,
        },
        {
          label: { hu: "Események", sk: "Podujatia" },
          description: { hu: "Mi lesz a faluban?", sk: "Čo sa deje v obci?" },
          href: "#esemenyek",
          icon: "sparkles",
        },
        {
          label: { hu: "Hivatal", sk: "Úrad" },
          description: { hu: "Nyitvatartás, elérhetőség", sk: "Otváracie hodiny, kontakt" },
          href: "#nyitvatartas",
          icon: "landmark",
        },
        {
          label: { hu: "Látnivalók", sk: "Turistické ciele" },
          description: { hu: "Túrák, kilátó, szállás", sk: "Túry, rozhľadňa, ubytovanie" },
          href: "#latnivalok",
          icon: "mountain",
        },
      ],
    },

    notice: {
      id: "kozlemeny",
      label: { hu: "Minta közlemény:", sk: "Ukážkový oznam:" },
      text: {
        hu: "Itt jelenik meg a sürgős hír, például ha a hivatal ügyfélfogadása rendkívüli okból változik.",
        sk: "Tu sa zobrazí naliehavá správa, napríklad mimoriadna zmena stránkových hodín úradu.",
      },
    },

    events: {
      id: "esemenyek",
      navLabel: { hu: "Események", sk: "Podujatia" },
      eyebrow: { hu: "Közösség", sk: "Komunita" },
      title: { hu: "Közelgő események", sk: "Nadchádzajúce podujatia" },
      intro: {
        hu: "Válasszon kategóriát, és nézze meg, mi vár Önre a faluban.",
        sk: "Vyberte si kategóriu a pozrite sa, čo vás v obci čaká.",
      },
      notifyLink: { label: { hu: "Értesítést kérek", sk: "Chcem upozornenie" }, href: "#hirlevel" },
      emptyMessage: {
        hu: "Most nincs meghirdetett esemény. Nézzen vissza később, vagy küldje be a sajátját!",
        sk: "Momentálne nie je vyhlásené žiadne podujatie. Vráťte sa neskôr alebo pridajte vlastné!",
      },
      items: [
        {
          title: { hu: "Szenior torna", sk: "Cvičenie pre seniorov" },
          category: "sport",
          date: "2027-03-09",
          time: "17:00",
          place: { hu: "Faluház", sk: "Kultúrny dom" },
          sample: true,
        },
        {
          title: { hu: "Templomi hangverseny", sk: "Koncert v kostole" },
          category: "church",
          date: "2027-03-20",
          time: "18:00",
          place: { hu: "Templom", sk: "Kostol" },
          sample: true,
        },
        {
          title: { hu: "Óvodai nyílt nap", sk: "Deň otvorených dverí v škôlke" },
          category: "school",
          date: "2027-04-13",
          time: "09:00",
          place: { hu: "Óvoda", sk: "Materská škola" },
          sample: true,
        },
        {
          title: { hu: "Májusi falunap", sk: "Májový deň obce" },
          category: "community",
          date: "2027-05-08",
          time: "10:00",
          place: { hu: "Fő tér", sk: "Hlavné námestie" },
          sample: true,
        },
        {
          title: { hu: "Szlovák dalkör találkozója", sk: "Stretnutie slovenského speváckeho krúžku" },
          category: "heritage",
          date: "2027-05-15",
          time: "16:00",
          place: { hu: "Közösségi ház", sk: "Komunitný dom" },
          sample: true,
        },
        {
          title: { hu: "Közmeghallgatás", sk: "Verejné vypočutie" },
          category: "public",
          date: "2027-05-27",
          time: "18:00",
          place: { hu: "Hivatal, tanácsterem", sk: "Úrad, zasadacia miestnosť" },
          sample: true,
        },
      ],
    },

    submitEvent: {
      id: "bekuldes",
      eyebrow: { hu: "Helyieknek", sk: "Pre miestnych" },
      title: { hu: "Szervez valamit? Küldje be!", sk: "Organizujete niečo? Pošlite nám to!" },
      intro: {
        hu: "Torna, foci, bál vagy kertmozi: így adhatnák fel a helyiek az eseményeiket a naptárba.",
        sk: "Cvičenie, futbal, ples či letné kino: takto by miestni mohli pridávať svoje podujatia.",
      },
      places: [
        { hu: "Faluház", sk: "Kultúrny dom" },
        { hu: "Közösségi ház", sk: "Komunitný dom" },
        { hu: "Sportpálya", sk: "Ihrisko" },
        { hu: "Fő tér", sk: "Hlavné námestie" },
        { hu: "Iskola tornaterme", sk: "Školská telocvičňa" },
      ],
      steps: [
        {
          icon: "inbox",
          title: { hu: "Beküldés:", sk: "Odoslanie:" },
          text: { hu: "az éles oldalon a hivatal értesítést kap.", sk: "na ostrej stránke dostane úrad upozornenie." },
        },
        {
          icon: "check",
          title: { hu: "Jóváhagyás:", sk: "Schválenie:" },
          text: { hu: "a hivatal átnézi, és ha kell, javítja.", sk: "úrad podujatie skontroluje a prípadne upraví." },
        },
        {
          icon: "calendar",
          title: { hu: "Megjelenés:", sk: "Zverejnenie:" },
          text: { hu: "bekerül a naptárba és a heti hírlevélbe.", sk: "objaví sa v kalendári a v týždennom newsletteri." },
        },
      ],
    },

    liveInfo: {
      id: "elo-adatok",
      title: { hu: "Most a faluban", sk: "Práve teraz v obci" },
      items: [
        { label: { hu: "Időjárás", sk: "Počasie" }, value: "[HELYKITÖLTŐ: élő adatforrás]" },
        { label: { hu: "Parkolók", sk: "Parkoviská" }, value: "[HELYKITÖLTŐ: élő adatforrás]" },
        { label: { hu: "Következő busz", sk: "Najbližší autobus" }, value: "[HELYKITÖLTŐ: élő adatforrás]" },
        { label: { hu: "Sípálya", sk: "Lyžiarsky svah" }, value: "[HELYKITÖLTŐ: élő adatforrás]" },
      ],
    },

    sights: {
      id: "latnivalok",
      navLabel: { hu: "Látnivalók", sk: "Turistické ciele" },
      eyebrow: { hu: "Turizmus", sk: "Turizmus" },
      title: { hu: "Látnivalók és túrák", sk: "Turistické ciele a túry" },
      intro: {
        hu: "Minta tartalom. A végleges szövegeket és fotókat a településsel közösen állítjuk össze.",
        sk: "Ukážkový obsah. Konečné texty a fotografie pripravíme spolu s obcou.",
      },
      feature: {
        title: { hu: "Fedezze fel a környéket", sk: "Objavte okolie" },
        text: {
          hu: "Kiemelt látnivaló helye: egy nagy fotó, néhány mondat, és egy gomb a szálláshoz vagy a túrához.",
          sk: "Miesto pre hlavnú atrakciu: veľká fotografia, pár viet a tlačidlo k ubytovaniu alebo túre.",
        },
        image: { alt: "" },
        link: { label: { hu: "Szállás és étkezés", sk: "Ubytovanie a stravovanie" }, href: "#partnerek", icon: "hotel" },
      },
      items: [
        {
          title: { hu: "Kilátó (minta)", sk: "Rozhľadňa (ukážka)" },
          text: { hu: "Rövid leírás arról, miért érdemes felmenni.", sk: "Krátky opis, prečo sa oplatí vyjsť hore." },
          badges: [
            { hu: "Könnyű", sk: "Ľahké" },
            { hu: "Családbarát", sk: "Vhodné pre rodiny" },
          ],
        },
        {
          title: { hu: "Erdei tanösvény (minta)", sk: "Lesný náučný chodník (ukážka)" },
          text: { hu: "Rövid leírás az útvonalról és a jelzésekről.", sk: "Krátky opis trasy a značenia." },
          badges: [
            { hu: "Közepes", sk: "Stredne náročné" },
            { hu: "Túraútvonal", sk: "Turistická trasa" },
          ],
        },
        {
          title: { hu: "Templomrom (minta)", sk: "Ruiny kostola (ukážka)" },
          text: { hu: "Rövid leírás a hely történetéről.", sk: "Krátky opis histórie miesta." },
          badges: [
            { hu: "Történelem", sk: "História" },
            { hu: "Rövid séta", sk: "Krátka prechádzka" },
          ],
        },
      ],
    },

    partners: {
      id: "partnerek",
      eyebrow: { hu: "Helyi vállalkozások", sk: "Miestne podniky" },
      title: { hu: "Helyi partnerek", sk: "Miestni partneri" },
      intro: {
        hu: "Szállás, étterem, túravezetés: itt kapnak helyet a helyi vállalkozások.",
        sk: "Ubytovanie, reštaurácia, sprievodcovia: miesto pre miestne podniky.",
      },
      items: [
        { icon: "hotel", label: { hu: "Panzió (minta)", sk: "Penzión (ukážka)" } },
        { icon: "restaurant", label: { hu: "Étterem (minta)", sk: "Reštaurácia (ukážka)" } },
        { icon: "mountain", label: { hu: "Vezetett túra (minta)", sk: "Túra so sprievodcom (ukážka)" } },
        { icon: "snowflake", label: { hu: "Síkölcsönző (minta)", sk: "Požičovňa lyží (ukážka)" } },
      ],
    },

    booking: {
      id: "ugyintezes",
      navLabel: { hu: "Ügyintézés", sk: "Vybavovanie" },
      eyebrow: { hu: "Online ügyintézés", sk: "Online vybavovanie" },
      title: { hu: "Foglaljon időpontot, ne álljon sorba", sk: "Rezervujte si termín, nestojte v rade" },
      intro: {
        hu: "Így foglalhatnának a lakosok pár kattintással időpontot a hivatalba vagy a fogadóórára.",
        sk: "Takto by si obyvatelia mohli na pár kliknutí rezervovať termín na úrade.",
      },
      steps: [
        {
          title: { hu: "Ügytípus kiválasztása", sk: "Výber agendy" },
          text: { hu: "Minden ügyhöz saját ügyintéző tartozhat.", sk: "Každá agenda môže mať vlastného referenta." },
        },
        {
          title: { hu: "Szabad időpont", sk: "Voľný termín" },
          text: { hu: "Csak ügyfélfogadási időben, ütközés nélkül.", sk: "Iba počas stránkových hodín, bez kolízií." },
        },
        {
          title: { hu: "Visszaigazolás", sk: "Potvrdenie" },
          text: {
            hu: "Az éles rendszer e-mailben igazolja vissza a foglalást.",
            sk: "Ostrý systém potvrdí rezerváciu e-mailom.",
          },
        },
      ],
      services: [
        { id: "registry", label: { hu: "Anyakönyvi ügy", sk: "Matrika" } },
        { id: "tax", label: { hu: "Helyi adóügy", sk: "Miestne dane" } },
        { id: "certificate", label: { hu: "Építésügy, igazolás", sk: "Stavebné veci, potvrdenia" } },
        { id: "mayor", label: { hu: "Polgármesteri fogadóóra", sk: "Stránkové hodiny starostu" } },
      ],
      openWeekdays: [1, 2, 3, 4, 5],
      slots: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "13:00", "13:30", "14:00", "14:30"],
      daysShown: 14,
    },

    news: {
      id: "hirek",
      navLabel: { hu: "Hírek", sk: "Správy" },
      eyebrow: { hu: "Hírek", sk: "Správy" },
      title: { hu: "Mi történik a faluban", sk: "Čo sa deje v obci" },
      emptyMessage: {
        hu: "Most nincs friss hír. Nézzen vissza később!",
        sk: "Momentálne nemáme čerstvé správy. Vráťte sa neskôr!",
      },
      items: [
        {
          category: { hu: "Önkormányzat", sk: "Samospráva" },
          title: { hu: "Elkészült a téli útkarbantartási terv", sk: "Plán zimnej údržby ciest je hotový" },
          summary: {
            hu: "Rövid, közérthető összefoglaló az első bekezdésben. A részletek és a letölthető dokumentumok a teljes hírben kapnak helyet.",
            sk: "Krátke a zrozumiteľné zhrnutie v prvom odseku. Podrobnosti a dokumenty na stiahnutie patria do celej správy.",
          },
          sample: true,
        },
        {
          category: { hu: "Közlemény", sk: "Oznam" },
          title: { hu: "Lomtalanítás időpontjai", sk: "Termíny zberu veľkého odpadu" },
          summary: { hu: "Egy-két mondatos összefoglaló helye.", sk: "Miesto pre krátke zhrnutie." },
          sample: true,
        },
        {
          category: { hu: "Testületi ülés", sk: "Zasadnutie zastupiteľstva" },
          title: { hu: "Az ülés döntései röviden", sk: "Rozhodnutia v skratke" },
          summary: { hu: "Egy-két mondatos összefoglaló helye.", sk: "Miesto pre krátke zhrnutie." },
          sample: true,
        },
        {
          // No Slovak text on purpose: shows the Hungarian fallback.
          category: "Pályázat",
          title: "Megújul a játszótér",
          summary: "Egy-két mondatos összefoglaló helye.",
          sample: true,
        },
      ],
    },

    services: {
      id: "gyakori-ugyek",
      eyebrow: { hu: "Lakosoknak", sk: "Pre obyvateľov" },
      title: { hu: "Gyakori ügyek és intézmények", sk: "Časté záležitosti a inštitúcie" },
      items: [
        {
          icon: "document",
          label: { hu: "Nyomtatványok", sk: "Tlačivá" },
          text: { hu: "Letölthető űrlapok a hivatali ügyekhez.", sk: "Formuláre na stiahnutie." },
          href: "#dokumentumok",
        },
        {
          icon: "calendar",
          label: { hu: "Időpontfoglalás", sk: "Rezervácia termínu" },
          text: { hu: "Személyes ügyintézés sorban állás nélkül.", sk: "Osobné vybavenie bez čakania." },
          href: "#ugyintezes",
        },
        {
          icon: "trash",
          label: { hu: "Hulladékszállítás", sk: "Odvoz odpadu" },
          text: "[HELYKITÖLTŐ: szállítási napok]",
        },
        {
          icon: "backpack",
          label: { hu: "Óvoda és iskola", sk: "Škôlka a škola" },
          text: "[HELYKITÖLTŐ: intézmények elérhetősége]",
        },
        {
          icon: "doctor",
          label: { hu: "Orvosi rendelő", sk: "Ambulancia" },
          text: "[HELYKITÖLTŐ: rendelési idő, telefonszám]",
        },
        {
          icon: "building",
          label: { hu: "E-önkormányzat", sk: "Elektronické služby" },
          text: "[HELYKITÖLTŐ: a portál címe]",
        },
      ],
    },

    documents: {
      id: "dokumentumok",
      navLabel: { hu: "Dokumentumok", sk: "Dokumenty" },
      eyebrow: { hu: "Letöltések", sk: "Na stiahnutie" },
      title: { hu: "Nyomtatványok és dokumentumok", sk: "Tlačivá a dokumenty" },
      emptyMessage: {
        hu: "Most nincs letölthető dokumentum.",
        sk: "Momentálne nie sú k dispozícii žiadne dokumenty.",
      },
      items: [
        {
          title: { hu: "Minta nyomtatvány", sk: "Ukážkové tlačivo" },
          file: "/documents/minta-nyomtatvany.pdf",
          meta: "PDF",
        },
        { title: { hu: "Helyi rendeletek", sk: "Miestne nariadenia" } },
        { title: { hu: "Testületi jegyzőkönyvek", sk: "Zápisnice zo zasadnutí" } },
      ],
    },

    gallery: {
      id: "galeria",
      eyebrow: { hu: "Galéria", sk: "Galéria" },
      title: { hu: "Képek a faluról", sk: "Fotografie z obce" },
      // Add `src: "/gallery/....webp"` to show a photo. Without it a neutral drawing appears.
      items: [
        { alt: { hu: "Helykitöltő kép", sk: "Zástupný obrázok" }, caption: "[HELYKITÖLTŐ: fotó a főtérről]" },
        { alt: { hu: "Helykitöltő kép", sk: "Zástupný obrázok" }, caption: "[HELYKITÖLTŐ: fotó a templomról]" },
        { alt: { hu: "Helykitöltő kép", sk: "Zástupný obrázok" }, caption: "[HELYKITÖLTŐ: fotó egy rendezvényről]" },
        { alt: { hu: "Helykitöltő kép", sk: "Zástupný obrázok" }, caption: "[HELYKITÖLTŐ: fotó a faluházról]" },
        { alt: { hu: "Helykitöltő kép", sk: "Zástupný obrázok" }, caption: "[HELYKITÖLTŐ: tájkép]" },
        { alt: { hu: "Helykitöltő kép", sk: "Zástupný obrázok" }, caption: "[HELYKITÖLTŐ: téli fotó]" },
      ],
    },

    testimonials: {
      id: "velemenyek",
      eyebrow: { hu: "Vélemények", sk: "Názory" },
      title: { hu: "Mások mondták", sk: "Povedali o nás" },
      items: [
        { quote: "[HELYKITÖLTŐ: valódi vélemény]", author: "[HELYKITÖLTŐ: név, hozzájárulással]" },
        { quote: "[HELYKITÖLTŐ: valódi vélemény]", author: "[HELYKITÖLTŐ: név, hozzájárulással]" },
      ],
    },

    newsletter: {
      id: "hirlevel",
      navLabel: { hu: "Hírlevél", sk: "Newsletter" },
      eyebrow: { hu: "Mintafalvi hírlevél", sk: "Newsletter Mintafalva" },
      title: { hu: "Ne maradjon le semmiről", sk: "Nezmeškajte nič dôležité" },
      intro: {
        hu: "Hetente egy rövid levél az eseményekről, a hírekről és a fontos változásokról.",
        sk: "Raz týždenne krátky e-mail o podujatiach, správach a dôležitých zmenách.",
      },
      benefits: [
        { hu: "Heti összefoglaló a falu életéről", sk: "Týždenný prehľad diania v obci" },
        { hu: "Emlékeztető a közelgő eseményekről", sk: "Pripomienky blížiacich sa podujatí" },
        { hu: "Egy kattintással leiratkozhat", sk: "Odhlásenie jedným kliknutím" },
      ],
      consent: {
        hu: "Elfogadom az adatkezelési tájékoztatót. [HELYKITÖLTŐ: tájékoztató]",
        sk: "Súhlasím so zásadami ochrany osobných údajov. [HELYKITÖLTŐ: tájékoztató]",
      },
    },

    openingHours: {
      id: "nyitvatartas",
      eyebrow: { hu: "Hivatal", sk: "Úrad" },
      title: { hu: "Ügyfélfogadás", sk: "Stránkové hodiny" },
      days: [
        { day: { hu: "Hétfő", sk: "Pondelok" }, hours: "[HELYKITÖLTŐ: óra–óra]" },
        { day: { hu: "Kedd", sk: "Utorok" }, hours: "[HELYKITÖLTŐ: óra–óra]" },
        { day: { hu: "Szerda", sk: "Streda" }, hours: "[HELYKITÖLTŐ: óra–óra]" },
        { day: { hu: "Csütörtök", sk: "Štvrtok" }, hours: "[HELYKITÖLTŐ: óra–óra]" },
        { day: { hu: "Péntek", sk: "Piatok" }, hours: "[HELYKITÖLTŐ: óra–óra]" },
      ],
    },

    contact: {
      id: "kapcsolat",
      navLabel: { hu: "Kapcsolat", sk: "Kontakt" },
      eyebrow: { hu: "Kapcsolat", sk: "Kontakt" },
      title: { hu: "Keressen minket", sk: "Kontaktujte nás" },
      people: [],
    },

    map: {
      id: "terkep",
      eyebrow: { hu: "Megközelítés", sk: "Ako sa k nám dostať" },
      title: { hu: "Így talál meg minket", sk: "Kde nás nájdete" },
      image: { alt: { hu: "Helykitöltő a térképnek", sk: "Miesto pre mapu" } },
      // destination: "47.0000,19.0000",
      tips: ["[HELYKITÖLTŐ: megközelítés autóval, parkolás]", "[HELYKITÖLTŐ: megközelítés busszal]"],
    },

    footer: {
      id: "lablec",
      about: {
        hu: "Települési weboldal-minta. Nem valódi önkormányzat oldala.",
        sk: "Ukážka webovej stránky obce. Nie je to stránka skutočnej samosprávy.",
      },
      columns: [
        {
          title: { hu: "Lakosoknak", sk: "Pre obyvateľov" },
          links: [
            { label: { hu: "Ügyintézés", sk: "Vybavovanie" }, href: "#ugyintezes" },
            { label: { hu: "Nyomtatványok", sk: "Tlačivá" }, href: "#dokumentumok" },
            { label: { hu: "Esemény beküldése", sk: "Pridať podujatie" }, href: "#bekuldes" },
            { label: { hu: "Hírlevél", sk: "Newsletter" }, href: "#hirlevel" },
          ],
        },
        {
          title: { hu: "Információk", sk: "Informácie" },
          links: [
            { label: { hu: "Hírek", sk: "Správy" }, href: "#hirek" },
            { label: { hu: "Megközelítés", sk: "Ako sa k nám dostať" }, href: "#terkep" },
            { label: "[HELYKITÖLTŐ: adatkezelési tájékoztató]" },
            { label: "[HELYKITÖLTŐ: impresszum]" },
          ],
        },
      ],
      copyright: { hu: "Mintaoldal", sk: "Ukážková stránka" },
    },
  },
};
