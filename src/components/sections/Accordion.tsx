"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";

interface AccordionProps {
  items: FaqItem[];
  /** Light text for ink or moss grounds. */
  dark?: boolean;
  /** Prefix for the generated ids so two accordions can share a page. */
  idPrefix?: string;
}

/**
 * Shared accordion. Collapsed answers stay in the HTML so they remain
 * crawlable, but visibility:hidden drops them out of the accessibility tree so
 * a screen reader follows the open/closed state rather than reading everything.
 */
export default function Accordion({ items, idPrefix = "faq", dark = false }: AccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className={`border-t ${dark ? "border-ivory/15" : "border-ink/15"}`}>
      {items.map((item, i) => (
        <div key={item.q} className={`border-b ${dark ? "border-ivory/15" : "border-ink/15"}`}>
          <button
            className="flex min-h-[44px] w-full items-center justify-between gap-6 py-6 text-left"
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
            aria-expanded={openIdx === i}
            aria-controls={`${idPrefix}-panel-${i}`}
            id={`${idPrefix}-btn-${i}`}
          >
            <span className="font-heading text-[1.4rem] leading-snug sm:text-[1.75rem]">{item.q}</span>
            <span
              className={`shrink-0 transition-transform duration-300 ${dark ? "text-bronze" : "text-bronze-ink"} ${
                openIdx === i ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >
              <ChevronDown className="w-5 h-5" strokeWidth={1.5} />
            </span>
          </button>
          <div id={`${idPrefix}-panel-${i}`} role="region" aria-labelledby={`${idPrefix}-btn-${i}`}>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                openIdx === i
                  ? "grid-rows-[1fr] opacity-100 visible"
                  : "grid-rows-[0fr] opacity-0 invisible"
              }`}
            >
              <div className="overflow-hidden">
                <div className={`max-w-[68ch] pb-7 text-[15px] leading-relaxed sm:text-base ${dark ? "text-body-dark" : "text-muted"}`}>
                  {item.a}
                  {item.source && (
                    <p className="mt-3 text-sm">
                      Source:{" "}
                      <a
                        href={item.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`underline underline-offset-2 hover:no-underline ${dark ? "text-bronze" : "text-bronze-ink"}`}
                      >
                        {item.source.label}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
