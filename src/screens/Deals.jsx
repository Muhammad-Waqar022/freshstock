import { MessageCircle } from 'lucide-react'
import { useStore } from '../store'
import { daysLeft, rs, suggestDiscount } from '../data'
import { TopBar, Sticker, Stamp, Empty, go, ICON } from '../components/ui'

export default function Deals() {
  const { state, dispatch, notify } = useStore()
  const live = state.items.filter((it) => it.qty > 0 && daysLeft(it.expiry) >= 0)
  const suggested = live.filter((it) => !it.discount && suggestDiscount(it)).sort((a, b) => daysLeft(a.expiry) - daysLeft(b.expiry))
  const active = live.filter((it) => it.discount > 0)

  const totalRecover = suggested.reduce((s, it) => s + suggestDiscount(it).recover, 0)

  const applyAll = () => {
    suggested.forEach((it) => {
      const s = suggestDiscount(it)
      dispatch({ type: 'discount', id: it.id, pct: s.pct, price: s.newPrice })
    })
    notify(`${suggested.length} prices updated. Print the stickers from Deals.`)
  }

  const share = () => {
    const list = active.length ? active : suggested.map((it) => ({ ...it, discount: suggestDiscount(it).pct, salePrice: suggestDiscount(it).newPrice }))
    const lines = list.map((it) => `• ${it.name}: ${rs(it.salePrice)} (was ${rs(it.price)}, ${it.discount}% off)`)
    const text = `Today's deals at ${state.shop.name}\n\n${lines.join('\n')}\n\nWhile stock lasts.`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <>
      <TopBar sub="Markdowns for stock close to expiry" title="Deals" />
      <div className="screen-body">
        {suggested.length > 0 && (
          <section className="card deals-summary">
            <div>
              <div className="card-label">If you apply all {suggested.length} suggestions</div>
              <div className="hero-figure num tone-accent">{rs(totalRecover)}</div>
              <div className="hero-note">comes back as sales instead of going in the bin</div>
            </div>
            <button className="btn btn-primary btn-block" onClick={applyAll}>Apply all suggestions</button>
          </section>
        )}

        {suggested.length > 0 && (
          <section>
            <h2 className="section-title">Suggested</h2>
            <div className="deal-list">
              {suggested.map((it) => {
                const s = suggestDiscount(it)
                return (
                  <div key={it.id} className="card deal">
                    <Sticker pct={s.pct} was={it.price} now={s.newPrice} size="sm" />
                    <button className="deal-body" onClick={() => go(`/item/${it.id}`)}>
                      <div className="row-title">{it.name}</div>
                      <div className="row-meta"><span className="num">{it.qty} pcs</span> · recover <span className="num">{rs(s.recover)}</span></div>
                      <Stamp expiry={it.expiry} />
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => { dispatch({ type: 'discount', id: it.id, pct: s.pct, price: s.newPrice }); notify(`${it.name} now ${rs(s.newPrice)}`) }}>
                      Apply
                    </button>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        <section>
          <div className="section-head">
            <h2>On offer now</h2>
            {(active.length > 0 || suggested.length > 0) && (
              <button className="link-btn" onClick={share}><MessageCircle {...ICON} size={16} /> Share on WhatsApp</button>
            )}
          </div>
          {active.length ? (
            <div className="list card">
              {active.map((it) => (
                <button key={it.id} className="row" onClick={() => go(`/item/${it.id}`)}>
                  <div className="row-main">
                    <div className="row-title">{it.name}</div>
                    <div className="row-meta num"><s>{rs(it.price)}</s> {rs(it.salePrice)} · {it.qty} pcs left</div>
                  </div>
                  <Stamp expiry={it.expiry} />
                </button>
              ))}
            </div>
          ) : (
            <Empty title="No markdowns running" body="Apply a suggestion above and it shows here, ready to share with regular customers" />
          )}
        </section>
      </div>
    </>
  )
}
