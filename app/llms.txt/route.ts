import { SITE } from '@/lib/site'

export const dynamic = 'force-static'

const text = `# ZEROZERO ACCOUNTING

> Zyrë kontabiliteti në Prishtinë, Kosovë (ZEROZERO ACCOUNTING L.L.C.). Kontabilitet, deklarime tatimore në ATK, paga, hapje biznesi, auditim, konsulencë financiare dhe ekspertiza financiare. Themelues: Hafiz Bajraktari, kontabilist i certifikuar dhe ekspert gjyqësor financiar. Shërbejmë biznese nga çdo veprimtari në gjithë Kosovën.

## Kontakti
- Telefoni: +383 49 140 450
- Email: info@zerozero-ks.com
- Adresa: Rruga Egnatia, Ulpianë, 10000 Prishtinë, Kosovë
- Orari: e hënë deri e premte, 09:00 deri 17:00
- Google Maps: https://www.google.com/maps/place/ZEROZERO+ACCOUNTING+LLC/@42.6525622,21.1604877,17z
- Webfaqja: ${SITE.url}

## Shërbimet
- Kontabilitet: mbajtja e librave, libri i blerjeve dhe i shitjeve, pasqyrat financiare vjetore
- Tatime dhe deklarime në ATK: TVSH, tatimi në paga, mbajtja në burim, deklarimet tremujore dhe vjetore, rimbursimi i TVSH
- Paga dhe kontribute: lista e pagave, deklarimi në ATK dhe Trust, punësimi përmes Superpunës
- Hapje dhe aktivizim biznesi: ARBK, ATK
- Auditim
- Konsulencë financiare
- Ekspertiza financiare për gjykata dhe palë

## Mjete falas
- Kalkulatori i Pagës për Kosovë: ${SITE.url}/sq/kalkulatori
- Kalkulatori i TVSH: ${SITE.url}/sq/tvsh
- Kalendari i Afateve Tatimore: ${SITE.url}/sq/afatet

## Gjuhët
Shqip (kryesore), anglisht, gjermanisht.
`

export function GET() {
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
