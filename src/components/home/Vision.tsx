import { LogoMark, LOGO_COLORS } from "@/components/brand/Logo";
import { Cluster } from "@/components/brand/Motifs";
import { getDict, type Locale } from "@/i18n";
import { software } from "@/config/software";

const POS = ["tl", "tr", "bl", "br"] as const;
const COLORS = [LOGO_COLORS.tl, LOGO_COLORS.tr, "#2a5594", LOGO_COLORS.br];

export function Vision({ locale }: { locale: Locale }) {
  const all = getDict(locale);
  const d = all.vision;
  // Real figures only, computed from the data: adding a service or a software updates them.
  const counters = [
    { n: all.services.items.length, label: d.counters.services },
    { n: software.length, label: d.counters.software },
    { n: 3, label: d.counters.languages },
  ];
  return (
    <section className="section vision dark" id="vision" data-anim="vision" aria-labelledby="vision-title">
      <div className="frame">
        <Cluster pos="tr" />
        <div className="pad vision-head">
          <p className="kicker" id="vision-title">{d.kicker}</p>
          <p className="vision-intro">{d.intro}</p>
        </div>
        <div className="vision-pin pad">
          <ol className="vision-stage">
            {d.problems.map((p, i) => (
              <li key={i} className={`vision-card ${POS[i] ?? ""}`} data-vcard={i} style={{ ["--c" as string]: COLORS[i] }}>
                <span className="vsq" aria-hidden="true" />
                <p className="vproblem">{p.problem}</p>
                <p className="vtool">
                  <span>{d.toolLabel}</span> <strong>{p.tool}</strong>
                </p>
              </li>
            ))}
            <li className="vision-logo" aria-hidden="true">
              <LogoMark id="vision" decorative />
            </li>
          </ol>
          <p className="vision-more" data-vstatement>
            <span aria-hidden="true">+</span> {d.more}
          </p>
          <p className="vision-statement" data-vstatement>
            <strong>{d.statementLead}</strong> {d.statement}
          </p>
        </div>
        <ul className="counters pad">
          {counters.map((c) => (
            <li key={c.label}>
              <span className="num count" data-count={c.n}>{c.n}</span>
              <span>{c.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
