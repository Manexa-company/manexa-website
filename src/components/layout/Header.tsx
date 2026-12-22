import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { LangSwitch } from "./LangSwitch";
import { getDict, LANG_NAMES, otherLocales, path, type Locale, type RouteKey } from "@/i18n";
import { waLink } from "@/config/site";

/** `route`: current fixed page (for aria-current). `altPath`: the same page in another language (detail pages). */
export function Header({ locale, route, altPath }: { locale: Locale; route?: RouteKey; altPath?: (l: Locale) => string }) {
  const d = getDict(locale);
  const alt = altPath ?? ((l: Locale) => path(l, route ?? "home"));
  const links: { key: RouteKey; label: string; hash?: string }[] = [
    { key: "home", label: d.nav.services, hash: "services" },
    { key: "software", label: d.nav.software },
    { key: "assistant", label: d.nav.assistant },
    { key: "contact", label: d.nav.contact },
  ];
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">{d.nav.skip}</a>
      <div className="frame">
        <Link className="brand" href={path(locale, "home")} aria-label={`Manexa · ${d.nav.home}`}>
          <LogoMark id="hdr" decorative />
          <b>Manexa</b>
        </Link>
        <nav className="main-nav" aria-label={d.nav.main}>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <Link href={path(locale, l.key, l.hash)} aria-current={!l.hash && l.key === route ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-end">
          <div className="lang-switch">
            {otherLocales(locale).map((l) => (
              <LangSwitch key={l} href={alt(l)} label={LANG_NAMES[l].name} short={LANG_NAMES[l].short} lang={l} />
            ))}
          </div>
          <a className="btn btn-primary btn-sm header-wa" href={waLink(d.wa.general)} rel="noopener" target="_blank">
            <Icon name="chat" className="ico-accent" />
            {d.common.whatsapp}
          </a>
          <details className="mobile-nav">
            <summary className="icon-btn" aria-label={d.nav.menu}>
              <Icon name="menu" />
            </summary>
            <div className="menu-panel">
              <nav aria-label={d.nav.main}>
                {links.map((l) => (
                  <Link key={l.label} href={path(locale, l.key, l.hash)}>{l.label}</Link>
                ))}
                <a href={waLink(d.wa.general)} rel="noopener" target="_blank">{d.common.writeWhatsapp}</a>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
