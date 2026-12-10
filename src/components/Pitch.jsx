import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Logo } from './Logo'

// Shown beside the phone on laptops and projectors, so evaluators get the pitch and the live app together
export default function Pitch() {
  const [qr, setQr] = useState('')
  const url = window.location.href.split('#')[0]
  const local = /localhost|127\.0\.0\.1/.test(url)

  useEffect(() => {
    QRCode.toDataURL(url, { margin: 1, width: 280, color: { dark: '#1c1b19', light: '#ffffff' } }).then(setQr).catch(() => {})
  }, [url])

  return (
    <aside className="pitch" aria-label="About FreshStock">
      <Logo size="lg" />
      <h1 className="pitch-title">Sell it before it expires</h1>
      <p className="pitch-lead">
        Small grocery shops lose money every week on milk, bread and snacks that expire on the shelf because nobody is tracking the dates.
        FreshStock tracks every batch, warns the shopkeeper in time and tells them exactly what to discount, return or pull.
      </p>

      <dl className="pitch-grid">
        <div>
          <dt>Problem</dt>
          <dd>Expiry dates live on the packs, not in a system. Stock is found after it has expired.</dd>
        </div>
        <div>
          <dt>Solution</dt>
          <dd>Record expiry on delivery, get alerts before it is too late, mark down near-expiry stock, return it while the supplier still accepts it.</dd>
        </div>
        <div>
          <dt>Customers</dt>
          <dd>Kiryana and general stores, bakeries, marts and pharmacies.</dd>
        </div>
        <div>
          <dt>Revenue</dt>
          <dd>Monthly subscription: Starter free, Dukaan Rs 1,499, Superstore Rs 4,999.</dd>
        </div>
      </dl>

      <div className="pitch-qr">
        {qr && <img src={qr} alt="QR code that opens this prototype" width="112" height="112" />}
        <div>
          <div className="pitch-qr-title">Open it on your phone</div>
          <div className="pitch-qr-sub">{local ? 'Deploy first, then this code opens the live link' : 'Scan, then add to home screen to use it like an app'}</div>
        </div>
      </div>
    </aside>
  )
}
