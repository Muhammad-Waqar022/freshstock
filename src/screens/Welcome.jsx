import { useState } from 'react'
import { useStore } from '../store'
import { go } from '../components/ui'
import { Logo } from '../components/Logo'

export default function Welcome() {
  const { state, dispatch } = useStore()
  const [name, setName] = useState(state.shop.name)
  const [owner, setOwner] = useState('')
  const [city, setCity] = useState(state.shop.city)

  const submit = (e) => {
    e.preventDefault()
    dispatch({ type: 'onboard', shop: { name: name.trim() || 'My Shop', owner: owner.trim(), city: city.trim() } })
    go('/home')
  }

  return (
    <div className="welcome">
      <div className="welcome-top">
        <Logo />
        <h1 className="welcome-title">Sell it before it expires</h1>
        <p className="welcome-lead">
          FreshStock tracks the expiry date of every product on your shelves, tells you what to discount, return or pull each morning,
          and shows how much money that saved.
        </p>
        <div className="welcome-shelf" aria-hidden="true">
          <div className="shelf-tag"><span>Dahi 400g</span><span className="stamp stamp-warn">3 days</span></div>
          <div className="shelf-tag"><span>Milk 1L</span><span className="stamp stamp-danger">Tomorrow</span></div>
          <div className="shelf-tag"><span>Ketchup</span><span className="stamp stamp-ok">45 days</span></div>
        </div>
      </div>

      <form className="welcome-form card" onSubmit={submit}>
        <label className="field">
          <span className="field-label">Shop name</span>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <div className="field-row">
          <label className="field">
            <span className="field-label">Your name</span>
            <input className="input" value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Optional" />
          </label>
          <label className="field">
            <span className="field-label">City</span>
            <input className="input" value={city} onChange={(e) => setCity(e.target.value)} />
          </label>
        </div>
        <button className="btn btn-primary btn-block" type="submit">Open my shop</button>
        <p className="hint">Starts with 22 sample products so you can try every feature</p>
      </form>
    </div>
  )
}
