import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ServiceIllus, serviceColor } from "@/components/home/Services";
import { DownloadBlock, SoftwareDemo } from "@/components/home/SoftwarePanel";
import { software } from "@/config/software";
import { waLink } from "@/config/site";
import { getDict, path, servicePath, softwarePath, type Locale } from "@/i18n";
import { AdaptBand, PageHero, Shell } from "./InnerPages";

// ───────────────────────── /services/{slug}/ ─────────────────────────
export function ServiceDetailPage({ locale, slug }: { locale: Locale; slug: string }) {
  const d = getDict(locale);
  const s = d.services;
  const index = s.items.findIndex((it) => it.id === slug);
  const item = s.items[index];
  const colon = locale === "fr" ? " :" : ":";
  const others = s.items.filter((it) => it.id !== slug);
  return (
    <Shell locale={locale} altPath={(l) => servicePath(l, slug)}>
      <PageHero
        locale={locale}
        title={item.name}
        lead={item.desc}
        crumbs={[{ href: path(locale, "home", "services"), label: d.nav.services }]}
      />
      <section className="detail" style={{ ["--c" as string]: serviceColor(index) }} aria-labelledby="detail-list">
        <div className="frame detail-grid">
          <div className="svc-illus graph detail-illus" data-svc={index}>
            <ServiceIllus slug={slug} t={s.illus} />
          </div>
          <div className="detail-body">
            <h2 id="detail-list" className="block-title">{d.servicePage.listTitle}</h2>
            <ul className={`checklist ${item.list.length > 6 ? "two-col" : ""}`}>
              {item.list.map((li) => (
                <li key={li}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
                  {li}
                </li>
              ))}
            </ul>
            {item.example ? <p className="svc-example"><strong>{d.common.example}{colon}</strong> {item.example}</p> : null}
            <p className="svc-objective"><strong>{d.common.objective}</strong> {item.objective}</p>
            <div className="btn-row" style={{ marginTop: 24 }}>
              <a className="btn btn-primary" href={waLink(d.wa.service.replace("{name}", item.name))} rel="noopener" target="_blank">
                <Icon name="chat" className="ico-accent" />
                {d.servicePage.cta}
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="related" aria-labelledby="related-title">
        <div className="frame pad">
          <h2 id="related-title" className="block-title">{d.servicePage.others}</h2>
          <ul className="related-list">
            {others.map((o) => {
              const i = s.items.indexOf(o);
              return (
                <li key={o.id} style={{ ["--c" as string]: serviceColor(i) }}>
                  <Link href={servicePath(locale, o.id)}>
                    <span className="svc-sq" aria-hidden="true" />
                    <span>
                      <strong>{o.name}</strong>
                      <small>{o.desc}</small>
                    </span>
                    <Icon name="arrow" className="flip-rtl" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="svc-next"><span aria-hidden="true">+</span> {s.next}</p>
        </div>
      </section>
    </Shell>
  );
}

// ───────────────────────── /logiciels/{slug}/ ─────────────────────────
export function SoftwareDetailPage({ locale, slug }: { locale: Locale; slug: string }) {
  const d = getDict(locale);
  const sw = software.find((x) => x.slug === slug)!;
  const item = d.software.items[sw.slug];
  const p = d.softwarePage;
  const others = software.filter((x) => x.slug !== slug);
  return (
    <Shell locale={locale} route="software" altPath={(l) => softwarePath(l, slug)}>
      <PageHero
        locale={locale}
        title={sw.name}
        lead={item.promise}
        crumbs={[{ href: path(locale, "software"), label: p.all }]}
      />
      <section className="sw-detail" style={{ ["--c" as string]: sw.color }} aria-labelledby="sw-features-title">
        <div className="frame">
          <div className="sw-info">
            <p className="sw-more">{item.more}</p>
            <h2 id="sw-features-title" className="block-title" style={{ fontSize: "1.3rem" }}>{p.features}</h2>
            <ul className="sw-features">
              {item.features.map((f) => <li key={f}><span aria-hidden="true" />{f}</li>)}
            </ul>
            <DownloadBlock sw={sw} locale={locale} />
          </div>
          <div className="sw-demo">
            <SoftwareDemo sw={sw} locale={locale} />
            {sw.screenshot ? null : <p className="note-small">{p.screenshotsNote}</p>}
          </div>
        </div>
      </section>
      <AdaptBand locale={locale} />
      <section className="related" aria-labelledby="related-title">
        <div className="frame pad">
          <h2 id="related-title" className="block-title">{p.others}</h2>
          <ul className="related-list">
            {others.map((o) => (
              <li key={o.slug} style={{ ["--c" as string]: o.color }}>
                <Link href={softwarePath(locale, o.slug)}>
                  <span className="svc-sq" aria-hidden="true" />
                  <span>
                    <strong>{o.name}</strong>
                    <small>{d.software.items[o.slug].promise}</small>
                  </span>
                  <Icon name="arrow" className="flip-rtl" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
