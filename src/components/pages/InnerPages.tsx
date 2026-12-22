import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Cluster } from "@/components/brand/Motifs";
import { Icon } from "@/components/ui/Icon";
import { CopyPhone } from "@/components/ui/CopyPhone";
import { TrialButton } from "@/components/home/SoftwarePanel";
import { AssistantDiagram, AssistantPhones } from "@/components/mockups/PhoneChat";
import { Requirements } from "@/components/home/Closing";
import { ContactForm } from "./ContactForm";
import { software } from "@/config/software";
import { cityLine, isTodo, site, waLink } from "@/config/site";
import { getDict, path, softwarePath, type Locale, type RouteKey } from "@/i18n";
import type { ReactNode } from "react";

export function Shell({ locale, route, altPath, children }: { locale: Locale; route?: RouteKey; altPath?: (l: Locale) => string; children: ReactNode }) {
  return (
    <>
      <Header locale={locale} route={route} altPath={altPath} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
    </>
  );
}

export function PageHero({ locale, title, lead, crumbs = [] }: { locale: Locale; title: string; lead: string; crumbs?: { href: string; label: string }[] }) {
  const d = getDict(locale);
  return (
    <section className="page-hero">
      <div className="frame">
        <Cluster pos="tr" />
        <p className="breadcrumb">
          <Link href={path(locale, "home")}>{d.nav.home}</Link>
          {crumbs.map((c) => <span key={c.href}> / <Link href={c.href}>{c.label}</Link></span>)} / {title}
        </p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  );
}

// ───────────────────────── /logiciels/ (overview; details on /logiciels/{slug}/) ─────────────────────────
export function SoftwarePage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const p = d.softwarePage;
  return (
    <Shell locale={locale} route="software">
      <PageHero locale={locale} title={p.title} lead={p.intro} />
      <section aria-label={p.title}>
        <ul className="frame card-grid">
          {software.map((sw) => {
            const item = d.software.items[sw.slug];
            return (
              <li key={sw.slug} id={sw.slug} className="info-card" style={{ ["--c" as string]: sw.color }}>
                <h2>{sw.name}</h2>
                <p>{item.promise}</p>
                <div className="btn-row">
                  <Link className="btn btn-secondary" href={softwarePath(locale, sw.slug)}>{p.view}</Link>
                  <TrialButton sw={sw} locale={locale} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <AdaptBand locale={locale} />
    </Shell>
  );
}

export function AdaptBand({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <section className="adapt-band">
      <div className="frame">
        <p>{d.softwarePage.adapt}</p>
        <a className="btn btn-primary" href={waLink(d.wa.general)} rel="noopener" target="_blank">
          <Icon name="chat" className="ico-accent" />
          {d.softwarePage.adaptCta}
        </a>
      </div>
    </section>
  );
}

// ───────────────────────── /assistant-ia/ ─────────────────────────
export function AssistantPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const a = d.assistantPage;
  const colors = ["#4d79bf", "#1b417c", "#2a8fa8", "#4cc2df"];
  return (
    <Shell locale={locale} route="assistant">
      <PageHero locale={locale} title={a.title} lead={a.lead} />
      <section className="inner-section" aria-labelledby="ap-what">
        <div className="frame" style={{ padding: 0 }}>
          <div className="ap-grid" style={{ borderTop: 0 }}>
            <div>
              <h2 id="ap-what" className="block-title">{a.whatTitle}</h2>
              <ul className="ap-cards" style={{ gridTemplateColumns: "1fr", borderTop: 0 }}>
                {a.what.map((w, i) => (
                  <li key={w.t} style={{ ["--c" as string]: colors[i], paddingInline: 0, borderInlineEnd: 0 }}>
                    <h3>{w.t}</h3>
                    <p>{w.d}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="center-phones">
              <AssistantPhones locale={locale} idPrefix="page" />
            </div>
          </div>
        </div>
      </section>
      <section className="inner-section">
        <div className="frame">
          <AssistantDiagram locale={locale} />
        </div>
      </section>
      <section className="inner-section" aria-labelledby="ap-limits">
        <div className="frame" style={{ padding: 0 }}>
          <div className="ap-grid" style={{ borderTop: 0 }}>
            <div>
              <h2 id="ap-limits" className="block-title">{a.limitsTitle}</h2>
              <ul className="plain-list">{a.limits.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
            <div>
              <h2 className="block-title">{a.stepsTitle}</h2>
              <ol className="num-list">{a.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
          </div>
        </div>
      </section>
      <Requirements locale={locale} />
      <section className="inner-section" aria-labelledby="ap-faq">
        <div className="frame" style={{ padding: 0 }}>
          <div className="ap-grid" style={{ borderTop: 0 }}>
            <div>
              <h2 id="ap-faq" className="block-title">{a.faqTitle}</h2>
              <div className="faq">
                {a.faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
            <div>
              <h2 className="block-title">{a.dataTitle}</h2>
              <p>{a.data}</p>
              <p><Link className="more-link" href={path(locale, "privacy")}>{d.legalNav.privacy}</Link></p>
              <div className="btn-row" style={{ marginTop: 24 }}>
                <a className="btn btn-primary" href={waLink(d.wa.assistant)} rel="noopener" target="_blank">
                  <Icon name="chat" className="ico-accent" />
                  {d.common.writeWhatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

// ───────────────────────── /contact/ ─────────────────────────
export function ContactPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const c = d.contactPage;
  return (
    <Shell locale={locale} route="contact">
      <PageHero locale={locale} title={c.title} lead={c.intro} />
      <section className="contact-grid-wrap">
        <div className="frame contact-grid">
          <div className="contact-cards">
            <div className="contact-card">
              <h2><Icon name="chat" />{c.whatsappTitle}</h2>
              <p>{c.whatsappText}</p>
              <p><a className="btn btn-primary" href={waLink(d.wa.general)} rel="noopener" target="_blank"><Icon name="chat" className="ico-accent" />{d.common.writeWhatsapp}</a></p>
            </div>
            <div className="contact-card">
              <h2><Icon name="phone" />{c.phoneTitle}</h2>
              <CopyPhone display={site.phone.display} tel={site.phone.tel} copyLabel={d.common.copyPhone} copiedLabel={d.common.copied} />
            </div>
            <div className="contact-card">
              <h2><Icon name="mail" />{c.emailTitle}</h2>
              {isTodo(site.email) ? <p className="todo">{site.email}</p> : <p><a href={`mailto:${site.email}`}>{site.email}</a></p>}
            </div>
            <figure className="map-block">
              <h2 className="block-title" style={{ fontSize: "1.15rem" }}>{c.mapTitle}</h2>
              <div className="map-tile graph" aria-hidden="true"><Icon name="pin" className="pin-ico" /></div>
              <p>{isTodo(site.address) ? <span className="todo">{site.address}</span> : site.address}{isTodo(site.address) ? <br /> : ", "}{cityLine(locale)}</p>
              <a className="more-link" href={site.mapsUrl} rel="noopener" target="_blank">{c.openMaps} <Icon name="external" /></a>
            </figure>
          </div>
          <ContactForm
            labels={c}
            whatsapp={site.whatsapp}
            locale={locale}
          />
        </div>
      </section>
    </Shell>
  );
}
