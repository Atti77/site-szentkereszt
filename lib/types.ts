import type { IconName } from "@/components/ui/Icon";

/**
 * Hungarian text, optionally with translations keyed by language code.
 * A plain string is Hungarian only. Missing translations fall back to Hungarian.
 */
export type LocalizedText = string | ({ hu: string } & { [code: string]: string });

export type SiteImage = {
  /** Path under `public/`. Leave out to show the neutral placeholder. */
  src?: string;
  alt: LocalizedText;
  /** Shows an "Illusztráció" label: the picture was not taken at the place it stands for. */
  illustration?: boolean;
};

export type LinkItem = {
  label: LocalizedText;
  /** `#anchor` links disappear when their section is switched off. No href = plain text. */
  href?: string;
  /** Points to `site.bookingUrl` in a new tab; replaced by the office phone when no URL is set. */
  booking?: boolean;
  icon?: IconName;
};

export type SectionHeading = {
  /** Anchor in the URL, without `#`. */
  id: string;
  /** Leave out to keep the section out of the menu. */
  navLabel?: LocalizedText;
  eyebrow?: LocalizedText;
  title: LocalizedText;
  intro?: LocalizedText;
};

export type HeroContent = {
  id: string;
  /** In the OTHER language: Slovak on the Hungarian page, Hungarian on the Slovak one. */
  greeting?: LocalizedText;
  title: LocalizedText;
  lead: LocalizedText;
  image?: SiteImage;
  actions: LinkItem[];
};

export type QuickLinksContent = {
  id: string;
  title: LocalizedText;
  items: (LinkItem & { description: LocalizedText; icon: IconName; highlighted?: boolean })[];
};

export type NoticeContent = { id: string; label: LocalizedText; text: LocalizedText };

export type EventCategoryId =
  | "sport"
  | "church"
  | "school"
  | "community"
  | "heritage"
  | "public"
  | "other";

export type EventCategory = { id: EventCategoryId; label: LocalizedText; icon: IconName };

export type SiteEvent = {
  id?: string;
  title: LocalizedText;
  category: EventCategoryId;
  /** YYYY-MM-DD. Past events disappear on their own, except samples. */
  date: string;
  /** HH:MM */
  time: string;
  place: LocalizedText;
  description?: LocalizedText;
  image?: SiteImage;
  /** Shows a "Minta" badge and keeps the event visible after its date. */
  sample?: boolean;
  participation?: Participation;
};

/** Index of `ui.submitEvent.repeatOptions`: once, weekly, every two weeks, monthly. */
export type Repeat = 0 | 1 | 2 | 3;
export type Participation = { paid: boolean; registration: boolean; repeat: Repeat };

/** An event sent in by a visitor. Rejected ones are deleted. */
export type Submission = Participation & {
  id: string;
  status: "pending" | "approved";
  title: LocalizedText;
  description: LocalizedText;
  category: EventCategoryId;
  date: string;
  time: string;
  place: LocalizedText;
  /** Data URL of the scaled down picture. */
  image?: string;
  /** Organizer and contact are for the office only, never show them on the public page. */
  organizer: string;
  contact: string;
  sample?: boolean;
};

export type UrgentNotice = { title: string; text: string; /** Milliseconds since 1970. */ publishedAt: number };

/** A single cancelled occurrence of a recurring or one-time event. */
export type Cancellation = {
  eventId: string;
  /** YYYY-MM-DD of the cancelled occurrence. */
  date: string;
  /** Optional reason entered by the office. */
  reason?: string;
};

export type EventsContent = SectionHeading & {
  notifyLink?: LinkItem;
  emptyMessage: LocalizedText;
  items: SiteEvent[];
};

export type SubmitEventContent = SectionHeading & {
  places: LocalizedText[];
  steps: { icon: IconName; title: LocalizedText; text: LocalizedText }[];
};

export type LiveInfoContent = SectionHeading & {
  items: { label: LocalizedText; value: LocalizedText }[];
};

export type SightsContent = SectionHeading & {
  feature?: { title: LocalizedText; text: LocalizedText; image?: SiteImage; link?: LinkItem };
  items: {
    title: LocalizedText;
    text: LocalizedText;
    badges: LocalizedText[];
    image?: SiteImage;
  }[];
};

export type PartnersContent = SectionHeading & { items: (LinkItem & { icon: IconName })[] };

