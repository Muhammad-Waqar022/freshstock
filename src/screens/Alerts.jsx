import { useEffect } from 'react'
import { CalendarX2, Clock, Undo2, PackageMinus, MessageSquareText } from 'lucide-react'
import { useStore } from '../store'
import { buildAlerts } from '../data'
import { TopBar, Empty, go, ICON } from '../components/ui'

const KIND = {
  expired: { Icon: CalendarX2, tone: 'danger' },
  urgent: { Icon: Clock, tone: 'danger' },
  near: { Icon: Clock, tone: 'warn' },
  return: { Icon: Undo2, tone: 'accent' },
  low: { Icon: PackageMinus, tone: 'muted' },
}

export default function Alerts() {
  const { state, dispatch } = useStore()
  const alerts = buildAlerts(state.items, state.settings)
  const unreadIds = alerts.filter((a) => !state.readAlerts.includes(a.id)).map((a) => a.id)

  // Opening the screen marks alerts as seen, but keep the dots visible for this visit
  useEffect(() => {
    if (unreadIds.length) {
      const t = setTimeout(() => dispatch({ type: 'readAlerts', ids: unreadIds }), 1500)
      return () => clearTimeout(t)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <TopBar sub={`${alerts.length} active`} title="Alerts" />
      <div className="screen-body">
        <div className="note">
          <MessageSquareText {...ICON} size={16} />
          <span>
            {state.plan === 'free'
              ? 'A daily summary on WhatsApp at 8:00 AM comes with the Dukaan plan'
              : `Daily summary goes to WhatsApp at ${state.settings.summaryTime}`}
          </span>
        </div>
        {alerts.length ? (
          <div className="list card">
            {alerts.map((a) => {
              const { Icon, tone } = KIND[a.kind]
              const unread = unreadIds.includes(a.id)
              return (
                <button key={a.id} className="alert-row" onClick={() => go(`/item/${a.itemId}`)}>
                  <span className={`alert-icon tone-${tone}`}><Icon {...ICON} size={16} /></span>
                  <span className="alert-text">
                    <span className="row-title">{a.title}</span>
                    <span className="row-meta">{a.body}</span>
                  </span>
                  {unread && <span className="unread-dot" aria-label="New" />}
                </button>
              )
            })}
          </div>
        ) : (
          <Empty title="All clear" body="Nothing is expiring soon and stock levels are fine" />
        )}
      </div>
    </>
  )
}
