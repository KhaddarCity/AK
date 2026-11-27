import { useState } from 'react'
import { useData, topCategories, productsInCategory, dataStore } from '../store.js'
import { img } from '../seed.js'
import { BRAND } from '../brand.js'
import ProductCard from '../components/ProductCard.jsx'
import * as Icon from '../components/Icons.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <CategoryCircles />
      <BestSellers />
      <Collections />
      <WhyUs />
      <ShopByCategory />
      <Story />
      <FabricQuality />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Newsletter />
    </>
  )
}

const Eyebrow = ({ children, light }) => <div className={'eyebrow' + (light ? ' light' : '')}><span className="dot" />{children}</div>

/** Splits a title so its last word can be set in italic script */
function Fancy({ text }) {
  const t = String(text || '').trim()
  const i = t.lastIndexOf(' ')
  if (i < 0) return t
  return <>{t.slice(0, i)} <em>{t.slice(i + 1)}</em></>
}

function RoundBadge() {
  const words = 'HANDWOVEN · PURE KHADDAR · KAMALIA · '
  return (
    <div className="round-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs><path id="ak-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <text><textPath href="#ak-circle">{words}{words}</textPath></text>
      </svg>
      <span>{BRAND}</span>
    </div>
  )
}

function Hero() {
  const { settings: s } = useData()
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="pill"><Icon.Loom size={15} /> {s.heroEyebrow}</span>
          <h1 className="hero-title"><Fancy text={s.heroTitle} /></h1>
          <p className="hero-sub">{s.heroSubtitle}</p>
          <div className="hero-ctas">
            <a href="#shop" className="btn btn-maroon">Shop the collection <Icon.Arrow size={16} /></a>
            <a href="#collections" className="btn btn-outline">Browse categories</a>
          </div>
          <ul className="hero-stats">
            <li><strong>100%</strong><span>Pure khaddar</span></li>
            <li><strong>48–72h</strong><span>Delivery</span></li>
            <li><strong>7 days</strong><span>Easy returns</span></li>
          </ul>
        </div>
        <div className="hero-art">
          <div className="hero-arch"><img src={img(s.heroImage)} alt="Handloom khaddar on a wooden loom" /></div>
          <div className="hero-mini"><img src={img('asset:womanPortrait')} alt="" /></div>
          <RoundBadge />
          <div className="hero-note">
            <Icon.Star size={14} filled /> <span><strong>4.9</strong> loved by customers</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const d = useData()
  const names = topCategories(d).map((c) => c.name)
  const list = names.length ? names : ['Pure Khaddar']
  const row = [...list, 'Handwoven in Kamalia', ...list, 'Handwoven in Kamalia']
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee">
        <div className="marquee-track">
          {[...row, ...row].map((n, i) => <span key={i}>{n}<i>✦</i></span>)}
        </div>
      </div>
    </div>
  )
}

