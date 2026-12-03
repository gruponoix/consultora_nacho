// Building blocks for "Kietel Insights" blog articles, mirroring the client's PDF layout
// (sage/sand callouts and cards, dark-green tables, stat boxes). Styles: `.art*` in globals.css.
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { SITE_URL } from "@/lib/seo";

export function ArticleHero({
  img,
  alt,
  eyebrow,
  title,
  meta,
}: {
  img: StaticImageData;
  alt: string;
  eyebrow: string;
  title: string;
  meta: string;
}) {
  return (
    <section className="svc-hero art-hero">
      <div className="svc-hero__bg">
        <Image src={img} alt={alt} fill priority placeholder="blur" sizes="100vw" quality={85} style={{ objectFit: "cover" }} />
      </div>
      <span className="svc-hero__overlay" aria-hidden="true" />
      <div className="wrap svc-hero__content">
        <p className="eyebrow eyebrow--center">{eyebrow}</p>
        <h1 className="svc-hero__title art-hero__title">{title}</h1>
        <p className="svc-hero__lead">{meta}</p>
      </div>
    </section>
  );
}

/** BlogPosting structured data, so Google and AI search can attribute the article. */
export function ArticleJsonLd({
  path,
  title,
  description,
  datePublished,
  image,
}: {
  path: string;
  title: string;
  description: string;
  datePublished: string;
  image: StaticImageData;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished,
    dateModified: datePublished,
    inLanguage: "es-ES",
    mainEntityOfPage: `${SITE_URL}${path}`,
    image: `${SITE_URL}${image.src}`,
    author: { "@type": "Organization", name: "Kietel Revenue", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "Kietel Revenue",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/email/logo.png` },
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export const List = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="art-list">
    {items.map((it, i) => (
      <li key={i}>{it}</li>
    ))}
  </ul>
);

/** Highlighted sentence box; alternates sage / sand like the PDF. */
export const Callout = ({ children, tone = "sage" }: { children: React.ReactNode; tone?: "sage" | "sand" }) => (
  <div className={`art-callout art-callout--strong${tone === "sand" ? " art-callout--sand" : ""} reveal`}>{children}</div>
);

/** Closing sentence in large serif. */
export const BigQuote = ({ children }: { children: React.ReactNode }) => (
  <div className="art-callout art-callout--big reveal">{children}</div>
);

/** Formula in a sand box. */
export const Formula = ({ children, tone = "sand" }: { children: React.ReactNode; tone?: "sage" | "sand" }) => (
  <p className={`art-formula-box${tone === "sage" ? " art-formula-box--sage" : ""}`}>{children}</p>
);

/** Row of keyword boxes ("Datos · Demanda · Precio · Resultados"). */
export const Flow = ({ items }: { items: string[] }) => (
  <ol className="art-flow art-flow--boxes reveal">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ol>
);

/** 2-column checkerboard of cards with a title and a short text. */
export const Cards = ({ items }: { items: { title: string; text: React.ReactNode }[] }) => (
  <div className="art-benefits">
    {items.map((c) => (
      <div key={c.title} className="art-benefit reveal">
        <h3>{c.title}</h3>
        <p>{c.text}</p>
      </div>
    ))}
  </div>
);

/** Three highlighted figures (e.g. "Tarifa fija 22.000 €"). */
export const Stats = ({ items }: { items: { label: string; value: string; note: string }[] }) => (
  <div className="art-stats reveal">
    {items.map((s) => (
      <div key={s.label} className="art-stat">
        <p className="art-stat__label">{s.label}</p>
        <p className="art-stat__value">{s.value}</p>
        <p className="art-stat__note">{s.note}</p>
      </div>
    ))}
  </div>
);

/** Data table with a dark-green header; `strongLast` highlights the result row. */
export function DataTable({
  head,
  rows,
  source,
  strongLast = false,
  strongRow,
  firstColLeft = true,
}: {
  head: string[];
  rows: React.ReactNode[][];
  source?: string;
  strongLast?: boolean;
  strongRow?: number;
  firstColLeft?: boolean;
}) {
  return (
    <figure className="art-table-wrap reveal">
      <div className="art-table-scroll">
        <table className={`art-table${firstColLeft ? "" : " art-table--center"}`}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={(strongLast && i === rows.length - 1) || strongRow === i ? "is-strong" : undefined}>
                {r.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {source && <figcaption className="art-src">{source}</figcaption>}
    </figure>
  );
}

export const Source = ({ children }: { children: React.ReactNode }) => <p className="art-src">{children}</p>;

export function ArticleCta({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <>
      <div className="art-cta reveal">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link href="/contacto" className="btn btn--gold">
          {cta} <Arrow />
        </Link>
      </div>
      <p className="art-back">
        <Link href="/blog">← Volver al blog</Link>
      </p>
    </>
  );
}
