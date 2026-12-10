import { useState } from 'react'
import { Minus, Plus, Undo2, Trash2, Check } from 'lucide-react'
import { useStore } from '../store'
import { daysLeft, rs, fmtDate, suggestDiscount, canReturn, returnDeadline } from '../data'
import { TopBar, Stamp, Sticker, Empty, back, ICON } from '../components/ui'

export default function Item({ id }) {
  const { state, dispatch, notify } = useStore()
  const it = state.items.find((x) => x.id === id)
  const [sellQty, setSellQty] = useState(1)

  if (!it) return (<><TopBar title="Product" onBack={() => back('/stock')} /><div className="screen-body"><Empty title="Product not found" /></div></>)

  const d = daysLeft(it.expiry)
  const s = suggestDiscount(it)
  const price = it.discount ? it.salePrice : it.price
  const rd = returnDeadline(it)
  const gone = it.qty === 0

  const sell = () => {
    const q = Math.min(sellQty, it.qty)
    dispatch({ type: 'sell', id: it.id, qty: q })
    notify(`Sold ${q} × ${it.name} for ${rs(q * price)}`)
    setSellQty(1)
  }

  return (
    <>
      <TopBar sub={`${it.category} · ${it.shelf}`} title={it.name} onBack={() => back('/stock')} />
      <div className="screen-body">
        <section className="card expiry-card">
          <div>
            <div className="card-label">Expires</div>
            <div className="expiry-date">{fmtDate(it.expiry, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
          </div>
          <Stamp expiry={it.expiry} large />
        </section>

        <section className="card facts">
          <div className="fact"><span>On shelf</span><b className="num">{it.qty} pcs</b></div>
          <div className="fact"><span>Selling price</span><b className="num">{it.discount ? <><s className="muted">{rs(it.price)}</s> {rs(it.salePrice)}</> : rs(it.price)}</b></div>
          <div className="fact"><span>Cost price</span><b className="num">{rs(it.cost)}</b></div>
          <div className="fact"><span>Value at cost</span><b className="num">{rs(it.cost * it.qty)}</b></div>
          <div className="fact"><span>Supplier</span><b>{it.supplier}</b></div>
          <div className="fact"><span>Barcode</span><b className="num mono">{it.barcode}</b></div>
        </section>

        {!gone && s && !it.discount && (
          <section className="card suggest">
            <Sticker pct={s.pct} was={it.price} now={s.newPrice} />
            <div className="suggest-body">
              <div className="suggest-title">Mark down {s.pct}%</div>
              <p className="suggest-text">
                Selling all {it.qty} at {rs(s.newPrice)} brings back <b className="num">{rs(s.recover)}</b>. Letting them expire loses <b className="num">{rs(s.loss)}</b>.
              </p>
              <button className="btn btn-primary" onClick={() => { dispatch({ type: 'discount', id: it.id, pct: s.pct, price: s.newPrice }); notify(`Price changed to ${rs(s.newPrice)}. Put a sticker on the shelf.`) }}>
                Apply discount
              </button>
            </div>
          </section>
        )}

        {!gone && it.discount > 0 && (
          <div className="note note-accent"><Check {...ICON} size={16} /> Marked down {it.discount}% to {rs(it.salePrice)}</div>
        )}

        {!gone && d >= 0 && (
          <section className="card sell">
            <div className="card-label">Record a sale</div>
            <div className="sell-row">
              <div className="stepper">
                <button className="icon-btn" onClick={() => setSellQty((q) => Math.max(1, q - 1))} aria-label="Fewer"><Minus {...ICON} size={16} /></button>
                <span className="num">{sellQty}</span>
                <button className="icon-btn" onClick={() => setSellQty((q) => Math.min(it.qty, q + 1))} aria-label="More"><Plus {...ICON} size={16} /></button>
              </div>
              <button className="btn btn-secondary" onClick={sell}><span className="num">Sold for {rs(sellQty * price)}</span></button>
            </div>
          </section>
        )}

        {!gone && (
          <div className="actions">
            {canReturn(it) && (
              <button className="btn btn-secondary btn-block" onClick={() => { dispatch({ type: 'return', id: it.id }); notify(`${it.qty} pcs marked for return to ${it.supplier}`); back('/stock') }}>
                <Undo2 {...ICON} size={16} /> Return to supplier
                <span className="btn-meta">{rd > 0 ? `window closes in ${rd} days` : rd === 0 ? 'last day' : ''}</span>
              </button>
            )}
            {d < 0 && (
              <button className="btn btn-danger btn-block" onClick={() => { dispatch({ type: 'writeoff', id: it.id }); notify(`Written off ${rs(it.cost * it.qty)}`); back('/stock') }}>
                <Trash2 {...ICON} size={16} /> Remove from shelf and write off
              </button>
            )}
          </div>
        )}

        {gone && <Empty title="Sold out or removed" body="This batch is no longer on the shelf" />}
      </div>
    </>
  )
}
