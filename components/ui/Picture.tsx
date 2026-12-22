"use client";

import Image from "next/image";
import { useState } from "react";
import { t } from "@/lib/i18n";
import type { SiteImage } from "@/lib/types";

/**
 * Fills its (relative, sized) parent. Shows a neutral drawing when the image
 * is not configured yet or fails to load.
 */
export function Picture({
  image,
  locale,
  sizes,
  priority = false,
}: {
  image?: SiteImage;
  locale: string;
  sizes: string;
  priority?: boolean;
}) {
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
