'use client'
// TEMPORARY OFFER, remove after 31.12.2026
// Full banner at the top, then a compact strip that stays on screen while scrolling (CSS only).
// To remove: delete this file, public/images/offer/ and the two OfferBanner lines in app/[locale]/page.tsx.
import { useEffect, useRef } from 'react'
import { SITE, type Locale } from '@/lib/site'

// 2027-01-01 00:00 Europe/Belgrade = 2026-12-31T23:00:00Z
const OFFER_ENDS_AT = Date.UTC(2026, 11, 31, 23, 0, 0)

// "sg" and "vl" contain <b>, so they are rendered as HTML. All texts are fixed, written here.
const COPY: Record<Locale, Record<'h1' | 'h2' | 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2' | 'sg' | 'off' | 'tot' | 'vl' | 'call' | 'strip' | 'stripShort' | 'stripBtn', string>> = {
  sq: { h1: 'Hapeni biznesin me', h2: 'gjysmë çmimi', a1: 'Hapja e biznesit', a2: 'Dokumente, aplikim dhe tërheqja e certifikatës', b1: 'Aktivizimi', b2: 'EDI, llogaritë tatimore, tatimi real dhe TVSH (sipas nevojës)', c1: 'Muaji i parë i deklarimit', c2: 'I përfshirë, nëse është me zero', sg: 'Nga ju duhen vetëm <b>nënshkrimet</b>.', off: 'zbritje', tot: 'TOTALI', vl: '<b>OFERTA VAZHDON</b> edhe pak kohë, deri më 31.12.2026', call: 'Na telefononi: 049 140 450', strip: "Hapja e biznesit: 100 € në vend të 200 €, deri më 31.12.2026", stripShort: "100 € në vend të 200 €, deri më 31.12", stripBtn: 'Telefono' },
  en: { h1: 'Open your business at', h2: 'half price', a1: 'Business opening', a2: 'Documents, application and collection of the certificate', b1: 'Activation', b2: 'EDI, tax accounts, real tax and VAT (as needed)', c1: 'First month of filing', c2: 'Included, if it is a zero return', sg: 'All we need from you is your <b>signatures</b>.', off: 'off', tot: 'TOTAL', vl: '<b>OFFER STILL ON</b> for a little longer, until 31.12.2026', call: 'Call us: 049 140 450', strip: "Business opening: 100 € instead of 200 €, until 31.12.2026", stripShort: "100 € instead of 200 €, until 31.12", stripBtn: 'Call' },
  de: { h1: 'Unternehmen gründen zum', h2: 'halben Preis', a1: 'Unternehmensgründung', a2: 'Unterlagen, Antrag und Abholung der Bescheinigung', b1: 'Aktivierung', b2: 'EDI, Steuerkonten, Realsteuer und MwSt. (bei Bedarf)', c1: 'Erster Monat der Meldung', c2: 'Inklusive, wenn es eine Nullmeldung ist', sg: 'Von Ihnen brauchen wir nur die <b>Unterschriften</b>.', off: 'Rabatt', tot: 'GESAMT', vl: '<b>ANGEBOT GILT</b> noch kurze Zeit, bis 31.12.2026', call: 'Rufen Sie uns an: 049 140 450', strip: "Unternehmensgründung: 100 € statt 200 €, bis 31.12.2026", stripShort: "100 € statt 200 €, bis 31.12", stripBtn: 'Anrufen' },
  tr: { h1: 'İşletmenizi', h2: 'yarı fiyatına açın', a1: 'İşletme açılışı', a2: 'Belgeler, başvuru ve sertifikanın teslim alınması', b1: 'Aktivasyon', b2: 'EDI, vergi hesapları, gerçek vergi ve KDV (gerekirse)', c1: 'İlk ay beyanı', c2: 'Sıfır beyan ise dahildir', sg: 'Sizden sadece <b>imzalarınız</b> gerekir.', off: 'indirim', tot: 'TOPLAM', vl: "<b>TEKLİF GEÇERLİ</b>, kısa bir süre daha, 31.12.2026'ya kadar", call: 'Bizi arayın: 049 140 450', strip: "İşletme açılışı: 200 € yerine 100 €, 31.12.2026'ya kadar", stripShort: "200 € yerine 100 €, 31.12'ye kadar", stripBtn: 'Ara' },
}

