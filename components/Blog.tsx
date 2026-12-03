import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./icons";
import revenueImg from "@/public/images/blog-dashboard.jpg";
import pricingImg from "@/public/images/blog-operaciones.jpg";
import metricsImg from "@/public/images/blog-revenue.jpg";

// Newest first. Each post needs its page under app/blog/<slug> and an entry in app/sitemap.ts.
const POSTS = [
  {
    cat: "Revenue metrics",
    img: metricsImg,
    meta: "3 Dic 2026 · 10 min de lectura",
    title: "ADR vs. RevPAR: qué son, cómo se calculan y qué nos dicen sobre tu hotel",
    href: "/blog/adr-vs-revpar-hotelero",
  },
  {
    cat: "Pricing hotelero",
    img: pricingImg,
    meta: "3 Dic 2026 · 11 min de lectura",
    title: "¿Cómo establecer el precio de una habitación de hotel?",
    href: "/blog/como-establecer-precio-habitacion-hotel",
  },
  {
    cat: "Revenue Management",
    img: revenueImg,
    meta: "4 Nov 2026 · 10 min de lectura",
    title: "¿Qué es el Revenue Management y cómo puede aumentar la rentabilidad de tu hotel?",
    href: "/blog/revenue-management-hotel",
  },
];

export default function Blog() {
  return (
    <section className="section" id="blog" aria-labelledby="blog-h">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Blog &amp; conocimiento</p>
          <h2 className="section-title" id="blog-h">
            Ideas para hoteles que quieren crecer
          </h2>
          <p className="section-sub">
            Tendencias, estrategia y aprendizajes del sector, explicados con claridad.
          </p>
        </div>
        <div className="blog-grid">
          {POSTS.map((p, i) => (
            <article className="post reveal" data-d={i ? String(i) : undefined} key={p.title}>
              <div className="post__media">
                <span className="post__cat">{p.cat}</span>
                <div className="media">
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1080px) 100vw, 33vw"
                  />
                </div>
              </div>
              <div className="post__body">
                <p className="post__meta">{p.meta}</p>
                <h3>{p.title}</h3>
                {p.href ? (
                  <Link href={p.href} className="link-more">
                    Leer artículo <Arrow />
                  </Link>
                ) : (
                  <span className="link-more link-more--soon">Próximamente</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
