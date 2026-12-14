interface ContactSuccessStateProps {
  onReset: () => void;
}

export function ContactSuccessState({ onReset }: ContactSuccessStateProps) {
  return (
    <div className="py-10" aria-live="polite">
      <p className="eyebrow mb-5">Request received</p>
      <h3 className="t-h2">
        Thank you. <em>We&rsquo;ll be in touch.</em>
      </h3>
      <p className="mt-6 max-w-md text-[16px] leading-relaxed text-muted">
        We&apos;ll reach out within 24 hours to schedule your consultation. If your project is
        time-sensitive, you can also call us directly at (510) 755-5616.
      </p>
      <button onClick={onReset} className="link-line mt-8">
        Send another request
      </button>
    </div>
  );
}
