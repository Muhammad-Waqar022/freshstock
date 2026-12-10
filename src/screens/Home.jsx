import { useMemo } from 'react'
import { Settings, BarChart3 } from 'lucide-react'
import { useStore } from '../store'
import { daysLeft, rs, suggestDiscount, startOfToday, isoFromOffset, fmtDate, monthTotals } from '../data'
import { TopBar, ItemRow, SectionHead, Stamp, go, ICON } from '../components/ui'

function Runway({ items }) {
  // Rupees (at cost) expiring on each of the next 14 days
  const days = useMemo(() => {
    const arr = Array.from({ length: 14 }, (_, i) => ({ i, value: 0, count: 0 }))
    for (const it of items) {
      const d = daysLeft(it.expiry)
      if (d >= 0 && d < 14 && it.qty > 0) {
        arr[d].value += it.cost * it.qty
        arr[d].count += 1
      }
    }
    return arr
  }, [items])
  const max = Math.max(...days.map((d) => d.value), 1)
  const W = 320, H = 132, gap = 6
  const bw = (W - gap * 13) / 14
  const today = startOfToday()

  return (
    <div className="card runway">
      <div className="runway-head">
        <div>
          <div className="card-label">Expiry runway</div>
          <div className="runway-sub">Value at cost, next 14 days</div>
        </div>
        <div className="legend">
          <span><i className="dot dot-danger" />≤ 3 days</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H + 22}`} className="runway-svg" role="img" aria-label="Bar chart of stock value expiring over the next 14 days">
        {[0.5, 1].map((f) => (
          <line key={f} x1="0" x2={W} y1={H - H * f + 0.5} y2={H - H * f + 0.5} className="grid" />
        ))}
        <line x1="0" x2={W} y1={H + 0.5} y2={H + 0.5} className="axis" />
        {days.map((d) => {
          const h = d.value ? Math.max(4, (d.value / max) * (H - 8)) : 0
          const x = d.i * (bw + gap)
          const date = new Date(today)
          date.setDate(date.getDate() + d.i)
          return (
            <g key={d.i}>
              <title>{`${fmtDate(isoFromOffset(d.i))}: ${rs(d.value)} across ${d.count} products`}</title>
              {h > 0 && <rect x={x} y={H - h} width={bw} height={h} rx="3" className={d.i <= 3 ? 'bar-hot' : 'bar'} />}
              {h === 0 && <rect x={x} y={H - 2} width={bw} height={2} rx="1" className="bar-zero" />}
              {(d.i === 0 || d.i % 3 === 0) && (
                <text x={x + bw / 2} y={H + 16} textAnchor="middle" className="tick">
                  {d.i === 0 ? 'Today' : date.getDate()}
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export default function Home() {
  const { state } = useStore()
  const live = state.items.filter((it) => it.qty > 0)

  const expired = live.filter((it) => daysLeft(it.expiry) < 0)
  const in3 = live.filter((it) => { const d = daysLeft(it.expiry); return d >= 0 && d <= state.settings.urgentDays })
  const in7 = live.filter((it) => { const d = daysLeft(it.expiry); return d >= 0 && d <= state.settings.nearDays })
  const atRisk = in7.reduce((s, it) => s + it.cost * it.qty, 0)

  const actToday = [...expired, ...in3.filter((it) => daysLeft(it.expiry) <= 1)]
    .sort((a, b) => daysLeft(a.expiry) - daysLeft(b.expiry))
    .slice(0, 5)

  const month = monthTotals(state.events)

  const dateTitle = startOfToday().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <>
      <TopBar
        sub={state.shop.name}
        title={dateTitle}
        right={
          <button className="icon-btn" onClick={() => go('/settings')} aria-label="Settings">
            <Settings {...ICON} />
          </button>
        }
      />
      <div className="screen-body">
        <section className="card hero-stat fade-in">
          <div className="card-label">Stock at risk this week</div>
          <div className="hero-figure num">{rs(atRisk)}</div>
          <div className="hero-note">
            {in7.length} products expire within {state.settings.nearDays} days, valued at cost
          </div>
          <div className="stat-strip">
            <button className="stat" onClick={() => go('/stock?f=expired')}>
              <span className="stat-value num tone-danger">{expired.length}</span>
              <span className="stat-label">Expired</span>
            </button>
            <button className="stat" onClick={() => go('/stock?f=3')}>
              <span className="stat-value num">{in3.length}</span>
              <span className="stat-label">In {state.settings.urgentDays} days</span>
            </button>
            <button className="stat" onClick={() => go('/stock?f=7')}>
              <span className="stat-value num">{in7.length}</span>
              <span className="stat-label">In {state.settings.nearDays} days</span>
            </button>
          </div>
        </section>

        <Runway items={live} />

        <section>
          <SectionHead title="Act today" action="All stock" onAction={() => go('/stock?f=3')} />
          {actToday.length ? (
            <div className="list card">
              {actToday.map((it) => {
                const d = daysLeft(it.expiry)
                const s = suggestDiscount(it)
                return (
                  <ItemRow
                    key={it.id}
                    it={it}
                    meta={
                      d < 0
                        ? <>Pull from {it.shelf} · <span className="num">{it.qty} pcs</span></>
                        : it.discount
                          ? <>Marked down {it.discount}% · <span className="num">{it.qty} pcs</span> left</>
                          : <>Suggest {s?.pct}% off, recover <span className="num">{rs(s?.recover || 0)}</span></>
                    }
                    trailing={<Stamp expiry={it.expiry} />}
                  />
                )
              })}
            </div>
          ) : (
            <div className="card empty-inline">Nothing urgent today. Your shelves are clear.</div>
          )}
        </section>

        <section>
          <SectionHead title="This month" action="Reports" onAction={() => go('/reports')} />
          <button className="card month-card" onClick={() => go('/reports')}>
            <div>
              <div className="card-label">Saved by discounts and returns</div>
              <div className="month-figure num tone-accent">{rs(month.recovered + month.returned)}</div>
            </div>
            <div className="month-side">
              <div className="card-label">Written off</div>
              <div className="month-small num">{rs(month.wasted)}</div>
            </div>
            <BarChart3 {...ICON} className="muted-icon" />
          </button>
        </section>
      </div>
    </>
  )
}