export type BookingContent = SectionHeading & {
  steps: { title: LocalizedText; text: LocalizedText }[];
  services: { id: string; label: LocalizedText; /** e.g. "30 perc" */ note?: LocalizedText }[];
};

export type ServicesContent = SectionHeading & {
  items: (LinkItem & { icon: IconName; text: LocalizedText })[];
};

export type NewsContent = SectionHeading & {
  emptyMessage: LocalizedText;
  /** The first item is shown large. */
  items: {
    category: LocalizedText;
    title: LocalizedText;
    summary: LocalizedText;
    image?: SiteImage;
    href?: string;
    sample?: boolean;
  }[];
};

export type DocumentsContent = SectionHeading & {
  emptyMessage: LocalizedText;
  items: {
    title: LocalizedText;
    /** Path under `public/`, e.g. `/documents/form.pdf`. */
    file?: string;
    /** e.g. "PDF, 120 kB" */
    meta?: LocalizedText;
  }[];
};

export type GalleryContent = SectionHeading & {
  items: (SiteImage & { caption?: LocalizedText })[];
};

export type NewsletterContent = SectionHeading & {
  benefits: LocalizedText[];
  consent: LocalizedText;
};

export type OpeningHoursContent = SectionHeading & {
  days: { day: LocalizedText; hours: LocalizedText }[];
  note?: LocalizedText;
};

/** Contact, opening hours and common matters side by side. The contact data comes from `site.contact`. */
export type OfficeContent = SectionHeading & {
  name: LocalizedText;
  action?: LinkItem;
  /** Route planning target; leave out to hide the link. */
  destination?: { label: LocalizedText; query: string };
  hours: { title: LocalizedText; days: OpeningHoursContent["days"] };
  matters: { title: LocalizedText; items: (LinkItem & { icon: IconName })[] };
};

export type MapContent = SectionHeading & {
  image?: SiteImage;
  /** Address or "lat,lng" for route planning. Leave out until it is known. */
  destination?: string;
  tips: LocalizedText[];
};

export type ContactContent = SectionHeading & {
  people: { name: LocalizedText; role: LocalizedText; phone?: Phone; email?: Email }[];
};

export type TestimonialsContent = SectionHeading & {
  /** Only real, approved quotes. */
  items: { quote: LocalizedText; author: LocalizedText }[];
};

export type FooterContent = {
  id: string;
  about: LocalizedText;
  columns: { title: LocalizedText; links: LinkItem[] }[];
  copyright: LocalizedText;
  /** Entrance of the office demo; leave out to hide it. */
  adminLink?: LinkItem;
};

export type Phone = { display: LocalizedText; /** International format: +36301234567 */ number?: string };
export type Email = { display: LocalizedText; address?: string };

/** Section key -> shape of its content. */
export type SectionContents = {
  hero: HeroContent;
  quickLinks: QuickLinksContent;
  notice: NoticeContent;
  events: EventsContent;
  submitEvent: SubmitEventContent;
  liveInfo: LiveInfoContent;
  sights: SightsContent;
  partners: PartnersContent;
  booking: BookingContent;
  services: ServicesContent;
  news: NewsContent;
  documents: DocumentsContent;
  gallery: GalleryContent;
  newsletter: NewsletterContent;
  openingHours: OpeningHoursContent;
  office: OfficeContent;
  map: MapContent;
  contact: ContactContent;
  testimonials: TestimonialsContent;
  footer: FooterContent;
};

export type SectionKey = keyof SectionContents;

export type SiteConfig = {
  /** Public address without trailing slash, needed for language alternates once live. */
  url?: string;
  /** External booking page for the municipality. Leave out to show the office phone instead of booking buttons. */
  bookingUrl?: string;
  /** Shows the demo warning next to booking buttons. Set to false once live booking is active. */
  bookingDemoWarning?: boolean;
  /** Set to true only after the client approved the page. Until then: noindex. */
  approvedByClient: boolean;
  sampleBanner: { enabled: boolean; text: LocalizedText };
  seo: { title: LocalizedText; description: LocalizedText };
  brand: { name: LocalizedText; subtitle: LocalizedText; initial: string; logo?: SiteImage };
  contact: { address: LocalizedText; phone: Phone; email: Email };
  secondLanguage: { enabled: boolean; code: string; name: string };
  sections: { key: SectionKey; enabled: boolean }[];
  eventCategories: EventCategory[];
  content: SectionContents;
};
