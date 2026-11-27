import { useData, topCategories } from '../store.js'
import * as Icon from './Icons.jsx'
import Logo from './Logo.jsx'
import { BRAND } from '../brand.js'

const ext = (url) => (url && /^https?:/.test(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})

export default function Footer() {
  const d = useData()
  const s = d.settings
  const socials = [
    ['instagram', Icon.Instagram, 'Instagram'],
    ['facebook', Icon.Facebook, 'Facebook'],
    ['tiktok', Icon.Tiktok, 'TikTok'],
    ['youtube', Icon.Youtube, 'YouTube'],
  ].filter(([k]) => s[k])
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-giant" aria-hidden="true">{BRAND}</div>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a href="#home" className="wordmark light"><Logo /></a>
          <p>Soft, honest Kamalia khaddar for women and men. Handwoven with love, delivered all over Pakistan.</p>
          <div className="socials">
            {socials.map(([k, Ico, label]) => (
              <a key={k} href={s[k]} aria-label={label} className="social" {...ext(s[k])}><Ico size={18} /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="footer-h">Shop</h4>
          <ul className="footer-links">
            {topCategories(d).map((c) => <li key={c.id}><a href={'#c-' + c.slug}>{c.name}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="footer-h">Support</h4>
          <ul className="footer-links">
            {(s.footerSupport || []).map((l, i) => <li key={i}><a href={l.url || '#'} {...ext(l.url)}>{l.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="footer-h">Get in touch</h4>
          <ul className="footer-contact">
            {s.email && <li><Icon.Mail size={16} /><span className="selectable">{s.email}</span></li>}
            {s.phone && <li><Icon.Phone size={16} /><span className="selectable">{s.phone}</span></li>}
            {s.whatsapp && (
              <li><Icon.Whatsapp size={16} /><a href={'https://wa.me/' + s.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
            )}
            {s.address && <li><Icon.Pin size={16} /><span>{s.address}</span></li>}
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} {BRAND}. All rights reserved.</span>
        <span className="pay-row" aria-label="Payment methods">
          {['Visa', 'Mastercard', 'JazzCash', 'Easypaisa', 'COD'].map((m) => <span key={m}>{m}</span>)}
        </span>
        <span className="legal">
          {(s.footerLegal || []).map((l, i) => <a key={i} href={l.url || '#'} {...ext(l.url)}>{l.label}</a>)}
        </span>
      </div>
    </footer>
  )
}
