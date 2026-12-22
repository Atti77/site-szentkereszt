import type { SiteConfig } from "@/lib/types";

/**
 * EVERY text and setting of the Pilisszentkereszt demo page.
 *
 * - Texts: "Hungarian only" or { hu: "...", sk: "..." }. A missing translation shows the Hungarian text.
 * - All data below is made-up SAMPLE data, on request of the business side (issue #1). This is an exception
 *   from the "[HELYKITÖLTŐ: ...]" rule, so the banner on the top must stay while the sample data is here.
 * - `sample: true` puts a "Minta" badge on an event or a news item.
 * - `illustration: true` puts an "Illusztráció" label on a photo. Sources of the photos: docs/kepek.md.
 */
export const site: SiteConfig = {
  // url: "https://www.example.hu",
  approvedByClient: false, // false = search engines are asked not to list the site
  sampleBanner: {
    enabled: true,
    text: {
      hu: "A NetVibe javaslata, nem a település hivatalos oldala. Az adatok minták.",
      sk: "Návrh NetVibe, nie je to oficiálna stránka obce. Údaje sú ukážkové.",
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
    { key: "sights", enabled: true }, // Dobogókő
    { key: "partners", enabled: true }, // belongs to Dobogókő in the design
    { key: "booking", enabled: true },
    { key: "news", enabled: true },
    { key: "newsletter", enabled: true },
    { key: "office", enabled: true },
    { key: "footer", enabled: true },
    // Not part of this demo; their content below is empty.
    { key: "liveInfo", enabled: false }, // only with a real data source
    { key: "services", enabled: false },
    { key: "documents", enabled: false },
    { key: "gallery", enabled: false },
    { key: "testimonials", enabled: false }, // only with real, approved quotes
    { key: "openingHours", enabled: false }, // in the office section
    { key: "contact", enabled: false }, // in the office section
    { key: "map", enabled: false },
  ],

  // ---------------------------------------------------------------------------
  // General
  // ---------------------------------------------------------------------------
  secondLanguage: { enabled: true, code: "sk", name: "Slovenčina" },
  seo: {
    title: {
      hu: "Pilisszentkereszt – bemutató oldal, a NetVibe javaslata",
      sk: "Pilisszentkereszt (Mlynky) – ukážková stránka, návrh NetVibe",
    },
    description: {
      hu: "Ügyintézés, események és Dobogókő egy helyen. Bemutató oldal mintaadatokkal, nem a település hivatalos oldala.",
      sk: "Vybavovanie, podujatia a Dobogókő na jednom mieste. Ukážková stránka s ilustračnými údajmi, nie oficiálna stránka obce.",
    },
  },
  brand: {
    name: "Pilisszentkereszt",
    subtitle: { hu: "Község Önkormányzata", sk: "Obec Mlynky" },
    initial: "P", // no real coat of arms on the demo page
  },
  contact: {
    address: "Minta utca 1.",
    phone: { display: "+36 1 000 0000", number: "+3610000000" },
    // No `address`: a mailto link would send real e-mails to the owner of the sample domain.
    email: { display: "hivatal@pelda.hu" },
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
      greeting: { hu: "Vitajte v Mlynkoch", sk: "Üdvözöljük Pilisszentkereszten" },
      title: { hu: "Üdvözöljük Pilisszentkereszten", sk: "Vitajte v Mlynkoch" },
      lead: {
        hu: "A Pilis szívében, Dobogókő lábánál. Ügyintézés időpontfoglalással, közösségi események és friss hírek – egy helyen.",
        sk: "V srdci Pilíša, pod vrchom Dobogókő. Vybavovanie na termín, komunitné podujatia a čerstvé správy – na jednom mieste.",
      },
      image: { src: "/images/hero.webp", alt: "", illustration: true },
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
          description: { hu: "Mi lesz a faluban?", sk: "Čo sa bude diať v obci?" },
          href: "#esemenyek",
          icon: "sparkles",
        },
        {
          label: { hu: "Hivatal", sk: "Úrad" },
          description: { hu: "Nyitvatartás, elérhetőség", sk: "Stránkové hodiny, kontakt" },
          href: "#hivatal",
          icon: "landmark",
        },
        {
          label: "Dobogókő",
          description: { hu: "Túrák, szállás, sípálya", sk: "Túry, ubytovanie, lyžovanie" },
          href: "#dobogoko",
          icon: "mountain",
        },
      ],
    },

    notice: {
      id: "kozlemeny",
      label: { hu: "Minta közlemény:", sk: "Ukážkový oznam:" },
      text: {
        hu: "Január 18-án, hétfőn a hivatal ügyfélfogadása rendkívüli okból 12 óráig tart.",
        sk: "V pondelok 18. januára budú stránkové hodiny úradu mimoriadne len do 12.00 h.",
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
        sk: "Momentálne nie je naplánované žiadne podujatie. Vráťte sa neskôr alebo pridajte vlastné!",
      },
      items: [
        {
          title: { hu: "Szenior torna", sk: "Cvičenie pre seniorov" },
          category: "sport",
          date: "2027-01-12",
          time: "17:00",
          place: { hu: "Faluház", sk: "Kultúrny dom" },
          sample: true,
        },
        {
          title: { hu: "Szlovák nyelvklub", sk: "Klub slovenského jazyka" },
          category: "heritage",
          date: "2027-01-21",
          time: "18:00",
          place: { hu: "Szlovák Ház", sk: "Slovenský dom" },
          sample: true,
        },
        {
          title: { hu: "Téli túra Dobogókőre", sk: "Zimná túra na Dobogókő" },
          category: "sport",
          date: "2027-01-30",
          time: "09:00",
          place: "Dobogókő",
          image: {
            src: "/images/teli-tura.webp",
            alt: { hu: "Kirándulók havas erdei ösvényen", sk: "Turisti na zasneženom lesnom chodníku" },
            illustration: true,
          },
          sample: true,
        },
        {
          title: { hu: "Farsangi bál", sk: "Fašiangový ples" },
          category: "community",
          date: "2027-02-06",
          time: "19:00",
          place: { hu: "Faluház", sk: "Kultúrny dom" },
          image: {
            src: "/images/farsangi-bal.webp",
            alt: { hu: "Fényfüzérek egy feldíszített teremben", sk: "Svetelné reťaze vo vyzdobenej sále" },
            illustration: true,
          },
          sample: true,
        },
      ],
    },

    submitEvent: {
      id: "bekuldes",
      navLabel: { hu: "Esemény beküldése", sk: "Pridať podujatie" },
      eyebrow: { hu: "Helyieknek", sk: "Pre miestnych" },
      title: { hu: "Szervez valamit? Küldje be!", sk: "Organizujete niečo? Pošlite nám to!" },
      intro: {
        hu: "Torna, foci, bál, kirakodóvásár vagy kertmozi: így adhatnák fel a helyiek az eseményeiket a naptárba.",
        sk: "Cvičenie, futbal, ples, jarmok či letné kino: takto by miestni mohli pridávať svoje podujatia do kalendára.",
      },
      places: [
        { hu: "Faluház", sk: "Kultúrny dom" },
        { hu: "Közösségi ház", sk: "Komunitný dom" },
        { hu: "Sportpálya", sk: "Ihrisko" },
        { hu: "Fő tér", sk: "Hlavné námestie" },
        { hu: "Szlovák Ház", sk: "Slovenský dom" },
        { hu: "Iskola tornaterme", sk: "Školská telocvičňa" },
        "Dobogókő",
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
        {
          icon: "bell",
          title: { hu: "Emlékeztető:", sk: "Pripomienka:" },
          text: { hu: "a feliratkozók 3 nappal előtte levelet kapnak.", sk: "odberatelia dostanú e-mail 3 dni vopred." },
        },
      ],
    },

    sights: {
      id: "dobogoko",
      navLabel: "Dobogókő",
      eyebrow: { hu: "Turizmus · Pilisszentkereszt–Dobogókő", sk: "Turizmus · Mlynky – Dobogókő" },
      title: { hu: "Látnivalók és túrák", sk: "Turistické ciele a túry" },
      intro: {
        hu: "Minta tartalom. A végleges szövegeket és fotókat az önkormányzattal és a helyi turisztikai szereplőkkel közösen állítjuk össze.",
        sk: "Ukážkový obsah. Konečné texty a fotografie pripravíme spolu s obcou a miestnymi aktérmi cestovného ruchu.",
      },
      feature: {
        title: { hu: "Dobogókő, a Pilis teteje", sk: "Dobogókő, strecha Pilíša" },
        text: {
          hu: "Kilátók, sziklák, erdei túrák nyáron, sípálya télen. Itt van minden, amire egy kiránduláshoz szükség lehet: útvonalak, szállás és asztalfoglalás.",
          sk: "Vyhliadky, skaly, lesné túry v lete, lyžovanie v zime. Všetko, čo potrebujete na výlet: trasy, ubytovanie aj rezervácia stola.",
        },
        image: {
          src: "/images/dobogoko.webp",
          alt: { hu: "Erdős hegyek őszi színekben", sk: "Zalesnené kopce v jesenných farbách" },
          illustration: true,
        },
        link: {
          label: { hu: "Szállás és asztalfoglalás", sk: "Ubytovanie a rezervácia stola" },
          href: "#partnerek",
          icon: "hotel",
        },
      },
      items: [
        {
          title: { hu: "Kilátás a Dunakanyarra", sk: "Výhľad na ohyb Dunaja" },
          text: {
            hu: "Panorámapontok Dobogókő tetején, a Duna völgye felé.",
            sk: "Vyhliadky na vrchole Dobogókő smerom k údoliu Dunaja.",
          },
          badges: [
            { hu: "Könnyű", sk: "Ľahké" },
            { hu: "Családbarát", sk: "Vhodné pre rodiny" },
          ],
          image: {
            src: "/images/dunakanyar.webp",
            alt: { hu: "Széles folyó erdős hegyek között", sk: "Široká rieka medzi zalesnenými kopcami" },
            illustration: true,
          },
        },
        {
          title: { hu: "Szurdok és sziklák", sk: "Roklina a skaly" },
          text: {
            hu: "Erdei útvonalak sziklaalakzatokkal a falu és a tető között.",
            sk: "Lesné trasy so skalnými útvarmi medzi obcou a vrcholom.",
          },
          badges: [
            { hu: "Közepes", sk: "Stredne náročné" },
            { hu: "3–4 óra", sk: "3 – 4 hodiny" },
          ],
          image: {
            src: "/images/szurdok.webp",
            alt: { hu: "Köves patakmeder lombos erdőben", sk: "Kamenisté koryto potoka v listnatom lese" },
            illustration: true,
          },
        },
        {
          title: { hu: "Az apátság romjai", sk: "Ruiny opátstva" },
          text: {
            hu: "A középkori ciszterci apátság maradványai a falu határában.",
            sk: "Pozostatky stredovekého cisterciánskeho opátstva na okraji obce.",
          },
          badges: [
            { hu: "Történelem", sk: "História" },
            { hu: "Rövid séta", sk: "Krátka prechádzka" },
          ],
          image: {
            src: "/images/apatsag.webp",
            alt: { hu: "Középkori kőablak részlete", sk: "Detail stredovekého kamenného okna" },
            illustration: true,
          },
        },
      ],
    },

    partners: {
      id: "partnerek",
      eyebrow: { hu: "Helyi vállalkozások", sk: "Miestne podniky" },
      title: { hu: "Foglalás a helyi partnereknél", sk: "Rezervácia u miestnych partnerov" },
      intro: {
        hu: "Szállás, étterem, túravezetés: a kiránduló egy helyen találna mindent, a pénz pedig helyben maradna.",
        sk: "Ubytovanie, reštaurácia, sprievodcovia: výletník by našiel všetko na jednom mieste a peniaze by zostali v obci.",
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
        hu: "Így foglalhatnának a lakosok pár kattintással időpontot a hivatalba vagy a polgármesteri fogadóórára.",
        sk: "Takto by si obyvatelia mohli na pár kliknutí rezervovať termín na úrade alebo u starostu.",
      },
      steps: [
        {
          title: { hu: "Ügytípus kiválasztása", sk: "Výber agendy" },
          text: {
            hu: "Minden ügyhöz saját időtartam és ügyintéző tartozhat.",
            sk: "Každá agenda môže mať vlastné trvanie a referenta.",
          },
        },
        {
          title: { hu: "Szabad időpont", sk: "Voľný termín" },
          text: { hu: "Csak ügyfélfogadási időben, ütközés nélkül.", sk: "Iba počas stránkových hodín, bez kolízií." },
        },
        {
          title: { hu: "Visszaigazolás és emlékeztető", sk: "Potvrdenie a pripomienka" },
          text: {
            hu: "Az éles rendszer e-mailben visszaigazol, és az időpont előtt emlékeztet.",
            sk: "Ostrý systém rezerváciu potvrdí e-mailom a pred termínom ju pripomenie.",
          },
        },
      ],
      services: [
        {
          id: "registry",
          label: { hu: "Anyakönyvi ügy", sk: "Matrika" },
          note: { hu: "30 perc", sk: "30 minút" },
        },
        { id: "tax", label: { hu: "Helyi adóügy", sk: "Miestne dane" }, note: { hu: "20 perc", sk: "20 minút" } },
        {
          id: "certificate",
          label: { hu: "Építésügy, igazolás", sk: "Stavebné veci, potvrdenia" },
          note: { hu: "30 perc", sk: "30 minút" },
        },
        {
          id: "mayor",
          label: { hu: "Polgármesteri fogadóóra", sk: "Stránkové hodiny starostu" },
          note: { hu: "15 perc", sk: "15 minút" },
        },
      ],
      // Keep in line with the opening hours of the office section.
      slotsByWeekday: {
        1: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30"],
        3: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"],
        5: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30"],
      },
      // Public holidays on a Monday, Wednesday or Friday.
      closedDates: [
        "2026-12-25",
        "2027-01-01",
        "2027-03-15",
        "2027-03-26",
        "2027-03-29",
        "2027-05-17",
        "2027-08-20",
        "2027-11-01",
        "2027-12-24",
      ],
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
            hu: "Havazáskor először a főutat és a buszmegállók környékét takarítják, utána a mellékutcákat. Kérjük, parkoláskor hagyjon helyet a hókotrónak.",
            sk: "Pri snežení sa najprv čistí hlavná cesta a okolie autobusových zastávok, potom vedľajšie ulice. Pri parkovaní, prosím, nechajte miesto pre snežný pluh.",
          },
          image: {
            src: "/images/teli-ut.webp",
            alt: { hu: "Letakarított út havas erdőben", sk: "Odhrnutá cesta v zasneženom lese" },
            illustration: true,
          },
          sample: true,
        },
        {
          category: { hu: "Közlemény", sk: "Oznam" },
          title: { hu: "Februárban lesz a lomtalanítás", sk: "Zber objemného odpadu bude vo februári" },
          summary: {
            hu: "A lomokat február 10-én, szerdán reggel 6 óráig kérjük a ház elé kitenni.",
            sk: "Objemný odpad, prosím, vyložte pred dom v stredu 10. februára do 6.00 h.",
          },
          sample: true,
        },
        {
          category: { hu: "Nemzetiségi önkormányzat", sk: "Národnostná samospráva" },
          title: { hu: "Szlovák nyelvtanfolyam indul", sk: "Začína sa kurz slovenského jazyka" },
          summary: {
            hu: "Kezdő csoport indul a Szlovák Házban, keddenként 18 órától. Minden korosztályt várnak.",
            sk: "V Slovenskom dome sa otvára skupina pre začiatočníkov, v utorky od 18.00 h. Vítané sú všetky vekové skupiny.",
          },
          sample: true,
        },
      ],
    },

    newsletter: {
      id: "hirlevel",
      navLabel: { hu: "Hírlevél", sk: "Newsletter" },
      eyebrow: { hu: "Szentkereszti hírlevél", sk: "Newsletter obce Mlynky" },
      title: { hu: "Ne maradjon le semmiről", sk: "Nezmeškajte nič dôležité" },
      intro: {
        hu: "Hetente egy rövid levél az eseményekről, a hírekről és a fontos változásokról.",
        sk: "Raz týždenne krátky e-mail o podujatiach, správach a dôležitých zmenách.",
      },
      benefits: [
        { hu: "Emlékeztető 3 nappal az események előtt", sk: "Pripomienka 3 dni pred podujatím" },
        {
          hu: "Sürgős közlemény (áramszünet, útlezárás) azonnal",
          sk: "Naliehavé oznamy (výpadok prúdu, uzávierka cesty) ihneď",
        },
        { hu: "Heti összefoglaló, egy kattintással leiratkozhat", sk: "Týždenný prehľad, odhlásenie jedným kliknutím" },
      ],
      consent: {
        hu: "Elfogadom az adatkezelési tájékoztatót (minta).",
        sk: "Súhlasím so zásadami ochrany osobných údajov (ukážka).",
      },
    },

    office: {
      id: "hivatal",
      navLabel: { hu: "Hivatal", sk: "Úrad" },
      eyebrow: { hu: "Hivatal", sk: "Úrad" },
      title: { hu: "Elérhetőség és ügyfélfogadás", sk: "Kontakt a stránkové hodiny" },
      name: { hu: "Polgármesteri Hivatal", sk: "Obecný úrad" },
      action: { label: { hu: "Időpontfoglalás", sk: "Rezervácia termínu" }, href: "#ugyintezes", icon: "calendar" },
      // The sample address does not exist, so the route leads to the village itself.
      destination: { label: { hu: "Útvonal a faluba", sk: "Trasa do obce" }, query: "Pilisszentkereszt" },
      hours: {
        title: { hu: "Ügyfélfogadás", sk: "Stránkové hodiny" },
        days: [
          { day: { hu: "Hétfő", sk: "Pondelok" }, hours: { hu: "8–12 és 13–16", sk: "8 – 12 a 13 – 16" } },
          { day: { hu: "Kedd", sk: "Utorok" }, hours: { hu: "nincs", sk: "nestránkový deň" } },
          { day: { hu: "Szerda", sk: "Streda" }, hours: { hu: "8–12 és 13–17", sk: "8 – 12 a 13 – 17" } },
          { day: { hu: "Csütörtök", sk: "Štvrtok" }, hours: { hu: "nincs", sk: "nestránkový deň" } },
          { day: { hu: "Péntek", sk: "Piatok" }, hours: { hu: "8–12", sk: "8 – 12" } },
        ],
      },
      matters: {
        title: { hu: "Gyakori ügyek", sk: "Časté záležitosti" },
        // Without `href` the item is plain text: on the demo page there is nothing behind it.
        items: [
          {
            icon: "document",
            label: { hu: "Letölthető nyomtatvány (minta)", sk: "Tlačivo na stiahnutie (ukážka)" },
            href: "/documents/minta-nyomtatvany.pdf",
          },
          { icon: "building", label: { hu: "E-önkormányzat portál", sk: "Portál elektronických služieb" } },
          { icon: "receipt", label: { hu: "Testületi jegyzőkönyvek", sk: "Zápisnice zo zasadnutí zastupiteľstva" } },
          { icon: "scale", label: { hu: "Rendeletek", sk: "Nariadenia" } },
          { icon: "users", label: { hu: "Intézmények (óvoda, iskola, orvos)", sk: "Inštitúcie (škôlka, škola, lekár)" } },
        ],
      },
    },

    footer: {
      id: "lablec",
      about: {
        hu: "Bemutató a település weboldalának megújításához. Nem hivatalos oldal.",
        sk: "Návrh novej webovej stránky obce. Nie je to oficiálna stránka.",
      },
      columns: [
        {
          title: { hu: "Lakosoknak", sk: "Pre obyvateľov" },
          links: [
            { label: { hu: "Ügyintézés", sk: "Vybavovanie" }, href: "#ugyintezes" },
            { label: { hu: "Ügyfélfogadás", sk: "Stránkové hodiny" }, href: "#hivatal" },
            { label: { hu: "Esemény beküldése", sk: "Pridať podujatie" }, href: "#bekuldes" },
            { label: { hu: "Hírlevél", sk: "Newsletter" }, href: "#hirlevel" },
          ],
        },
        {
          title: { hu: "Fedezze fel", sk: "Objavte" },
          links: [
            { label: { hu: "Események", sk: "Podujatia" }, href: "#esemenyek" },
            { label: "Dobogókő", href: "#dobogoko" },
            { label: { hu: "Helyi partnerek", sk: "Miestni partneri" }, href: "#partnerek" },
            { label: { hu: "Hírek", sk: "Správy" }, href: "#hirek" },
          ],
        },
      ],
      copyright: { hu: "Koncepció, mintaadatokkal", sk: "Koncept s ukážkovými údajmi" },
      adminLink: { label: { hu: "Hivatali felület (bemutató)", sk: "Rozhranie úradu (ukážka)" }, href: "/admin/" },
    },

    // -------------------------------------------------------------------------
    // Switched off sections. Fill them in before enabling.
    // -------------------------------------------------------------------------
    liveInfo: { id: "elo-adatok", title: "Most a faluban", items: [] },
    services: { id: "gyakori-ugyek", title: "Gyakori ügyek és intézmények", items: [] },
    documents: { id: "dokumentumok", title: "Dokumentumok", emptyMessage: "Most nincs letölthető dokumentum.", items: [] },
    gallery: { id: "galeria", title: "Képek a faluról", items: [] },
    testimonials: { id: "velemenyek", title: "Vélemények", items: [] },
    openingHours: { id: "nyitvatartas", title: "Ügyfélfogadás", days: [] },
    contact: { id: "kapcsolat", title: "Kapcsolat", people: [] },
    map: { id: "terkep", title: "Megközelítés", tips: [] },
  },
};
