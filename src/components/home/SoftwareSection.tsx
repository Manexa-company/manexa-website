import { Cluster } from "@/components/brand/Motifs";
import { software } from "@/config/software";
import { getDict, type Locale } from "@/i18n";
import { SoftwarePanel } from "./SoftwarePanel";

export function SoftwareSection({ locale }: { locale: Locale }) {
  const d = getDict(locale).software;
  return (
    <section className="section software" id="logiciels" data-anim="software" aria-labelledby="software-title">
      <div className="frame">
        <Cluster pos="tl" />
        <div className="section-head pad">
          <p className="kicker">{d.kicker}</p>
          <h2 id="software-title">{d.title}</h2>
          <p className="lead">{d.intro}</p>
        </div>
      </div>
      <div className="sw-viewport" data-sw-viewport>
        <div className="sw-track" data-sw-track>
          {software.map((sw, i) => (
            <SoftwarePanel key={sw.slug} sw={sw} locale={locale} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
