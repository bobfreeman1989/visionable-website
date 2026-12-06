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
    <div className="bg-surface rounded-2xl p-6 sm:p-8 border border-stone-200">
      {/* No heading of its own: the form always sits under a ContactCTA title,
          and a second "Book your…" heading right below it read as a stutter. */}
      {/* On phones the founder card sits far below the form, so his face and
          name come up here instead: the form reads as a note to a person. */}
      <div className="flex items-center gap-3 mb-6">
        <div className="lg:hidden relative w-11 h-11 rounded-full overflow-hidden border border-stone-200 shrink-0 bg-stone-100">
          <Image
            src="/about.jpg"
            alt="Kun Huang (Bob), founder of Visionable Landscaping"
            fill
            sizes="44px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <p className="lg:hidden text-sm font-semibold text-stone-900">Kun Huang (Bob) · Founder</p>
          <p className="text-sm text-stone-500">
            We&apos;ll reach out within 24 hours to schedule your design visit.
          </p>
        </div>
      </div>

      {status === "success" ? (
        <ContactSuccessState onReset={() => setStatus("idle")} />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" aria-busy={status === "sending" || status === "sent"}>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-stone-700 mb-1">Full Name *</label>
              <input id="contact-name" name="contact-name" autoComplete="name" type="text" required maxLength={80} placeholder="Your name" className="w-full border border-stone-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white" />
            </div>
            <div>
              <label htmlFor="contact-phone" className="block text-sm font-medium text-stone-700 mb-1">Phone <span className="text-stone-600 font-normal">(optional)</span></label>
              <input id="contact-phone" name="contact-phone" autoComplete="tel" type="tel" maxLength={32} placeholder="(510) 555-1234" className="w-full border border-stone-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white" />
            </div>
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-stone-700 mb-1">Email *</label>
            <input id="contact-email" name="contact-email" autoComplete="email" type="email" required maxLength={120} placeholder="you@email.com" className="w-full border border-stone-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white" />
          </div>

          {/* Interactive Backyard Vision Brief: quick multi-select spaces */}
          <div>
            <p className="block text-sm font-medium text-stone-700 mb-2">
              Spaces you&apos;re considering <span className="text-stone-600 font-normal">(optional)</span>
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
                    className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary text-white shadow-md"
                        : "bg-white text-stone-600 border border-stone-200 hover:border-primary hover:text-primary"
                    }`}
                  >
                    {space}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-stone-700 mb-1">Tell us about your project <span className="text-stone-600 font-normal">(optional)</span></label>
            <textarea
              id="contact-message"
              name="contact-message"
              rows={3}
              maxLength={1200}
              placeholder={detailsPlaceholder ?? "What’s your vision? What problems are you trying to solve?"}
              className="w-full border border-stone-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none bg-white"
            />
          </div>

          {/* City, budget and project details folded away so the form opens cleanly */}
          <details className="group rounded-lg border border-stone-200 bg-white">
            <summary className="flex items-center justify-between cursor-pointer list-none px-4 py-3 text-sm font-medium text-stone-700 [&::-webkit-details-marker]:hidden">
              Add city, budget &amp; project details <span className="text-stone-600 font-normal ml-1 mr-auto">(optional)</span>
              <ChevronDown className="w-4 h-4 text-stone-500 transition-transform group-open:rotate-180" strokeWidth={1.5} />
            </summary>
            <div className="space-y-4 px-4 pb-4 pt-1">
              <div>
                <p className="block text-sm font-medium text-stone-700 mb-2">
                  City <span className="text-stone-600 font-normal">(optional)</span>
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
                        className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "bg-primary text-white shadow-md"
                            : "bg-surface text-stone-600 border border-stone-200 hover:border-primary hover:text-primary"
                        }`}
                      >
                        {city}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="block text-sm font-medium text-stone-700 mb-2">
                  Budget Range <span className="text-stone-600 font-normal">(optional)</span>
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
                        className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "bg-primary text-white shadow-md"
                            : "bg-surface text-stone-600 border border-stone-200 hover:border-primary hover:text-primary"
                        }`}
                      >
                        {range}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="contact-address" className="block text-sm font-medium text-stone-700 mb-1">Property Address <span className="text-stone-600 font-normal">(optional)</span></label>
                <input id="contact-address" name="contact-address" autoComplete="street-address" type="text" maxLength={160} placeholder="Street, City, State" className="w-full border border-stone-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white" />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-service" className="block text-sm font-medium text-stone-700 mb-1">Primary focus <span className="text-stone-600 font-normal">(optional)</span></label>
                  <select id="contact-service" name="contact-service" defaultValue={defaultService} onChange={(e) => setServiceChosen(e.currentTarget.value !== "")} className={`w-full border border-stone-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white ${serviceChosen ? "text-stone-900" : "text-stone-500"}`}>
                    <option value="">Select a service</option>
                    {contactServiceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-source" className="block text-sm font-medium text-stone-700 mb-1">How did you find us? <span className="text-stone-600 font-normal">(optional)</span></label>
                  <select id="contact-source" name="contact-source" defaultValue="" onChange={(e) => setSourceChosen(e.currentTarget.value !== "")} className={`w-full border border-stone-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white ${sourceChosen ? "text-stone-900" : "text-stone-500"}`}>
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
            <p className="rounded-lg bg-[#EDF3EE] px-3.5 py-2 text-xs text-primary font-medium leading-relaxed">
              Brief: {briefParts.join(" · ")}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className={`w-full bg-accent disabled:cursor-not-allowed text-foreground py-4 rounded-lg font-semibold text-lg transition-[transform,box-shadow,opacity] inline-flex items-center justify-center gap-2 shadow-md enabled:hover:shadow-lg enabled:hover:-translate-y-0.5 ${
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
                Request Free Design Visit
                <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
              </>
            )}
          </button>

          {status === "error" && (
            <div key={errorCount} role="alert" aria-live="polite" className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg text-sm animate-shake">
              <AlertCircle className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
              Something went wrong. Please try again or call us directly.
            </div>
          )}
          <p className="text-xs text-stone-500 text-center">
            No spam. No pressure. We&apos;ll respond within 24 hours.
          </p>
        </form>
      )}
    </div>
  );
}
