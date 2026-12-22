import localFont from "next/font/local";
import type { EventCategoryId } from "@/lib/types";

// Fraunces and Inter (OFL license), cut down to the Hungarian and Slovak characters: 86 kB instead of 204 kB,
// which the mobile loading speed needs. For another language or font make a new subset (see README.md).
const heading = localFont({
  src: "../assets/fonts/fraunces.woff2",
  weight: "400 700",
  adjustFontFallback: "Times New Roman",
  variable: "--site-font-heading",
});
const body = localFont({ src: "../assets/fonts/inter.woff2", weight: "400 700", variable: "--site-font-body" });

/**
 * Look of the site. After changing colors, check the contrast:
 * normal text needs at least 4.5:1 (WCAG AA), field borders at least 3:1.
 */
export const theme = {
  fonts: { heading, body },
  radius: "14px",
  colors: {
    primary: "#1f3d2b",
    primaryLight: "#2c5a3f",
    /** Decoration only: too light for text or for a button background. */
    accent: "#ea580c",
    /** Buttons and small highlighted text. */
    accentStrong: "#b83a0b",
    /** Highlighted text on the dark primary color. */
    accentOnDark: "#ffb98a",
    accentSoft: "#fff1e8",
    /** Urgent notices. */
    danger: "#b91c1c",
    background: "#faf8f3",
    surface: "#ffffff",
    surfaceMuted: "#e9efe6",
    text: "#1b1f1c",
    textMuted: "#525b54",
    line: "#dfe3dc",
    /** Borders of form fields and selectable buttons. */
    lineStrong: "#7d877f",
    footer: "#16291d",
    /** Highlight of the [HELYKITÖLTŐ: ...] texts. */
    placeholder: "#fff4c2",
  },
  /** Background gradient of event cards without a photo. */
  eventColors: {
    sport: ["#2c5a3f", "#4f8a62"],
    church: ["#6b4fa0", "#9a7fd0"],
    school: ["#0e7490", "#22a5c4"],
    community: ["#8b4a6b", "#c0587e"],
    heritage: ["#264a7a", "#4a78b0"],
    public: ["#4a4a4a", "#777777"],
    other: ["#6b5040", "#b59a7a"],
  } satisfies Record<EventCategoryId, [string, string]>,
};
