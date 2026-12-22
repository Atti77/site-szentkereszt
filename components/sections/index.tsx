import { Booking } from "@/components/sections/Booking";
import { Contact } from "@/components/sections/Contact";
import { Documents } from "@/components/sections/Documents";
import { Events } from "@/components/sections/Events";
import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { LiveInfo } from "@/components/sections/LiveInfo";
import { LocationMap } from "@/components/sections/LocationMap";
import { News } from "@/components/sections/News";
import { Newsletter } from "@/components/sections/Newsletter";
import { Notice } from "@/components/sections/Notice";
import { Office } from "@/components/sections/Office";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { Partners } from "@/components/sections/Partners";
import { QuickLinks } from "@/components/sections/QuickLinks";
import { Services } from "@/components/sections/Services";
import { Sights } from "@/components/sections/Sights";
import { SubmitEvent } from "@/components/sections/SubmitEvent";
import { Testimonials } from "@/components/sections/Testimonials";
import { site } from "@/content/site";
import type { SectionKey } from "@/lib/types";

/** Renders one section from content/site.ts. `previous` and `next` are its enabled neighbours. */
export function SiteSection({
  name,
  previous,
  next,
  locale,
}: {
  name: SectionKey;
  previous?: SectionKey;
  next?: SectionKey;
  locale: string;
}) {
  const { content } = site;
  switch (name) {
    case "hero":
      return <Hero content={content.hero} locale={locale} overlapped={next === "quickLinks"} />;
    case "quickLinks":
      return <QuickLinks content={content.quickLinks} locale={locale} overlap={previous === "hero"} />;
    case "notice":
      return <Notice content={content.notice} locale={locale} />;
    case "events":
      return <Events content={content.events} locale={locale} />;
    case "submitEvent":
      return <SubmitEvent content={content.submitEvent} locale={locale} />;
    case "liveInfo":
      return <LiveInfo content={content.liveInfo} locale={locale} />;
    case "sights":
      return <Sights content={content.sights} locale={locale} />;
    case "partners":
      return <Partners content={content.partners} locale={locale} />;
    case "booking":
      return <Booking content={content.booking} locale={locale} />;
    case "services":
      return <Services content={content.services} locale={locale} />;
    case "news":
      return <News content={content.news} locale={locale} />;
    case "documents":
      return <Documents content={content.documents} locale={locale} />;
    case "gallery":
      return <Gallery content={content.gallery} locale={locale} />;
    case "newsletter":
      return <Newsletter content={content.newsletter} locale={locale} />;
    case "openingHours":
      return <OpeningHours content={content.openingHours} locale={locale} />;
    case "office":
      return <Office content={content.office} locale={locale} />;
    case "map":
      return <LocationMap content={content.map} locale={locale} />;
    case "contact":
      return <Contact content={content.contact} locale={locale} />;
    case "testimonials":
      return <Testimonials content={content.testimonials} locale={locale} />;
    case "footer":
      return <Footer content={content.footer} locale={locale} />;
  }
}
