"use client";
import { FormEvent, useState } from "react";
import Image from "next/image";
import { AlertCircle, ArrowRight, Check, ChevronDown, Loader2 } from "lucide-react";
import {
  contactBudgetOptions,
  contactServiceOptions,
  contactSourceOptions,
  serviceAreas,
} from "@/content/contact";
import type { ContactRequest } from "@/lib/contact";
import { getFirstTouch, trackEvent } from "@/lib/analytics";
import { ContactSuccessState } from "@/components/contact/ContactSuccessState";

// "sent" is a brief beat where the button itself confirms the send before the
// form gives way to the success message.
type Status = "idle" | "sending" | "sent" | "success" | "error";

const spaceOptions = [
  "Full Backyard Remodel",
  "Paver Patio",
  "Pergola / Shade",
  "Outdoor Kitchen",
  "Artificial Turf",
  "Outdoor Lighting",
  "Retaining Wall",
  "Drainage & Grading",
] as const;

const quickCityOptions = [
  "Los Altos",
  "Los Altos Hills",
  "Palo Alto",
  "Saratoga",
  "Los Gatos",
  "Cupertino",
  "San Jose",
  "Fremont",
  "Other Bay Area",
] as const;

/** Only the city name goes to analytics, never the street address. The street
 *  part (before the first comma) is skipped so "123 Palo Alto Ave, Fremont"
 *  reads as Fremont, and the longest name wins so "San Jose" beats "San". */
function cityFromAddress(address: string) {
  const parts = address.split(",");
  const rest = (parts.length > 1 ? parts.slice(1).join(",") : address).toLowerCase();
  const cities = Object.values(serviceAreas).flat().sort((a, b) => b.length - a.length);
  return cities.find((city) => rest.includes(city.toLowerCase())) ?? "";
}

interface ContactFormProps {
  /** Preselects the service dropdown so a visitor arriving from a service page
   *  does not have to restate what they already clicked on. */
  defaultService?: string;
  detailsPlaceholder?: string;
}

