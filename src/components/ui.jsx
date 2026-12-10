import { ChevronLeft, ChevronRight, House, Package, Plus, Tag, Bell } from 'lucide-react'
import { daysLeft, stamp, rs } from '../data'
import { useStore } from '../store'

export const go = (path) => {
  window.location.hash = path
}

export const back = (fallback = '/home') => {
  if (window.history.length > 1) window.history.back()
  else go(fallback)
}

export const ICON = { size: 18, strokeWidth: 1.6 }

// Signature: the date stamp. Same shape everywhere, tone carries urgency.
export function Stamp({ expiry, large }) {
  const s = stamp(daysLeft(expiry))
  return <span className={`stamp stamp-${s.tone}${large ? ' stamp-lg' : ''}`}>{s.label}</span>
}

export function TopBar({ title, sub, onBack, right }) {
  return (
    <header className="topbar">
      {onBack && (
        <button className="icon-btn" onClick={onBack} aria-label="Back">
          <ChevronLeft {...ICON} size={20} />
        </button>
      )}
      <div className="topbar-text">
        {sub && <div className="topbar-sub">{sub}</div>}
        <h1 className="topbar-title">{title}</h1>
      </div>
      {right && <div className="topbar-right">{right}</div>}
    </header>
  )
}

export function ItemRow({ it, meta, trailing }) {
  return (
    <button className="row" onClick={() => go(`/item/${it.id}`)}>
      <div className="row-main">
        <div className="row-title">{it.name}</div>
        <div className="row-meta">
          {meta ?? (
            <>
              {it.category} · {it.shelf} · <span className="num">{it.qty} pcs</span>
            </>
          )}
        </div>
      </div>
      {trailing ?? <Stamp expiry={it.expiry} />}
    </button>
  )
}

// Moment: the yellow markdown sticker shopkeepers put on near-expiry packs
export function Sticker({ pct, was, now, size = 'md' }) {
  return (
    <div className={`sticker sticker-${size}`} aria-label={`${pct}% off, now ${rs(now)}, was ${rs(was)}`}>
      <span className="sticker-hole" aria-hidden="true" />
      <span className="sticker-pct">−{pct}%</span>
      <span className="sticker-now">{rs(now)}</span>
      <span className="sticker-was">{rs(was)}</span>
    </div>
  )
}

export function SectionHead({ title, action, onAction }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {action && (
        <button className="link-btn" onClick={onAction}>
          {action}
          <ChevronRight {...ICON} size={16} />
        </button>
      )}
    </div>
  )
}

export function Empty({ title, body }) {
  return (
    <div className="empty">
      <div className="empty-title">{title}</div>
      {body && <div className="empty-body">{body}</div>}
    </div>
  )
}

export function BottomNav({ route, unread }) {
  const tabs = [
    { path: '/home', label: 'Home', Icon: House },
    { path: '/stock', label: 'Stock', Icon: Package },
    { path: '/add', label: 'Add', Icon: Plus, primary: true },
    { path: '/deals', label: 'Deals', Icon: Tag },
    { path: '/alerts', label: 'Alerts', Icon: Bell, badge: unread },
  ]
  return (
    <nav className="bottom-nav" aria-label="Main">
      {tabs.map(({ path, label, Icon, primary, badge }) => {
        const active = route.startsWith(path)
        if (primary)
          return (
            <button key={path} className="nav-add" onClick={() => go(path)} aria-label="Add stock">
              <Icon size={22} strokeWidth={1.8} />
            </button>
          )
        return (
          <button key={path} className={`nav-tab${active ? ' active' : ''}`} onClick={() => go(path)} aria-current={active ? 'page' : undefined}>
            <span className="nav-icon">
              <Icon {...ICON} size={20} />
              {badge > 0 && <span className="nav-badge num">{badge > 9 ? '9+' : badge}</span>}
            </span>
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export function Toast() {
  const { toast } = useStore()
  if (!toast) return null
  return (
    <div className="toast" role="status" key={toast.id}>
      {toast.msg}
    </div>
  )
}
