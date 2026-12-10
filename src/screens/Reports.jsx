import { useStore } from '../store'
import { rs, monthTotals, startOfToday, daysLeft, CATEGORIES } from '../data'
import { TopBar, back } from '../components/ui'

function TrendChart({ rows }) {
  // Grouped bars: recovered (accent) vs written off (neutral)
  const W = 320, H = 150
  const max = Math.max(...rows.flatMap((r) => [r.saved, r.wasted]), 1)
  const group = W / rows.length
  const bw = Math.min(14, group / 3.2)
  return (
    <svg viewBox={`0 0 ${W} ${H + 22}`} className="trend-svg" role="img" aria-label="Saved versus written off, last six months">
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <line key={f} x1="0" x2={W} y1={H - H * f + 0.5} y2={H - H * f + 0.5} className="grid" />
      ))}
      <line x1="0" x2={W} y1={H + 0.5} y2={H + 0.5} className="axis" />
      {rows.map((r, i) => {
        const cx = group * i + group / 2
        const hs = (r.saved / max) * (H - 6)
        const hw = (r.wasted / max) * (H - 6)
        const last = i === rows.length - 1
        return (
          <g key={r.month}>
            <title>{`${r.month}: saved ${rs(r.saved)}, written off ${rs(r.wasted)}`}</title>
            <rect x={cx - bw - 1.5} y={H - hs} width={bw} height={hs} rx="3" className={last ? 'bar-accent' : 'bar-accent-soft'} />
            <rect x={cx + 1.5} y={H - hw} width={bw} height={hw} rx="3" className="bar" />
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
  const monthName = startOfToday().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
  const rows = [
    ...state.history.map((h) => ({ month: h.month, saved: h.recovered + h.returned, wasted: h.wasted })),
    { month: startOfToday().toLocaleDateString('en-GB', { month: 'short' }), saved: m.recovered + m.returned, wasted: m.wasted },
  ]
  const prev = state.history.at(-1)
  const wasteRate = (w, s) => Math.round((w / (w + s)) * 100)
  const rateNow = wasteRate(m.wasted, m.recovered + m.returned)
  const ratePrev = wasteRate(prev.wasted, prev.recovered + prev.returned)

  // Where stock is at risk right now, by category (value at cost, expiring within 7 days)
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
      <TopBar sub="Reports" title={monthName} onBack={() => back('/home')} />
      <div className="screen-body">
        <div className="stat-grid">
          <div className="card stat-card">
            <div className="card-label">Recovered by discounts</div>
            <div className="stat-big num tone-accent">{rs(m.recovered)}</div>
          </div>
          <div className="card stat-card">
            <div className="card-label">Returned to suppliers</div>
            <div className="stat-big num">{rs(m.returned)}</div>
          </div>
          <div className="card stat-card">
            <div className="card-label">Written off</div>
            <div className="stat-big num">{rs(m.wasted)}</div>
          </div>
          <div className="card stat-card">
            <div className="card-label">Waste rate</div>
            <div className="stat-big num">{rateNow}%</div>
            <div className={`stat-change num ${rateNow <= ratePrev ? 'tone-accent' : 'tone-danger'}`}>
              {rateNow === ratePrev ? 'Same as' : rateNow < ratePrev ? `${ratePrev - rateNow} pts lower vs` : `${rateNow - ratePrev} pts higher vs`} {prev.month}
            </div>
          </div>
        </div>

        <section className="card">
          <div className="runway-head">
            <div>
              <div className="card-label">Saved vs written off</div>
              <div className="runway-sub">Last 6 months, Rs</div>
            </div>
            <div className="legend">
              <span><i className="dot dot-accent" />Saved</span>
              <span><i className="dot dot-neutral" />Written off</span>
            </div>
          </div>
          <TrendChart rows={rows} />
        </section>

        <section className="card">
          <div className="card-label">At risk this week, by category</div>
          <div className="cat-bars">
            {byCat.map((x) => (
              <div key={x.c} className="cat-bar">
                <div className="cat-bar-top"><span>{x.c}</span><span className="num">{rs(x.v)}</span></div>
                <div className="cat-track"><div className="cat-fill" style={{ transform: `scaleX(${x.v / catMax})` }} /></div>
              </div>
            ))}
          </div>
        </section>
        <p className="hint">Months before {monthName.split(' ')[0]} are sample data for the demo shop</p>
      </div>
    </>
  )
}