function CategoryCircles() {
  const d = useData()
  const cats = d.categories.filter((c) => c.showInMenu !== false && c.image).sort((a, b) => (a.parentId ? 1 : 0) - (b.parentId ? 1 : 0) || (a.order ?? 0) - (b.order ?? 0))
  if (!cats.length) return null
  return (
    <section className="section-sm">
      <div className="wrap">
        <div className="circles reveal">
          {cats.map((c) => (
            <a key={c.id} href={'#c-' + c.slug} className="circle-cat">
              <span className="circle-img"><img src={img(c.image)} alt="" loading="lazy" /></span>
              <span className="circle-name">{c.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function BestSellers() {
  const d = useData()
  let list = d.products.filter((p) => p.bestseller)
  if (list.length < 4) list = [...list, ...d.products.filter((p) => !p.bestseller)].slice(0, 4)
  list = list.slice(0, 8)
  if (!list.length) return null
  return (
    <section className="section" id="bestsellers">
      <div className="wrap">
        <div className="section-head split reveal">
          <div>
            <Eyebrow>Bestsellers</Eyebrow>
            <h2 className="h-xl">Pieces everyone is <em>loving</em></h2>
          </div>
          <a href="#shop" className="link-caps">Shop all <Icon.Arrow size={14} /></a>
        </div>
        <div className="product-grid reveal">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}

function Collections() {
  const d = useData()
  const cats = topCategories(d).filter((c) => c.showInMenu !== false)
  if (!cats.length) return null
  const feature = cats.find((c) => /winter|shaadi|festive/i.test(c.name)) || cats[cats.length - 1]
  const cards = cats.filter((c) => c.id !== feature.id)
  return (
    <section className="section tint" id="collections">
      <div className="wrap">
        <div className="section-head center reveal">
          <Eyebrow>Our collections</Eyebrow>
          <h2 className="h-xl">Something soft for <em>everyone</em></h2>
          <p className="lead">From everyday pret to wedding wear and warm winter shawls, every piece starts on a handloom in Kamalia.</p>
        </div>
        {cards.length > 0 && (
          <div className="arch-grid reveal">
            {cards.map((c, i) => (
              <a key={c.id} href={'#c-' + c.slug} className={'arch-card' + (i % 2 ? ' low' : '')}>
                <div className="arch-img"><img src={img(c.image)} alt="" loading="lazy" /></div>
                <div className="arch-text">
                  {c.eyebrow && <span className="eyebrow-sm">{c.eyebrow}</span>}
                  <h3>{c.name}</h3>
                  <span className="arch-go"><Icon.Arrow size={16} /></span>
                </div>
              </a>
            ))}
          </div>
        )}
        <a href={'#c-' + feature.slug} className="feature reveal">
          <div className="feature-text">
            {feature.eyebrow && <span className="pill light">{feature.eyebrow}</span>}
            <h3 className="h-xl light"><Fancy text={feature.name} /></h3>
            {feature.tagline && <p>{feature.tagline}</p>}
            <span className="btn btn-ivory">Shop {feature.name} <Icon.Arrow size={16} /></span>
          </div>
          <div className="feature-img"><img src={img(feature.image)} alt="" loading="lazy" /></div>
        </a>
      </div>
    </section>
  )
}

function WhyUs() {
  const items = [
    [Icon.Loom, 'Real Kamalia khaddar', 'Bought straight from weaving families in Kamalia. No synthetic yarn mixed in, ever.'],
    [Icon.Shield, 'Checked by hand', 'Every piece is checked for weave, colour and finish before it is packed for you.'],
    [Icon.Truck, 'Fast delivery', 'At your door anywhere in Pakistan, usually in 48 to 72 hours.'],
    [Icon.Return, '7-day easy returns', 'Size or shade not right? Exchange or return within 7 days, no stress.'],
  ]
  return (
    <section className="section">
      <div className="wrap">
        <div className="why-grid reveal">
          {items.map(([Ico, t, body], i) => (
            <div key={t} className={'why-card c' + i}>
              <span className="why-ico"><Ico size={26} /></span>
              <h3>{t}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ShopByCategory() {
  const d = useData()
  const cats = topCategories(d).filter((c) => productsInCategory(d, c.id).length > 0)
  const [active, setActive] = useState(null)
  const current = cats.find((c) => c.id === active) || cats[0]
  if (!current) return null
  const list = productsInCategory(d, current.id).slice(0, 8)
  return (
    <section className="section pt0" id="shop-by-category">
      <div className="wrap">
        <div className="section-head center reveal">
          <Eyebrow>Shop by category</Eyebrow>
          <h2 className="h-xl">Find <em>your</em> khaddar</h2>
        </div>
        <div className="tabs reveal" role="tablist">
          {cats.map((c) => (
            <button key={c.id} role="tab" aria-selected={c.id === current.id} className={'tab' + (c.id === current.id ? ' on' : '')} onClick={() => setActive(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        <div className="center-row">
          <a href={'#c-' + current.slug} className="btn btn-outline">View all {current.name} <Icon.Arrow size={16} /></a>
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section className="story" id="story">
      <div className="wrap story-grid">
        <div className="story-art reveal">
          <div className="story-arch"><img src={img('asset:weaver')} alt="A master weaver working a wooden handloom in Kamalia" loading="lazy" /></div>
          <div className="story-chip"><strong>Since generations</strong><span>Kamalia, Punjab</span></div>
        </div>
        <div className="story-text reveal">
          <Eyebrow light>Our story</Eyebrow>
          <h2 className="h-xl light">Every thread has a <em>story</em></h2>
          <p>In Kamalia, khaddar has been woven by hand for generations, passed from parent to child, loom to loom.</p>
          <p>At {BRAND}, we work directly with these weaving families. You get fabric that breathes, softens with every wash and carries the warmth of the hands that made it.</p>
          <ul className="story-points">
            <li><Icon.Loom size={18} /> Handloom woven</li>
            <li><Icon.Shield size={18} /> No synthetic blends</li>
            <li><Icon.Heart size={18} /> Fair work for weavers</li>
          </ul>
          <a href="#shop" className="btn btn-gold">Shop the craft <Icon.Arrow size={16} /></a>
        </div>
      </div>
    </section>
  )
}

function FabricQuality() {
  const items = [
    ['asset:texCream', 'Breathes easy', 'An open handloom weave that stays cool in summer and cosy on winter evenings.'],
    ['asset:texPink', 'Colours that stay', 'Small-batch dyeing gives rich tones that hold their depth wash after wash.'],
    ['asset:texRed', 'Made to last', 'Dense yarn and hand-finished edges. It only gets softer with time.'],
  ]
  return (
    <section className="section" id="quality">
      <div className="wrap">
        <div className="section-head center reveal">
          <Eyebrow>The fabric</Eyebrow>
          <h2 className="h-xl">Quality you can <em>feel</em></h2>
        </div>
        <div className="quality-grid">
          {items.map(([src, t, body], i) => (
            <div key={t} className="quality-item reveal">
              <div className="quality-img"><img src={img(src)} alt={t + ' fabric close-up'} loading="lazy" /><span className="quality-num">0{i + 1}</span></div>
              <h3 className="h-md">{t}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <div className="pay-strip reveal">
          {[[Icon.Cash, 'Cash on delivery'], [Icon.Bank, 'Bank transfer'], [Icon.Card, 'JazzCash / Easypaisa'], [Icon.Pin, 'All over Pakistan'], [Icon.Track, 'Order tracking']].map(([Ico, t]) => (
            <span key={t}><Ico size={18} />{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const { settings: s } = useData()
  const list = s.testimonials || []
  if (!list.length) return null
  return (
    <section className="section testi-sec">
      <div className="wrap">
        <div className="section-head center reveal">
          <Eyebrow light>Kind words</Eyebrow>
          <h2 className="h-xl light">Loved all over <em>Pakistan</em></h2>
        </div>
        <div className="testi-grid reveal">
          {list.map((t, i) => (
            <figure key={i} className="testi">
              <span className="testi-quote" aria-hidden="true">“</span>
              <div className="stars" aria-label={`${t.rating} out of 5`}>
                {[1, 2, 3, 4, 5].map((n) => <Icon.Star key={n} filled={n <= t.rating} size={16} />)}
              </div>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="avatar">{(t.name || '?')[0]}</span>
                <span><strong>{t.name}</strong><small>{t.city}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
        {s.testimonialsAreSamples && <p className="sample-note">Sample reviews. Replace them with real customer reviews from Admin → Homepage.</p>}
      </div>
    </section>
  )
}

function Gallery() {
  const { settings: s } = useData()
  const pics = ['womanMaroon', 'manKurta', 'dressMaroon', 'texPink', 'winterShawl', 'kurtaCream']
  const ig = s.instagram || '#'
  const ext = ig.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <div className="section-head split reveal">
          <div>
            <Eyebrow>Styled by you</Eyebrow>
            <h2 className="h-xl">#{BRAND}<em>Khaddar</em></h2>
          </div>
          <a href={ig} {...ext} className="btn btn-outline btn-sm"><Icon.Instagram size={16} /> {s.instagramHandle || 'Instagram'}</a>
        </div>
        <div className="gallery-grid reveal">
          {pics.map((k, i) => (
            <a key={k} href={ig} {...ext} className={'gallery-item g' + i}>
              <img src={img('asset:' + k)} alt="" loading="lazy" />
              <span className="gallery-over"><Icon.Instagram size={22} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const { settings: s } = useData()
  const [open, setOpen] = useState(0)
  const faqs = s.faqs || []
  if (!faqs.length) return null
  return (
    <section className="section pt0" id="faq">
      <div className="wrap faq">
        <div className="faq-head reveal">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="h-xl">Good to <em>know</em></h2>
          <p className="muted">Still have a question? Write to us at <span className="selectable">{s.email}</span>
            {s.whatsapp && <> or <a className="link-gold" href={'https://wa.me/' + s.whatsapp} target="_blank" rel="noopener noreferrer">chat on WhatsApp</a></>}.</p>
        </div>
        <div className="faq-list reveal">
          {faqs.map((f, i) => (
            <div key={i} className={'faq-item' + (open === i ? ' open' : '')}>
              <button id={'faq-q-' + i} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span>
                <span className="faq-ico">{open === i ? <Icon.Minus size={16} /> : <Icon.Plus size={16} />}</span>
              </button>
              <div className="faq-a" hidden={open !== i}><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return
    dataStore.set((d) => ({ ...d, subscribers: [...(d.subscribers || []), { email, at: Date.now() }] }))
    setDone(true)
    setEmail('')
  }
  return (
    <section className="news-sec" id="newsletter">
      <div className="wrap">
        <div className="newsletter reveal">
          <div>
            <Eyebrow light>Join the {BRAND} family</Eyebrow>
            <h2 className="h-xl light">New arrivals, <em>first</em></h2>
            <p>Get early access to new collections, restocks and special offers. No spam, promise.</p>
          </div>
          {done ? (
            <p className="news-done">Thank you! You're on the list.</p>
          ) : (
            <form className="news-form" onSubmit={submit}>
              <label htmlFor="news-email" className="sr-only">Email address</label>
              <input id="news-email" type="email" required placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button className="btn btn-gold" type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
