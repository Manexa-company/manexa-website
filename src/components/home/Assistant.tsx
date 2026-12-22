import Link from "next/link";
import { Cluster } from "@/components/brand/Motifs";
import { Icon } from "@/components/ui/Icon";
import { AssistantDiagram, AssistantPhones } from "@/components/mockups/PhoneChat";
import { getDict, path, type Locale } from "@/i18n";

export function Assistant({ locale }: { locale: Locale }) {
  const d = getDict(locale).assistant;
  return (
    <section className="section assistant" id="assistant" data-anim="assistant" aria-labelledby="assistant-title">
      <div className="frame">
        <Cluster pos="br" />
        <div className="as-pin" data-as-pin>
          <div className="as-grid pad">
            <div className="as-copy">
              <p className="kicker">{d.kicker}</p>
              <h2 id="assistant-title">{d.title}</h2>
              <ol className="as-points">
                {d.points.map((p, i) => (
                  <li key={i} data-point={i}>
                    <span className="num">0{i + 1}</span>
                    <p>{p}</p>
                  </li>
                ))}
              </ol>
            </div>
            <AssistantPhones locale={locale} idPrefix="home" />
          </div>
        </div>
        <div className="pad as-after">
          <AssistantDiagram locale={locale} />
          <Link className="btn btn-primary" href={path(locale, "assistant")}>
            {d.cta}
            <Icon name="arrow" className="ico-accent flip-rtl" />
          </Link>
        </div>
      </div>
    </section>
  );
}
