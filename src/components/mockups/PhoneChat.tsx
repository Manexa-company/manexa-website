import { getDict, type Locale } from "@/i18n";
import { Icon } from "@/components/ui/Icon";

const CHANNEL_IDS = ["whatsapp", "messenger", "instagram"] as const;

/**
 * Channel tabs + phone with the scripted conversation + small staff phone.
 * Tabs are radio inputs styled with CSS (:has), so they work without JavaScript.
 * Generic chat icons and channel names in text only: no official brand logos.
 */
export function AssistantPhones({ locale, idPrefix = "a" }: { locale: Locale; idPrefix?: string }) {
  const d = getDict(locale).assistant;
  return (
    <div className="phones" data-phones>
      <fieldset className="channel-tabs">
        <legend className="sr-only">{d.tabsLabel}</legend>
        {CHANNEL_IDS.map((c, i) => (
          <label key={c} className={`tab tab-${c}`}>
            <input type="radio" name={`${idPrefix}-channel`} value={c} defaultChecked={i === 0} data-channel={c} />
            <Icon name="chat" />
            <span>{d.tabs[i]}</span>
          </label>
        ))}
      </fieldset>
      <div className="phone-stage">
        <div className="phone chat-phone" data-chat-phone>
          <div className="phone-notch" aria-hidden="true" />
          <div className="chat-head">
            <span className="avatar" aria-hidden="true">A</span>
            <span className="chat-who">
              <strong>{d.business}</strong>
              <small>{d.online}</small>
            </span>
            <span className="chat-channel" aria-hidden="true">
              {CHANNEL_IDS.map((c, i) => <span key={c} className={`ch-name ch-${c}`}>{d.tabs[i]}</span>)}
            </span>
          </div>
          <ol className="chat-body" aria-label={d.business}>
            {d.chat.map((m, i) => (
              <li key={i} className={`msg ${m.from}`} data-msg={i}>
                <p className="bubble" lang="ar" dir="rtl">{m.text}</p>
                {m.sub ? <p className="msg-sub" lang="fr">{m.sub}</p> : null}
              </li>
            ))}
          </ol>
          <p className="phone-note">{d.businessNote}</p>
        </div>
        <div className="phone staff-phone" data-staff-phone aria-label={d.staffPhone} role="group">
          <div className="phone-notch" aria-hidden="true" />
          <div className="staff-notif" data-notif>
            <Icon name="bell" />
            <span>
              <strong>{d.notifTitle}</strong>
              <small>{d.notifBody}</small>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AssistantDiagram({ locale }: { locale: Locale }) {
  const d = getDict(locale).assistant;
  return (
    <figure className="diagram" data-anim="diagram" aria-labelledby="diagram-cap">
      <figcaption id="diagram-cap" className="diagram-title">{d.diagramTitle}</figcaption>
      <div className="dg">
        <div className="dg-box dg-in">
          <Icon name="chat" />
          <strong>{d.diagram.input}</strong>
          <small>{d.diagram.inputSub}</small>
        </div>
        <svg className="dg-arrow dg-a1" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 10 H96" data-draw />
          <path d="M90 4 L97 10 L90 16" data-draw />
        </svg>
        <div className="dg-box dg-core">
          <span className="dg-core-sq" aria-hidden="true"><i /><i /><i /><i /></span>
          <strong>{d.diagram.core}</strong>
        </div>
        <svg className="dg-arrow dg-a2" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true">
          {[50, 150, 250, 350].map((y) => (
            <path key={y} d={`M0 200 C 50 200, 50 ${y}, 100 ${y}`} data-draw />
          ))}
        </svg>
        <ul className="dg-outs">
          {d.diagram.outputs.map((o, i) => (
            <li key={o} className="dg-box dg-out" style={{ ["--c" as string]: ["#4d79bf", "#1b417c", "#2a8fa8", "#4cc2df"][i] }}>
              {o}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
