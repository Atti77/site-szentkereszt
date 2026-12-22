import {
  Baby, Backpack, Bell, Building2, CalendarDays, CalendarPlus, Church, CircleCheck, Construction, Droplets, FileText, Flower2,
  HandHeart, Hotel, Inbox, Landmark, Mail, MapPin, Megaphone, Mountain, Phone, Receipt, Scale, Snowflake,
  Sparkles, Stethoscope, Trash2, Trophy, UtensilsCrossed, Users, Zap, type LucideIcon,
} from "lucide-react";

/** Icons that can be used by name in content/site.ts. Extend the list when needed. */
const icons = {
  baby: Baby,
  backpack: Backpack,
  bell: Bell,
  building: Building2,
  calendar: CalendarDays,
  calendarPlus: CalendarPlus,
  check: CircleCheck,
  church: Church,
  construction: Construction,
  document: FileText,
  doctor: Stethoscope,
  droplets: Droplets,
  flower: Flower2,
  handHeart: HandHeart,
  hotel: Hotel,
  inbox: Inbox,
  landmark: Landmark,
  mail: Mail,
  mapPin: MapPin,
  megaphone: Megaphone,
  mountain: Mountain,
  phone: Phone,
  receipt: Receipt,
  restaurant: UtensilsCrossed,
  scale: Scale,
  snowflake: Snowflake,
  sparkles: Sparkles,
  trash: Trash2,
  trophy: Trophy,
  users: Users,
  zap: Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden="true" className={`shrink-0 ${className}`} />;
}
