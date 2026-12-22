"use client";

import Image from "next/image";
import { useState } from "react";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";
import type { SiteImage } from "@/lib/types";

/**
 * Fills its (relative, sized) parent. Shows a neutral drawing when the image
 * is not configured yet or fails to load.
 */
export function Picture({
  labelPosition = "bottom",
  ...props
}: PictureProps & {
  /** Corner of the "Illusztráció" label on the right side. */
  labelPosition?: "top" | "bottom";
}) {
  return (
    <>
      <PictureContent {...props} />
      {props.image?.illustration && (
        <span
          className={`absolute right-2.5 z-10 rounded-full bg-primary/85 px-2 py-0.5 text-xs text-surface ${
            labelPosition === "top" ? "top-2.5" : "bottom-2.5"
          }`}
        >
          <Text text={ui.illustration} locale={props.locale} />
        </span>
      )}
    </>
  );
}

type PictureProps = {
  image?: SiteImage;
  locale: string;
  sizes: string;
  priority?: boolean;
};

function PictureContent({ image, locale, sizes, priority = false }: PictureProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const src = image?.src;
  if (!src || src === failedSrc) return <PicturePlaceholder label={image && t(image.alt, locale)} />;
  return (
    <Image
      src={src}
      alt={t(image.alt, locale)}
      fill
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      className="object-cover"
      onError={() => setFailedSrc(src)}
      // The image may have failed before React attached onError.
      ref={(element) => {
        if (element?.complete && element.naturalWidth === 0) setFailedSrc(src);
      }}
    />
  );
}

function PicturePlaceholder({ label }: { label?: string }) {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 size-full bg-surface-muted"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <circle cx="312" cy="66" r="22" className="fill-surface" />
      <path d="M0 170 80 110l60 36 90-76 70 58 100-34v146H0z" className="fill-primary-light" opacity=".25" />
      <path d="M0 200c70-34 130-30 200-12s130 14 200-14v66H0z" className="fill-primary" opacity=".35" />
    </svg>
  );
}
