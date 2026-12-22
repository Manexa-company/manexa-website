import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Demo } from "@/components/mockups/Demo";
import { AtelierWindow, PaymentsWindow, PosWindow, TasmimWindow } from "@/components/mockups/AppWindows";
import { downloadsOf, sizeText, software, versionOf, type Software } from "@/config/software";
import { waLink } from "@/config/site";
import { getDict, softwarePath, type Locale } from "@/i18n";

export function SoftwareDemo({ sw, locale }: { sw: Software; locale: Locale }) {
  const d = getDict(locale);
  const item = d.software.items[sw.slug];
  if (sw.screenshot) {
    return (
      <figure className="sw-shot graph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sw.screenshot.src} width={sw.screenshot.width} height={sw.screenshot.height} alt={`${sw.name} · ${item.promise}`} loading="lazy" decoding="async" />
      </figure>
    );
  }
  const win =
    sw.slug === "pos" ? <PosWindow t={d.software.items.pos.ui} /> :
    sw.slug === "atelier" ? <AtelierWindow t={d.software.items.atelier.ui} /> :
    sw.slug === "tasmim3d" ? <TasmimWindow t={d.software.items.tasmim3d.ui} /> :
    <PaymentsWindow t={d.software.items.payments.ui} />;
  return (
    <Demo steps={item.steps} label={`${d.software.demoLabel} · ${sw.name}`} pauseLabel={d.common.pauseAnimation} playLabel={d.common.playAnimation} color={sw.color}>
      {win}
    </Demo>
  );
}

/** Trial buttons: one real download link per published file, or a WhatsApp request while nothing is published. */
export function TrialButton({ sw, locale }: { sw: Software; locale: Locale }) {
  const d = getDict(locale);
  const files = downloadsOf(sw);
  if (!files.length) {
    return (
      <a className="btn btn-primary" href={waLink(d.wa.trial.replace("{name}", sw.name))} rel="noopener" target="_blank">
        <Icon name="chat" className="ico-accent" />
        {d.software.request}
      </a>
    );
  }
  return (
    <>
      {files.map((f, i) => (
        <a key={f.platform} className={i === 0 ? "btn btn-primary" : "btn btn-secondary"} href={f.url} rel="noopener" download data-download={f.platform}>
          <Icon name="download" className="ico-accent" />
          {files.length === 1 ? d.software.download : d.software.downloadFor.replace("{platform}", d.software.platforms[f.platform].name)}
        </a>
      ))}
    </>
  );
}

export function DownloadBlock({ sw, locale }: { sw: Software; locale: Locale }) {
  const d = getDict(locale);
  const files = downloadsOf(sw);
  const version = versionOf(sw);
  const meta: [string, string][] = files.length
    ? [
        ...(version ? [[d.software.version, version] as [string, string]] : []),
        ...files.map((f): [string, string] => [d.software.platforms[f.platform].name, `${d.software.platforms[f.platform].requires} · ${sizeText(f.size, d.software.sizeUnit)}`]),
      ]
    : [[d.software.platform, sw.files.map((f) => d.software.platforms[f.platform].requires).join(" · ")]];
  return (
    <div className="download">
      <div className="btn-row">
        <TrialButton sw={sw} locale={locale} />
      </div>
      <dl className="dl-meta">
        {meta.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {files.some((f) => f.platform === "android") ? <p className="trial-note">{d.software.apkNote}</p> : null}
      <p className="trial-note">
        {d.software.trialNote}{" "}
        <a href={waLink(d.wa.help.replace("{name}", sw.name))} rel="noopener" target="_blank">{d.software.trialContact}</a>
      </p>
    </div>
  );
}

/** Home panel: name, promise, demo, trial button and a link to the software's own page. */
export function SoftwarePanel({ sw, locale, index }: { sw: Software; locale: Locale; index: number }) {
  const d = getDict(locale);
  const item = d.software.items[sw.slug];
  return (
    <article className="sw-panel" data-sw-panel={index} style={{ ["--c" as string]: sw.color }} aria-labelledby={`sw-${sw.slug}`}>
      <div className="sw-info">
        <p className="sw-index" aria-hidden="true"><span className="num">{String(index + 1).padStart(2, "0")} / {String(software.length).padStart(2, "0")}</span></p>
        <h3 id={`sw-${sw.slug}`}>{sw.name}</h3>
        <p className="sw-promise">{item.promise}</p>
        <div className="btn-row">
          <TrialButton sw={sw} locale={locale} />
        </div>
        <Link className="more-link" href={softwarePath(locale, sw.slug)}>
          {d.softwarePage.view} <Icon name="arrow" className="flip-rtl" />
        </Link>
      </div>
      <div className="sw-demo">
        <SoftwareDemo sw={sw} locale={locale} />
      </div>
    </article>
  );
}
