import { createContext, useContext, useEffect, useReducer, useState, useCallback } from 'react'
import { seedItems, seedHistory, toISODate, startOfToday } from './data'

const KEY = 'freshstock-demo-v1'

function initial() {
  return {
    onboarded: false,
    shop: { name: 'Madina General Store', owner: '', city: 'Lahore' },
    plan: 'free',
    items: seedItems(),
    history: seedHistory(),
    events: [],
    readAlerts: [],
    settings: { urgentDays: 3, nearDays: 7, summaryTime: '08:00', whatsappSummary: true, lang: 'en' },
  }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      return { ...initial(), ...saved, settings: { ...initial().settings, ...saved.settings } }
    }
  } catch {}
  return initial()
}

const today = () => toISODate(startOfToday())

function logEvent(state, type, it, qty, value) {
  return [{ id: Date.now() + Math.random(), type, itemId: it.id, name: it.name, category: it.category, qty, value, date: today() }, ...state.events]
}

function reducer(state, a) {
  switch (a.type) {
    case 'onboard':
      return { ...state, onboarded: true, shop: { ...state.shop, ...a.shop } }
    case 'add':
      return { ...state, items: [{ ...a.item, id: 'p' + Date.now(), discount: 0, addedOn: today() }, ...state.items] }
    case 'discount': {
      const items = state.items.map((it) => (it.id === a.id ? { ...it, discount: a.pct, salePrice: a.price } : it))
      return { ...state, items }
    }
    case 'sell': {
      const it = state.items.find((x) => x.id === a.id)
      const unit = it.discount ? it.salePrice : it.price
      const items = state.items.map((x) => (x.id === a.id ? { ...x, qty: Math.max(0, x.qty - a.qty) } : x))
      return { ...state, items, events: logEvent(state, it.discount ? 'recovered' : 'sold', it, a.qty, unit * a.qty) }
    }
    case 'return': {
      const it = state.items.find((x) => x.id === a.id)
      const items = state.items.map((x) => (x.id === a.id ? { ...x, qty: 0 } : x))
      return { ...state, items, events: logEvent(state, 'returned', it, it.qty, it.cost * it.qty) }
    }
    case 'writeoff': {
      const it = state.items.find((x) => x.id === a.id)
      const items = state.items.map((x) => (x.id === a.id ? { ...x, qty: 0 } : x))
      return { ...state, items, events: logEvent(state, 'wasted', it, it.qty, it.cost * it.qty) }
    }
    case 'readAlerts':
      return { ...state, readAlerts: Array.from(new Set([...state.readAlerts, ...a.ids])) }
    case 'plan':
      return { ...state, plan: a.plan }
    case 'settings':
      return { ...state, settings: { ...state.settings, ...a.settings } }
    case 'shop':
      return { ...state, shop: { ...state.shop, ...a.shop } }
    case 'reset':
      return { ...initial(), onboarded: true, shop: state.shop, settings: { ...initial().settings, lang: state.settings.lang } }
    default:
      return state
  }
}

const Ctx = createContext(null)

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  const notify = useCallback((msg) => {
    setToast({ msg, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  return <Ctx.Provider value={{ state, dispatch, notify, toast }}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)
