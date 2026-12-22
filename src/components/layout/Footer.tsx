import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { fill, getDict, LANG_NAMES, otherLocales, path, type Locale } from "@/i18n";
import { cityLine, isTodo, site, withBase } from "@/config/site";

function Maybe({ value, href }: { value: string; href?: string }) {
  if (isTodo(value)) return <span className="todo">{value}</span>;
  return href ? <a href={href} rel="noopener">{value}</a> : <>{value}</>;
}

export function Footer({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <footer className="site-footer dark">
      <div className="frame">
        <div className="footer-grid">
          <div>
            <Link className="brand" href={path(locale, "home")} aria-label="Manexa">
              <LogoMark id="ftr" decorative />
              <b>Manexa</b>
            </Link>
            <p className="footer-desc">{d.footer.desc}</p>
          </div>
          <div>
            <h2>{d.footer.pages}</h2>
            <ul>
              <li><Link href={path(locale, "home")}>{d.nav.home}</Link></li>
              <li><Link href={path(locale, "home", "services")}>{d.nav.services}</Link></li>
              <li><Link href={path(locale, "software")}>{d.nav.software}</Link></li>
              <li><Link href={path(locale, "assistant")}>{d.nav.assistant}</Link></li>
              <li><Link href={path(locale, "contact")}>{d.nav.contact}</Link></li>
              {otherLocales(locale).map((l) => (
                <li key={l}><a href={withBase(path(l, "home"))} hrefLang={l} lang={l}>{LANG_NAMES[l].name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{d.footer.legal}</h2>
            <ul>
              <li><Link href={path(locale, "mentions")}>{d.legalNav.mentions}</Link></li>
              <li><Link href={path(locale, "privacy")}>{d.legalNav.privacy}</Link></li>
              <li><Link href={path(locale, "terms")}>{d.legalNav.terms}</Link></li>
              <li><Link href={path(locale, "deletion")}>{d.legalNav.deletion}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{d.footer.contact}</h2>
            <ul>
              <li><a className="num" href={`tel:${site.phone.tel}`}>{site.phone.display}</a></li>
              <li><Maybe value={site.email} href={`mailto:${site.email}`} /></li>
              <li>{cityLine(locale)}</li>
              <li>
                {d.footer.follow}{locale === "fr" ? "\u00a0:" : ":"}{" "}
                <a href={site.social.facebook} rel="noopener" target="_blank">Facebook</a> ·{" "}
                <a href={site.social.instagram} rel="noopener" target="_blank">Instagram</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="legal-line">
          <p>{fill(d.footer.legalLine, locale)}</p>
          <p>© {new Date().getFullYear()} Manexa. {d.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
