import { useEffect, useRef, useState } from 'react'
import { ScanBarcode, X } from 'lucide-react'
import { useStore } from '../store'
import { CATALOG, CATEGORIES, SUPPLIERS, isoFromOffset, daysLeft } from '../data'
import { TopBar, Stamp, back, go, ICON } from '../components/ui'

const QUICK = [
  { label: '3 days', d: 3 },
  { label: '1 week', d: 7 },
  { label: '1 month', d: 30 },
  { label: '6 months', d: 180 },
]

// Camera scanner: uses the browser BarcodeDetector where available (Chrome on Android),
// otherwise falls back to a demo scan so the flow still works on a laptop.
function Scanner({ onResult, onClose }) {
  const video = useRef(null)
  const [mode, setMode] = useState('starting')
  const cb = useRef(onResult)
  cb.current = onResult

  useEffect(() => {
    let stream, raf, stopped = false
    const demo = () => {
      setMode('demo')
      const t = setTimeout(() => !stopped && cb.current(CATALOG[Math.floor(Math.random() * CATALOG.length)].barcode), 1600)
      return () => clearTimeout(t)
    }
    let cleanupDemo
    ;(async () => {
      if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) { cleanupDemo = demo(); return }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        if (stopped) return stream.getTracks().forEach((t) => t.stop())
        video.current.srcObject = stream
        await video.current.play()
        setMode('camera')
        const detector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'code_128'] })
        const tick = async () => {
          if (stopped) return
          try {
            const codes = await detector.detect(video.current)
            if (codes[0]) return cb.current(codes[0].rawValue)
          } catch {}
          raf = requestAnimationFrame(tick)
        }
        tick()
      } catch {
        cleanupDemo = demo()
      }
    })()
    return () => {
      stopped = true
      cancelAnimationFrame(raf)
      stream?.getTracks().forEach((t) => t.stop())
      cleanupDemo?.()
    }
  }, [])

  return (
    <div className="scanner" role="dialog" aria-label="Scan barcode">
      <video ref={video} playsInline muted className={mode === 'camera' ? '' : 'hidden'} />
      <div className="scanner-frame"><span className="scan-line" /></div>
      <div className="scanner-text">
        {mode === 'camera' ? 'Point at the barcode on the pack' : mode === 'demo' ? 'Demo scan: reading a sample barcode' : 'Starting camera'}
      </div>
      <button className="icon-btn scanner-close" onClick={onClose} aria-label="Close scanner"><X {...ICON} size={20} /></button>
    </div>
  )
}

export default function Add({ query }) {
  const { state, dispatch, notify } = useStore()
  const [scan, setScan] = useState(query.get('scan') === '1')
  const [f, setF] = useState({
    name: '', category: 'Dairy', qty: 12, cost: '', price: '', expiry: isoFromOffset(7), shelf: '', supplier: 'Local wholesale', barcode: '', minQty: 0,
  })
  const [errors, setErrors] = useState({})
  const [found, setFound] = useState(null)

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))

  const onScan = (code) => {
    setScan(false)
    const hit = CATALOG.find((c) => c.barcode === code) || state.items.find((c) => c.barcode === code)
    if (hit) {
      setF((p) => ({ ...p, barcode: code, name: hit.name, category: hit.category, cost: hit.cost, price: hit.price, supplier: hit.supplier, expiry: isoFromOffset(hit.shelfLife ?? 7) }))
      setFound(hit.name)
    } else {
      setF((p) => ({ ...p, barcode: code }))
      setFound('')
    }
  }

  const save = (e) => {
    e.preventDefault()
    const err = {}
    if (!f.name.trim()) err.name = 'Enter the product name'
    if (!(Number(f.qty) > 0)) err.qty = 'At least 1'
    if (!(Number(f.price) > 0)) err.price = 'Enter a price'
    if (Number(f.cost) > Number(f.price)) err.cost = 'Cost is higher than price'
    if (!f.expiry) err.expiry = 'Pick a date'
    setErrors(err)
    if (Object.keys(err).length) return
    dispatch({
      type: 'add',
      item: { ...f, name: f.name.trim(), qty: Number(f.qty), cost: Number(f.cost) || Number(f.price) * 0.85, price: Number(f.price), shelf: f.shelf.trim() || 'Unassigned', barcode: f.barcode || '—', minQty: Number(f.minQty) || 0 },
    })
    notify(`${f.name.trim()} added. You will be alerted before it expires.`)
    go('/stock')
  }

  const d = f.expiry ? daysLeft(f.expiry) : null

  return (
    <>
      <TopBar title="Add stock" sub="New delivery or batch" onBack={() => back('/home')} />
      <div className="screen-body">
        <button className="scan-cta card" onClick={() => setScan(true)}>
          <ScanBarcode size={22} strokeWidth={1.6} />
          <div>
            <div className="scan-cta-title">Scan barcode</div>
            <div className="scan-cta-sub">Fills name, category and prices for known products</div>
          </div>
        </button>
        {found !== null && (
          <div className="note note-accent">{found ? `Found: ${found}. Check the expiry date on the pack.` : `Barcode ${f.barcode} is new. Fill in the details once.`}</div>
        )}

        <form className="form" onSubmit={save} noValidate>
          <label className="field">
            <span className="field-label">Product name</span>
            <input className={`input${errors.name ? ' invalid' : ''}`} value={f.name} onChange={set('name')} placeholder="e.g. Olper’s Milk 1L" />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>

          <div className="field-row">
            <label className="field">
              <span className="field-label">Category</span>
              <select className="select" value={f.category} onChange={set('category')}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="field">
              <span className="field-label">Quantity</span>
              <input className={`input num${errors.qty ? ' invalid' : ''}`} type="number" inputMode="numeric" min="1" value={f.qty} onChange={set('qty')} />
              {errors.qty && <span className="field-error">{errors.qty}</span>}
            </label>
          </div>

          <div className="field-row">
            <label className="field">
              <span className="field-label">Cost price, Rs</span>
              <input className={`input num${errors.cost ? ' invalid' : ''}`} type="number" inputMode="numeric" value={f.cost} onChange={set('cost')} />
              {errors.cost && <span className="field-error">{errors.cost}</span>}
            </label>
            <label className="field">
              <span className="field-label">Selling price, Rs</span>
              <input className={`input num${errors.price ? ' invalid' : ''}`} type="number" inputMode="numeric" value={f.price} onChange={set('price')} />
              {errors.price && <span className="field-error">{errors.price}</span>}
            </label>
          </div>

          <div className="field">
            <span className="field-label">Expiry date</span>
            <div className="expiry-input">
              <input className="input num" type="date" value={f.expiry} onChange={set('expiry')} aria-label="Expiry date" />
              {d !== null && <Stamp expiry={f.expiry} />}
            </div>
            <div className="chips chips-tight">
              {QUICK.map((q) => (
                <button type="button" key={q.d} className={`chip${f.expiry === isoFromOffset(q.d) ? ' active' : ''}`} onClick={() => setF((p) => ({ ...p, expiry: isoFromOffset(q.d) }))}>
                  +{q.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field-row">
            <label className="field">
              <span className="field-label">Shelf</span>
              <input className="input" value={f.shelf} onChange={set('shelf')} placeholder="Fridge 1" />
            </label>
            <label className="field">
              <span className="field-label">Supplier</span>
              <select className="select" value={f.supplier} onChange={set('supplier')}>
                {Object.keys(SUPPLIERS).map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>

          <button className="btn btn-primary btn-block" type="submit">Save to stock</button>
        </form>
      </div>
      {scan && <Scanner onResult={onScan} onClose={() => setScan(false)} />}
    </>
  )
}
