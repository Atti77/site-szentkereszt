import { Text } from "@/components/ui/Text";
import type { Email, Phone } from "@/lib/types";

const linkClass = "underline decoration-1 underline-offset-4 hover:decoration-2";

export function PhoneLink({ phone, locale }: { phone: Phone; locale: string }) {
  const text = <Text text={phone.display} locale={locale} />;
  return phone.number ? (
    <a href={`tel:${phone.number}`} className={linkClass}>
      {text}
    </a>
  ) : (
    text
  );
}

export function EmailLink({ email, locale }: { email: Email; locale: string }) {
  const text = <Text text={email.display} locale={locale} />;
  return email.address ? (
    <a href={`mailto:${email.address}`} className={linkClass}>
      {text}
    </a>
  ) : (
    text
  );
}
