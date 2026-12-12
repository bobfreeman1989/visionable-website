import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}

/** Typographic header for index pages that open on words, not a photo.
 *  Paired with `<Nav tone="light" />`. */
export default function PageHeader({ eyebrow, title, lede, crumbs, children }: PageHeaderProps) {
  return (
    <section className="container-x pb-14 pt-14 lg:pb-16 lg:pt-24">
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className="border-b border-ink/15 hover:text-text">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <p className="eyebrow mb-6">{eyebrow}</p>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <h1 className="t-display max-w-[12ch]">{title}</h1>
        {lede && <div className="max-w-md text-[17px] leading-relaxed text-muted">{lede}</div>}
      </div>
      {children}
    </section>
  );
}