export function ContactForm({ defaultService = "", detailsPlaceholder }: ContactFormProps = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [selectedSpaces, setSelectedSpaces] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedBudget, setSelectedBudget] = useState("");
  const [serviceChosen, setServiceChosen] = useState(Boolean(defaultService));
  const [sourceChosen, setSourceChosen] = useState(false);
  // Bumped on every failure so the error row re-mounts and shakes again.
  const [errorCount, setErrorCount] = useState(0);

  function toggleSpace(space: string) {
    setSelectedSpaces((prev) =>
      prev.includes(space) ? prev.filter((s) => s !== space) : [...prev, space]
    );
  }

  const briefParts = [
    selectedSpaces.length > 0 ? selectedSpaces.join(", ") : "",
    selectedCity,
    selectedBudget,
  ].filter(Boolean);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload: ContactRequest = {
      name: String(formData.get("contact-name") ?? "").trim(),
      email: String(formData.get("contact-email") ?? "").trim(),
      phone: String(formData.get("contact-phone") ?? "").trim(),
      address: String(formData.get("contact-address") ?? "").trim(),
      city: selectedCity || undefined,
      service: String(formData.get("contact-service") ?? "").trim(),
      spaces: selectedSpaces.length > 0 ? selectedSpaces : undefined,
      budget: selectedBudget || undefined,
      details: String(formData.get("contact-message") ?? "").trim(),
      source: String(formData.get("contact-source") ?? "").trim(),
      ...getFirstTouch(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to send contact request");
      }

      trackEvent("generate_lead", {
        form: "contact",
        service: payload.service || selectedSpaces.join(", "),
        city: selectedCity || cityFromAddress(payload.address ?? ""),
      });
      setStatus("sent");
      form.reset();
      setSelectedSpaces([]);
      setSelectedCity("");
      setSelectedBudget("");
      setServiceChosen(Boolean(defaultService));
      setSourceChosen(false);
      window.setTimeout(() => setStatus("success"), 900);
    } catch {
      setStatus("error");
      setErrorCount((n) => n + 1);
    }
  }

  return (
    <div>
      {/* No heading of its own: the form always sits under a ContactCTA title,
          and a second "Book your…" heading right below it read as a stutter. */}
      {/* On phones the founder card sits far below the form, so his face and
          name come up here instead: the form reads as a note to a person. */}
      <div className="mb-10 flex items-center gap-3">
        <div className="hidden">
          <Image
            src="/about.jpg"
            alt="Kun Huang (Bob), founder of Visionable Landscaping"
            fill
            sizes="44px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <h3 className="font-heading text-[2rem] font-light leading-tight sm:text-[2.6rem]">Request a design visit</h3>
          <p className="mt-2 text-sm text-muted">
            Fields marked * are required. We&apos;ll reach out within 24 hours to schedule your design visit.
          </p>
        </div>
      </div>

      {status === "success" ? (
        <ContactSuccessState onReset={() => setStatus("idle")} />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8" aria-busy={status === "sending" || status === "sent"}>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Full Name *</label>
              <input id="contact-name" name="contact-name" autoComplete="name" type="text" required maxLength={80} placeholder="Your name" className="w-full min-h-[48px] border-0 border-b border-ink/30 bg-transparent px-0 pb-2 pt-1 text-[17px] text-text placeholder:text-muted/70 focus:border-text focus:outline-none focus:ring-0" />
            </div>
            <div>
              <label htmlFor="contact-phone" className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Phone <span className="normal-case tracking-normal font-normal">(optional)</span></label>
              <input id="contact-phone" name="contact-phone" autoComplete="tel" type="tel" maxLength={32} placeholder="(510) 555-1234" className="w-full min-h-[48px] border-0 border-b border-ink/30 bg-transparent px-0 pb-2 pt-1 text-[17px] text-text placeholder:text-muted/70 focus:border-text focus:outline-none focus:ring-0" />
            </div>
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Email *</label>
            <input id="contact-email" name="contact-email" autoComplete="email" type="email" required maxLength={120} placeholder="you@email.com" className="w-full min-h-[48px] border-0 border-b border-ink/30 bg-transparent px-0 pb-2 pt-1 text-[17px] text-text placeholder:text-muted/70 focus:border-text focus:outline-none focus:ring-0" />
          </div>

          {/* Interactive Backyard Vision Brief: quick multi-select spaces */}
          <div>
            <p className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Spaces you&apos;re considering <span className="normal-case tracking-normal font-normal">(optional)</span>
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Spaces you are considering">
              {spaceOptions.map((space) => {
                const active = selectedSpaces.includes(space);
                return (
                  <button
                    key={space}
                    type="button"
                    onClick={() => toggleSpace(space)}
                    aria-pressed={active}
                    className={`min-h-[44px] border px-4 text-sm transition-colors ${
                      active
                        ? "border-text bg-text text-ivory"
                        : "border-ink/25 bg-transparent text-text hover:border-text"
                    }`}
                  >
                    {space}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Tell us about your project <span className="normal-case tracking-normal font-normal">(optional)</span></label>
            <textarea
              id="contact-message"
              name="contact-message"
              rows={3}
              maxLength={1200}
              placeholder={detailsPlaceholder ?? "What’s your vision? What problems are you trying to solve?"}
              className="w-full border-0 border-b border-ink/30 bg-transparent px-0 py-2 text-[17px] text-text placeholder:text-muted/70 focus:border-text focus:outline-none focus:ring-0 resize-none"
            />
          </div>

          {/* City, budget and project details folded away so the form opens cleanly */}
          <details className="group border-y border-ink/15">
            <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-muted [&::-webkit-details-marker]:hidden">
              Add city, budget &amp; project details <span className="ml-1 mr-auto font-normal normal-case tracking-normal">(optional)</span>
              <ChevronDown className="h-4 w-4 text-bronze-ink transition-transform group-open:rotate-180" strokeWidth={1.5} />
            </summary>
            <div className="space-y-8 pb-8 pt-2">
              <div>
                <p className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  City <span className="normal-case tracking-normal font-normal">(optional)</span>
                </p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Select your city">
                  {quickCityOptions.map((city) => {
                    const active = selectedCity === city;
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setSelectedCity((prev) => (prev === city ? "" : city))}
                        aria-pressed={active}
                        className={`min-h-[44px] border px-4 text-sm transition-colors ${
                          active
                            ? "border-text bg-text text-ivory"
                            : "border-ink/25 bg-transparent text-text hover:border-text"
                        }`}
                      >
                        {city}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  Budget Range <span className="normal-case tracking-normal font-normal">(optional)</span>
                </p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Select your budget range">
                  {contactBudgetOptions.map((range) => {
                    const active = selectedBudget === range;
                    return (
                      <button
                        key={range}
                        type="button"
                        onClick={() => setSelectedBudget((prev) => (prev === range ? "" : range))}
                        aria-pressed={active}
                        className={`min-h-[44px] border px-4 text-sm transition-colors ${
                          active
                            ? "border-text bg-text text-ivory"
                            : "border-ink/25 bg-transparent text-text hover:border-text"
                        }`}
                      >
                        {range}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="contact-address" className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Property Address <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <input id="contact-address" name="contact-address" autoComplete="street-address" type="text" maxLength={160} placeholder="Street, City, State" className="w-full min-h-[48px] border-0 border-b border-ink/30 bg-transparent px-0 pb-2 pt-1 text-[17px] text-text placeholder:text-muted/70 focus:border-text focus:outline-none focus:ring-0" />
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-service" className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">Primary focus <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                  <select id="contact-service" name="contact-service" defaultValue={defaultService} onChange={(e) => setServiceChosen(e.currentTarget.value !== "")} className={`w-full min-h-[48px] border-0 border-b border-ink/30 bg-transparent px-0 pb-2 pt-1 text-[17px] text-text placeholder:text-muted/70 focus:border-text focus:outline-none focus:ring-0 ${serviceChosen ? "text-text" : "text-muted"}`}>
                    <option value="">Select a service</option>
                    {contactServiceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-source" className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">How did you find us? <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                  <select id="contact-source" name="contact-source" defaultValue="" onChange={(e) => setSourceChosen(e.currentTarget.value !== "")} className={`w-full min-h-[48px] border-0 border-b border-ink/30 bg-transparent px-0 pb-2 pt-1 text-[17px] text-text placeholder:text-muted/70 focus:border-text focus:outline-none focus:ring-0 ${sourceChosen ? "text-text" : "text-muted"}`}>
                    <option value="">Select one</option>
                    {contactSourceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </details>

          {briefParts.length > 0 && (
            <p className="border-l-0 bg-sand px-4 py-3 text-xs font-medium leading-relaxed text-text">
              Brief: {briefParts.join(" · ")}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className={`btn-ink w-full disabled:cursor-not-allowed ${
              status === "sending" ? "opacity-70" : ""
            }`}
          >
            {status === "sending" ? (
              <span key="sending" className="inline-flex items-center gap-2 animate-label-in">
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending&hellip;
              </span>
            ) : status === "sent" ? (
              <span key="sent" className="inline-flex items-center gap-2 animate-label-in">
                <Check className="w-5 h-5" strokeWidth={2} />
                Sent
              </span>
            ) : (
              <>
                Request my design visit
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </>
            )}
          </button>

          {status === "error" && (
            <div key={errorCount} role="alert" aria-live="polite" className="flex items-center gap-2 bg-red-50 px-4 py-3 text-sm text-red-700 animate-shake">
              <AlertCircle className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
              Something went wrong. Please try again or call us directly.
            </div>
          )}
          <p className="text-center text-[13px] text-muted">
            Free on-site design visit · We reply within 24 hours
          </p>
        </form>
      )}
    </div>
  );
}
