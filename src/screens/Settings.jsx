import { ChevronRight, Minus, Plus } from 'lucide-react'
import { useStore } from '../store'
import { t } from '../i18n'
import { TopBar, LangSwitch, back, go, ICON } from '../components/ui'
import { planName } from './Plans'

function Stepper({ value, min, max, onChange }) {
  return (
    <div className="stepper">
      <button className="icon-btn" onClick={() => onChange(Math.max(min, value - 1))} aria-label={t('set.decrease')}><Minus {...ICON} size={16} /></button>
      <span className="num">{t('set.days', { n: value })}</span>
      <button className="icon-btn" onClick={() => onChange(Math.min(max, value + 1))} aria-label={t('set.increase')}><Plus {...ICON} size={16} /></button>
    </div>
  )
}

export default function Settings() {
  const { state, dispatch, notify } = useStore()
  const { settings, shop } = state
  const set = (s) => dispatch({ type: 'settings', settings: s })

  return (
    <>
      <TopBar sub={<bdi>{shop.city}</bdi>} title={<bdi>{shop.name}</bdi>} onBack={() => back('/home')} />
      <div className="screen-body">
        <section>
          <h2 className="section-title">{t('lang')}</h2>
          <LangSwitch />
        </section>

        <button className="card plan-link" onClick={() => go('/plans')}>
          <div>
            <div className="card-label">{t('set.plan')}</div>
            <div className="plan-link-name">{planName(state.plan)}</div>
          </div>
          <ChevronRight {...ICON} className="muted-icon icon-dir" />
        </button>

        <section>
          <h2 className="section-title">{t('set.alerts')}</h2>
          <div className="card list">
            <div className="setting">
              <div>
                <div className="row-title">{t('set.urgent')}</div>
                <div className="row-meta">{t('set.urgentSub')}</div>
              </div>
              <Stepper value={settings.urgentDays} min={1} max={settings.nearDays - 1} onChange={(v) => set({ urgentDays: v })} />
            </div>
            <div className="setting">
              <div>
                <div className="row-title">{t('set.near')}</div>
                <div className="row-meta">{t('set.nearSub')}</div>
              </div>
              <Stepper value={settings.nearDays} min={settings.urgentDays + 1} max={30} onChange={(v) => set({ nearDays: v })} />
            </div>
            <label className="setting">
              <div>
                <div className="row-title">{t('set.wa')}</div>
                <div className="row-meta">{t('set.waSub')}</div>
              </div>
              <input type="checkbox" className="switch" checked={settings.whatsappSummary} onChange={(e) => set({ whatsappSummary: e.target.checked })} />
            </label>
            <label className="setting">
              <div>
                <div className="row-title">{t('set.time')}</div>
              </div>
              <input type="time" className="input input-time num" value={settings.summaryTime} onChange={(e) => set({ summaryTime: e.target.value })} />
            </label>
          </div>
        </section>

        <section>
          <h2 className="section-title">{t('set.demo')}</h2>
          <button className="btn btn-secondary btn-block" onClick={() => { dispatch({ type: 'reset' }); notify(t('toast.reset')); go('/home') }}>
            {t('set.reset')}
          </button>
        </section>
      </div>
    </>
  )
}
