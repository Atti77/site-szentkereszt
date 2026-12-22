import type { LocalizedText } from "@/lib/types";

/**
 * Shared interface texts (buttons, form labels, messages).
 * They are the same for every client; client specific texts are in content/site.ts.
 */
export const ui = {
  skipToContent: { hu: "Ugrás a tartalomhoz", sk: "Prejsť na obsah" },
  mainMenu: { hu: "Fő menü", sk: "Hlavné menu" },
  openMenu: { hu: "Menü", sk: "Menu" },
  closeMenu: { hu: "Menü bezárása", sk: "Zavrieť menu" },
  language: { hu: "Nyelv", sk: "Jazyk" },
  call: { hu: "Hívás", sk: "Zavolať" },
  sample: { hu: "Minta", sk: "Ukážka" },
  illustration: { hu: "Illusztráció", sk: "Ilustrácia" },
  readMore: { hu: "Részletek", sk: "Podrobnosti" },
  download: { hu: "Letöltés", sk: "Stiahnuť" },
  missingFile: "[HELYKITÖLTŐ: letölthető fájl]",
  address: { hu: "Cím", sk: "Adresa" },
  phone: { hu: "Telefon", sk: "Telefón" },
  email: { hu: "E-mail", sk: "E-mail" },
  directions: { hu: "Útvonaltervezés", sk: "Naplánovať trasu" },
  newTabHint: { hu: "(új lapon nyílik)", sk: "(otvorí sa na novej karte)" },
  missingDestination: "[HELYKITÖLTŐ: pontos cím vagy GPS-koordináta az útvonaltervezéshez]",
  builtBy: { hu: "Tervezte és fejleszti:", sk: "Návrh a vývoj:" },
  notFound: {
    title: "Ez az oldal nem található",
    text: "Lehet, hogy elköltözött, vagy elírás van a címben.",
    back: "Vissza a kezdőlapra",
  },
  demo: {
    note: {
      hu: "Ez egy bemutató űrlap. Nem küld el és nem tárol semmilyen adatot.",
      sk: "Toto je ukážkový formulár. Neodosiela ani neukladá žiadne údaje.",
    },
    nothingSent: {
      hu: "Ez csak bemutató: nem küldtünk el és nem tároltunk semmit.",
      sk: "Toto je iba ukážka: nič sme neodoslali ani neuložili.",
    },
  },
  form: {
    required: { hu: "Kérjük, töltse ki ezt a mezőt.", sk: "Vyplňte, prosím, toto pole." },
    requiredDate: { hu: "Kérjük, válasszon dátumot.", sk: "Vyberte, prosím, dátum." },
    pastDate: {
      hu: "Kérjük, mai vagy későbbi dátumot válasszon.",
      sk: "Vyberte, prosím, dnešný alebo neskorší dátum.",
    },
    requiredConsent: {
      hu: "A feliratkozáshoz el kell fogadnia a tájékoztatót.",
      sk: "Na prihlásenie je potrebný váš súhlas.",
    },
    invalidEmail: {
      hu: "Kérjük, érvényes e-mail-címet adjon meg.",
      sk: "Zadajte, prosím, platnú e-mailovú adresu.",
    },
  },
  datePicker: {
    choose: { hu: "Válasszon dátumot", sk: "Vyberte dátum" },
    dialog: { hu: "Dátum kiválasztása", sk: "Výber dátumu" },
    previousMonth: { hu: "Előző hónap", sk: "Predchádzajúci mesiac" },
    nextMonth: { hu: "Következő hónap", sk: "Nasledujúci mesiac" },
  },
  events: {
    all: { hu: "Mind", sk: "Všetky" },
    filterLabel: { hu: "Szűrés kategória szerint", sk: "Filtrovať podľa kategórie" },
    emptyCategory: {
      hu: "Ebben a kategóriában most nincs esemény. Nézzen szét a többi között!",
      sk: "V tejto kategórii momentálne nie je žiadne podujatie. Pozrite si ostatné!",
    },
    cancelled: { hu: "ELMARAD", sk: "ZRUŠENÉ" },
    nextHeld: { hu: "Következő alkalom:", sk: "Najbližší termín:" },
  },
  booking: {
    servicesTitle: { hu: "Ügytípusok", sk: "Typy agendy" },
    action: { hu: "Időpontot foglalok", sk: "Rezervovať termín" },
    demoWarning: {
      hu: "Bemutató: kérjük, ne adjon meg valós személyes adatot. A foglalás nem érvényes a hivatalban.",
      sk: "Ukážka: prosím, nezadávajte skutočné osobné údaje. Rezervácia nie je platná na úrade.",
    },
    phoneFallback: {
      hu: "Időpontegyeztetés a hivatal telefonszámán:",
      sk: "Dohodnutie termínu na telefónnom čísle úradu:",
    },
    phoneShort: { hu: "Hivatal, időpontegyeztetés", sk: "Úrad, rezervácia telefonicky" },
  },
  submitEvent: {
    stepWhat: { hu: "1. Mi az esemény?", sk: "1. Čo je to za podujatie?" },
    stepWhen: { hu: "2. Mikor és hol?", sk: "2. Kedy a kde?" },
    stepParticipation: { hu: "3. Részvétel", sk: "3. Účasť" },
    stepOrganizer: { hu: "4. Szervező", sk: "4. Organizátor" },
    title: { hu: "Esemény neve", sk: "Názov podujatia" },
    titleExample: { hu: "pl. Szenior torna", sk: "napr. Cvičenie pre seniorov" },
    category: { hu: "Kategória", sk: "Kategória" },
    description: { hu: "Rövid leírás", sk: "Krátky opis" },
    descriptionExample: {
      hu: "Mire számíthat, aki eljön? Mit hozzon magával?",
      sk: "Čo môžu návštevníci očakávať? Čo si majú priniesť?",
    },
    date: { hu: "Dátum", sk: "Dátum" },
    time: { hu: "Kezdés", sk: "Začiatok" },
    repeat: { hu: "Ismétlődik?", sk: "Opakuje sa?" },
    repeatOptions: [
      { hu: "Egyszeri alkalom", sk: "Jednorazovo" },
      { hu: "Minden héten", sk: "Každý týždeň" },
      { hu: "Kéthetente", sk: "Každé dva týždne" },
      { hu: "Havonta", sk: "Každý mesiac" },
    ],
    place: { hu: "Helyszín", sk: "Miesto" },
    otherPlace: { hu: "Egyéb helyszín", sk: "Iné miesto" },
    otherPlaceName: { hu: "Helyszín megnevezése", sk: "Názov miesta" },
    fee: { hu: "Belépés", sk: "Vstup" },
    free: { hu: "Ingyenes", sk: "Zadarmo" },
    paid: { hu: "Belépődíjas", sk: "So vstupným" },
    registration: { hu: "Kell előre jelentkezni?", sk: "Treba sa vopred prihlásiť?" },
    registrationNo: { hu: "Nem", sk: "Nie" },
    registrationYes: { hu: "Igen", sk: "Áno" },
    registrationNeeded: { hu: "Előzetes jelentkezéssel", sk: "S prihlásením vopred" },
    image: { hu: "Kép (nem kötelező)", sk: "Obrázok (nepovinné)" },
    organizer: { hu: "Név vagy egyesület", sk: "Meno alebo spolok" },
    contact: { hu: "Telefon vagy e-mail", sk: "Telefón alebo e-mail" },
    organizerPrivate: {
      hu: "Ezeket csak a hivatal látja, a főoldalon nem jelennek meg.",
      sk: "Tieto údaje vidí iba úrad, na hlavnej stránke sa nezobrazia.",
    },
    submit: { hu: "Esemény beküldése", sk: "Odoslať podujatie" },
    preview: { hu: "Élő előnézet", sk: "Živý náhľad" },
    previewIntro: { hu: "Így jelenne meg az események között:", sk: "Takto by sa zobrazilo medzi podujatiami:" },
    previewTitle: { hu: "Esemény neve", sk: "Názov podujatia" },
    previewDescription: { hu: "Rövid leírás az eseményről.", sk: "Krátky opis podujatia." },
    demoNote: {
      hu: "Ez egy bemutató űrlap. Az adatok csak ebben a böngészőben maradnak, nem küldjük el őket senkinek.",
      sk: "Toto je ukážkový formulár. Údaje zostanú iba v tomto prehliadači, nikomu ich neposielame.",
    },
    removeImage: { hu: "Kép eltávolítása", sk: "Odstrániť obrázok" },
    imageFailed: {
      hu: "Ezt a képet nem sikerült megnyitni. Kérjük, válasszon egy JPG vagy PNG képet.",
      sk: "Tento obrázok sa nepodarilo otvoriť. Vyberte, prosím, obrázok JPG alebo PNG.",
    },
    saveFailed: {
      hu: "Nem sikerült elmenteni az eseményt: a böngésző tárhelye megtelt, vagy le van tiltva. Próbálja meg kép nélkül!",
      sk: "Podujatie sa nepodarilo uložiť: úložisko prehliadača je plné alebo zablokované. Skúste to bez obrázka!",
    },
    resultTitle: { hu: "Köszönjük!", sk: "Ďakujeme!" },
    resultText: {
      hu: "Az esemény a hivatal jóváhagyása után jelenik meg.",
      sk: "Podujatie sa zobrazí po schválení úradom.",
    },
    resultNote: {
      hu: "Bemutató: az esemény csak ebben a böngészőben van meg, nem küldtük el senkinek.",
      sk: "Ukážka: podujatie je uložené iba v tomto prehliadači, nikomu sme ho neposlali.",
    },
    openAdmin: { hu: "Megnézem a hivatali felületen", sk: "Pozrieť v rozhraní úradu" },
    again: { hu: "Új esemény", sk: "Nové podujatie" },
  },
  urgentNotice: {
    label: { hu: "Sürgős közlemény", sk: "Naliehavý oznam" },
    published: { hu: "Közzétéve:", sk: "Zverejnené:" },
  },
  newsletter: {
    name: { hu: "Név", sk: "Meno" },
    email: { hu: "E-mail-cím", sk: "E-mailová adresa" },
    submit: { hu: "Feliratkozás kipróbálása", sk: "Vyskúšať prihlásenie" },
    resultTitle: { hu: "Köszönjük, hogy kipróbálta!", sk: "Ďakujeme za vyskúšanie!" },
    again: { hu: "Vissza az űrlaphoz", sk: "Späť na formulár" },
  },
} satisfies UiTexts;

type UiTexts = { [key: string]: LocalizedText | LocalizedText[] | UiTexts };
