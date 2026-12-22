import type { Submission } from "@/lib/types";

/** Made-up events that wait for approval when the demo starts and after a reset (issue #2). */
export const sampleSubmissions: Submission[] = [
  {
    id: "sample-market",
    status: "pending",
    title: { hu: "Termelői piac", sk: "Farmársky trh" },
    description: {
      hu: "Méz, sajt és kézműves termékek a környékről. Hozzon magával kosarat vagy szatyrot!",
      sk: "Med, syr a remeselné výrobky z okolia. Prineste si košík alebo tašku!",
    },
    category: "community",
    date: "2027-01-16",
    time: "09:00",
    repeat: 0,
    place: { hu: "Fő tér", sk: "Hlavné námestie" },
    paid: false,
    registration: false,
    organizer: "Helyi termelők (minta)",
    contact: "termelok@pelda.hu",
    sample: true,
  },
  {
    id: "sample-crafts",
    status: "pending",
    title: { hu: "Kézműves délután", sk: "Tvorivé popoludnie" },
    description: {
      hu: "Közös alkotás gyerekeknek és szülőknek. Az alapanyagokat a szervezők biztosítják.",
      sk: "Spoločné tvorenie pre deti a rodičov. Materiál zabezpečia organizátori.",
    },
    category: "school",
    date: "2027-01-23",
    time: "15:00",
    repeat: 0,
    place: { hu: "Közösségi ház", sk: "Komunitný dom" },
    paid: false,
    registration: true,
    organizer: "Szülői közösség (minta)",
    contact: "szulok@pelda.hu",
    sample: true,
  },
];
