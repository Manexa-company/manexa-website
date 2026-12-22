import { Cluster, PixelBand, SegmentDivider } from "@/components/brand/Motifs";
import { LogoMark } from "@/components/brand/Logo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { CopyPhone } from "@/components/ui/CopyPhone";
import { getDict, type Locale } from "@/i18n";
import { site, waLink } from "@/config/site";

export function Requirements({ locale }: { locale: Locale }) {
  const d = getDict(locale).requirements;
  return (
    <section className="section requirements" id="activer" data-anim="requirements" aria-labelledby="req-title">
      <div className="frame pad req-grid">
        <h2 id="req-title">{d.title}</h2>
        <div>
          <ul className="req-list">
            {d.items.map((it, i) => (
              <li key={i} data-req>
                <span className="req-box" aria-hidden="true">
                  <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg>
                </span>
                <span>{it}</span>
              </li>
            ))}
          </ul>
          <p className="req-note"><Icon name="check" /> {d.note}</p>
          {site.META_TECH_PROVIDER_STATUS === "pending" ? <p className="req-meta">{d.metaPending}</p> : null}
        </div>
      </div>
    </section>
  );
}

export function HowWeWork({ locale }: { locale: Locale }) {
  const d = getDict(locale).how;
  return (
    <section className="section how" id="methode" data-anim="how" aria-labelledby="how-title">
      <div className="frame pad">
        <h2 id="how-title" className="how-title">{d.title}</h2>
        <div className="how-wrap">
          <span className="how-line" aria-hidden="true"><span data-how-line /></span>
          <ol className="how-steps">
            {d.steps.map((s, i) => (
              <li key={s.title} data-how-step>
                <span className="how-num" aria-hidden="true"><span className="how-fill" /><span className="how-n num">{i + 1}</span></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const WHO_ICONS: IconName[] = ["shop", "cup", "clinic", "scissors", "gear", "book", "briefcase"];

export function WhoWeHelp({ locale }: { locale: Locale }) {
  const d = getDict(locale).who;
  return (
    <section className="section who" id="clients" data-anim="who" aria-labelledby="who-title">
      <div className="frame">
        <Cluster pos="tl" pattern="b" />
        <div className="section-head pad">
          <h2 id="who-title">{d.title}</h2>
          <p className="lead">{d.intro}</p>
        </div>
        <ul className="who-grid">
          {d.items.map((it, i) => (
            <li key={it} data-who>
              <Icon name={WHO_ICONS[i]} />
              <span>{it}</span>
            </li>
          ))}
        </ul>
        {/* Témoignages : bloc prêt, masqué tant qu'il n'y a pas de vrais témoignages (TODO). */}
        <div className="testimonials pad" hidden>
          <h3>{d.testimonials}</h3>
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <section className="final-cta dark" id="contact-cta" aria-labelledby="cta-title">
      <PixelBand id="band-cta" rows={4} cols={36} />
      <div className="frame cta-inner pad">
        <LogoMark id="cta" decorative className="cta-logo" />
        <div>
          <h2 id="cta-title">{d.cta.title}</h2>
          <p className="cta-text">{d.cta.text}</p>
          <div className="btn-row">
            <a className="btn btn-cyan" href={waLink(d.wa.general)} rel="noopener" target="_blank">
              <Icon name="chat" />
              {d.common.writeWhatsapp}
            </a>
            <a className="btn btn-ghost-light" href={`tel:${site.phone.tel}`}>
              <Icon name="phone" />
              {d.common.call}
            </a>
          </div>
          <p className="cta-phone">
            <span>{d.cta.phoneLabel}</span>
            <CopyPhone display={site.phone.display} tel={site.phone.tel} copyLabel={d.common.copyPhone} copiedLabel={d.common.copied} />
          </p>
        </div>
      </div>
      <SegmentDivider />
    </section>
  );
}
