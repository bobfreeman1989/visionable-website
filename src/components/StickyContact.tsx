"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import PhoneLink from "@/components/PhoneLink";

/** Phone-only contact bar. Once the first screen has scrolled away, a phone
 *  visitor otherwise has nothing to tap but a small icon in the nav. The bar
 *  steps aside wherever it would repeat what is already on screen: over the
 *  contact form (the form is the call to action) and over the footer (which
 *  carries the phone number). Not shown on /contact at all. */
export default function StickyContact() {
  const pathname = usePathname();
  const [pastFirstScreen, setPastFirstScreen] = useState(false);
  const [covered, setCovered] = useState(false);
  const [hasForm, setHasForm] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastFirstScreen(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const form = document.getElementById("contact");
    setHasForm(Boolean(form));
    const targets = [form, document.querySelector("footer")].filter(
      (el): el is HTMLElement => Boolean(el),
    );
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      }
      setCovered(inView.size > 0);
    });
    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [pathname]);

  if (pathname === "/contact") return null;

  const visible = pastFirstScreen && !covered;

  return (
    <div
      aria-hidden={!visible}
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 bg-background border-t border-stone-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.06)] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        visible ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
    >
      <div className="flex gap-3 max-w-md mx-auto">
        <PhoneLink
          location="sticky_mobile"
          tabIndex={visible ? undefined : -1}
          className="inline-flex items-center justify-center gap-2 border border-stone-300 text-primary rounded-lg px-5 py-3 text-base font-semibold"
        >
          <Phone className="w-5 h-5" strokeWidth={1.5} />
          Call
        </PhoneLink>
        <a
          href={hasForm ? "#contact" : "/contact"}
          tabIndex={visible ? undefined : -1}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-accent text-foreground rounded-lg px-4 py-3 text-base font-semibold"
        >
          Free design visit
          <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
