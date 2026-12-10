import { useStore } from '../store'
import { rs, monthTotals, startOfToday, daysLeft, parseISO, monthLabel, CATEGORIES } from '../data'
import { t, cat, isRTL } from '../i18n'
import { TopBar, back } from '../components/ui'

function TrendChart({ rows }) {
  // Grouped bars: saved (accent) vs written off (neutral). Time runs from the reading start.
  const W = 320, H = 150
  const max = Math.max(...rows.flatMap((r) => [r.saved, r.wasted]), 1)
  const group = W / rows.length
  const bw = Math.min(14, group / 3.2)
  const rtl = isRTL()
  return (
    <svg viewBox={`0 0 ${W} ${H + 22}`} className="trend-svg" role="img" aria-label={t('reports.chartAria')}>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <line key={f} x1="0" x2={W} y1={H - H * f + 0.5} y2={H - H * f + 0.5} className="grid" />
      ))}
      <line x1="0" x2={W} y1={H + 0.5} y2={H + 0.5} className="axis" />
      {rows.map((r, i) => {
        const slot = rtl ? rows.length - 1 - i : i
        const cx = group * slot + group / 2
        const hs = (r.saved / max) * (H - 6)
        const hw = (r.wasted / max) * (H - 6)
        const last = i === rows.length - 1
        // Saved sits on the reading-start side of each pair
        const xs = rtl ? cx + 1.5 : cx - bw - 1.5
        const xw = rtl ? cx - bw - 1.5 : cx + 1.5
        return (
          <g key={i}>
            <title>{t('reports.chartTip', { m: r.month, s: rs(r.saved), w: rs(r.wasted) })}</title>
            <rect x={xs} y={H - hs} width={bw} height={hs} rx="3" className={last ? 'bar-accent' : 'bar-accent-soft'} />
            <rect x={xw} y={H - hw} width={bw} height={hw} rx="3" className="bar" />
            <text x={cx} y={H + 16} textAnchor="middle" className={`tick${last ? ' tick-strong' : ''}`}>{r.month}</text>
          </g>
        )
      })}
    </svg>
  )
}

export default function Reports() {
  const { state } = useStore()
  const m = monthTotals(state.events)
  const now = startOfToday()
  const monthName = monthLabel(now, 'long') + ' ' + now.getFullYear()
  const label = (h) => (h.date ? monthLabel(parseISO(h.date)) : h.month)
  const rows = [
    ...state.history.map((h) => ({ month: label(h), saved: h.recovered + h.returned, wasted: h.wasted })),
    { month: monthLabel(now), saved: m.recovered + m.returned, wasted: m.wasted },
  ]
  const prev = state.history.at(-1)
  const wasteRate = (w, s) => Math.round((w / (w + s)) * 100)
  const rateNow = wasteRate(m.wasted, m.recovered + m.returned)
  const ratePrev = wasteRate(prev.wasted, prev.recovered + prev.returned)
  const prevName = label(prev)

  // Where stock is at risk right now, by category (value at cost, expiring within the near window)
  const byCat = CATEGORIES.map((c) => ({
    c,
    v: state.items
      .filter((it) => it.category === c && it.qty > 0)
      .filter((it) => daysLeft(it.expiry) <= state.settings.nearDays)
      .reduce((s, it) => s + it.cost * it.qty, 0),
  })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v)
  const catMax = Math.max(...byCat.map((x) => x.v), 1)

  return (
    <>
      <TopBar sub={t('reports.sub')} title={monthName} onBack={() => back('/home')} />
      <div className="screen-body">
        <div className="stat-grid">
          <div className="card stat-card">
            <div className="card-label">{t('reports.recovered')}</div>
            <div className="stat-big num tone-accent">{rs(m.recovered)}</div>
          </div>
          <div className="card stat-card">
            <div className="card-label">{t('reports.returned')}</div>
            <div className="stat-big num">{rs(m.returned)}</div>
          </div>
          <div className="card stat-card">
            <div className="card-label">{t('reports.writtenOff')}</div>
            <div className="stat-big num">{rs(m.wasted)}</div>
          </div>
          <div className="card stat-card">
            <div className="card-label">{t('reports.wasteRate')}</div>
            <div className="stat-big num"><bdi dir="ltr">{rateNow}%</bdi></div>
            <div className={`stat-change num ${rateNow <= ratePrev ? 'tone-accent' : 'tone-danger'}`}>
              {rateNow === ratePrev
                ? t('reports.same', { m: prevName })
                : rateNow < ratePrev
                  ? t('reports.lower', { n: ratePrev - rateNow, m: prevName })
                  : t('reports.higher', { n: rateNow - ratePrev, m: prevName })}
            </div>
          </div>
        </div>

        <section className="card">
          <div className="runway-head">
            <div>
              <div className="card-label">{t('reports.chart')}</div>
              <div className="runway-sub">{t('reports.chartSub')}</div>
            </div>
            <div className="legend">
              <span><i className="dot dot-accent" />{t('reports.saved')}</span>
              <span><i className="dot dot-neutral" />{t('reports.wasted')}</span>
            </div>
          </div>
          <TrendChart rows={rows} />
        </section>

        <section className="card">
          <div className="card-label">{t('reports.byCat')}</div>
          <div className="cat-bars">
            {byCat.map((x) => (
              <div key={x.c} className="cat-bar">
                <div className="cat-bar-top"><span>{cat(x.c)}</span><span className="num">{rs(x.v)}</span></div>
                <div className="cat-track"><div className="cat-fill" style={{ transform: `scaleX(${x.v / catMax})` }} /></div>
              </div>
            ))}
          </div>
        </section>
        <p className="hint">{t('reports.hint', { m: monthLabel(now, 'long') })}</p>
      </div>
    </>
  )
}
