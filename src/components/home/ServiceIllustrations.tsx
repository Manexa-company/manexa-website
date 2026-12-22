import type { Dict } from "@/i18n";
import { Icon } from "@/components/ui/Icon";

type Illus = Dict["services"]["illus"];

/* Every illustration is rendered in its FINAL state. Animations (src/motion/home.ts) start
   from the "before" state; elements marked data-before are the "before" layer. */

// deterministic QR-like pattern (decorative, not a real code)
function qrCells(n = 21) {
  const cells: [number, number][] = [];
  const finder = (x: number, y: number) =>
    (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (finder(x, y)) {
        const fx = x >= n - 7 ? x - (n - 7) : x;
        const fy = y >= n - 7 ? y - (n - 7) : y;
        const ring = fx === 0 || fy === 0 || fx === 6 || fy === 6;
        const core = fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4;
        if (ring || core) cells.push([x, y]);
      } else if ((x * 7 + y * 11 + x * y) % 5 < 2) cells.push([x, y]);
    }
  return cells;
}

export function VisibilityIllus({ t }: { t: Illus }) {
  return (
    <div className="illus illus-visibility" data-illus="visibility" aria-hidden="true">
      <div className="mini-phone">
        <div className="map">
          <svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice" className="map-roads">
            <path d="M-10 70 L210 40 M-10 160 L210 190 M60 -10 L90 270 M150 -10 L130 270 M-10 230 L120 120 L210 110" />
          </svg>
          <div className="map-search">
            <Icon name="pin" />
            <span>{t.mapSearch}</span>
          </div>
          <span className="map-pin pin-unknown" data-before>
            <span className="pin-label">{t.unknownPlace}</span>
          </span>
          <span className="map-pin pin-known" data-after />
          <div className="place-card" data-after>
            <div className="place-photos"><span /><span /><span /></div>
            <strong>{t.placeName}</strong>
            <span className="place-meta">{t.placeMeta}</span>
            <span className="place-rating"><b className="num">{t.rating}</b> <span className="stars">★★★★★</span> <span className="num">{t.reviews}</span></span>
            <div className="place-btns">
              <span><Icon name="phone" />{t.callBtn}</span>
              <span><Icon name="chat" />{t.waBtn}</span>
              <span><Icon name="arrow" />{t.routeBtn}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="qr-card">
        <svg viewBox="-1 -1 23 23" className="qr">
          {qrCells().map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="1" height="1" data-qr />
          ))}
        </svg>
        <span>{t.qr}</span>
      </div>
    </div>
  );
}

export function ManagementIllus({ t }: { t: Illus }) {
  const bars = [38, 52, 46, 64, 58, 80];
  return (
    <div className="illus illus-management" data-illus="management" aria-hidden="true">
      <div className="notebook" data-before>
        <span className="nb-title">{t.notebook}</span>
        {t.rows.map((r, i) => (
          <span key={i} className="nb-line">{r[1]} … {r[2]}</span>
        ))}
        <span className="nb-line nb-scribble">= ? ? ?</span>
      </div>
      <div className="ledger" data-after>
        <table>
          <thead>
            <tr>{t.table.map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {t.rows.map((r, i) => (
              <tr key={i} data-row>
                <td className="num">{r[0]}</td>
                <td>{r[1]}</td>
                <td className="num">{r[2]}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={2}>{t.total}</td>
              <td className="num" data-total>{t.totalValue}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="chart-card" data-after>
        <span className="chart-label">{t.chartLabel}</span>
        <div className="chart">
          {bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} data-bar />)}
        </div>
      </div>
      <div className="pdf-chip" data-after data-pop>
        <span className="pdf-ico">PDF</span>
        {t.report}
      </div>
    </div>
  );
}

export function SoftwareIllus({ t }: { t: Illus }) {
  return (
    <div className="illus illus-software" data-illus="software" aria-hidden="true">
      <div className="app-win">
        <div className="win-bar"><i /><i /><i /><span>{t.appTitle}</span></div>
        <div className="win-body">
          <div className="fields fields-fr" dir="ltr" lang="fr" data-before>
            {t.fieldsFr.map((f) => (
              <label key={f}><span>{f}</span><i /></label>
            ))}
          </div>
          <div className="fields fields-ar" dir="rtl" lang="ar" data-after>
            {t.fieldsAr.map((f) => (
              <label key={f}><span>{f}</span><i /></label>
            ))}
            <label className="new-field" data-newfield><span>{t.newField}</span><i /></label>
          </div>
        </div>
      </div>
      <svg className="wires" viewBox="0 0 300 120" preserveAspectRatio="none">
        <path d="M80 0 C 80 60, 40 60, 40 100" data-wire />
        <path d="M220 0 C 220 60, 260 60, 260 100" data-wire />
      </svg>
      <div className="device dev-scan" data-device><Icon name="scan" />{t.scanner}</div>
      <div className="device dev-print" data-device><Icon name="printer" />{t.printer}</div>
    </div>
  );
}

export function WhatsappIllus({ t }: { t: Illus }) {
  return (
    <div className="illus illus-whatsapp" data-illus="whatsapp" aria-hidden="true">
      <div className="mini-chat">
        <div className="mini-chat-head">
          <span className="avatar">Y</span>
          <strong>{t.salonName}</strong>
        </div>
        <div className="mini-chat-body">
          {t.chat.map((m, i) => (
            <p key={i} className={`bubble ${m.from}`} data-bubble>{m.text}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
