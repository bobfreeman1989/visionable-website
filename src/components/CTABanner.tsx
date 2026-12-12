import { CtaImage, CtaPlain } from "@/components/sections/CtaSections";

interface CTABannerProps {
  title: string;
  subtitle: string;
  primaryText?: string;
  secondaryText?: string;
  primaryHref?: string;
  secondaryHref?: string;
  bgImage?: string;
}

/** Older call-to-action API, kept so existing pages render the new closing
 *  sections: with a photo it becomes CtaImage, without one CtaPlain. */
export default function CTABanner({ title, subtitle, primaryHref = "/contact", bgImage }: CTABannerProps) {
  return bgImage ? (
    <CtaImage image={{ src: bgImage, alt: "" }} title={title} text={subtitle} href={primaryHref} />
  ) : (
    <CtaPlain title={title} text={subtitle} href={primaryHref} />
  );
}
