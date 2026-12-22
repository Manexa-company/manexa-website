import Link from "next/link";
import type { ComponentType } from "react";
import { LogoMark, LOGO_COLORS } from "@/components/brand/Logo";
import { Cluster } from "@/components/brand/Motifs";
import { Icon } from "@/components/ui/Icon";
import { getDict, servicePath, type Dict, type Locale } from "@/i18n";
import { ManagementIllus, SoftwareIllus, VisibilityIllus, WhatsappIllus } from "./ServiceIllustrations";

type Illus = ComponentType<{ t: Dict["services"]["illus"] }>;

/** Illustration per service slug. A new service without its own illustration gets the generic one. */
export const SERVICE_ILLUS: Record<string, Illus> = {
  "visibilite-digitale": VisibilityIllus,
  "automatisation-gestion": ManagementIllus,
  "adaptation-logiciels": SoftwareIllus,
  "whatsapp-automatisation": WhatsappIllus,
};

const PALETTE = [LOGO_COLORS.tl, LOGO_COLORS.tr, "#2a5594", LOGO_COLORS.br, "#2a8fa8"];
export const serviceColor = (i: number) => PALETTE[i % PALETTE.length];

export function GenericIllus() {
  return (
    <div className="illus illus-generic" aria-hidden="true">
      <LogoMark id="svc-generic" decorative />
    </div>
  );
}

export function ServiceIllus({ slug, t }: { slug: string; t: Dict["services"]["illus"] }) {
  const C = SERVICE_ILLUS[slug];
  return C ? <C t={t} /> : <GenericIllus />;
}

export function Services({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const s = d.services;
  return (
    <section className="section services" id="services" data-anim="services" aria-labelledby="services-title">
      <div className="frame">
        <Cluster pos="tr" pattern="b" />
        <div className="section-head pad">
          <p className="kicker">{s.kicker}</p>
          <h2 id="services-title">{s.title}</h2>
          <p className="lead">{s.intro}</p>
        </div>
        <ul className="svc-grid">
          {s.items.map((item, i) => (
            <li key={item.id} className="svc-tile" data-svc={i} style={{ ["--c" as string]: serviceColor(i) }}>
              <div className="svc-illus graph">
                <ServiceIllus slug={item.id} t={s.illus} />
              </div>
              <div className="svc-tile-body">
                <h3>
                  <span className="svc-sq" aria-hidden="true" />
                  <span className="svc-num" aria-hidden="true"><span className="num">0{i + 1}</span></span>
                  {item.name}
                </h3>
                <p>{item.desc}</p>
                <Link className="more-link" href={servicePath(locale, item.id)} aria-label={`${s.more} : ${item.name}`}>
                  {s.more} <Icon name="arrow" className="flip-rtl" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <div className="svc-outro" data-svc-outro>
          <LogoMark id="svc-outro" decorative />
          <div>
            <p>{s.outro}</p>
            <p className="svc-next"><span aria-hidden="true">+</span> {s.next}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