const CSS = `
/* Page offsets while the offer runs: the header sticks below the strip. */
#home{--zz-strip-h:48px}
#home>header{top:var(--zz-strip-h)}
#home [id]{scroll-margin-top:calc(88px + var(--zz-strip-h))}

/* The strip waits behind the bottom edge of the banner and stays when the banner scrolls away. */
.zz-strip{position:sticky;top:0;z-index:30;height:var(--zz-strip-h);margin-top:calc(-1 * var(--zz-strip-h));
  display:flex;align-items:center;justify-content:center;gap:16px;padding:0 16px;
  background:#185b9e;color:#fff;font-family:var(--font-poppins),system-ui,sans-serif;font-size:14.5px;font-weight:600}
.zz-strip span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zz-strip .zz-short{display:none}
.zz-strip a{flex:none;background:#fff;color:#185b9e;font-weight:700;font-size:13.5px;line-height:1.2;
  padding:7px 18px;border-radius:999px;text-decoration:none;white-space:nowrap}
.zz-strip a:focus-visible{outline-color:#fff}

.zz-offer.long .hd strong{font-size:38px}
.zz-offer{--blue:#185b9e;--navy:#050032;--sky:#31aeff;
  position:relative;z-index:31;width:100%;overflow:hidden;background:var(--blue) url(/images/offer/pat-wide.jpg) center/cover;
  font-family:var(--font-poppins),system-ui,sans-serif;line-height:normal;color:#fff;box-sizing:border-box}
.zz-offer *{box-sizing:border-box;margin:0;padding:0}
.zz-offer .in{max-width:1200px;margin:0 auto;padding:20px 24px 22px;display:grid;
  grid-template-columns:30% 1fr 25%;gap:24px;align-items:center}
.zz-offer .hd{position:relative}
.zz-offer .hd small{display:block;font-size:24px;font-weight:700;line-height:1.15}
.zz-offer .hd strong{display:block;font-size:48px;font-weight:700;line-height:1.05;letter-spacing:-1.2px;margin-top:2px;transform:rotate(-2deg);transform-origin:left center}
.zz-offer .hd svg{position:absolute;right:-18px;bottom:-60px;width:46px;height:66px}
.zz-offer .card{background:#fff;color:var(--navy);padding:16px 22px 30px;transform:rotate(-.8deg);
  filter:drop-shadow(0 12px 16px rgba(5,0,50,.28));
  -webkit-mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/20px 100%;
  mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/20px 100%}
.zz-offer .card img{display:block;width:150px;margin:0 auto 6px}
.zz-offer .it{display:flex;gap:10px;align-items:flex-start;padding:5px 0;border-top:2px dashed #c3ccdc}
.zz-offer .it svg{flex:0 0 20px;width:20px;height:18px;margin-top:4px}
.zz-offer .it b{display:block;font-size:15.5px;line-height:1.2;color:var(--blue);font-weight:700}
.zz-offer .it span{display:block;font-size:12.5px;line-height:1.3;color:#3f4566;margin-top:1px}
.zz-offer .sg{border-top:2px dashed #c3ccdc;padding-top:6px;font-size:13.5px;font-weight:500}
.zz-offer .sg b{color:var(--blue)}
.zz-offer .pr{text-align:center;position:relative;padding-top:14px}
.zz-offer .stk{position:absolute;left:-14px;top:-20px;width:68px;height:68px;border-radius:50%;background:var(--navy);
  display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(10deg);font-weight:700;line-height:1}
.zz-offer .stk b{font-size:21px}.zz-offer .stk i{font-style:normal;font-size:10.5px;font-weight:500;margin-top:2px}
.zz-offer .tot{margin-left:34px;font-size:12px;font-weight:700;letter-spacing:2px;opacity:.9}
.zz-offer .old{position:relative;display:inline-block;font-size:18px;font-weight:500;color:#cfe3f6;margin-left:8px}
.zz-offer .old:after{content:"";position:absolute;left:-6%;right:-6%;top:52%;border-top:3px solid #fff;transform:rotate(-6deg)}
.zz-offer .n{font-size:70px;font-weight:700;line-height:1;letter-spacing:-2px;margin:2px 0 4px;white-space:nowrap}
.zz-offer .vl{font-size:12px;line-height:1.35;color:#d7ebfb;margin-bottom:8px}
.zz-offer .vl b{color:#fff}
.zz-offer .btn{display:inline-block;background:#fff;color:var(--blue);font-weight:700;font-size:14.5px;
  padding:9px 18px;border-radius:999px;text-decoration:none;white-space:nowrap}
.zz-offer .mail{display:block;margin-top:6px;font-size:12px;color:#d7ebfb;text-decoration:none}

/* Smaller laptops: the headline scales down so it stays on one line. */
@media (min-width:981px){
  .zz-offer .hd small{font-size:min(24px,1.85vw)}
  .zz-offer .hd strong{font-size:min(48px,3.4vw)}
  .zz-offer.long .hd strong{font-size:min(38px,2.9vw)}
}

/* Narrow desktop: more room for the card and the price, so nothing wraps badly. */
@media (min-width:981px) and (max-width:1150px){
  .zz-offer .in{grid-template-columns:26% 1fr 27%;gap:20px;padding-left:20px;padding-right:20px}
  .zz-offer .hd small{font-size:min(24px,1.75vw)}
  .zz-offer .hd strong{font-size:3.2vw}
  .zz-offer.long .hd strong{font-size:2.8vw}
  .zz-offer .card{padding-left:18px;padding-right:18px}
  .zz-offer .it span{font-size:12px}
  .zz-offer .btn{font-size:13.5px;padding:9px 13px}
}

@media (max-width:980px){
  .zz-offer .in{grid-template-columns:1fr;gap:12px;padding:16px 16px 20px;max-width:500px}
  .zz-offer .hd{text-align:center}
  .zz-offer .hd small{font-size:20px}
  .zz-offer .hd strong{font-size:min(42px,10vw);transform:none}
  .zz-offer.long .hd strong{font-size:min(36px,8.6vw)}
  .zz-offer .hd svg{display:none}
  .zz-offer .card{padding:12px 16px 24px}
  .zz-offer .card img{width:136px;margin-bottom:4px}
  .zz-offer .it{padding:4px 0}
  .zz-offer .it b{font-size:14.5px}
  .zz-offer .it span{font-size:12px}
  .zz-offer .sg{font-size:13px}
  .zz-offer .tot{margin-left:0}
  .zz-offer .stk{left:auto;right:0;top:-6px;width:64px;height:64px}
  .zz-offer .pr{padding-top:0}
  .zz-offer .n{font-size:60px}
}

@media (max-width:767px){
  #home{--zz-strip-h:56px}
  .zz-strip{justify-content:space-between;gap:10px;padding:0 12px;font-size:12px}
  .zz-strip a{font-size:13px;padding:8px 14px}
  .zz-strip .zz-full{display:none}
  .zz-strip .zz-short{display:inline}
}
@media (max-width:359px){
  .zz-strip{gap:8px;padding:0 8px;font-size:11px}
  .zz-strip a{padding:8px 11px}
}
`

