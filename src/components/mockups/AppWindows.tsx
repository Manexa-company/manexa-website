import type { Dict } from "@/i18n";
import { Icon } from "@/components/ui/Icon";

/* App windows used by the scripted demos. Built in HTML/CSS until real screenshots exist
   (src/assets/software/). Attributes:
   data-show="k"        visible from step k
   data-hide="k"        hidden from step k
   data-cursor-step="k" the cursor moves here at step k */

type SW = Dict["software"]["items"];

function WinBar({ title }: { title: string }) {
  return (
    <div className="win-bar">
      <i /><i /><i />
      <span>{title}</span>
    </div>
  );
}

export function PosWindow({ t }: { t: SW["pos"]["ui"] }) {
  const currency = t.totalValue.replace(/[\d\s]+/, "").trim();
  return (
    <div className="app-win app-pos">
      <WinBar title={t.title} />
      <div className="pos-grid">
        <div className="pos-ticket">
          <div className="pos-search" data-cursor-step="0">
            <Icon name="scan" />
            <span className="num">6 130 000 001 237</span>
          </div>
          <ul className="pos-lines">
            {t.lines.map((l, i) => (
              <li key={i} {...(i === 2 ? { "data-show": "1" } : {})}>
                <span>{l[0]}</span>
                <span className="num">×{l[1]}</span>
                <span className="num">{l[2]}</span>
              </li>
            ))}
          </ul>
          <div className="pos-total">
            <span>{t.total}</span>
            <b className="num" data-hide="1">750 {currency}</b>
            <b className="num" data-show="1">{t.totalValue}</b>
          </div>
        </div>
        <div className="pos-side">
          <button type="button" tabIndex={-1} className="pos-add" data-cursor-step="1">+</button>
          <button type="button" tabIndex={-1} className="pos-pay" data-cursor-step="2">{t.pay}</button>
          <div className="pos-cash" data-show="2">
            <span>{t.cash}</span>
            <span className="num">{t.given}</span>
            <strong className="num">{t.change}</strong>
          </div>
        </div>
      </div>
      <div className="receipt" data-show="3" data-cursor-step="3">
        <span className="receipt-title">Manexa POS</span>
        {t.lines.map((l, i) => (
          <span key={i} className="receipt-line"><span>{l[0]}</span><span className="num">{l[2]}</span></span>
        ))}
        <span className="receipt-line receipt-total"><span>{t.total}</span><span className="num">{t.totalValue}</span></span>
        <span className="receipt-thanks">{t.receipt}</span>
      </div>
    </div>
  );
}

export function AtelierWindow({ t }: { t: SW["atelier"]["ui"] }) {
  return (
    <div className="app-win app-atelier">
      <WinBar title="Manexa Atelier" />
      <div className="at-body">
        <div className="at-order" data-cursor-step="0">
          <strong>{t.title}</strong>
          <span>{t.client}</span>
          <span className="at-item">{t.item}</span>
        </div>
        <div className="at-materials" data-show="1" data-cursor-step="1">
          <span className="at-label">{t.materials}</span>
          <span>{t.wood}</span>
          <span className="badge ok">{t.stockOk}</span>
        </div>
        <div className="at-stages" data-cursor-step="2">
          {t.stages.map((s, i) => (
            <span key={s} className="stage" {...(i < 2 ? { "data-done": "" } : {})}>
              <span className="stage-dot" />
              {s}
            </span>
          ))}
          <span className="at-progress" data-show="2"><span /></span>
        </div>
        <div className="at-invoice" data-show="3" data-cursor-step="3">
          <span className="pdf-ico">PDF</span>
          <span>{t.invoice}</span>
          <strong className="num">{t.total}</strong>
        </div>
      </div>
    </div>
  );
}

export function PaymentsWindow({ t }: { t: SW["payments"]["ui"] }) {
  return (
    <div className="app-win app-payments">
      <WinBar title="Manexa Payments" />
      <div className="pay-body">
        <div className="pay-head" data-cursor-step="0">
          <strong>{t.title}</strong>
          <span>{t.client}</span>
          <span className="pay-item">{t.item}</span>
        </div>
        <ul className="pay-rows">
          {t.months.map((m, i) => (
            <li key={m} {...(i === 0 ? { "data-cursor-step": "1" } : {})} {...(i === 1 ? { "data-cursor-step": "2" } : {})}>
              <span>{m}</span>
              <span className="num">{t.amount}</span>
              {i === 0 ? (
                <>
                  <span className="badge" data-hide="1">{t.due}</span>
                  <span className="badge ok" data-show="1">{t.paid}</span>
                </>
              ) : i === 1 ? (
                <>
                  <span className="badge" data-hide="2">{t.due}</span>
                  <span className="badge warn" data-show="2">{t.late}</span>
                </>
              ) : (
                <span className="badge">{t.due}</span>
              )}
            </li>
          ))}
        </ul>
        <div className="toast toast-ok" data-show="1" data-hide="2"><Icon name="check" />{t.received}</div>
        <div className="toast toast-info" data-show="2"><Icon name="bell" />{t.reminder}</div>
      </div>
    </div>
  );
}

export function TasmimWindow({ t }: { t: SW["tasmim3d"]["ui"] }) {
  return (
    <div className="app-win app-tasmim">
      <WinBar title="Manexa Tasmim 3D" />
      <div className="tm-body">
        <div className="tm-view" data-cursor-step="0">
          <div className="tm-cab">
            {[0, 1, 2].map((c) => (
              <span key={c} className="tm-col">
                <i className="tm-door" />
                <i className="tm-door tm-wood" data-show="2" />
              </span>
            ))}
          </div>
          <span className="tm-dim tm-dim-w num" data-show="1">2400</span>
          <span className="tm-dim tm-dim-h num" data-show="1">2400</span>
        </div>
        <div className="tm-side">
          <strong>{t.title}</strong>
          <span className="tm-tabs">{t.tabs.map((x) => <span key={x}>{x}</span>)}</span>
          <span className="tm-row num" data-cursor-step="1">{t.size}</span>
          <span className="tm-row" data-cursor-step="2">
            <span className="tm-label">{t.colorLabel}</span>
            <span className="tm-swatch" data-show="2" />
            <span data-show="2">{t.color}</span>
          </span>
          <span className="tm-row" data-show="3">{t.cutlist}</span>
          <span className="tm-pdf" data-show="3" data-cursor-step="3"><span className="pdf-ico">PDF</span>{t.pdf}</span>
        </div>
      </div>
    </div>
  );
}
