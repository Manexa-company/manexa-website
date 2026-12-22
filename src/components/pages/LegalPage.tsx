/* TODO: faire relire par un juriste (politique de confidentialité, conditions, suppression des données,
   mentions légales) avant la mise en ligne et avant de les déclarer dans l'app Meta. */
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { fill, formatDate, getDict, path, type Locale } from "@/i18n";
import { site } from "@/config/site";

export type LegalKey = "mentions" | "privacy" | "terms" | "deletion";

type Section = { h: string; p: string[]; list?: string[]; steps?: string[] };

function Text({ value, locale }: { value: string; locale: Locale }) {
  const t = fill(value, locale);
  // highlight values still to fill in
  const parts = t.split(/(\[[^\]]+\]|TODO[^.,;)]*)/g);
  return (
    <>
      {parts.map((p, i) => (/^\[|^TODO/.test(p) ? <mark key={i} className="todo">{p}</mark> : <span key={i}>{p}</span>))}
    </>
  );
}

export function LegalPage({ locale, page }: { locale: Locale; page: LegalKey }) {
  const d = getDict(locale);
  const content = d.legal[page] as { title: string; sections: Section[] };
  const updated = site.legalUpdated[page];
  const keys: LegalKey[] = ["mentions", "privacy", "terms", "deletion"];
  return (
    <>
      <Header locale={locale} route={page} />
      <main id="main" className="legal-wrap">
        <div className="frame">
          <nav className="legal-nav" aria-label={d.footer.legal}>
            <ul>
              {keys.map((k) => (
                <li key={k}>
                  <Link href={path(locale, k)} aria-current={k === page ? "page" : undefined}>{d.legalNav[k]}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="legal-body">
            <h1>{content.title}</h1>
            <p className="updated">{d.common.updated} <time dateTime={updated}>{formatDate(updated, locale)}</time></p>
            {content.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p, i) => <p key={i}><Text value={p} locale={locale} /></p>)}
                {s.list ? <ul>{s.list.map((l) => <li key={l}><Text value={l} locale={locale} /></li>)}</ul> : null}
                {s.steps ? <ol>{s.steps.map((l) => <li key={l}><Text value={l} locale={locale} /></li>)}</ol> : null}
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