const Check = () => (
  <svg viewBox="0 0 26 24" width="22" height="20" aria-hidden="true"><path d="M3 13 C6 15 8 18 10 21 C13 13 18 7 23 3" fill="none" stroke="#185b9e" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

// "now" is the server time of the request, so the server and the browser always agree.
export function OfferBanner({ locale, now }: { locale: Locale; now: number }) {
  const bannerRef = useRef<HTMLElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)

  // While the banner still covers the strip, "inert" keeps its button away from Tab and screen readers.
  useEffect(() => {
    const banner = bannerRef.current
    const strip = stripRef.current
    if (!banner || !strip) return
    const update = () => strip.toggleAttribute('inert', banner.getBoundingClientRect().bottom >= strip.offsetHeight)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  if (now >= OFFER_ENDS_AT) return null
  const t = COPY[locale]
  const long = locale === 'de' || locale === 'tr'
  // The section and the strip must stay direct children of <main>, or the strip cannot stick.
  return (
    <>
    <section ref={bannerRef} className={long ? 'zz-offer long' : 'zz-offer'}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="in">
        <div className="hd">
          <small>{t.h1}</small>
          <strong>{t.h2}</strong>
          <svg viewBox="0 0 120 180" aria-hidden="true"><path d="M14 14 C70 8 104 60 100 128 M76 108 L100 142 L124 106" fill="none" stroke="#31aeff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div className="card">
          <img src="/images/offer/logo.png" alt={SITE.name} width={170} height={38} />
          <div className="it"><Check /><div><b>{t.a1}</b><span>{t.a2}</span></div></div>
          <div className="it"><Check /><div><b>{t.b1}</b><span>{t.b2}</span></div></div>
          <div className="it"><Check /><div><b>{t.c1}</b><span>{t.c2}</span></div></div>
          <div className="sg" dangerouslySetInnerHTML={{ __html: t.sg }} />
        </div>
        <div className="pr">
          <div className="stk"><b>50%</b><i>{t.off}</i></div>
          <div className="tot"><span>{t.tot}</span><span className="old">200 €</span></div>
          <div className="n">100 €</div>
          <div className="vl" dangerouslySetInnerHTML={{ __html: t.vl }} />
          <a className="btn" href={SITE.phoneHref}>{t.call}</a>
          <a className="mail" href={SITE.emailHref}>{SITE.email}</a>
        </div>
      </div>
    </section>
    <div ref={stripRef} className="zz-strip">
      <span className="zz-full">{t.strip}</span>
      <span className="zz-short">{t.stripShort}</span>
      <a href={SITE.phoneHref}>{t.stripBtn}</a>
    </div>
    </>
  )
}
