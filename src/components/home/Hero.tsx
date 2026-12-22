import { LogoMark, LOGO_COLORS } from "@/components/brand/Logo";
import { Cluster, SegmentDivider } from "@/components/brand/Motifs";
import { Icon } from "@/components/ui/Icon";
import { getDict, path, type Locale } from "@/i18n";
import { waLink, withBase } from "@/config/site";

const TAG_COLORS = [LOGO_COLORS.tl, LOGO_COLORS.tr, LOGO_COLORS.bl, LOGO_COLORS.br];

export function Hero({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <section className="hero" id="top" data-anim="hero">
      <div className="frame">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <i aria-hidden="true">
                {TAG_COLORS.map((c, i) => <span key={i} style={{ background: c }} />)}
              </i>
              {d.hero.eyebrow}
            </span>
            <h1>
              {d.hero.h1.map((s, i) => (s.m ? <span key={i} className="mark">{s.t}</span> : <span key={i}>{s.t}</span>))}
            </h1>
            <p className="hero-sub">{d.hero.sub}</p>
            <div className="btn-row hero-actions">
              <a className="btn btn-primary" href={waLink(d.wa.diagnostic)} rel="noopener" target="_blank">
                <Icon name="chat" className="ico-accent" />
                {d.hero.cta1}
              </a>
              <a className="btn btn-secondary" href={withBase(path(locale, "home", "services"))}>
                {d.hero.cta2}
                <Icon name="arrowDown" />
              </a>
            </div>
            <p className="hero-langs">
              <span>{d.hero.langs}</span>
              <span className="chip" lang="fr">Darija</span>
              <span className="chip" lang="ar">العربية</span>
              <span className="chip" lang="fr">Français</span>
            </p>
          </div>
          <div className="hero-visual graph">
            <Cluster pos="tr" />
            <Cluster pos="bl" pattern="b" />
            <div className="hero-stage">
              <LogoMark id="hero" title={d.hero.logoAlt} className="hero-logo" />
              {d.hero.tags.map((t, i) => (
                <span key={t} className={`tag t${i + 1}`} style={{ ["--c" as string]: TAG_COLORS[i] }} data-hero-tag>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <SegmentDivider />
    </section>
  );
}
