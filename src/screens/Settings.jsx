import { ChevronRight, Minus, Plus } from 'lucide-react'
import { useStore } from '../store'
import { TopBar, back, go, ICON } from '../components/ui'
import { PLANS } from './Plans'

function Stepper({ value, min, max, onChange, suffix }) {
  return (
    <div className="stepper">
      <button className="icon-btn" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease"><Minus {...ICON} size={16} /></button>
      <span className="num">{value}{suffix}</span>
      <button className="icon-btn" onClick={() => onChange(Math.min(max, value + 1))} aria-label="Increase"><Plus {...ICON} size={16} /></button>
    </div>
  )
}

export default function Settings() {
  const { state, dispatch, notify } = useStore()
  const { settings, shop } = state
  const plan = PLANS.find((p) => p.id === state.plan)
  const set = (s) => dispatch({ type: 'settings', settings: s })

  return (
    <>
      <TopBar sub={shop.city} title={shop.name} onBack={() => back('/home')} />
      <div className="screen-body">
        <button className="card plan-link" onClick={() => go('/plans')}>
          <div>
            <div className="card-label">Plan</div>
            <div className="plan-link-name">{plan.name}</div>
          </div>
          <ChevronRight {...ICON} className="muted-icon" />
        </button>

        <section>
          <h2 className="section-title">Alerts</h2>
          <div className="card list">
            <div className="setting">
              <div>
                <div className="row-title">Urgent window</div>
                <div className="row-meta">Items show red and get a deeper discount</div>
              </div>
              <Stepper value={settings.urgentDays} min={1} max={settings.nearDays - 1} suffix=" d" onChange={(v) => set({ urgentDays: v })} />
            </div>
            <div className="setting">
              <div>
                <div className="row-title">Near-expiry window</div>
                <div className="row-meta">Counted as stock at risk on Home</div>
              </div>
              <Stepper value={settings.nearDays} min={settings.urgentDays + 1} max={30} suffix=" d" onChange={(v) => set({ nearDays: v })} />
            </div>
            <label className="setting">
              <div>
                <div className="row-title">Daily WhatsApp summary</div>
                <div className="row-meta">What to pull, discount and return today</div>
              </div>
              <input type="checkbox" className="switch" checked={settings.whatsappSummary} onChange={(e) => set({ whatsappSummary: e.target.checked })} />
            </label>
            <label className="setting">
              <div>
                <div className="row-title">Summary time</div>
              </div>
              <input type="time" className="input input-time num" value={settings.summaryTime} onChange={(e) => set({ summaryTime: e.target.value })} />
            </label>
          </div>
        </section>

        <section>
          <h2 className="section-title">Language</h2>
          <div className="segmented">
            <button className="active" aria-pressed="true">English</button>
            <button onClick={() => notify('Urdu interface is on the roadmap')} lang="ur">اردو</button>
          </div>
        </section>

        <section>
          <h2 className="section-title">Demo</h2>
          <button className="btn btn-secondary btn-block" onClick={() => { dispatch({ type: 'reset' }); notify('Demo stock restored'); go('/home') }}>
            Reset sample stock
          </button>
        </section>
      </div>
    </>
  )
}
