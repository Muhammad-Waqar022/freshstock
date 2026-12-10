import { useState } from 'react'
import { Search, ScanBarcode } from 'lucide-react'
import { useStore } from '../store'
import { daysLeft, CATEGORIES } from '../data'
import { TopBar, ItemRow, Empty, go, ICON } from '../components/ui'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'expired', label: 'Expired' },
  { id: '3', label: '≤ 3 days' },
  { id: '7', label: '≤ 7 days' },
  { id: 'fresh', label: 'Fresh' },
]

export default function Stock({ query }) {
  const { state } = useStore()
  const [filter, setFilter] = useState(query.get('f') || 'all')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const { urgentDays, nearDays } = state.settings

  const match = (it) => {
    const d = daysLeft(it.expiry)
    if (filter === 'expired' && d >= 0) return false
    if (filter === '3' && (d < 0 || d > urgentDays)) return false
    if (filter === '7' && (d < 0 || d > nearDays)) return false
    if (filter === 'fresh' && d <= nearDays) return false
    if (cat !== 'All' && it.category !== cat) return false
    if (q && !it.name.toLowerCase().includes(q.toLowerCase()) && !it.barcode.includes(q)) return false
    return true
  }

  const live = state.items.filter((it) => it.qty > 0)
  const rows = live.filter(match).sort((a, b) => daysLeft(a.expiry) - daysLeft(b.expiry))
  const units = rows.reduce((s, it) => s + it.qty, 0)

  return (
    <>
      <TopBar
        sub={`${live.length} products on shelves`}
        title="Stock"
        right={
          <button className="icon-btn" onClick={() => go('/add?scan=1')} aria-label="Scan a barcode">
            <ScanBarcode {...ICON} />
          </button>
        }
      />
      <div className="screen-body">
        <div className="search">
          <Search {...ICON} size={16} className="search-icon" />
          <input className="input search-input" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products or barcodes" />
        </div>

        <div className="chips" role="tablist" aria-label="Filter by expiry">
          {FILTERS.map((f) => (
            <button key={f.id} role="tab" aria-selected={filter === f.id} className={`chip${filter === f.id ? ' active' : ''}`} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="cat-row">
          <select className="select" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <span className="count num">{rows.length} items · {units} pcs</span>
        </div>

        {rows.length ? (
          <div className="list card">
            {rows.map((it) => <ItemRow key={it.id} it={it} />)}
          </div>
        ) : (
          <Empty title="No products match" body="Try another filter or clear the search" />
        )}
      </div>
    </>
  )
}
