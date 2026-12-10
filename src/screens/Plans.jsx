import { useState } from 'react'
import { Check } from 'lucide-react'
import { useStore } from '../store'
import { rs } from '../data'
import { TopBar, back, ICON } from '../components/ui'

export const PLANS = [
  {
    id: 'free', name: 'Starter', monthly: 0,
    for: 'For trying it out',
    features: ['Up to 50 products', 'Expiry alerts in the app', 'Barcode scanning'],
  },
  {
    id: 'dukaan', name: 'Dukaan', monthly: 1499,
    for: 'For a single kiryana or general store',
    features: ['Unlimited products', 'Discount suggestions', 'Daily WhatsApp summary', 'Share deals with customers', 'Supplier return reminders'],
  },
  {
    id: 'superstore', name: 'Superstore', monthly: 4999,
    for: 'For marts and small chains',
    features: ['Everything in Dukaan', 'Up to 3 branches', '5 staff logins', 'Monthly waste report as PDF', 'Priority phone support'],
  },
]

export default function Plans() {
  const { state, dispatch, notify } = useStore()
  const [yearly, setYearly] = useState(false)

  const price = (p) => (yearly ? p.monthly * 10 : p.monthly)

  return (
    <>
      <TopBar sub="Subscription" title="Plans" onBack={() => back('/settings')} />
      <div className="screen-body">
        <div className="segmented" role="tablist" aria-label="Billing period">
          <button role="tab" aria-selected={!yearly} className={!yearly ? 'active' : ''} onClick={() => setYearly(false)}>Monthly</button>
          <button role="tab" aria-selected={yearly} className={yearly ? 'active' : ''} onClick={() => setYearly(true)}>Yearly, 2 months free</button>
        </div>

        {PLANS.map((p) => {
          const current = state.plan === p.id
          return (
            <section key={p.id} className={`card plan${p.id === 'dukaan' ? ' plan-main' : ''}`}>
              <div className="plan-head">
                <div>
                  <div className="plan-name">{p.name}</div>
                  <div className="plan-for">{p.for}</div>
                </div>
                <div className="plan-price">
                  <span className="num">{p.monthly ? rs(price(p)) : 'Free'}</span>
                  {p.monthly > 0 && <span className="plan-per">/{yearly ? 'year' : 'month'}</span>}
                </div>
              </div>
              <ul className="plan-features">
                {p.features.map((f) => (
                  <li key={f}><Check {...ICON} size={16} />{f}</li>
                ))}
              </ul>
              <button
                className={`btn btn-block ${current ? 'btn-ghost' : p.id === 'dukaan' ? 'btn-primary' : 'btn-secondary'}`}
                disabled={current}
                onClick={() => { dispatch({ type: 'plan', plan: p.id }); notify(`Switched to ${p.name}. Prototype only, no payment taken.`) }}
              >
                {current ? 'Current plan' : p.monthly ? `Choose ${p.name}` : 'Switch to Starter'}
              </button>
            </section>
          )
        })}
        <p className="hint">Pay with JazzCash, Easypaisa or bank card. Prices are proposals for this prototype.</p>
      </div>
    </>
  )
}
