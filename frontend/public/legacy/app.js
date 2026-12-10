/* The tracker's own code (unchanged from the Claude version; library links point to /vendor). It runs as a classic script after the markup is on the page. */

/* ================================================================
   DATA: MProfit Portfolio Summary reports, as on 4–5 Nov 2026
   ================================================================ */
// Listed stocks: price as on the report date (ltp) and previous close (prev, derived from "Today's Gain").
const STOCKS = {
  "360 One Wam":{ltp:1068.7, prev:1065.000000},
  "Acutaas Chemicals":{ltp:3777.3, prev:3904.000000},
  "Aether Industries":{ltp:1540.7, prev:1501.100000},
  "Alkyl Amines Chemicals":{ltp:1589.5, prev:1658.800000},
  "Amber Enterprises India":{ltp:6460, prev:6260.500000},
  "APL Apollo Tubes":{ltp:2199.8, prev:2152.800000},
  "Ather Energy":{ltp:1840, prev:1795.000000},
  "Azad Engineering":{ltp:2581.3, prev:2561.100000},
  "Billionbrains Garage Ventures":{ltp:207.23, prev:205.980000},
  "Bodal Chemicals":{ltp:169.69, prev:178.620000},
  "BSE Ltd":{ltp:3601.5, prev:3665.700000},
  "Central Depository Services (India)":{ltp:1323.8, prev:1320.000000},
  "Computer Age Management Services":{ltp:695.25, prev:687.000000},
  "Cyient DLM":{ltp:753.65, prev:743.850000},
  "Deepak Nitrite":{ltp:1578.4, prev:1520.600000},
  "Divi's Laboratories":{ltp:10037.5, prev:10064.000000},
  "Dixon Technologies (India)":{ltp:12290, prev:12270.000000},
  "Ennature Bio Pharma":{ltp:251.7, prev:264.900000},
  "ESDS Software Solution":{ltp:1193.6, prev:1187.600000},
  "Ethos":{ltp:2738, prev:2654.200000},
  "Garware Hi-Tech Films":{ltp:7544.5, prev:7395.500000},
  "GOCL Corporation":{ltp:326.45, prev:317.750000},
  "Goldiam International":{ltp:308.8, prev:290.500000},
  "Gravita India":{ltp:1474.6, prev:1400.300000},
  "Grindwell Norton":{ltp:1950.3, prev:1933.600000},
  "Gujarat Fluorochemicals":{ltp:4613.3, prev:4463.900000},
  "HDFC Asset Management Company":{ltp:2505, prev:2440.000000},
  "ICICI Prudential Asset Management Company":{ltp:2880.2, prev:2871.500000},
  "IGL Spirits":{ltp:921.27, prev:878.000000},
  "India Glycols":{ltp:309.2, prev:323.750000},
  "Indo-MIM":{ltp:1240.1, prev:1203.800000},
  "Inventurus Knowledge Solutions":{ltp:1750.4, prev:1729.900000},
  "IOL Chemicals":{ltp:183.77, prev:174.380000},
  "Jai Corp":{ltp:89.96, prev:87.720000},
  "Jeena Sikho Lifecare":{ltp:336.65, prev:343.700000},
  "Jio Financial Services":{ltp:222.27, prev:214.270000},
  "John Cockerill India":{ltp:7152.5, prev:6999.000000},
  "Kama Holdings":{ltp:2165.3, prev:2184.100000},
  "Kaynes Technology India":{ltp:3330, prev:3239.000000},
  "KFin Technologies":{ltp:896.8, prev:861.600000},
  "Larsen & Toubro":{ltp:3944.4, prev:3948.200000},
  "Laurus Labs":{ltp:2323.8, prev:2323.000000},
  "Lenskart Solutions":{ltp:689.7, prev:671.050000},
  "Lloyds Metals and Energy":{ltp:1799.6, prev:1780.300000},
  "Meesho":{ltp:224.55, prev:222.900000},
  "Natco Pharma":{ltp:788.75, prev:781.600000},
  "National Stock Exchange Of India":{ltp:1809.4, prev:1803.800000},
  "Navin Fluorine International":{ltp:8785, prev:8530.000000},
  "Nazara Technologies":{ltp:421.05, prev:399.200000},
  "Neogen Chemicals":{ltp:2273.6, prev:2180.000000},
  "Netweb Technologies":{ltp:4062.3, prev:4087.800000},
  "Neuland Laboratories":{ltp:19576, prev:19424.000000},
  "Nile Limited":{ltp:1329.2, prev:1315.700000},
  "Nippon Life India Asset Management":{ltp:1000.35, prev:984.000000},
  "One 97 Communications":{ltp:1732.4, prev:1720.000000},
  "Onesource Specialty Pharma":{ltp:1583.6, prev:1568.700000},
  "Orchid Pharma":{ltp:876.75, prev:843.250000},
  "Paul Merchants":{ltp:456, prev:442.450000},
  "PC Jeweller":{ltp:15.82, prev:14.690000},
  "Piramal Finance":{ltp:1946.2, prev:1912.600000},
  "Praj Industries":{ltp:255.34, prev:254.630000},
  "Protean eGov Technologies":{ltp:657.3, prev:610.750000},
  "Prudent Corporate Advisory Services":{ltp:2894.4, prev:2890.600000},
  "PTC Industries":{ltp:24410, prev:23920.000000},
  "R R Kabel":{ltp:2017.6, prev:2000.500000},
  "Radico Khaitan":{ltp:4396.5, prev:4250.000000},
  "Reliance Ind. Infrastructure":{ltp:702.7, prev:685.450000},
  "S J S Enterprises":{ltp:2156.3, prev:2170.700000},
  "Sai Life Sciences":{ltp:1546.1, prev:1558.200000},
  "Samhi Hotels":{ltp:158.18, prev:153.990000},
  "Sansera Engineering":{ltp:4430.8, prev:4225.200000},
  "Schneider Electric Infrastructure":{ltp:1148.4, prev:1139.600000},
  "Sedemac Mechatronics":{ltp:3101.6, prev:3207.600000},
  "SG Mart":{ltp:903.65, prev:886.300000},
  "Shadowfax Technologies":{ltp:279.5, prev:283.800000},
  "Shakti Pumps":{ltp:359.45, prev:357.000000},
  "Shilpa Medicare":{ltp:931.1, prev:932.050000},
  "Shriram Finance":{ltp:908.75, prev:884.800000},
  "Siemens Energy India":{ltp:2963, prev:2846.600000},
  "Solar Industries India":{ltp:19393, prev:19654.000000},
  "Sona BLW Precision Forgings":{ltp:893.7, prev:900.000000},
  "SPR Auto Technologies":{ltp:4257.5, prev:4339.800000},
  "SRF Limited":{ltp:2458.7, prev:2428.600000},
  "Star Paper Mills":{ltp:145.59, prev:143.530000},
  "Sterlite Technologies":{ltp:797.6, prev:759.650000},
  "Styrenix Performance Materials":{ltp:1801.3, prev:1755.800000},
  "Sukhjit Starch":{ltp:142.6, prev:142.660000},
  "Syrma SGS Technology":{ltp:1512.6, prev:1491.000000},
  "Tata Motors":{ltp:402.8, prev:404.200000},
  "Tata Motors Passenger Vehicles":{ltp:278.5, prev:276.700000},
  "Tatva Chintan Pharma Chem":{ltp:1690.2, prev:1637.100000},
  "TBO Tek":{ltp:1526.3, prev:1594.400000},
  "Technocraft Industries":{ltp:2716.4, prev:2637.300000},
  "Tilaknagar Industries":{ltp:473.6, prev:465.100000},
  "Unimech Aerospace and Manufacturing":{ltp:1772, prev:1621.100000},
  "Uniparts India":{ltp:759.7, prev:749.150000},
  "Urban Company":{ltp:155.01, prev:159.420000},
  "VA Tech Wabag":{ltp:1854.6, prev:1794.600000},
  "Vardhman Holdings":{ltp:3449.3, prev:3459.100000},
  "Vardhman Textiles":{ltp:529.85, prev:509.600000},
  "Wockhardt":{ltp:1899, prev:1868.000000},
  "Xpro India":{ltp:1103.3, prev:996.600000}
};
// Mutual fund schemes: latest NAV and previous NAV (derived from "Today's Gain").
const FUNDS = {
  "BANDHAN SMALL CAP FUND - REGULAR PLAN GROWTH":{name:"BANDHAN SMALL CAP FUND - REGULAR PLAN GROWTH", cat:'Equity mutual fund', nav:48.851, prev:48.687001},
  "HDFC Manufacturing Fund - Regular Plan - Growth":{name:"HDFC Manufacturing Fund - Regular Plan - Growth", cat:'Equity mutual fund', nav:11.38, prev:11.283000},
  "ICICI Prudential Business Cycle Fund Growth":{name:"ICICI Prudential Business Cycle Fund Growth", cat:'Equity mutual fund', nav:23.85, prev:23.480000},
  "ICICI Prudential Ultra Short Term Fund - Growth":{name:"ICICI Prudential Ultra Short Term Fund - Growth", cat:'Equity mutual fund', nav:30.0126, prev:30.005600},
  "Kotak Balanced Advantage Fund -Regular Plan - Growth Option":{name:"Kotak Balanced Advantage Fund -Regular Plan - Growth Option", cat:'Equity mutual fund', nav:20.816, prev:20.649000}
};
// Portfolios from MProfit "Portfolio Summary" reports (as on 4–5 Nov 2026). Each holding type is optional:
//   stocks:[name, quantity, amount invested]        mf:[scheme, units, amount invested, folio, current value, today's gain]
//   pe:[company or fund, quantity, amount invested, current value]   retire:[PPF/EPF account, contribution, balance, today's interest]
//   aif:[fund, folio, amount invested, current value]   fd: objects with the fields used in rawPositions() below.
// Colours are assigned automatically; set fixedColor:'#hex' on a portfolio to choose one.
/* No built-in portfolios: every portfolio is saved in the account's own data (collection "portfolios").
   Accounts that used the old built-in list get those portfolios saved once (adoptOldPortfolios), and any
   portfolio that has trades but no saved record still shows (orphanPortfolios), so no data goes missing. */
const BASE_PORTFOLIOS = [];
const DEMO_PID = 'demo-portfolio';   // the sample portfolio new accounts start with (server/demo-data.mjs)
// Live list = built-in portfolios merged with any saved on this page (see ADD PORTFOLIO below).
const PORTFOLIOS = [];
const TYPES = [
  {id:'stocks', label:'Stocks',         lower:'stocks',              one:'stock',      many:'stocks',      color:'--a-stocks', market:true},
  {id:'mf',     label:'Mutual funds',   lower:'mutual funds',        one:'fund',       many:'funds',       color:'--a-mf',     market:true},
  {id:'pe',     label:'Private equity', lower:'private equity',      one:'investment', many:'investments', color:'--a-pe'},
  {id:'aif',    label:'AIF',            lower:'AIFs',                one:'fund',       many:'funds',       color:'--a-aif'},
  {id:'retire', label:'PPF / EPF',      lower:'PPF / EPF accounts',  one:'account',    many:'accounts',    color:'--a-ret'},
  {id:'fd',     label:'Fixed deposits', lower:'fixed deposits',      one:'deposit',    many:'deposits',    color:'--a-fd'},
];

/* ================================================================
   FORMATTING & DATES
   ================================================================ */
const inr = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2,maximumFractionDigits:2});
const inr0 = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
const qf = new Intl.NumberFormat('en-IN');
const uf = new Intl.NumberFormat('en-IN',{minimumFractionDigits:3,maximumFractionDigits:3});
const MINUS = '−';
const money = v => inr0.format(v);          // amounts: whole rupees
const price = v => inr.format(v);           // per-share price / NAV / average price: 2 decimals
const money0 = v => inr0.format(v);
const signed = v => (v>0.5?'+':v<-0.5?MINUS:'') + inr0.format(Math.abs(v));
const signedPx = v => (v>0.004?'+':v<-0.004?MINUS:'') + inr.format(Math.abs(v));
const signed0 = v => (v>0.5?'+':v<-0.5?MINUS:'') + inr0.format(Math.abs(v));
const pct = v => (v>0.004?'+':v<-0.004?MINUS:'') + Math.abs(v).toFixed(2) + '%';
const tone = v => v>0.004?'up':v<-0.004?'down':'flat';
const arrow = v => v>0.004?'▲':v<-0.004?'▼':'•';
const compact = v => { const a=Math.abs(v), s=v<0?MINUS:'';
  return a>=1e7 ? `${s}₹${(a/1e7).toFixed(2)} Cr` : a>=1e5 ? `${s}₹${(a/1e5).toFixed(2)} L` : s+inr0.format(a); };
const parseDay = t => { const [y,m,d] = t.split('-').map(Number); return new Date(y,m-1,d); };
const fmtD = t => parseDay(t).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const fmtDate = t => parseDay(t).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const fmtDs = t => parseDay(t).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
const years = (a,b) => (b-a)/(365.25*864e5);
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const DASH = '<span class="flat" title="Not priced daily">—</span>';

function hsl2hex(h,s,l){ s/=100; l/=100; const k=n=>(n+h/30)%12, a=s*Math.min(l,1-l);
  const f=n=>Math.round(255*(l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1)))).toString(16).padStart(2,'0'); return '#'+f(0)+f(8)+f(4); }
function applyColors(){
  let L = '', D = '';
  PORTFOLIOS.forEach((p,i)=>{ const h = (205 + i*137.508) % 360;
    L += `--pf-${i}:${hsl2hex(h,58,40)};`; D += `--pf-${i}:${hsl2hex(h,62,68)};`; p.color = p.fixedColor || `--pf-${i}`; });
  let st = document.getElementById('pf-colors');
  if(!st){ st = document.createElement('style'); st.id = 'pf-colors'; document.head.appendChild(st); }
  st.textContent = `:root{${L}} @media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${D}}} :root[data-theme="dark"]{${D}}`;
}
const P = id => PORTFOLIOS.find(p=>p.id===id);
const col = id => { const c = P(id).color; return c.startsWith('--') ? `var(${c})` : c; };
const T = id => TYPES.find(t=>t.id===id);
const tcol = id => `var(${T(id).color})`;

/* Trading days: last completed session first (NSE closes 3:30 PM) */
const N_DAYS = 250;
const DATES = (()=>{
  const now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if(now.getHours()*60 + now.getMinutes() < 15*60+30) d.setDate(d.getDate()-1);
  const out = [];
  while(out.length < N_DAYS){ const w = d.getDay(); if(w!==0 && w!==6) out.push(iso(d)); d.setDate(d.getDate()-1); }
  return out.reverse();
})();
const ASOF = parseDay(DATES[DATES.length-1]);

/* ================================================================
   POSITIONS: one normalised row per holding, any asset type
   ================================================================ */
// FD value with quarterly compounding, as most Indian banks quote
function fdValue(f, at){ const t = Math.max(0, Math.min(years(parseDay(f.start), at), years(parseDay(f.start), parseDay(f.maturity))));
  return f.principal * Math.pow(1 + f.rate/400, 4*t); }
function finish(r){
  r.avg = r.qty ? r.invested/r.qty : null;
  r.pl = r.cur - r.invested; r.plPct = r.invested ? r.pl/r.invested*100 : 0;
  r.dayPct = r.dayPL==null ? null : ((r.cur - r.dayPL) ? r.dayPL/(r.cur - r.dayPL)*100 : 0);
  if(r.price!=null){ r.dayChg = r.price - r.prev; r.dayChgPct = r.dayChg/r.prev*100; }
  if(r.type==='pe' && r.date){ const y = years(parseDay(r.date), ASOF); r.cagr = y>0.25 ? (Math.pow(r.cur/r.invested, 1/y)-1)*100 : null; }
  if(r.closed){ r.avg = r.soldQty ? r.soldCost/r.soldQty : null; r.pl = r.realized||0; r.plPct = r.soldCost ? r.pl/r.soldCost*100 : 0; r.dayPL = 0; r.dayPct = 0; }
  if(r.type==='aif' && r.commitment!=null){ r.uncalled = r.commitment - r.invested; r.calledPct = r.invested/r.commitment*100; }
  return r;
}
const market = (type,key,name,sub,pid,qty,invested,price,prev) =>
  finish({type,key,name,sub,pid,qty,invested,price,prev,cur:qty*price,dayPL:qty*(price-prev)});
const flat = (type,key,name,sub,pid,invested,cur,extra) =>
  finish({type,key,name,sub,pid,invested,cur,dayPL:null,...extra});
const RAW = {}, RAWZ = {};
let showZero = false;
try{ showZero = localStorage.getItem('rdv-zero')==='on'; }catch(e){}
/* Trades dated after a portfolio's report are not in its holdings yet, so they are applied on top:
   buy adds shares and cost; sell removes shares at average cost; bonus and split add shares at no cost
   and scale the report-date price, which is from before the corporate action. */
function tradeCutoff(p){
  if(p.cleared) return {all:true, day:'0000-00-00', incl:true, text:''};   // no holdings report: every trade counts
  const d = new Date(p.asOf || BASE_ASOF); if(isNaN(d)) return null;
  return {day: iso(d), incl: d.getHours()*60 + d.getMinutes() < 15*60+30, text: d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})};
}
const afterCutoff = (c, date) => !!c && (c.incl ? date >= c.day : date > c.day);
/* Lots, first in first out (as MProfit does): a sale or write-off uses up the oldest shares first.
   Bonus shares are a new lot at no cost. A split rescales every lot (cost unchanged); a demerger sets the
   parent's quantity and lowers its cost to the amount left after the demerger. */
const TRADE_DAY0 = '2026-11-05';   // built-in prices are from this day (BASE_ASOF)
const evOrder = (a,b) => a.date<b.date ? -1 : a.date>b.date ? 1 : (a.seq||0)-(b.seq||0);
const lotsQ = h => h.lots.reduce((a,l)=>a+l.q, 0), lotsC = h => h.lots.reduce((a,l)=>a+l.c, 0);
/* Take qty out of the lots: shares bought the same day first (an intraday trade), then the oldest. Returns the cost taken. */
function lotTake(h, qty, day){
  let left = qty, cost = 0;
  const take = l => { const t = Math.min(l.q, left), c = l.q ? l.c*t/l.q : 0; if(h.track && t > 1e-9) h.track.push({q:t, c, d:l.d}); l.q -= t; l.c -= c; cost += c; left -= t; };
  if(day) for(const l of h.lots){ if(left <= 1e-9) break; if(l.d===day) take(l); }
  for(const l of h.lots){ if(left <= 1e-9) break; take(l); }
  h.lots = h.lots.filter(l=>l.q > 1e-9);
  return cost;
}
function lotStep(h, e, scalePx){
  if(e.type==='div'){ h.div = (h.div||0) + (+e.amount||0); return false; }
  if(e.type==='ppf') return false;
  const q0 = lotsQ(h), px = +e.wap || +e.price || 0;
  if(e.type==='buy'){ h.lots.push({q:+e.qty, c:+e.qty*(+e.price||0), d:e.ld || e.date}); if(px) h.lastPx = px; }
  else if(e.type==='mergeout' || e.type==='xout') lotTake(h, Math.min(+e.qty, q0), null);
  else if(e.type==='sell' || e.type==='writeoff'){
    if(h.cg) h.track = [];   // capital-gains report: record which lots each sale used up
    const take = Math.min(+e.qty, q0), cost = lotTake(h, take, e.date);
    const got = e.type==='sell' ? take*(+e.price||0) : 0;
    if(h.cg){ h.cg.push({e, take, got, pieces:h.track}); h.track = null; }
    h.realized = (h.realized||0) + got - cost; h.soldCost = (h.soldCost||0) + cost; h.soldQty = (h.soldQty||0) + take;
    if(e.type==='sell' && px) h.lastPx = px;
  } else {
    let nq;
    if(e.type==='bonus'){ const add = e.a ? Math.floor(q0*e.a/e.b) : +e.qty||0; if(add > 0) h.lots.push({q:add, c:0, d:e.date}); nq = q0 + add; }
    else { nq = e.to!=null ? +e.to : e.n ? (e.fl ? Math.floor(q0*e.n + 1e-9) : q0*e.n) : q0 + (+e.qty||0);
      if(q0 > 0){ const f = nq/q0; h.lots.forEach(l=>l.q *= f); } else if(nq > 0) h.lots.push({q:nq, c:0, d:e.date});
      if(e.type==='demerger' && e.keep!=null){ h.lots.forEach(l=>l.c *= +e.keep); nq = null; }   // part of the cost moves to the new company
      if(e.type==='demerger' && e.cost!=null){ const inv = lotsC(h); if(inv > 0) h.lots.forEach(l=>l.c *= +e.cost/inv); else if(h.lots.length) h.lots[0].c = +e.cost; nq = null; }
    }
    if(nq && q0 > 0 && nq > 0){ if(scalePx) h.f *= q0/nq; if(h.lastPx) h.lastPx *= q0/nq; }
  }
  h.lots = h.lots.filter(l=>l.q > 1e-9);
  return true;
}
function applyNewTrades(p, hold){
  if(typeof TRADES==='undefined') return;
  const c = tradeCutoff(p), pre = p.id + '|';
  for(const [k, list] of TRADES){
    if(!k.startsWith(pre)) continue;
    const name = k.slice(pre.length);
    if(list.length && list.every(e=>e.asset==='pe' || e.asset==='retire' || e.asset==='aif')) continue;   // handled in rawPositions
    // A full MProfit transaction export has the whole history, so the position is rebuilt from it.
    const full = list.some(e=>e.src==='mp');
    const evs = (full ? list.slice() : list.filter(e=>afterCutoff(c, e.date))).sort(evOrder);
    if(!evs.length) continue;
    const base = hold.get(name), type = list.some(e=>e.asset==='mf') || (!full && base && base.type==='mf') || (!full && !base && FUNDS[name]) ? 'mf' : 'stocks';
    const h = full ? {type, lots:[], f:1, n:0, full:true, repQ: base ? base.q : null}
      : {...(base || {type, f:1}), type: base ? base.type : type, lots: base && base.q > 0 ? [{q:base.q, c:base.inv}] : [], n:0, f: base ? base.f : 1};
    evs.forEach(e=>{
      const pday = (STOCKS[name] && STOCKS[name].day) || TRADE_DAY0;   // a price from on or after the ex-date is already adjusted
      const scale = !c || c.all ? e.date > pday : afterCutoff(c, e.date) && e.date > pday;
      if(lotStep(h, e, scale)) h.n++;
      if(e.folio) h.folio = e.folio;
    });
    if(!h.n){ if(base) base.div = (base.div||0) + (h.div||0); continue; }
    h.q = lotsQ(h); h.inv = lotsC(h);
    if(h.q <= 1e-9){ h.q = 0; h.inv = 0; }
    hold.set(name, h);
  }
}
/* PPF / EPF balance from deposits: interest at the yearly rate on each month's balance (deposits by the 5th count
   for that month), added to the balance every 31 March; this year's interest so far is counted up to the last full month. */
const PPF_RATE = 0.071, EPF_RATE = 0.0825;
/* Valuations from the last MProfit holdings report (4 Nov 2026) for unlisted holdings that weren't at cost.
   pe: value per share; aif: value ÷ amount invested. */
const REPORT_VAL = {asOf:'4 Nov 2026',
  pe:{'API HOLDINGS':{px:21}, 'LAVA INTERNATIONAL':{px:100}},
  aif:{'STALLION CORE FUND':{ratio:36974539.43/30000000}, 'Abakkus Growth Fund - Open Ended':{ratio:29671686.57/30738460}}};
const valKey = (map, name) => Object.keys(map).find(k=>normH(k)===normH(name));
/* Values you enter for unlisted shares (pe) and AIFs, kept with their full history in the "valuations"
   collection (one document per holding). An entry is either a price per share/unit, used for every portfolio
   that holds it, or the total value of one portfolio's holding. The latest entry dated on or before today is
   used, unless the MProfit report above is newer. Investments and withdrawals made after a total-value entry
   are added to / taken off that value. */
let VALS = {};
const REPORT_DAY = '2026-11-04';
const valDocId = (type, name) => `${type}-${hashStr(normH(name)).toString(36)}`;
const valHist = (type, name) => ((VALS[type+'|'+normH(name)]||{}).hist || []);
function pickVal(type, name, pid, units){
  const t = todayIso(); let best = null;
  valHist(type, name).forEach(e=>{
    if(!(e.date <= t)) return;
    if(e.px > 0){ if(!(units > 0)) return; } else if(!(e.value >= 0) || e.pid!==pid) return;
    if(!best || e.date > best.date || (e.date===best.date && (e.addedAt||0) >= (best.addedAt||0))) best = e;
  });
  return best;
}
const flowAmt = e => +e.amount || (+e.qty||0)*(+e.price||0);
const flowsAfter = (list, date) => list.reduce((a,e)=> !(e.date > date) ? a : a + (e.type==='buy' ? flowAmt(e) : e.type==='sell' ? -flowAmt(e) : 0), 0);
function unlistedVal(type, name, pid, list, units, cost){
  const m = pickVal(type, name, pid, units), vk = valKey(REPORT_VAL[type], name), unit = type==='pe' ? 'share' : 'unit';
  if(m && !(vk && m.date < REPORT_DAY)){
    if(m.px > 0) return {cur: units*m.px, how:`${price(m.px)} per ${unit} as on ${fmtDate(m.date)}`, src:'manual', date:m.date, px:m.px, entry:m};
    return {cur: Math.max(0, m.value + flowsAfter(list, m.date)), how:`value entered as on ${fmtDate(m.date)}`, src:'manual', date:m.date, entry:m};
  }
  if(vk) return type==='pe' ? {cur: units*REPORT_VAL.pe[vk].px, how:`valued as in MProfit (${REPORT_VAL.asOf})`, src:'report', date:REPORT_DAY, px:REPORT_VAL.pe[vk].px}
    : {cur: cost*REPORT_VAL.aif[vk].ratio, how:`valued as in MProfit (${REPORT_VAL.asOf})`, src:'report', date:REPORT_DAY};
  return {cur: cost, how:'valued at cost', src:'cost'};
}
/* The value before the latest one (previous price update or MProfit report), worked out the same way, so the
   change shows how much the latest update moved the holding: units × price, the report's ratio on cost, or an
   entered portfolio value carried forward by later investments and withdrawals. */
function unlistedPrev(type, name, pid, list, units, cost, v){
  if(!v || (v.src!=='manual' && v.src!=='report')) return null;
  const t = todayIso(), vk = valKey(REPORT_VAL[type], name), c = [];
  valHist(type, name).forEach(e=>{
    if(!(e.date <= t)) return;
    if(e.px > 0){ if(!(units > 0)) return; } else if(!(e.value >= 0) || e.pid!==pid) return;
    if(vk && e.date < REPORT_DAY) return;
    c.push(e); });
  if(vk) c.push({date:REPORT_DAY, addedAt:0, report:true});
  c.sort((a,b)=> a.date===b.date ? (a.addedAt||0)-(b.addedAt||0) : a.date<b.date?-1:1);
  const i = v.src==='report' ? c.findIndex(e=>e.report) : c.findIndex(e=>e===v.entry);
  if(i < 1) return null;
  const e = c[i-1];
  const cur = e.report ? (type==='pe' ? units*REPORT_VAL.pe[vk].px : cost*REPORT_VAL.aif[vk].ratio)
    : e.px > 0 ? units*e.px : Math.max(0, e.value + flowsAfter(list, e.date));
  return {cur, date:e.date, to:v.date};
}
/* AIF ledger by amount: an investment adds its amount; a withdrawal takes out cost in proportion to the units
   redeemed (or, without units, up to its amount); interest and dividends are income. */
function aifPos(list){
  let cost = 0, units = 0, realized = 0, income = 0;
  list.slice().sort(evOrder).forEach(e=>{ const amt = +e.amount || 0, q = +e.qty || 0;
    if(e.type==='buy'){ cost += amt; units += q; }
    else if(e.type==='sell'){ const c = q > 0 && units > 0 ? cost*Math.min(1, q/units) : Math.min(cost, amt); if(q > 0) units = Math.max(0, units - q); cost -= c; realized += amt - c; }
    else if(e.type==='div') income += amt; });
  if(cost < 1){ cost = 0; units = 0; }
  return {cost, units, realized, income};
}
function ppfValue(deps, rate, today){
  const ds = deps.slice().sort((a,b)=>a.date<b.date?-1:1); if(!ds.length) return {bal:0, inv:0};
  const t = new Date(today), start = new Date(ds[0].date);
  let bal = 0, acc = 0, i = 0, inv = 0;
  let y = start.getFullYear(), m = start.getMonth();
  for(;;){
    const mStart = new Date(y, m, 1), next = new Date(y, m+1, 1);
    if(mStart > t) break;
    let early = 0, late = 0;
    while(i < ds.length && new Date(ds[i].date) < next){ const d = new Date(ds[i].date), a = +ds[i].amount||0; inv += a; if(d.getDate() <= 5) early += a; else late += a; i++; }
    bal += early;
    if(next <= t) acc += bal * rate/12;   // a full month
    bal += late;
    if(m === 2 && next <= t){ bal += acc; acc = 0; }   // credited on 31 March
    m++; if(m > 11){ m = 0; y++; }
  }
  return {bal: bal + acc, inv};
}
function rawPositions(p){
  if(RAW[p.id]) return RAW[p.id];
  const out = [];
  const hold = new Map();
  (p.stocks||[]).forEach(([s,q,inv])=>hold.set(s, {type:'stocks', q, inv, f:1, n:0}));
  (p.mf||[]).forEach(([c,u,inv,folio,cv,tg])=>hold.set(c, {type:'mf', q:u, inv, f:1, n:0, folio, nav: cv!=null ? cv/u : null, dprev: cv!=null ? (cv-(tg||0))/u : null}));
  applyNewTrades(p, hold);
  const closed = [];
  hold.forEach((h, name)=>{
    if(!(h.q > 1e-9)){
      if(h.n && h.soldQty){   // bought and sold fully: a zero holding
        const x = h.type==='mf' ? {ltp:FUNDS[name]?.nav ?? h.lastPx, prev:FUNDS[name]?.prev ?? h.lastPx} : (STOCKS[name] || {ltp:h.lastPx, prev:h.lastPx});
        const r = market(h.type, name, h.type==='mf' ? (FUNDS[name]?.name || name) : name, `Sold out · ${qf.format(h.soldQty)} sold`, p.id, 0, 0, x.ltp*h.f, x.prev*h.f);
        Object.assign(r, {closed:true, realized:h.realized||0, soldCost:h.soldCost||0, soldQty:h.soldQty});
        closed.push(finish(r));
      }
      return;
    }
    const sub = h.full ? (h.repQ==null ? (p.cleared ? '' : 'From MProfit transactions') : Math.abs(h.repQ - h.q) > 1e-6 ? 'Updated from MProfit transactions' : '')
      : h.n ? `Includes ${h.n} trade${h.n===1?'':'s'} after the report` : '';
    if(h.type==='mf'){ const f = FUNDS[name] || {name, cat:'Mutual fund', nav:h.lastPx, prev:h.lastPx}, nav = h.n ? f.nav : (h.nav ?? f.nav), pv = h.n ? f.prev : (h.dprev ?? f.prev);   // the report's own value for this folio, unless new trades changed it
      const r = market('mf',name,f.name,sub||(h.folio?`Folio ${h.folio}`:f.cat),p.id,h.q,h.inv,nav*h.f,pv*h.f);
      if(!FUNDS[name]) r.sub = (r.sub ? r.sub+' · ' : '') + 'NAV from your last transaction';
      r.lots = h.lots ? h.lots.map(l=>({q:l.q, c:l.c, d:l.d})) : null;
      out.push(r); return; }
    const x = STOCKS[name] || {ltp:h.lastPx, prev:h.lastPx};
    const r = market('stocks',name,name,sub,p.id,h.q,h.inv,x.ltp*h.f,x.prev*h.f);
    if(!STOCKS[name]) r.sub = (sub ? sub+' · ' : '') + 'price from your last trade';
    r.lots = h.lots ? h.lots.map(l=>({q:l.q, c:l.c, d:l.d})) : null;
    out.push(r);
  });
  (p.pe||[]).forEach(([n,q,inv,cur])=>out.push(flat('pe',n,n,'Unlisted · valued as in MProfit',p.id,inv,cur,{qty:q,g:0})));
  // Private equity with no holdings report: units and cost from its transactions (average cost), valued at cost
  if(typeof TRADES!=='undefined') for(const [k, list] of TRADES){
    if(!k.startsWith(p.id+'|') || !list.length || !list.every(e=>e.asset==='pe')) continue;
    const name = k.slice(p.id.length+1); if((p.pe||[]).some(r=>r[0]===name)) continue;
    const h = {lots:[], f:1}; list.slice().sort(evOrder).forEach(e=>lotStep(h, e, false));
    const q = lotsQ(h), inv = lotsC(h);
    if(q > 1e-9){ const v = unlistedVal('pe', name, p.id, list, q, inv), pv = unlistedPrev('pe', name, p.id, list, q, inv, v);
      out.push(Object.assign(flat('pe',name,name,`Unlisted · ${v.how}`,p.id,inv,v.cur,{qty:q,g:0}), {lots:h.lots.map(l=>({q:l.q, c:l.c, d:l.d})), val:v, prevCur:pv ? pv.cur : null, prevDate:pv ? pv.date : null, valDate:v.date || null})); }
  }
  (p.aif||[]).forEach(([n,folio,inv,cur])=>out.push(flat('aif',n,n,folio?`Folio ${folio}`:'Alternative Investment Fund',p.id,inv,cur,{folio,g:0})));
  // AIF with no holdings report: from its transactions
  if(typeof TRADES!=='undefined') for(const [k, list] of TRADES){
    if(!k.startsWith(p.id+'|') || !list.length || !list.every(e=>e.asset==='aif')) continue;
    const name = k.slice(p.id.length+1); if((p.aif||[]).some(r=>r[0]===name)) continue;
    const a = aifPos(list); if(!(a.cost > 0)) continue;
    const folio = (list.find(e=>e.folio)||{}).folio || '', v = unlistedVal('aif', name, p.id, list, a.units, a.cost), pv = unlistedPrev('aif', name, p.id, list, a.units, a.cost, v);
    out.push(flat('aif',name,name,(folio?`Folio ${folio} · `:'') + v.how,p.id,a.cost,v.cur,{folio,g:0,units:a.units,val:v,prevCur:pv ? pv.cur : null, prevDate:pv ? pv.date : null, valDate:v.date || null}));
  }
  (p.retire||[]).forEach(([acct,inv,cur,day])=>out.push(flat('retire',`${p.id}-ret-${acct}`,acct,'PPF / EPF account',p.id,inv,cur,{dayPL:day||0,g:0.071})));
  // PPF / EPF with no holdings report: balance worked out from the deposits
  if(typeof TRADES!=='undefined') for(const [k, list] of TRADES){
    if(!k.startsWith(p.id+'|') || !list.length || !list.every(e=>e.asset==='retire')) continue;
    const acct = k.slice(p.id.length+1); if((p.retire||[]).some(r=>r[0]===acct)) continue;
    const rate = /\bEPF\b|provident/i.test(acct) ? EPF_RATE : PPF_RATE, v = ppfValue(list, rate, ASOF);
    out.push(flat('retire',`${p.id}-ret-${acct}`,acct,`${rate===EPF_RATE?'EPF':'PPF'} · ${(rate*100).toFixed(2)}% p.a. · balance worked out from deposits`,p.id,v.inv,v.bal,{dayPL:v.bal*rate/365,g:rate}));
  }
  (p.fd||[]).forEach((x,i)=>out.push(flat('fd',`${p.id}-fd-${i}`,x.bank,`Fixed deposit · ${x.rate.toFixed(2)}% p.a.`,p.id,x.principal,fdValue(x,ASOF),
    {rate:x.rate,start:x.start,maturity:x.maturity,matVal:fdValue(x,parseDay(x.maturity)),g:x.rate/100})));
  RAWZ[p.id] = closed;
  return RAW[p.id] = showZero ? out.concat(closed) : out;
}
const SHARED = new Set(['stocks','mf','pe','aif']); // same instrument can sit in several portfolios
function aggregate(list){
  const m = new Map();
  list.forEach(r=>{
    const k = r.type+'|'+r.key;
    if(!m.has(k)){ m.set(k,{...r, owners:[r.pid]}); return; }
    const a = m.get(k);
    if(a.closed && !r.closed){ const keep = {realized:a.realized, soldCost:a.soldCost}; Object.assign(a, {...r, owners:a.owners, qty:0, invested:0, cur:0, dayPL:0}); delete a.closed; a.realized = keep.realized; }
    else if(r.closed && !a.closed){ a.realized = (a.realized||0) + (r.realized||0); if(!a.owners.includes(r.pid)) a.owners.push(r.pid); return; }
    else if(r.closed && a.closed){ a.realized += r.realized||0; a.soldCost += r.soldCost||0; a.soldQty += r.soldQty||0; a.sub = `Sold out · ${qf.format(a.soldQty)} sold`; if(!a.owners.includes(r.pid)) a.owners.push(r.pid); return; }
    if(a.qty!=null) a.qty += r.qty;
    if(a.prevCur!=null || r.prevCur!=null){ a.prevCur = (a.prevCur ?? a.cur) + (r.prevCur ?? r.cur); if(r.prevDate && (!a.prevDate || r.prevDate > a.prevDate)) a.prevDate = r.prevDate; if(r.valDate && (!a.valDate || r.valDate > a.valDate)) a.valDate = r.valDate; }
    a.invested += r.invested; a.cur += r.cur;
    if(a.dayPL!=null) a.dayPL += r.dayPL;
    if(a.commitment!=null) a.commitment += r.commitment;
    if(a.date && r.date < a.date) a.date = r.date;
    if(!a.owners.includes(r.pid)) a.owners.push(r.pid);
    if(a.type==='mf' && a.sub!==r.sub) a.sub = 'Equity mutual fund · several folios';
  });
  return [...m.values()].map(finish);
}
const POS = {};
const positions = pid => POS[pid] ||= aggregate((pid==='all' ? PORTFOLIOS : [P(pid)]).flatMap(rawPositions));
const rawOf = (type,key) => PORTFOLIOS.flatMap(rawPositions).filter(r=>r.type===type && r.key===key);
const ownersOf = r => { const a = positions('all').find(x=>x.type===r.type && x.key===r.key); return a ? a.owners : [r.pid]; };
function totals(list){
  const t = {invested:0, cur:0, dayPL:0, count:list.filter(r=>!r.closed).length};
  list.forEach(r=>{ t.invested += r.invested; t.cur += r.cur; if(r.dayPL!=null) t.dayPL += r.dayPL; });
  t.pl = t.cur - t.invested; t.plPct = t.invested ? t.pl/t.invested*100 : 0;
  const pv = t.cur - t.dayPL; t.dayPct = pv ? t.dayPL/pv*100 : 0;
  return t;
}
function byType(list){ const o = {}; TYPES.forEach(t=>o[t.id] = totals(list.filter(r=>r.type===t.id))); return o; }

/* ================================================================
   SIMULATED DAILY HISTORY (sample)
   Value of today's holdings over ~1 year. Stocks and funds follow a
   random walk ending at today's price; PE, AIF, PPF/EPF and FDs grow
   smoothly at their rate. The last candle matches today's summary.
   ================================================================ */
function rng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed);
  t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function hashStr(s){ let h=2166136261; for(const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return h>>>0; }
function gauss(r){ let u=0,v=0; while(!u)u=r(); while(!v)v=r(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); }
const MARKET = (()=>{ const r = rng(hashStr('NIFTY50')); return DATES.map(()=>0.0004 + 0.009*gauss(r)); })();
const HIST = {};
function instHist(id, ltp, prev, idio, range, betaLo, betaHi){
  if(HIST[id]) return HIST[id];
  const r = rng(hashStr(id)), n = N_DAYS, beta = betaLo + r()*(betaHi-betaLo);
  const c = new Array(n), o = new Array(n), h = new Array(n), l = new Array(n);
  c[n-1] = ltp; c[n-2] = prev;
  for(let i=n-2;i>=1;i--){ c[i-1] = c[i]/(1 + beta*MARKET[i] + idio*gauss(r)); }
  for(let i=0;i<n;i++){
    const pc = i ? c[i-1] : c[0]*(1-0.004*gauss(r));
    o[i] = pc*(1 + 0.35*MARKET[i]*beta + idio*0.2*gauss(r));
    h[i] = Math.max(o[i],c[i])*(1 + Math.abs(gauss(r))*range);
    l[i] = Math.min(o[i],c[i])*(1 - Math.abs(gauss(r))*range);
  }
  return HIST[id] = {o,h,l,c};
}
const SERIES = {}, SERIES_ALL = {};
/* "All": the 1-year series, extended back to the first investment of that portfolio (at most about 10 years),
   simulated the same way as the rest of the chart history. The last year is exactly the 1Y series. */
function firstInvestDate(pid){
  let m = null; const ok = d => typeof d==='string' && /^\d{4}-\d{2}-\d{2}$/.test(d);
  TRADES.forEach((evs, k)=>{ if(pid!=='all' && !k.startsWith(pid+'|')) return; (evs||[]).forEach(e=>{ if(ok(e.date) && (!m || e.date < m)) m = e.date; }); });
  positions(pid).forEach(r=>{ [r.date, r.start].forEach(d=>{ if(ok(d) && (!m || d < m)) m = d; }); });
  return m;
}
function seriesAll(pid, ty='all'){
  const ck = ty==='all' ? pid : pid+'|'+ty;
  if(SERIES_ALL[ck]) return SERIES_ALL[ck];
  const s = series(pid, ty), first = firstInvestDate(pid);
  if(!s.length || !first || first >= s[0].time) return SERIES_ALL[ck] = s;
  const dates = [], d = parseDay(s[0].time), stop = parseDay(first);
  d.setDate(d.getDate()-1);
  while(d >= stop && dates.length + s.length < 2520){ const w = d.getDay(); if(w!==0 && w!==6) dates.push(iso(d)); d.setDate(d.getDate()-1); }
  // the same daily drift and swing as this portfolio's own last year, so funds and FDs stay smooth and stocks stay lively
  const rets = s.slice(1).map((d,i)=>s[i].c ? d.c/s[i].c - 1 : 0).filter(x=>isFinite(x));
  const mu = rets.reduce((a,x)=>a+x,0)/Math.max(1, rets.length), sd = Math.sqrt(rets.reduce((a,x)=>a+(x-mu)*(x-mu),0)/Math.max(1, rets.length));
  const r = rng(hashStr('ALL:'+ck)), older = []; let c = s[0].o;
  dates.forEach(time=>{   // walking back in time: each day's close is the next day's open
    const ret = Math.max(-0.2, Math.min(0.2, mu + sd*gauss(r))), o = c/(1+ret);
    older.push({time, o, c, h:Math.max(o,c)*(1+Math.abs(gauss(r))*sd*0.45), l:Math.min(o,c)*(1-Math.abs(gauss(r))*sd*0.45)});
    c = o;
  });
  return SERIES_ALL[ck] = [...older.reverse(), ...s];
}
function series(pid, ty='all'){
  const ck = ty==='all' ? pid : pid+'|'+ty;
  if(SERIES[ck]) return SERIES[ck];
  const mk = [], fl = [];
  // Use each portfolio's own positions, so a fund held at slightly different NAVs, or a stock with a
  // post-report split in one portfolio, is valued exactly as in the tables.
  (ty==='mtf' ? mtfPosRows(pid) : (pid==='all' ? PORTFOLIOS : [P(pid)]).flatMap(rawPositions)).forEach(r=>{
    if(ty!=='all' && ty!=='mtf' && r.type!==ty) return;
    if(r.type==='stocks') mk.push([instHist(`S:${r.key}:${r.price}:${r.prev}`, r.price, r.prev, 0.011, 0.006, 0.7, 1.3), r.qty]);
    else if(r.type==='mf') mk.push([instHist(`M:${r.key}:${r.price}:${r.prev}`, r.price, r.prev, 0.004, 0.002, 0.75, 1.0), r.qty]);
    else fl.push(r);
  });
  // Flat assets: today's value on the last day; the day before is today's value minus today's gain
  // (PPF / EPF interest), and earlier days grow smoothly at the asset's rate.
  const last = N_DAYS-1;
  const flatAt = i => fl.reduce((a,r)=>{ const d = r.dayPL||0;
    if(i>=last) return a + r.cur;
    return a + (r.cur-d)/Math.pow(1+(r.g||0), Math.max(0, last-1-i)/250); }, 0);
  return SERIES[ck] = DATES.map((time,i)=>{
    let O=0,C=0,H=0,L=0;
    mk.forEach(([x,q])=>{ O+=q*x.o[i]; C+=q*x.c[i]; H+=q*x.h[i]; L+=q*x.l[i]; });
    const mt = Math.max(O,C), mb = Math.min(O,C);
    const fo = flatAt(i-1), fc = flatAt(i);
    const o = O+fo, c = C+fc;
    return {time, o, c, h: Math.max(o,c) + 0.5*(H-mt), l: Math.min(o,c) - 0.5*(mb-L)};
  });
}

/* ================================================================
   STATE
   ================================================================ */
const SIDE_VIEWS = ['all', ...PORTFOLIOS.map(p=>p.id)];
/* top-bar pages: on the website the list comes from the app's route table (frontend/src/routes/routeTable.js) */
const TOP_VIEWS = (window.ATCRouter && ATCRouter.trackerPages()) || ['import', 'analytics', 'reports', 'audit', 'tools', 'daytrades', 'dayreport', 'performance', 'slbm', 'help'];
const VIEWS = [...SIDE_VIEWS, ...TOP_VIEWS];
let view = 'all', sortKey = 'invested', sortDir = -1, query = '', openKey = null, lastFocus = null;
let assetType = 'all', cmpKey = 'cur', cmpDir = -1, anPf = 'all', anRange = 66, anType = 'all';
const anFilt = r => anType==='all' || r.type===anType;
const anTypeLabel = () => anType==='mtf' ? 'MTF' : (T(anType)||{label:anType}).label;
const anTypeName = () => anType==='all' ? '' : ` · ${anTypeLabel()}`;
const anTypeCol = () => anType==='mtf' ? '#d97706' : tcol(anType);
/* MTF positions as holding rows (one per portfolio and stock, each MTF buy a lot), for the Analytics filter */
function mtfPosRows(pid){
  const m = new Map();
  try{ mtfData(pid).open.forEach(x=>{
    const k = x.pid + '|' + x.name, st = STOCKS[x.name] || {}, prev = x.ltp && x.dayPL!=null && x.qty ? x.ltp - x.dayPL/x.qty : (+st.prev || x.ltp || x.avg);
    const r = m.get(k) || m.set(k, {pid:x.pid, type:'stocks', key:x.name, name:x.name, qty:0, invested:0, cur:0, dayPL:0, price:x.ltp || x.avg, prev, lots:[], owners:[x.pid]}).get(k);
    r.qty += x.qty; r.invested += x.invested; r.cur += x.cur; r.dayPL += x.dayPL || 0; r.lots.push({d:x.first, q:x.qty, c:x.invested}); }); }catch(e){}
  return [...m.values()];
}
/* The holdings Analytics works on: all, one investment type, or the MTF positions (stocks held in several portfolios added up) */
function anList(){
  if(anType!=='mtf') return positions(anPf).filter(anFilt);
  const m = new Map();
  mtfPosRows(anPf).forEach(r=>{ const a = m.get(r.name);
    if(!a){ m.set(r.name, {...r, owners:[r.pid], lots:r.lots.slice()}); return; }
    a.qty += r.qty; a.invested += r.invested; a.cur += r.cur; a.dayPL += r.dayPL; a.lots.push(...r.lots); if(!a.owners.includes(r.pid)) a.owners.push(r.pid); });
  return [...m.values()];
}
try{ const s = JSON.parse(localStorage.getItem('rdv-sort2')||'null'); if(s){ sortKey=s.k; sortDir=s.d; } }catch(e){}
try{ const v = localStorage.getItem('rdv-range'), r = +v; if(v!==null && [0,22,66,130,250].includes(r)) anRange = r; }catch(e){}
try{ const a = localStorage.getItem('rdv-antype'); if(a && (T(a) || a==='mtf')) anType = a; }catch(e){}
try{ const a = localStorage.getItem('rdv-asset'); if(a==='all' || a==='mtf' || a==='fno' || a==='slbm' || (a && T(a))) assetType = a; }catch(e){}
const dataView = () => TOP_VIEWS.includes(view) ? 'all' : view;

/* ================================================================
   SIDEBAR
   ================================================================ */
const ICON_ALL = `<svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true"><circle cx="4" cy="6" r="3" fill="var(--pf-0)"/><circle cx="7" cy="6" r="3" fill="var(--pf-1)" opacity=".9"/><circle cx="10" cy="6" r="3" fill="var(--pf-2)" opacity=".9"/></svg>`;
function tabBtn(t){
  return `<button class="tab" id="tab-${t.id}" data-view="${t.id}" ${t.id===view?'aria-current="page"':''} style="--c:${t.c}" title="${t.title}">
      <span class="ico">${t.icon}</span>
      <span class="tl"><span class="tn">${t.name}</span><span class="tv">${t.sub}</span></span>
      <span class="cnt">${t.n}</span>
    </button>`;
}
function renderTabs(){
  const a = totals(positions('all'));
  const items = [{id:'all', name:'Combined', c:'var(--accent)', icon:ICON_ALL, n:a.count,
      sub:`${compact(a.cur)} · <span class="${tone(a.pl)}">${pct(a.plPct)}</span>`, title:`Combined · ${money(a.cur)} · ${pct(a.plPct)}`}];
  const pfs = PORTFOLIOS.map(p=>{ const t = totals(positions(p.id)); return {id:p.id, name:esc(p.name), c:col(p.id), n:t.count,
    icon:`<span class="dot" style="background:${col(p.id)}"></span>`,
    sub:`${compact(t.cur)} · <span class="${tone(t.pl)}">${pct(t.plPct)}</span>`, title:`${esc(p.name)} · ${money(t.cur)} · ${pct(t.plPct)}`}; });
  document.getElementById('tabs').innerHTML =
    `<div class="nav-grp">Overview</div>${items.map(tabBtn).join('')}` +
    `<div class="nav-grp">Portfolios · ${PORTFOLIOS.length}</div>${pfs.map(tabBtn).join('')}` +
    `<button type="button" class="tab add-pf" data-view="import" title="Add a portfolio" style="--c:var(--accent)"><span class="ico"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 2v10M2 7h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span><span class="tl"><span class="tn">Add portfolio</span><span class="tv">Upload contract notes or type it in</span></span></button>`;
}

/* ================================================================
   SUMMARY
   ================================================================ */
/* Today's breadth: how many shares are green / red against the previous close (each stock counted once) */
function breadth(list){
  const seen = new Map();
  list.forEach(r=>{ if(r.type!=='stocks' || r.closed || !(r.qty>0) || !(r.prev>0) || r.price==null) return;
    if(!seen.has(r.name)) seen.set(r.name, (r.price - r.prev)/r.prev*100); });
  let up = 0, down = 0, same = 0;
  seen.forEach(c=>{ if(c > 0.004) up++; else if(c < -0.004) down++; else same++; });
  return {up, down, same, n:seen.size};
}
function breadthHtml(list){
  const b = breadth(list); if(!b.n) return '';
  const w = x => (x/b.n*100).toFixed(2) + '%';
  return `<div class="brd" title="Shares whose price today is above (green) or below (red) the previous close. Each stock is counted once.">
    <div class="brd-bar" aria-hidden="true"><i class="g" style="width:${w(b.up)}"></i><i class="z" style="width:${w(b.same)}"></i><i class="r" style="width:${w(b.down)}"></i></div>
    <div class="brd-t"><span class="up">▲ <b>${b.up}</b> green</span><span class="down">▼ <b>${b.down}</b> red</span></div>
    <span class="brd-s">${b.same ? `${b.same} unchanged · ` : ''}${b.n} shares today</span>
  </div>`;
}
/* Summary card: gain / loss on MTF (margin-funded) stocks and on F&O positions */
function levStat(dv){
  let mt = null, fd = null;
  try{ mt = mtfData(dv); }catch(e){ mt = null; }
  try{ fd = fnoData(dv); }catch(e){ fd = null; }
  const hasM = !!(mt && mt.open.length), hasF = !!(fd && (fd.open.length || fd.closed.length));
  const mPL = hasM ? mt.tot.pl : 0, fPL = hasF ? fd.tot.pl : 0, all = mPL + fPL;
  const mDay = hasM ? mt.tot.dayPL || 0 : 0, fDay = hasF ? fd.tot.dayPL || 0 : 0, allDay = mDay + fDay;
  const dayTxt = (d, l = 'Day') => `<span class="st-day">${l} <b class="num ${tone(d)}">${signed(d)}</b></span>`;
  const line = (lbl, v, d, sub, go, extra = '') => `<button type="button" class="st-line" data-atype="${go}" data-st-jump title="Show ${lbl} positions"><span class="st-l">${lbl}</span><span class="st-r">${dayTxt(v, 'Total')}${dayTxt(d)}${extra}${sub ? `<small>${sub}</small>` : ''}</span></button>`;
  const body = !hasM && !hasF ? `<span class="sub">No open MTF or F&amp;O positions${dv==='all' ? '' : ' in this portfolio'}</span>` : `
    <div class="st-lines">
      ${line('MTF', mPL, mDay, hasM ? '' : 'no open positions', 'mtf', hasM ? `<span class="st-day" title="MTF interest charged so far on open positions">Interest <b class="num down">${money(mt.tot.interest)}</b></span>` : '')}
      ${line('F&amp;O', fPL, fDay, hasF ? `${fd.open.length} open${fd.tot.realized ? ` · booked ${signed(fd.tot.realized)}` : ''}` : 'no positions', 'fno')}
    </div>`;
  return `<div class="stat st-cur st-lev"><span class="eyebrow">MTF &amp; F&amp;O gain / loss</span>${body}</div>`;
}
document.addEventListener('click', e=>{ if(e.target.closest && e.target.closest('[data-st-jump]')) setTimeout(()=>{ const h = document.getElementById('hold-title'); if(h) h.scrollIntoView({behavior:'smooth', block:'start'}); }, 50); });
/* Summary card: shares split by market cap (Large / Mid / Small / Micro), by current value, as one bar with percentages.
   Market cap groups are the same as Analytics → Breakdown → Market cap (owners can change them there). */
function mcapBar(list){
  const by = {}; let tot = 0;
  list.filter(r=>r.type==='stocks' && !r.closed && r.cur > 0).forEach(r=>{ const c = capOf(r.key) || ''; by[c] = (by[c]||0) + r.cur; tot += r.cur; });
  if(!(tot > 0)) return '';
  const order = [...CAPS, ''].filter(c=>by[c] > 0), pc = v => v/tot*100, f = v => v >= 10 ? Math.round(v)+'%' : v.toFixed(1)+'%';
  return `<div class="mcap" role="group" aria-label="Shares by market cap">
    <div class="mcap-h"><span class="eyebrow">Shares by market cap</span></div>
    <div class="mcap-bar" role="img" aria-label="${order.map(c=>`${CAP_LABEL[c]} ${f(pc(by[c]))}`).join(', ')}">${order.map(c=>{ const p = pc(by[c]);
      return `<span style="flex:${Math.max(p, 1.5)};background:${CAP_COL[c]}" title="${CAP_LABEL[c]}: ${money(by[c])} (${f(p)})">${p >= 9 ? f(p) : ''}</span>`; }).join('')}</div>
    <div class="mcap-leg">${order.map(c=>`<span><i style="background:${CAP_COL[c]}"></i>${CAP_LABEL[c]} <b>${f(pc(by[c]))}</b></span>`).join('')}</div>
  </div>`;
}
document.addEventListener('click', e=>{
  if(!(e.target.closest && e.target.closest('[data-mcap-go]'))) return;
  bdTab = 'cap'; try{ localStorage.setItem('rdv-bd', 'cap'); }catch(err){}
  try{ anPf = dataView(); }catch(err){}
  setView('analytics'); setTimeout(()=>{ document.querySelector('[data-bd="cap"]')?.click(); document.getElementById('bd-label')?.scrollIntoView({block:'start'}); }, 150);
});
function renderSummary(){
  const dv = dataView(), list = positions(dv), t = totals(list);
  const kinds = new Set(list.map(r=>r.type)).size;
  const label = dv==='all' ? 'All portfolios · current value' : `${P(dv).name}'s portfolio · current value`;
  const el = document.getElementById('summary');
  el.style.setProperty('--who', dv==='all' ? 'var(--accent)' : col(dv));
  const html = `
    <div class="sum-main">
      <span class="eyebrow">${label}</span>
      <span class="big">${money(t.cur)}</span>
      <span class="sub">${t.count} ${t.count===1?'holding':'holdings'}${kinds>1?` in ${kinds} asset types`:''}</span>
      ${mcapBar(list)}
    </div>
    <div class="sum-stats">
      <div class="stat"><span class="eyebrow">Total investment</span><div class="vrow"><span class="v num">${money(t.invested)}</span></div>
        <div class="st-pair"><span class="eyebrow">Current value</span><div class="vrow"><span class="v num">${money(t.cur)}</span></div></div></div>
      ${levStat(dv)}
      <div class="stat"><span class="eyebrow">Day's gain / loss</span><div class="vrow"><span class="v num ${tone(t.dayPL)}">${signed(t.dayPL)}</span><span class="chip ${tone(t.dayPL)}">${arrow(t.dayPL)} ${pct(t.dayPct)}</span></div><span class="sub">since the previous close</span>${breadthHtml(list)}</div>
      <div class="stat"><span class="eyebrow">Total gain / loss</span><div class="vrow"><span class="v num ${tone(t.pl)}">${signed(t.pl)}</span><span class="chip ${tone(t.pl)}">${arrow(t.pl)} ${pct(t.plPct)}</span></div></div>
    </div>`;
  el.innerHTML = html;
  const mini = document.getElementById('mini-sum');
  mini.style.setProperty('--who', dv==='all' ? 'var(--accent)' : col(dv));
  mini.innerHTML = html;
}

/* ================================================================
   HOLDINGS: asset-type tabs + type-specific tables
   ================================================================ */
function ownerChips(r){
  const owners = ownersOf(r);
  const list = view==='all' ? owners : owners.filter(o=>o!==view);
  if(!list.length) return '';
  return `<span class="owners" title="${view==='all'?'Held in':'Also held in'}: ${list.map(o=>P(o).name).join(', ')}">
    ${view==='all'?'':'<span class="also">also in</span>'}
    <span class="odots">${list.slice(0,4).map(o=>`<span class="odot" style="background:${col(o)}"></span>`).join('')}</span>
    <span class="ocnt">${list.length}</span></span>`;
}
function pidDots(pids){
  const list = [...pids]; if(!list.length) return '';
  return `<span class="owners" title="Held in: ${esc(list.map(o=>P(o).name).join(', '))}"><span class="odots">${list.slice(0,4).map(o=>`<span class="odot" style="background:${col(o)}"></span>`).join('')}</span><span class="ocnt">${list.length}</span></span>`;
}
const CHEV = '<span class="xchev" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const CH_ICON = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 3v10M4 5h0M8 2v12M12 4v8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><rect x="2.6" y="5" width="2.8" height="5" rx=".6" fill="currentColor"/><rect x="6.6" y="4" width="2.8" height="6" rx=".6" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="10.6" y="6" width="2.8" height="4" rx=".6" fill="currentColor"/></svg>';
/* TradingView's own live chart, opened in a new tab: works for everyone, no login needed.
   Symbols use TradingView's spelling: NSE:NAM_INDIA for NAM-INDIA, NSE:M_M for M&M. */
function tvSym(id){ const m = String(id||'').toUpperCase().match(/^(NSE|BSE):(.+)$/); return m ? `${m[1]}:${m[2].replace(/[^A-Z0-9]/g, '_')}` : ''; }
function tvUrl(name, id){ const sym = tvSym(id || SYMS[name]); return sym ? `https://www.tradingview.com/chart/?symbol=${encodeURIComponent(sym)}` : `https://www.tradingview.com/symbols/search/?query=${encodeURIComponent(name||'')}`; }
const TV_ICON = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 11l3.5-4 3 2.5L14 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 3H14v3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const tvLink = r => r.type==='stocks' && !r.closed ? `<a class="ch-btn tv-btn" href="${esc(tvUrl(r.key))}" target="_blank" rel="noopener noreferrer" data-tv title="Live chart on TradingView (opens a new tab)" aria-label="Live chart of ${esc(r.key)} on TradingView">${TV_ICON}<span>Live</span></a>` : '';
const chBtn = r => r.type==='stocks' && !r.closed ? `<button type="button" class="ch-btn" data-chart="${esc(r.key)}" title="Live price chart" aria-label="Live price chart of ${esc(r.key)}">${CH_ICON}</button>` : '';
const nameCell = r => { const cb = chBtn(r) + tvLink(r), oc = ownerChips(r);
  return `<div class="stk"><div>${CHEV}<div><span class="nm">${esc(r.name)}</span>${r.sub?`<span class="sname">${esc(r.sub)}</span>`:''}</div></div>${cb ? `<span class="stk-tools">${cb}${oc}</span>` : oc}</div>`; };
/* Expanded detail under a row: every portfolio that holds this investment */
const expanded = new Set();
function xpanel(r){
  const ty = T(r.type), isMkt = !!ty.market, by = isMkt ? 'qty' : 'invested', trOK = isMkt || r.type==='pe' || r.type==='aif';
  const pos = rawOf(r.type, r.key).sort((a,b)=>b[by]-a[by]), all = aggregate(pos)[0], multi = pos.length > 1;
  const labels = fields(pos[0]).map(([l])=>l);
  const cols = `grid-template-columns:minmax(195px,max-content) repeat(${labels.length + 1}, auto) max-content`;   // number columns shrink to fit; headings wrap
  const row = (p, cls, nameHtml, shareHtml, link, trk) => `<div class="xr ${cls}${trk?' click':''}" ${trk?`data-trk="${esc(trk)}"`:''}><span>${nameHtml}</span><span>${shareHtml}</span>${fields(p).map(([,v])=>`<span>${v}</span>`).join('')}<span>${link}</span></div>`;
  const trName = p => { const k = `${r.type}|${r.key}|${p.pid}`, open = openTrades.has(k), n = (TRADES.get(p.pid+'|'+r.key)||[]).length;
    return `<span class="trk" tabindex="0" role="button" aria-expanded="${open}" data-trk-key="${esc(k)}" title="${open?'Hide':'Show'} ${isMkt?'trade history':'transactions'}"><span class="xchev ${open?'on':''}" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="dot" style="background:${col(p.pid)}"></span>${P(p.pid).name}${p.pid===view?' <span class="tag">Viewing</span>':''}<span class="tcount" title="Trades recorded">${isMkt ? (n ? n+' trade'+(n===1?'':'s') : 'Trades') : (n ? n+' transaction'+(n===1?'':'s') : 'Transactions')}</span></span>`; };
  return `<div class="xpanel">
    <div class="xtop"><span><b>${pos.length} ${pos.length===1?'portfolio holds':'portfolios hold'}</b> ${esc(r.name)}${isMkt?'<span class="xhint">Click a portfolio to see its trade history</span>':trOK?'<span class="xhint">Click a portfolio to see its transactions</span>':''}${isMkt?` · total ${ty.id==='mf'?uf.format(all.qty)+' units':qf.format(all.qty)+' shares'}`:''}</span>
      ${multi ? `<span class="qtybar" title="${isMkt?'Quantity':'Investment'} split">${pos.map(p=>`<span style="width:${p[by]/all[by]*100}%;background:${col(p.pid)}"></span>`).join('')}</span>` : ''}
    </div>
    <div class="xscroll"><div class="xgrid" style="${cols}">
      <div class="xr xh"><span>Portfolio</span><span>${isMkt?'Share of qty':'Share'}</span>${labels.map(l=>`<span>${l}</span>`).join('')}<span></span></div>
      ${pos.map(p=>{ const k = `${r.type}|${r.key}|${p.pid}`;
        return row(p, p.pid===view?'cur':'',
          trOK ? trName(p) : `<span class="dot" style="background:${col(p.pid)}"></span>${P(p.pid).name}${p.pid===view?' <span class="tag">Viewing</span>':''}`,
          `${(p[by]/all[by]*100).toFixed(1)}%`,
          p.pid===view ? '' : `<button type="button" class="linkbtn xopen" data-view="${p.pid}" title="Open ${esc(P(p.pid).name)}" aria-label="Open ${esc(P(p.pid).name)}">→</button>`, trOK ? k : null)
        + (trOK && openTrades.has(k) ? (isMkt ? tradeBlock(r, p) : peBlock(r, p)) : ''); }).join('')}
      ${multi ? row(all, 'xt', `Total · ${pos.length} portfolios`, '100%', '') : ''}
    </div></div>
  </div>`;
}
const two = (main, small, t) => `<div class="cell2 ${t||''}">${main}<small>${small}</small></div>`;
const dayCell = r => r.dayPL==null ? DASH : two(signed(r.dayPL), `${arrow(r.dayPL)} ${pct(r.dayPct)}`, tone(r.dayPL));
const plCell = r => r.closed ? two(signed(r.pl), `Booked · ${pct(r.plPct)}`, tone(r.pl)) : two(signed(r.pl), `${arrow(r.pl)} ${pct(r.plPct)}`, tone(r.pl));
const priceCell = r => `<div class="cell2">${price(r.price)}<small class="${tone(r.dayChg)}">${arrow(r.dayChg)} ${pct(r.dayChgPct)}</small></div>`;
const C_INV = l => ({k:'invested', l, h:r=>money(r.invested), sum:'money'});
let XROWS = [];   // rows of the holdings table on screen (XIRR on hover)
const C_CUR = l => ({k:'cur', l, h:r=>`<span class="xh" data-xk="${esc(r.type+'|'+r.key)}" data-xo="${esc((r.owners||[r.pid]).join(','))}" tabindex="0">${money(r.cur)}</span>`, sum:'money'});
/* Change in value from the previous price update (or MProfit report) to the latest one */
const fmtDateShort = d => { if(!d) return ''; const x = parseDay(d); return x.toLocaleDateString('en-IN', x.getFullYear()===new Date().getFullYear() ? {day:'numeric', month:'short'} : {day:'numeric', month:'short', year:'2-digit'}); };
const vchg = r => r.prevCur!=null && !r.closed ? r.cur - r.prevCur : null;
const C_VCHG = {k:'vchg', l:'Change since last update', sum:'vchg', h:r=>{ const c = vchg(r);
  if(c==null) return `<span class="flat">${DASH}</span>${r.closed ? '' : '<small class="vchg-d">no earlier value</small>'}`;
  return `<div class="cell2 ${tone(c)}">${signed(c)}<small>${arrow(c)} ${pct(r.prevCur > 0 ? c/r.prevCur*100 : 0)}</small></div><small class="vchg-d">${fmtDateShort(r.prevDate)} → ${fmtDateShort(r.valDate)}</small>`; }};
const C_DAY = {k:'dayPL', l:"Day's gain / loss", h:dayCell, sum:'day'};
const C_PL  = l => ({k:'pl', l, h:plCell, sum:'pl'});
/* One holding as a phone row:
   1  qty · avg price                                   total gain %
   2  name                                              total gain ₹
   3  Invested ₹…                                LTP ₹… (today %)
   4  Current ₹…                                  Day ₹… (today %) */
const mcTone = v => v>0 ? 'up' : v<0 ? 'down' : '';
const mcPc = v => v==null || !isFinite(v) ? '' : `${v>0?'+':''}${(+v).toFixed(2)}%`;
function mcard(o){
  const line = (a, b, cls) => `<div class="mc-r${cls?' '+cls:''}"><span>${a||''}</span><span>${b||''}</span></div>`;
  const plTxt = o.pl==null ? '' : `<span class="${mcTone(o.pl)}">${signed(o.pl)}</span>`;
  const out = [line(o.top || '', o.pl==null ? '' : `<span class="mc-pc ${mcTone(o.pl)}">${mcPc(o.plPct)}</span>`),
    line(o.name, plTxt, 'mc-main'),
    line(o.invested!=null ? `${o.invLabel||'Invested'} <b>${money(o.invested)}</b>` : (o.l3 || ''),
         o.ltp!=null ? `${o.ltpLabel||'LTP'} <b>${price(o.ltp)}</b> <span class="${mcTone(o.ltpPct)}">(${mcPc(o.ltpPct)})</span>` : (o.r3 || '')),
    line(o.cur!=null ? `${o.curLabel||'Current'} <b>${money(o.cur)}</b>` : '',
         o.day!=null ? `${o.dayLabel||'Day'} <span class="${mcTone(o.day)}">${signed(o.day)} (${mcPc(o.dayPct)})</span>` : (o.r4 || ''))];
  return `<td class="mcell"><div class="mc${o.cls?' '+o.cls:''}">${out.join('')}</div></td>`;
}
function mcHolding(r, type){
  const T0 = T(type) || {}, mk = ['stocks','mf'].includes(type);
  const qtyTxt = r.qty>0 ? `${type==='mf' ? uf.format(r.qty)+' units' : qf.format(r.qty)+' qty'}${r.avg!=null ? ` · Avg ${price(r.avg)}` : ''}` : esc(r.sub||'');
  const btn = type==='stocks' && !r.closed ? chBtn(r) : '';
  return mcard({top:qtyTxt, name:`${CHEV}<span>${esc(r.name)}</span>${btn}`, pl:r.pl, plPct:r.plPct,
    invested:r.invested, invLabel: type==='retire' ? 'Contributed' : type==='fd' ? 'Principal' : 'Invested',
    ltp: mk && r.price ? r.price : null, ltpLabel: type==='mf' ? 'NAV' : 'LTP', ltpPct:r.dayChgPct,
    cur:r.cur, day: (T0.market || type==='retire') && r.dayPL!=null ? r.dayPL : null, dayPct:r.dayPct,
    r3: type==='fd' && r.maturity ? `Matures ${fmtDate(r.maturity)}` : '', r4: type==='fd' && r.matVal ? `At maturity <b>${money(r.matVal)}</b>` : ''});
}
const COLDEF = {
  stocks:[{k:'name',l:'Stock',h:nameCell},{k:'qty',l:'Qty',h:r=>qf.format(r.qty)},{k:'avg',l:'Avg. buy price',h:r=>r.avg==null?DASH:price(r.avg)},
    {k:'price',l:'Current price',h:priceCell},C_DAY,C_PL('Total gain / loss'),C_INV('Total investment'),C_CUR('Current value')],
  /* every table follows the Stocks order: quantity, average buy price, current price, day's gain / loss,
     total gain / loss, total investment, current value (columns a type doesn't have are left out; extras go last) */
  mf:[{k:'name',l:'Fund',h:nameCell},{k:'qty',l:'Units',h:r=>uf.format(r.qty)},{k:'avg',l:'Avg. NAV',h:r=>r.avg==null?DASH:price(r.avg)},
    {k:'price',l:'Current NAV',h:priceCell},C_DAY,C_PL('Total gain / loss'),C_INV('Total investment'),C_CUR('Current value')],
  pe:[{k:'name',l:'Company / fund',h:nameCell},{k:'qty',l:'Quantity',h:r=>qf.format(r.qty)},{k:'avg',l:'Avg. price',h:r=>price(r.avg)},
    {k:'price',l:'Current price',h:r=>r.qty > 0 ? price(r.cur/r.qty) : DASH},C_PL('Total gain / loss'),C_INV('Total investment'),C_CUR('Current value'),C_VCHG],
  aif:[{k:'name',l:'Fund',h:nameCell},C_PL('Total gain / loss'),C_INV('Amount invested'),C_CUR('Current value'),C_VCHG],
  retire:[{k:'name',l:'Account',h:nameCell},{k:'dayPL',l:"Today's interest",h:dayCell,sum:'day'},C_PL('Interest earned'),
    C_INV('Total contribution'),C_CUR('Current balance')],
  fd:[{k:'name',l:'Bank',h:nameCell},{k:'start',l:'Start date',h:r=>fmtDate(r.start)},{k:'maturity',l:'Maturity date',h:r=>fmtDate(r.maturity)},
    C_PL('Interest earned'),C_INV('Principal'),C_CUR('Value today'),{k:'matVal',l:'Maturity value',h:r=>money(r.matVal),sum:'money'}],
};
const NOTES = {
  all:'Click an asset type to see its holdings.',
  stocks:'Click any stock to see, right below it, which portfolios hold it and their details.',
  mf:'Click any fund to see which portfolios hold it. NAV is updated once a day.',
  pe:'Unlisted holdings at the value recorded in MProfit (cost unless revalued), so there is no daily gain or loss.',
  aif:'Value is the latest NAV statement value recorded in MProfit, so there is no daily gain or loss.',
  retire:'Balance includes interest accrued so far, as shown in MProfit.',
  fd:'Value today includes interest accrued so far, compounded quarterly.',
  fno:'Click any contract to see its trades.',
  mtf:'Click any stock to see its MTF buys and interest.',
  slbm:'Shares lent through NSE securities lending and borrowing. Click a row to see the fee worked out, or to change or delete it.',
};
function renderAtabs(list){
  const by = byType(list), all = totals(list);
  const chip = (id,label,c,t) => `<button type="button" class="atab" role="tab" aria-selected="${assetType===id}" data-atype="${id}" style="--c:${c}" ${t.count?'':'data-empty'}>
      <span class="al"><span class="dot" style="background:${c}"></span>${label}</span>
      <span class="av">${t.count ? `${compact(t.cur)} · ${t.count}` : 'None yet'}</span></button>`;
  const mt = mtfData(dataView()), fd = fnoData(dataView());
  document.getElementById('atabs').innerHTML = chip('all','All investments','var(--accent)',all)
    + TYPES.map(t=>chip(t.id,t.label,tcol(t.id),by[t.id]) + (t.id==='stocks' ? chip('mtf','MTF','#d97706',{count:mt.open.length, cur:mt.tot.cur}) + (fd.open.length || fd.closed.length ? chip('fno','F&amp;O','#0e7490',{count:fd.open.length, cur:fd.tot.cur}) : '')
      + (SLBL.lend.length || canSave ? chip('slbm','SLBM','#7c3aed',slbmChip(dataView())) : '') : '')).join('');
}
/* ================= MTF (Margin Trading Facility) =================
   MTF buys come from contract notes whose trade line (or section) is marked [MTF]; the trade keeps mtf:true.
   Each MTF buy is a lot; sales take MTF lots first-in-first-out (a sale marked MTF always does; an unmarked sale
   only when the rest of the holding isn't enough). Splits and bonuses scale the open lots.
   Funded amount = lot cost × (100 − your margin %); interest = funded × rate % a year × days / 365, counted from
   the day after the trade (T+1 funding) to the sale or today. Rate and margin are set per portfolio (meta/mtf). */
const MTF_OPEN = new Set();
let FNOC_OPEN = false;  // F&O "Closed & expired" list: closed until the heading is clicked (remembered in this browser)
try{ FNOC_OPEN = localStorage.getItem('rdv-fnoc')==='1'; }catch(e){}
document.addEventListener('click', e=>{
  const b = e.target.closest && e.target.closest('[data-fnoc-tog]'); if(!b) return;
  e.preventDefault(); e.stopPropagation(); FNOC_OPEN = !FNOC_OPEN;
  try{ localStorage.setItem('rdv-fnoc', FNOC_OPEN ? '1' : '0'); }catch(err){}
  renderTable(); requestAnimationFrame(()=>document.querySelector('[data-fnoc-tog]')?.focus());
}, true);
let MTFC_OPEN = false;   // "Closed MTF trades" list: closed until the heading is clicked (remembered in this browser)
try{ MTFC_OPEN = localStorage.getItem('rdv-mtfc')==='1'; }catch(e){}
document.addEventListener('click', e=>{
  const b = e.target.closest && e.target.closest('[data-mtfc-tog]'); if(!b) return;
  e.preventDefault(); e.stopPropagation(); MTFC_OPEN = !MTFC_OPEN;
  try{ localStorage.setItem('rdv-mtfc', MTFC_OPEN ? '1' : '0'); }catch(err){}
  renderTable(); requestAnimationFrame(()=>document.querySelector('[data-mtfc-tog]')?.focus());
}, true);
let MTFCFG = {}, MTFLOTS = [], mtfSetOpen = false, mtfMsg = '', mtfMode = '', mtfEdit = null, mtfPaste = null;
const MTF_DEF_MARGIN = 25;
function mtfCfg(pid){ const c = MTFCFG[pid] || {}, d = MTFCFG.default || {};
  const rate = c.rate!=null && c.rate!=='' ? +c.rate : d.rate!=null && d.rate!=='' ? +d.rate : null;
  const margin = c.margin!=null && c.margin!=='' ? +c.margin : d.margin!=null && d.margin!=='' ? +d.margin : MTF_DEF_MARGIN;
  return {rate, margin}; }
const mtfDays = (from, to) => Math.max(0, Math.round((parseDay(to) - parseDay(from))/864e5));   // calendar days from the buy date
function mtfData(dv){
  const open = [], closed = [], today = todayIso(), pids = new Set(), mtfLeft = new Map();
  for(const [key, list] of TRADES){
    if(!list || !list.some(e=>e.mtf)) continue;
    const pid = key.slice(0, key.indexOf('|')), stock = key.slice(key.indexOf('|')+1);
    if(dv!=='all' && pid!==dv) continue;
    pids.add(pid);
    const {rate, margin} = mtfCfg(pid), r = (rate||0)/100, keep = 1 - margin/100;
    const lots = [];
    let q = (tradeStart(pid, stock, list) || {}).q || 0;
    const takeLots = (qty, e) => { // close MTF lots FIFO
      while(qty > 1e-9 && lots.length){ const L = lots[0], m = Math.min(qty, L.qty), cost = m*L.px, days = mtfDays(L.date, e.date);
        const interest = cost*keep*r*days/365, sell = e.type==='sell' ? m*(+e.wap || +e.price || 0) : null;
        closed.push({pid, pf:P(pid).name, name:stock, qty:m, buyDate:L.date, sellDate:e.date, days, invested:cost, funded:cost*keep, interest,
          sold:sell, pl: sell!=null ? sell - cost : null, plAfter: sell!=null ? sell - cost - interest : null, how: e.type==='sell' ? 'Sold' : 'Moved out'});
        L.qty -= m; qty -= m; if(L.qty <= 1e-9) lots.shift(); }
      return qty; };
    runTrades(list.slice().sort(evOrder), q).forEach(e=>{
      const before = e.after - e.add;
      if(e.type==='buy' && e.mtf) lots.push({qty:+e.qty, px:+e.wap || +e.price, date:e.date});   // broker funds the trade rate (as the MTF sheet does)
      else if((e.type==='split' || e.type==='bonus' || e.to!=null) && before > 0 && e.after > 0){ const f = e.after/before; lots.forEach(L=>{ L.qty *= f; L.px /= f; }); }
      else if(e.type==='sell' && e.mtf){ const left = takeLots(+e.qty, e); if(left > 1e-9) mtfLeft.set(key+'|'+(e.id||e.date+'|'+e.qty), left); }
      const mq = lots.reduce((a,L)=>a+L.qty, 0);
      if(mq > e.after + 1e-9) takeLots(mq - e.after, e);   // an unmarked sale larger than the non-MTF shares
    });
    if(!lots.length) continue;
    const ltp = +((STOCKS[stock]||{}).ltp) || null, prev = +((STOCKS[stock]||{}).prev) || null;
    const qty = lots.reduce((a,L)=>a+L.qty, 0), invested = lots.reduce((a,L)=>a+L.qty*L.px, 0);
    const interest = lots.reduce((a,L)=>a + L.qty*L.px*keep*r*mtfDays(L.date, today)/365, 0);
    const days = Math.round(lots.reduce((a,L)=>a + L.qty*mtfDays(L.date, today), 0)/qty);
    const cur = ltp ? qty*ltp : invested, pl = cur - invested;
    open.push({pid, pf:P(pid).name, name:stock, qty, invested, avg:invested/qty, funded:invested*keep, own:invested*(1-keep), rate, margin, interest,
      perDay: invested*keep*r/365, days, ltp, cur, pl, plPct: invested ? pl/invested*100 : 0, plAfter: pl - interest, plAfterPct: invested ? (pl-interest)/invested*100 : 0,
      dayPL: ltp && prev ? qty*(ltp-prev) : null, first: lots[0].date});
  }
  // MTF trades entered here or pasted from a sheet: each is its own lot, open until marked sold.
  // A lot the same contract-note MTF buy already covers (same portfolio, stock and date) is skipped, so nothing counts twice.
  const fromNotes = new Set();
  for(const [key, list] of TRADES) (list||[]).forEach(e=>{ if(e && e.mtf && e.type==='buy') fromNotes.add(key + '|' + e.date); });
  /* A lot entered here or pasted from a sheet is also closed by the share sales themselves: an MTF sale (as marked in
     the contract note) closes that many shares, and any sale that leaves fewer shares than the open MTF lots closes the
     rest, oldest lot first, at that sale's date and price. So selling the shares closes the MTF position too. */
  const autoSold = new Map();   // lot id → [{qty, date, price}]
  const byKey = new Map();
  MTFLOTS.forEach(L=>{ if(L.status==='S' || fromNotes.has(L.pid + '|' + L.stock + '|' + L.date)) return; const k = L.pid + '|' + L.stock; (byKey.get(k) || byKey.set(k, []).get(k)).push({id:L.id, date:L.date, qty:+L.qty}); });
  byKey.forEach((lots, key)=>{
    const list = TRADES.get(key); if(!list || !list.length) return;
    lots.sort((a,b)=> a.date<b.date ? -1 : a.date>b.date ? 1 : 0);
    const pid = key.slice(0, key.indexOf('|')), stock = key.slice(key.indexOf('|')+1);
    let q = (tradeStart(pid, stock, list) || {}).q || 0;
    runTrades(list.slice().sort(evOrder), q).forEach(e=>{
      if(e.type!=='sell' && e.type!=='writeoff' && e.type!=='mergeout' && e.type!=='xout') return;
      const live = lots.filter(L=>L.qty > 1e-9 && L.date <= e.date), have = live.reduce((a,L)=>a+L.qty, 0); if(!(have > 1e-9)) return;
      const marked = e.mtf ? (mtfLeft.get(key+'|'+(e.id||e.date+'|'+e.qty)) || 0) : 0;
      let need = Math.min(have, Math.max(marked, have - Math.max(0, e.after)));
      const px = e.type==='sell' ? (+e.wap || +e.price || 0) : 0;
      for(const L of live){ if(need <= 1e-9) break; const m = Math.min(need, L.qty); L.qty -= m; need -= m;
        (autoSold.get(L.id) || autoSold.set(L.id, []).get(L.id)).push({qty:m, date:e.date, price:px, how: e.type==='sell' ? 'Sold' : 'Moved out'}); }
    });
  });
  MTFLOTS.forEach(L=>{
    if(dv!=='all' && L.pid!==dv) return;
    if(fromNotes.has(L.pid + '|' + L.stock + '|' + L.date)) return;
    const gone = autoSold.get(L.id);
    if(gone && L.status!=='S'){
      const c = mtfCfg(L.pid), rate = L.rate!=null && L.rate!=='' ? +L.rate : c.rate, r = (rate||0)/100, keep = 1 - c.margin/100;
      pids.add(L.pid);
      gone.forEach(g=>{ const invested = g.qty*(+L.price), funded = invested*keep, days = mtfDays(L.date, g.date), interest = funded*r*days/365, sold = g.price ? g.qty*g.price : null;
        closed.push({pid:L.pid, pf:P(L.pid).name, name:L.stock, qty:g.qty, buyDate:L.date, sellDate:g.date, days, invested, funded, interest,
          sold, pl: sold!=null ? sold - invested : null, plAfter: sold!=null ? sold - invested - interest : null, how:g.how, lotId:L.id, auto:true}); });
      const left = +L.qty - gone.reduce((a,g)=>a+g.qty, 0);
      if(left <= 1e-9) return;
      L = {...L, qty:left};
    }
    pids.add(L.pid);
    const c = mtfCfg(L.pid), rate = L.rate!=null && L.rate!=='' ? +L.rate : c.rate, r = (rate||0)/100, margin = c.margin, keep = 1 - margin/100;
    const qty = +L.qty, invested = qty*(+L.price), funded = invested*keep;
    if(L.status==='S'){
      const days = mtfDays(L.date, L.sellDate || today), interest = funded*r*days/365, sold = L.sellPrice ? qty*(+L.sellPrice) : null;
      closed.push({pid:L.pid, pf:P(L.pid).name, name:L.stock, qty, buyDate:L.date, sellDate:L.sellDate || today, days, invested, funded, interest,
        sold, pl: sold!=null ? sold - invested : null, plAfter: sold!=null ? sold - invested - interest : null, how:'Sold', lotId:L.id});
      return; }
    const st = STOCKS[L.stock] || {}, ltp = +st.ltp || null, prev = +st.prev || null, days = mtfDays(L.date, today), interest = funded*r*days/365;
    const cur = ltp ? qty*ltp : invested, pl = cur - invested;
    open.push({pid:L.pid, pf:P(L.pid).name, name:L.stock, qty, invested, avg:+L.price, funded, own:invested - funded, rate, margin, interest,
      perDay: funded*r/365, days, ltp, cur, pl, plPct: invested ? pl/invested*100 : 0, plAfter: pl - interest, plAfterPct: invested ? (pl-interest)/invested*100 : 0,
      dayPL: ltp && prev ? qty*(ltp-prev) : null, first:L.date, lotId:L.id, broker:L.broker||''});
  });
  const sum = (a, k) => a.reduce((s,x)=>s + (x[k]||0), 0);
  const tot = {invested:sum(open,'invested'), funded:sum(open,'funded'), own:sum(open,'own'), interest:sum(open,'interest'), perDay:sum(open,'perDay'),
    cur:sum(open,'cur'), pl:sum(open,'pl'), plAfter:sum(open,'plAfter'), dayPL:sum(open,'dayPL')};
  tot.plPct = tot.invested ? tot.pl/tot.invested*100 : 0; tot.plAfterPct = tot.invested ? tot.plAfter/tot.invested*100 : 0;
  const ctot = {qty:sum(closed,'qty'), invested:sum(closed,'invested'), interest:sum(closed,'interest'), pl:sum(closed,'pl'), plAfter:sum(closed,'plAfter')};
  return {open, closed:closed.sort((a,b)=> a.sellDate<b.sellDate ? 1 : -1), tot, ctot, pids:[...pids], noRate:open.some(x=>x.rate==null)};
}
/* One-off corrections to hand-entered MTF lots, to match the owner's MTF sheet of 1 Dec 2026:
   Gravita (Abhay) 3,370 → 3,270 and Navin Fluorine (Abhay) 500 → 225 after the 20 Nov sales; Divi's (Abhay) sold on 20 Nov. */
const MTF_LOT_PATCH = {id:'sheet-2026-12-01', fix:{'mtf-sheet-03':{qty:3270}, 'mtf-sheet-06':{qty:225}, 'mtf-sheet-05':{status:'S', sellDate:'2026-11-20', sellPrice:11131.57}}};
let MTF_PATCHES = [], mtfPatching = false;
function mtfApplyPatch(lots){
  if(MTF_PATCHES.includes(MTF_LOT_PATCH.id)) return {lots, changed:false};
  let changed = false;
  const out = lots.map(L=>{ const f = MTF_LOT_PATCH.fix[L.id]; if(!f) return L; changed = true; return {...L, ...f}; });
  return {lots:out, changed};
}
async function mtfPersistPatch(){
  if(mtfPatching) return; mtfPatching = true;
  try{ const u = await window.claude.use('user'); if(u && await u.canEdit()) await mtfWrite(MTFCFG, MTFLOTS); }catch(e){}
  mtfPatching = false;
}
async function mtfWrite(cfg, lots){
  const patches = MTF_PATCHES.includes(MTF_LOT_PATCH.id) ? MTF_PATCHES : [...MTF_PATCHES, MTF_LOT_PATCH.id];
  await DB.doc('meta/mtf').set({cfg, lots, patches, updatedAt:new Date().toISOString()});
  MTF_PATCHES = patches;
  MTFCFG = cfg; MTFLOTS = lots;
}
async function mtfSaveCfg(){
  const cfg = {};
  document.querySelectorAll('[data-mtfcfg]').forEach(i=>{ const [pid, f] = i.dataset.mtfcfg.split('|'), v = i.value.trim();
    if(v==='' || !isFinite(+v)) return; (cfg[pid] ||= {})[f] = +v; });
  try{ await mtfWrite(cfg, MTFLOTS); mtfSetOpen = false; mtfMsg = 'MTF settings saved.'; }
  catch(err){ mtfMsg = 'Could not save: only the owner and editors can change MTF settings.'; }
  renderTable();
}
const mtfNorm = t => String(t||'').toLowerCase().replace(/[^a-z0-9]/g, '');
/* "RAJESH KUMAR" + broker → the portfolio: every word of the holder in the portfolio's name; Emkay accounts only for an Emkay broker */
function mtfFindPf(holder, broker){
  const words = String(holder||'').toLowerCase().split(/[^a-z]+/).filter(Boolean); if(!words.length) return null;
  const emk = /emkay/i.test(broker||'');
  const hits = PORTFOLIOS.filter(p=>{ const nm = p.name.toLowerCase(); return words.every(w=>nm.split(/[^a-z]+/).includes(w)); });
  return hits.find(p=>/emkay/i.test(p.name)===emk) || hits[0] || null;
}
/* "NSE:LLOYDSME" → "Lloyds Metals and Energy": the exchange symbol first, else the stock whose name starts with it (preferring this portfolio's) */
function mtfFindStock(txt, pid){
  const raw = String(txt||'').trim(), sym = raw.replace(/^(NSE|BSE)\s*:\s*/i, '').toUpperCase();
  if(STOCKS[raw]) return raw;
  const bySym = Object.keys(SYMS||{}).filter(n=>String(SYMS[n]).toUpperCase().split(':')[1]===sym);
  if(bySym.length) return bySym.find(n=>TRADES.has(pid+'|'+n)) || bySym[0];
  const k = mtfNorm(sym); if(!k) return null;
  const names = [...new Set([...Object.keys(STOCKS), ...[...TRADES.keys()].map(x=>x.slice(x.indexOf('|')+1))])];
  const hits = names.filter(n=>mtfNorm(n).startsWith(k)).sort((a,b)=> (TRADES.has(pid+'|'+b)?1:0) - (TRADES.has(pid+'|'+a)?1:0) || a.length - b.length);
  return hits[0] || null;
}
function mtfParse(text){
  const out = [];
  String(text||'').split(/\r?\n/).forEach(line=>{
    if(!line.trim() || /holder\s*name/i.test(line)) return;
    const c = (line.includes('\t') ? line.split('\t') : line.split(/\s{2,}|,(?=\S)/)).map(x=>x.trim());
    if(c.length < 7 || !c[0]){ return; }
    const [holder, broker, stockTxt, dateTxt, status, qtyTxt, rateTxt] = c;
    const num = t => { const v = parseFloat(String(t||'').replace(/[,₹\s]/g,'')); return isFinite(v) ? v : null; };
    const pf = mtfFindPf(holder, broker), date = cnDate(dateTxt), qty = num(qtyTxt), price = num(rateTxt);
    const stock = pf ? mtfFindStock(stockTxt, pf.id) : null;
    const err = !pf ? `No portfolio for “${holder}”` : !stock ? `Stock “${stockTxt}” not found` : !date ? `Date “${dateTxt}” not read` : !(qty>0) ? 'Quantity missing' : !(price>0) ? 'Buy rate missing' : '';
    const dup = !err && MTFLOTS.some(L=>L.pid===pf.id && L.stock===stock && L.date===date && +L.qty===qty);
    out.push({holder, broker, stockTxt, sym:/^(NSE|BSE):/i.test(stockTxt) ? stockTxt.toUpperCase().replace(/\s+/g,'') : '', pid:pf && pf.id, stock, date, qty, price, status:/^s/i.test(status||'') ? 'S' : 'H', err, dup});
  });
  return out;
}
async function mtfAddPasted(){
  const add = (mtfPaste||[]).filter(r=>!r.err && !r.dup);
  if(!add.length) return;
  const lots = MTFLOTS.concat(add.map((r,i)=>({id:`mtf-${Date.now().toString(36)}-${i}`, pid:r.pid, stock:r.stock, sym:r.sym, broker:r.broker||'', date:r.date, qty:r.qty, price:r.price, status:r.status})));
  try{ await mtfWrite(MTFCFG, lots); mtfMsg = `Added ${add.length} MTF trade${add.length===1?'':'s'}.`; mtfMode = ''; mtfPaste = null; }
  catch(err){ mtfMsg = 'Could not save: only the owner and editors can add MTF trades.'; }
  renderTable();
}
async function mtfSaveForm(){
  const g = id => (document.getElementById(id)||{}).value || '';
  const pid = g('mtf-f-pid'), stock = g('mtf-f-stock').trim(), date = g('mtf-f-date'), qty = +g('mtf-f-qty'), price = +g('mtf-f-price');
  const rate = g('mtf-f-rate').trim(), status = g('mtf-f-status'), sellDate = g('mtf-f-sdate'), sellPrice = +g('mtf-f-sprice');
  const msg = document.getElementById('mtf-f-msg');
  const bad = !pid ? 'Pick a portfolio.' : !stock ? 'Enter the stock.' : !date ? 'Enter the buy date.' : !(qty>0) ? 'Enter the quantity.' : !(price>0) ? 'Enter the buy rate.'
    : status==='S' && !sellDate ? 'Enter the sell date.' : '';
  if(bad){ if(msg){ msg.className = 'msg err'; msg.textContent = bad; } return; }
  const lot = {id: mtfEdit || `mtf-${Date.now().toString(36)}`, pid, stock, broker:g('mtf-f-broker').trim(), date, qty, price, status};
  const old = MTFLOTS.find(L=>L.id===mtfEdit); if(old && old.sym) lot.sym = old.sym;
  if(rate!=='' && isFinite(+rate)) lot.rate = +rate;
  if(status==='S'){ lot.sellDate = sellDate; if(sellPrice>0) lot.sellPrice = sellPrice; }
  const lots = mtfEdit ? MTFLOTS.map(L=>L.id===mtfEdit ? lot : L) : MTFLOTS.concat([lot]);
  try{ await mtfWrite(MTFCFG, lots); mtfMsg = mtfEdit ? 'MTF trade updated.' : 'MTF trade added.'; mtfMode = ''; mtfEdit = null; }
  catch(err){ if(msg){ msg.className = 'msg err'; msg.textContent = 'Could not save: only the owner and editors can change MTF trades.'; } return; }
  renderTable();
}
async function mtfDelete(id){
  try{ await mtfWrite(MTFCFG, MTFLOTS.filter(L=>L.id!==id)); mtfMsg = 'MTF trade removed.'; mtfMode = ''; mtfEdit = null; }
  catch(err){ mtfMsg = 'Could not remove: only the owner and editors can change MTF trades.'; }
  renderTable();
}
function renderMtfForm(){
  const L = MTFLOTS.find(x=>x.id===mtfEdit) || {status:'H', date:todayIso()}, v = x => x==null ? '' : esc(String(x));
  const pfs = PORTFOLIOS.filter(p=>p.id!=='all');
  return `<div class="mtf-set mtf-form"><b>${mtfEdit ? 'Edit MTF trade' : 'Add an MTF trade'}</b>
    <div class="mtf-grid">
      <label>Portfolio<select id="mtf-f-pid">${pfs.map(p=>`<option value="${p.id}" ${p.id===(L.pid || (dataView()!=='all' ? dataView() : '')) ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>
      <label>Stock<input id="mtf-f-stock" list="mtf-stocks" value="${v(L.stock)}" placeholder="e.g. Gravita India"><datalist id="mtf-stocks">${Object.keys(STOCKS).sort().map(n=>`<option value="${esc(n)}"></option>`).join('')}</datalist></label>
      <label>Broker<input id="mtf-f-broker" value="${v(L.broker)}" placeholder="e.g. HDFC"></label>
      <label>Buy date<input id="mtf-f-date" type="date" value="${v(L.date)}"></label>
      <label>Quantity<input id="mtf-f-qty" type="number" min="0" step="1" value="${v(L.qty)}"></label>
      <label>Buy rate (₹)<input id="mtf-f-price" type="number" min="0" step="0.01" value="${v(L.price)}"></label>
      <label>Interest (% a year)<input id="mtf-f-rate" type="number" min="0" step="0.01" value="${v(L.rate)}" placeholder="from settings"></label>
      <label>Status<select id="mtf-f-status"><option value="H" ${L.status!=='S'?'selected':''}>Holding</option><option value="S" ${L.status==='S'?'selected':''}>Sold</option></select></label>
      <label>Sell date<input id="mtf-f-sdate" type="date" value="${v(L.sellDate)}"></label>
      <label>Sell rate (₹)<input id="mtf-f-sprice" type="number" min="0" step="0.01" value="${v(L.sellPrice)}"></label>
    </div>
    <div class="btnrow" style="margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-mtf-fsave>${mtfEdit ? 'Save changes' : 'Add MTF trade'}</button>
      <button type="button" class="btn sm" data-mtf-close>Cancel</button>${mtfEdit ? `<button type="button" class="btn sm danger" data-mtf-del="${esc(mtfEdit)}">Remove</button>` : ''}
      <span class="msg" id="mtf-f-msg" role="status">Sold shares: set Status to Sold with the sell date and rate; interest then stops on the sell date.</span></div></div>`;
}
function renderMtfPaste(){
  const rows = mtfPaste;
  return `<div class="mtf-set mtf-form"><b>Paste MTF trades from your sheet</b>
    <p class="msg">Copy the rows from your sheet (with the columns Holder name, Broker, Stock name, Buy date, Status, Buy qty, Buy rate — the columns after that are worked out here) and paste them below.</p>
    <textarea id="mtf-paste" rows="5" placeholder="RAJESH KUMAR&#9;HDFC&#9;NSE:ACUTAAS&#9;18-02-2026&#9;H&#9;3000&#9;2,141.00 …"></textarea>
    <div class="btnrow" style="margin-top:8px"><button type="button" class="btn sm" data-mtf-read>Read rows</button><button type="button" class="btn sm" data-mtf-close>Cancel</button></div>
    ${rows ? `<div class="mtf-set-scroll" style="margin-top:10px"><table data-nosort><thead><tr><th>Portfolio</th><th>Stock</th><th>Buy date</th><th>Qty</th><th>Buy rate</th><th>Status</th><th></th></tr></thead><tbody>
      ${rows.map(r=>`<tr><td>${r.pid ? esc(P(r.pid).name) : esc(r.holder)}</td><td>${esc(r.stock || r.stockTxt)}${r.sym && r.stock ? ` <small class="msg">${esc(r.sym)}</small>` : ''}</td><td>${r.date ? fmtDate(r.date) : ''}</td>
        <td>${r.qty!=null ? qf.format(r.qty) : ''}</td><td>${r.price!=null ? inr.format(r.price) : ''}</td><td>${r.status==='S' ? 'Sold' : 'Holding'}</td>
        <td>${r.err ? `<span class="down">${esc(r.err)}</span>` : r.dup ? '<span class="msg">Already added</span>' : '<span class="up">Ready</span>'}</td></tr>`).join('') || '<tr><td colspan="7">No rows found. Paste the rows copied from the sheet.</td></tr>'}
      </tbody></table></div>
      <div class="btnrow" style="margin-top:8px"><button type="button" class="btn primary sm" data-mtf-addp ${rows.some(r=>!r.err && !r.dup) ? '' : 'disabled'}>Add ${rows.filter(r=>!r.err && !r.dup).length} MTF trades</button></div>` : ''}</div>`;
}
function renderMtfSettings(){
  const pfs = PORTFOLIOS.filter(p=>p.id!=='all');
  const v = x => x==null || x==='' ? '' : x;
  return `<div class="mtf-set"><div class="mtf-set-scroll"><table data-nosort><thead><tr><th>Portfolio</th><th>Interest (% a year)</th><th>Your margin (%)</th></tr></thead><tbody>
    <tr><td><b>All portfolios (default)</b></td><td><input type="number" step="0.01" min="0" max="60" data-mtfcfg="default|rate" value="${v((MTFCFG.default||{}).rate)}" placeholder="e.g. 15"></td>
      <td><input type="number" step="1" min="0" max="100" data-mtfcfg="default|margin" value="${v((MTFCFG.default||{}).margin)}" placeholder="${MTF_DEF_MARGIN}"></td></tr>
    ${pfs.map(p=>`<tr><td>${esc(p.name)}</td><td><input type="number" step="0.01" min="0" max="60" data-mtfcfg="${p.id}|rate" value="${v((MTFCFG[p.id]||{}).rate)}" placeholder="default"></td>
      <td><input type="number" step="1" min="0" max="100" data-mtfcfg="${p.id}|margin" value="${v((MTFCFG[p.id]||{}).margin)}" placeholder="default"></td></tr>`).join('')}
    </tbody></table></div>
    <div class="btnrow" style="margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-mtf-save>Save MTF settings</button><button type="button" class="btn sm" data-mtf-set>Close</button>
      <span class="msg">Rate: the broker's MTF interest rate a year. Margin: the share you paid yourself (the broker funds the rest). Leave a portfolio blank to use the default.</span></div></div>`;
}
function renderMtf(dv){
  const panel = document.getElementById('mtf-panel'), tbl = document.getElementById('tbl'), md = mtfData(dv);
  document.getElementById('hold-title').textContent = dv==='all' ? 'Combined · MTF' : `${P(dv).name}'s MTF`;
  const q = query.trim().toLowerCase();
  // one row per company (per company and portfolio when one portfolio is open); its buys open underneath
  const G = new Map();
  md.open.forEach(r=>{ const k = (dv==='all' ? '' : r.pid) + '|' + r.name;
    const g = G.get(k) || G.set(k, {key:k, name:r.name, lots:[], pfs:new Set(), brokers:new Set(), qty:0, invested:0, funded:0, own:0, interest:0, perDay:0, cur:0, pl:0, plAfter:0, dayPL:null, ltp:r.ltp, first:r.first, wd:0, rates:new Set(), margins:new Set()}).get(k);
    (g.pids ||= new Set()).add(r.pid); g.lots.push(r); g.pfs.add(r.pf); if(r.broker) g.brokers.add(r.broker); g.rates.add(r.rate); g.margins.add(r.margin);
    ['qty','invested','funded','own','interest','perDay','cur','pl','plAfter'].forEach(f=>{ g[f] += r[f]||0; });
    if(r.dayPL!=null) g.dayPL = (g.dayPL||0) + r.dayPL; if(r.first < g.first) g.first = r.first; g.wd += r.days*r.invested; });
  const rows = [...G.values()].map(g=>({...g, avg:g.invested/g.qty, days:Math.round(g.wd/(g.invested||1)), plPct:g.invested ? g.pl/g.invested*100 : 0, plAfterPct:g.invested ? g.plAfter/g.invested*100 : 0,
      rate:g.rates.size===1 ? [...g.rates][0] : 'mixed', margin:g.margins.size===1 ? [...g.margins][0] : null, lots:g.lots.sort((a,b)=>a.first<b.first?-1:1),
      ...(()=>{ const st = STOCKS[g.name] || {}, ltp = +st.ltp || null, prev = +st.prev || null, chg = ltp && prev ? ltp - prev : 0;
        return {price: ltp || g.invested/g.qty, dayChg: chg, dayChgPct: prev ? chg/prev*100 : 0, dayPct: g.dayPL!=null && g.cur - g.dayPL ? g.dayPL/(g.cur - g.dayPL)*100 : 0}; })()}))
    .filter(r=>!q || r.name.toLowerCase().includes(q) || [...r.pfs].some(n=>n.toLowerCase().includes(q)));
  const T0 = md.tot, perMonth = T0.perDay*30;
  panel.hidden = false;
  // keep what is typed in the MTF forms when live prices redraw the table
  const formKey = mtfMode + '|' + (mtfEdit||''), kept = {};
  if(panel.dataset.form===formKey) panel.querySelectorAll('input[id],select[id],textarea[id]').forEach(el=>{ kept[el.id] = el.value; });
  panel.dataset.form = formKey;
  queueMicrotask(()=>Object.entries(kept).forEach(([id, v])=>{ const el = document.getElementById(id); if(el && el.value!==v) el.value = v; }));
  panel.innerHTML = `${md.noRate ? '<p class="msg warnc"><b>Set the MTF interest rate</b> (Actions → MTF settings) to see interest and the gain after interest.</p>' : ''}
    ${mtfMsg ? `<p class="msg ${/Could not/.test(mtfMsg)?'err':'ok'}" role="status">${esc(mtfMsg)}</p>` : ''}
    ${mtfSetOpen ? renderMtfSettings() : ''}
    ${mtfMode==='form' ? renderMtfForm() : mtfMode==='paste' ? renderMtfPaste() : ''}
    `;
  panel.hidden = !panel.textContent.trim() && !panel.querySelector('input,textarea,select');
  if(!md.open.length && !md.closed.length){
    tbl.className = 'tbl-mtf';
    tbl.innerHTML = `<tbody><tr><td class="empty" style="position:static"><div class="mtf-empty">No MTF trades yet${dv==='all' ? '' : ` in ${esc(P(dv).name)}`}. Add them with <b>+ Add MTF trade</b> or <b>Paste from sheet</b>. Contract notes whose trades are marked <b>[MTF]</b> (Margin Trading Financed) also show up here by themselves.</div></td></tr></tbody>`;
    return;
  }
  /* Same layout as the Stocks table; click a row to see each MTF buy underneath (with Edit) */
  const gainCell = (v, pc) => two(signed(v), `${arrow(v)} ${pct(pc)}`, tone(v));
  const mName = r => { const tools = chBtn({type:'stocks', key:r.name, closed:false}) + tvLink({type:'stocks', key:r.name, closed:false}) + pidDots(r.pids||[]);
    return `<div class="stk"><div>${CHEV}<div><span class="nm">${esc(r.name)}</span></div></div><span class="stk-tools">${tools}</span></div>`; };
  const cols = [
    {k:'name', l:'Stock', h:mName},
    {k:'qty', l:'Qty', h:r=>qf.format(r.qty)},
    {k:'avg', l:'Avg. buy price', h:r=>price(r.avg)},
    {k:'price', l:'Current price', h:r=>r.ltp ? priceCell(r) : '<span class="msg">no price yet</span>'},
    {k:'dayPL', l:"Day's gain / loss", h:r=>r.dayPL==null ? DASH : gainCell(r.dayPL, r.dayPct)},
    {k:'plAfter', l:'Total gain / loss', h:r=>r.rate==null ? gainCell(r.pl, r.plPct) : `<span title="Before interest ${signed(r.pl)} · MTF interest ${money(r.interest)}">${gainCell(r.plAfter, r.plAfterPct)}</span>`},
    {k:'invested', l:'Total investment', h:r=>money(r.invested)},
    {k:'cur', l:'Current value', h:r=>money(r.cur)}];
  sortRows(rows, cols);
  const dayT = T0.dayPL, dayPctT = T0.cur - dayT ? dayT/(T0.cur - dayT)*100 : 0;
  const foot = `<td>Total · ${rows.length} stock${rows.length===1?'':'s'} · ${md.open.length} MTF buy${md.open.length===1?'':'s'}</td><td></td><td></td><td></td>
    <td>${gainCell(dayT, dayPctT)}</td><td><span title="Before interest ${signed(T0.pl)} · MTF interest ${money(T0.interest)}">${gainCell(T0.plAfter, T0.plAfterPct)}</span></td><td>${money(T0.invested)}</td><td>${money(T0.cur)}</td>`;
  const lotGrid = r => {
    const multi = r.lots.length > 1;
    const head = ['Bought on','Portfolio','Qty','Buy rate','Investment','Broker funded','Days','Interest','Current value','Gain after interest',''];
    const line = (l, cls, first) => `<div class="xr ${cls}"><span>${first}</span><span>${cls==='xt' ? '' : esc(l.pf)+(l.broker ? ' · '+esc(l.broker) : '')}</span><span>${qf.format(l.qty)}</span><span>${price(l.avg)}</span>
      <span>${money(l.invested)}</span><span>${money(l.funded)}</span><span>${cls==='xt' ? '' : l.days}</span><span class="${l.interest>0.5?'down':''}">${l.rate==null ? 'Set rate' : money(l.interest)}</span><span>${money(l.cur)}</span>
      <span>${l.rate==null ? '—' : `<span class="${tone(l.plAfter)}">${signed(l.plAfter)} · ${pct(l.plAfterPct)}</span>`}</span>
      <span>${l.lotId && canSave ? `<button type="button" class="linkbtn" data-mtf-edit="${esc(l.lotId)}">Edit</button>` : ''}</span></div>`;
    return `<div class="xpanel"><div class="xtop"><span><b>${r.lots.length} MTF buy${multi?'s':''}</b> of ${esc(r.name)} · ${esc([...r.pfs].join(', '))}<span class="xhint">Broker funded ${money(r.funded)} · interest so far ${money(r.interest)} (${money(r.perDay)} a day) · gain before interest ${signed(r.pl)}${canSave ? ' · Edit a buy to change it or mark it sold' : ''}</span></span></div>
      <div class="xscroll"><div class="xgrid" style="grid-template-columns:max-content repeat(${head.length-1}, auto)">
        <div class="xr xh">${head.map(h=>`<span>${h}</span>`).join('')}</div>
        ${r.lots.map(l=>line(l, '', fmtDate(l.first))).join('')}
        ${multi ? line({...r, avg:r.avg}, 'xt', `Total · ${r.lots.length} buys`) : ''}
      </div></div></div>`; };
  tbl.className = 'tbl-mtf tbl-stocks';
  const mTotM = mcard({cls:'mc-tot', top:`${rows.length} stocks · interest ${money(T0.interest)}`, name:'<span>Total</span>', pl:T0.plAfter, plPct:T0.plAfterPct, invested:T0.invested, cur:T0.cur, day:dayT, dayPct:dayPctT});
  tbl.innerHTML = headRow(cols, effSort, sortDirFor(), 'sort').replace('</thead>', `<tr class="tot-row">${foot}${mTotM}</tr></thead>`) + `<tbody>${rows.map(r=>{
      const open = MTF_OPEN.has(r.key);
      const mc = mcard({top:`${qf.format(r.qty)} qty · Avg ${price(r.avg)} · ${r.lots.length} buy${r.lots.length===1?'':'s'}`, name:`${CHEV}<span>${esc(r.name)}</span>${chBtn({type:'stocks', key:r.name, closed:false})}`,
        pl: r.rate==null ? r.pl : r.plAfter, plPct: r.rate==null ? r.plPct : r.plAfterPct, invested:r.invested, ltp:r.ltp, ltpPct:r.dayChgPct, cur:r.cur, day:r.dayPL, dayPct:r.dayPct,
        r4: r.dayPL==null && r.rate!=null ? `Interest <span class="down">${money(r.interest)}</span>` : ''});
      return `<tr tabindex="0" data-mtfrow="${esc(r.key)}" aria-expanded="${open}" aria-label="${esc(r.name)}, ${open?'hide':'show'} its MTF buys">${cols.map(c=>`<td>${c.h(r)}</td>`).join('')}${mc}</tr>`
        + (open ? `<tr class="xrow"><td colspan="${cols.length}">${lotGrid(r)}</td></tr>` : ''); }).join('')
    || `<tr><td colspan="${cols.length}" class="empty" style="position:static">${q ? `No MTF holdings match “${esc(query)}”.` : 'No open MTF holdings.'}</td></tr>`}</tbody>`
    + (md.closed.length ? `<tbody class="mtf-closed"><tr class="sep"><td colspan="${cols.length}"><button type="button" class="mtfc-tog" data-mtfc-tog aria-expanded="${MTFC_OPEN}"><span class="mtfc-chev" aria-hidden="true"></span><b>Closed MTF trades</b> · ${md.closed.length} · gain after interest <span class="${tone(md.ctot.plAfter)}">${signed(md.ctot.plAfter)}</span> (interest paid ${money(md.ctot.interest)})<span class="mtfc-hint">${MTFC_OPEN ? 'Hide' : 'Show'}</span></button></td></tr>
      ${(MTFC_OPEN ? md.closed.slice(0, 50) : []).map(c=>`<tr class="zero-row"><td><div class="stk"><div><span class="xchev" aria-hidden="true"></span><div><span class="nm">${esc(c.name)}${c.lotId && canSave ? ` <button type="button" class="linkbtn" data-mtf-edit="${esc(c.lotId)}">Edit</button>` : ''}</span><span class="sname">${dv==='all' ? esc(c.pf)+' · ' : ''}${fmtDate(c.buyDate)} → ${fmtDate(c.sellDate)} · ${c.days} days</span></div></div></div></td>
        <td>${qf.format(c.qty)}</td><td>${price(c.invested/c.qty)}</td><td>${c.sold!=null ? two(price(c.sold/c.qty), 'sell price') : DASH}</td><td>${DASH}</td>
        <td>${c.plAfter!=null ? `<span title="Interest ${money(c.interest)}">${gainCell(c.plAfter, c.invested ? c.plAfter/c.invested*100 : 0)}</span>` : DASH}</td><td>${money(c.invested)}</td><td>${c.sold!=null ? two(money(c.sold), 'sold for') : DASH}</td></tr>`).join('')}</tbody>` : '');
}
/* ================= F&O (futures & options) =================
   Trades come from contract notes (saved with the note in contracts/<id>.fno). Each contract is a position per portfolio:
   lots first-in-first-out, a buy closing a short and a sell closing a long; rates include brokerage and charges.
   Prices: the live feed adds each open contract's Kite symbol (live/prices.f). */
const FNO_IDX = {NIFTY:'NSE:NIFTY 50', BANKNIFTY:'NSE:NIFTY BANK', FINNIFTY:'NSE:NIFTY FIN SERVICE', MIDCPNIFTY:'NSE:NIFTY MID SELECT', NIFTYNXT50:'NSE:NIFTY NEXT 50', SENSEX:'BSE:SENSEX', BANKEX:'BSE:BANKEX'};
const FNO_OPEN = new Set();
const fnoPx = sym => { const v = LIVE && LIVE.f && LIVE.f[String(sym).toUpperCase()]; return v && +v[0] > 0 ? {ltp:+v[0], prev:+v[1] > 0 ? +v[1] : null} : null; };
const fnoStockOf = under => Object.keys(SYMS||{}).find(n=>String(SYMS[n]).toUpperCase()==='NSE:'+under) || null;
function fnoSpot(under){ const v = fnoPx(FNO_IDX[under] || 'NSE:'+under); if(v) return v.ltp; const n = fnoStockOf(under); return n && STOCKS[n] && +STOCKS[n].ltp || null; }
function fnoTrades(){
  const out = [];
  CONTRACTS.forEach(c=>(c.fno||[]).forEach((t,i)=>out.push({...t, cid:t.cid || t.id, pid:c.pid, date:c.date, cnNo:c.cnNo||'', broker:c.broker||'', seq:i})));
  return out.sort((a,b)=> a.date<b.date ? -1 : a.date>b.date ? 1 : a.seq-b.seq);
}
function fnoSymsOpen(){
  const d = fnoData('all'), set = new Set();
  d.open.forEach(r=>{ set.add(r.kite); set.add(FNO_IDX[r.under] || 'NSE:'+r.under); });
  return [...set];
}
function fnoData(dv){
  const today = todayIso(), G = new Map();
  fnoTrades().forEach(t=>{ if(dv!=='all' && t.pid!==dv) return; const k = t.pid+'|'+t.cid; (G.get(k) || G.set(k, []).get(k)).push(t); });
  const open = [], closed = [];
  G.forEach((list, key)=>{
    const c = list[0], lots = []; let realized = 0, closedQty = 0;
    list.forEach(t=>{
      let rem = t.side==='buy' ? +t.qty : -t.qty; const px = +t.price || +t.wap;
      while(Math.abs(rem) > 1e-9 && lots.length && Math.sign(lots[0].q) !== Math.sign(rem)){
        const L = lots[0], m = Math.min(Math.abs(rem), Math.abs(L.q));
        realized += L.q > 0 ? (px - L.px)*m : (L.px - px)*m; closedQty += m;
        L.q -= Math.sign(L.q)*m; rem -= Math.sign(rem)*m; if(Math.abs(L.q) < 1e-9) lots.shift(); }
      if(Math.abs(rem) > 1e-9) lots.push({q:rem, px, date:t.date});
    });
    const spot = fnoSpot(c.under);
    let expired = false, settle = null;
    if(lots.length && today > c.expiry){   // still open after expiry: settled at intrinsic value (estimated from the current share price)
      settle = c.kind==='FUT' ? spot : spot==null ? null : Math.max(0, c.opt==='CE' ? spot - c.strike : c.strike - spot);
      if(settle!=null){ lots.forEach(L=>{ realized += L.q > 0 ? (settle - L.px)*Math.abs(L.q) : (L.px - settle)*Math.abs(L.q); closedQty += Math.abs(L.q); }); lots.length = 0; expired = true; }
    }
    const base = {key, pid:c.pid, pf:P(c.pid).name, cid:c.cid, kind:c.kind, under:c.under, expiry:c.expiry, opt:c.opt, strike:c.strike, kite:c.kite,
      name: c.kind==='FUT' ? `${c.under} FUT` : `${c.under} ${c.strike} ${c.opt}`, trades:list, realized, spot};
    if(!lots.length){ closed.push({...base, qty:closedQty, pl:realized, expired, settle, last: expired ? c.expiry : list[list.length-1].date}); return; }
    const q = lots.reduce((a,L)=>a+L.q, 0), Q = Math.abs(q), sign = q > 0 ? 1 : -1, avg = lots.reduce((a,L)=>a+Math.abs(L.q)*L.px, 0)/Q;
    const px = fnoPx(c.kite), ltp = px ? px.ltp : null, prev = px ? px.prev : null;
    const invested = Q*avg, cur = Q*(ltp ?? avg), pl = sign*(ltp!=null ? ltp - avg : 0)*Q;
    const dayPL = ltp!=null && prev ? sign*(ltp - prev)*Q : null;
    const stock = fnoStockOf(c.under), held = stock ? holdQty(c.pid, stock) : 0;
    const itm = spot!=null && c.kind==='OPT' ? (c.opt==='CE' ? spot > c.strike : spot < c.strike) : null;
    open.push({...base, q, qty:Q, side: sign>0 ? 'Long' : 'Short', avg, invested, ltp, prev, price: ltp ?? avg, cur, pl, plPct: invested ? pl/invested*100 : 0,
      dayPL, dayPct: prev ? sign*(ltp-prev)/prev*100 : 0, dayChg: ltp!=null && prev ? ltp - prev : 0, dayChgPct: prev ? (ltp-prev)/prev*100 : 0,
      daysLeft: Math.max(0, Math.round((parseDay(c.expiry) - parseDay(today))/864e5)), itm, covered: sign<0 && c.opt==='CE' && held >= Q, held, first: lots[0].date});
  });
  const sum = (a, k) => a.reduce((s,x)=>s + (x[k]||0), 0);
  const tot = {invested:sum(open,'invested'), cur:sum(open,'cur'), pl:sum(open,'pl'), dayPL:sum(open,'dayPL'), realized:sum(open,'realized') + sum(closed,'pl'),
    shortPrem:sum(open.filter(r=>r.q<0),'invested'), longPrem:sum(open.filter(r=>r.q>0),'invested')};
  tot.plPct = tot.invested ? tot.pl/tot.invested*100 : 0;
  return {open, closed:closed.sort((a,b)=> a.last<b.last ? 1 : -1), tot, noPrice: open.some(r=>r.ltp==null)};
}
/* ================= SLBM (shares lent through NSE securities lending and borrowing) =================
   One document per lend order in the "slblend" collection: account, stock, order and expiry dates, shares,
   fee a share, gross fee (typed only when fills came at different prices), brokerage %, other charges.
   Brokerage = gross × the broker's % (15% or 5% so far), GST = 18% of the brokerage, net income = gross −
   brokerage − GST − other charges. Each part is rounded to the paisa, as on the contract note.
   The fee is income, not an investment, so SLBM is not added to the investment totals. */
var SLBL = {lend:[], form:null, del:'', msg:''};
const SLBM_OPEN = new Set();
const SLB_GST = 18, r2 = v => Math.round((+v||0)*100)/100;
const slbCalc = r => { const g = r2(+r.gross || (+r.qty||0)*(+r.fee||0)), b = r2(g*(+r.brk||0)/100), t = r2(b*SLB_GST/100), o = r2(r.oth); return {g, b, t, o, x:r2(b + t + o), n:r2(g - b - t - o)}; };
const slbStatus = r => { const t = todayIso(); if(!r.ed) return {k:'open', l:'Open', s:'no expiry date'}; if(r.ed < t) return {k:'done', l:'Ended', s:'ended ' + fmtDate(r.ed)};
  const d = Math.round((parseDay(r.ed) - parseDay(t))/864e5); return {k:'open', l:'Open', s:d===0 ? 'ends today' : `${d} day${d===1?'':'s'} left`}; };
const slbmList = dv => SLBL.lend.filter(r=>dv==='all' || r.pid===dv);
function slbmChip(dv){ const L = slbmList(dv); return {count:L.filter(r=>slbStatus(r).k==='open').length, cur:L.reduce((t,r)=>t + slbCalc(r).n, 0)}; }
function slbHeldBy(pid, sym){ let q = 0; const p = P(pid); if(!p) return 0;
  try{ rawPositions(p).forEach(r=>{ if(r.type==='stocks' && String((SYMS||{})[r.key]||'').toUpperCase().replace(/^(NSE|BSE):/,'')===sym) q += r.qty; }); }catch(e){} return q; }
function slbNameOf(sym){ for(const [n, v] of Object.entries(SYMS||{})) if(String(v).toUpperCase().replace(/^(NSE|BSE):/,'')===sym) return n; return ''; }
function slbNewForm(dv){ const last = SLBL.lend.slice().sort((a,b)=>(b.createdAt||'').localeCompare(a.createdAt||''))[0];
  return {id:'', pid:dv!=='all' ? dv : (last && last.pid) || (PORTFOLIOS[0]||{}).id || '', sym:'', od:todayIso(), ed:'', qty:'', fee:'', gross:'', brk:last ? last.brk : 15, oth:'', grossTyped:false}; }
const slbN2 = v => (+v||0).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});
function slbHint(f){ if(!f.pid || !f.sym) return ''; const h = slbHeldBy(f.pid, f.sym), nm = esc((P(f.pid)||{name:''}).name);
  return !h ? `${nm} holds no ${esc(f.sym)} shares in the tracker.` : +f.qty > h ? `<span class="down">${nm} holds only ${qf.format(h)} ${esc(f.sym)} shares.</span>` : `${nm} holds ${qf.format(h)} ${esc(f.sym)} shares.`; }
function slbCalcLine(f){ const c = slbCalc({...f, gross:f.grossTyped ? f.gross : ''});
  return c.g ? `Gross ₹${slbN2(c.g)} − brokerage ₹${slbN2(c.b)} − GST ₹${slbN2(c.t)}${c.o ? ` − other ₹${slbN2(c.o)}` : ''} = <b class="up">net ₹${slbN2(c.n)}</b>` : 'Enter shares and fee to see the net income.'; }
function slbFormHtml(f){
  const c = slbCalc({...f, gross:f.grossTyped ? f.gross : ''}), syms = [...new Set(Object.values(SYMS||{}).map(v=>String(v).toUpperCase().replace(/^(NSE|BSE):/,'')))].sort();
  return `<form class="slbl-form" id="slbl-form" autocomplete="off">
    <h3>${f.id ? 'Change this SLBM lending' : 'Add an SLBM lending'}</h3>
    <div class="slbl-grid">
      <label class="fld"><span>Account</span><select name="pid">${PORTFOLIOS.map(p=>`<option value="${esc(p.id)}" ${p.id===f.pid?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>
      <label class="fld"><span>Stock (NSE symbol)</span><input name="sym" list="slbl-syms" value="${esc(f.sym)}" required placeholder="e.g. KFINTECH" style="text-transform:uppercase"></label>
      <label class="fld"><span>Order date</span><input name="od" type="date" value="${esc(f.od)}" required></label>
      <label class="fld"><span>Expiry date</span><input name="ed" type="date" value="${esc(f.ed)}"></label>
      <label class="fld"><span>Shares</span><input name="qty" type="number" min="1" step="1" inputmode="numeric" value="${esc(f.qty)}" required></label>
      <label class="fld"><span>Fee a share (₹)</span><input name="fee" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(f.fee)}" required></label>
      <label class="fld"><span>Gross fee (₹)</span><input name="gross" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(f.grossTyped ? f.gross : (c.g ? c.g.toFixed(2) : ''))}" placeholder="shares × fee"></label>
      <label class="fld"><span>Brokerage (%)</span><input name="brk" type="number" min="0" max="100" step="0.01" inputmode="decimal" value="${esc(f.brk)}" required></label>
      <label class="fld"><span>Other charges (₹)</span><input name="oth" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(f.oth)}" placeholder="0"></label>
    </div>
    <datalist id="slbl-syms">${syms.map(x=>`<option value="${esc(x)}"></option>`).join('')}</datalist>
    <p class="slbl-calc" id="slbl-calc">${slbCalcLine(f)}</p>
    <p class="msg" id="slbl-hint">${slbHint(f)}</p>
    <div class="slbl-acts"><button type="submit" class="btn primary sm">${f.id ? 'Save changes' : 'Add'}</button><button type="button" class="btn sm" data-slbl-cancel>Cancel</button></div>
  </form>`;
}
function renderSlbmHead(dv){
  const panel = document.getElementById('mtf-panel'), tbl = document.getElementById('tbl');
  document.getElementById('hold-title').textContent = dv==='all' ? 'Combined · SLBM' : `${P(dv).name}'s SLBM`;
  const q = query.trim().toLowerCase(), all = slbmList(dv).map(r=>({...r, c:slbCalc(r), st:slbStatus(r), acct:(P(r.pid)||{name:r.pid}).name}));
  const open = all.filter(r=>r.st.k==='open'), sum = (L, k) => L.reduce((t,r)=>t + r.c[k], 0);
  panel.hidden = false; panel.dataset.form = SLBL.form ? '1' : '';
  panel.innerHTML = `<div class="slbm-top">
      <div class="slb-sum slbl-sum"><span>Open <b>${open.length}</b></span><span>Gross fee <b>₹${slbN2(sum(all,'g'))}</b></span><span>Brokerage + GST <b>₹${slbN2(sum(all,'x'))}</b></span><span>Net income <b class="up">₹${slbN2(sum(all,'n'))}</b></span><span>From open lendings <b>₹${slbN2(sum(open,'n'))}</b></span></div>
      ${canSave && !SLBL.form ? '<button type="button" class="btn primary sm" data-slbl-add>+ Add SLBM lending</button>' : ''}
    </div>
    ${SLBL.msg ? `<p class="msg ${/^Could/.test(SLBL.msg) ? 'err' : ''}" role="status">${esc(SLBL.msg)}</p>` : ''}
    ${SLBL.form ? slbFormHtml(SLBL.form) : ''}`;
  const rows = all.map(r=>({...r, name:r.sym, invested:r.c.g, exp:r.c.x, pl:r.c.n, cur:r.c.n, ord:r.od || ''}))
    .filter(r=>!q || r.sym.toLowerCase().includes(q) || r.acct.toLowerCase().includes(q));
  if(!all.length){
    tbl.className = 'tbl-fno tbl-slbm';
    tbl.innerHTML = `<tbody><tr><td class="empty" style="position:static"><div class="mtf-empty">No SLBM lendings yet${dv==='all' ? '' : ` in ${esc(P(dv).name)}`}.${canSave ? ' Click <b>+ Add SLBM lending</b> above to record one.' : ''}</div></td></tr></tbody>`;
    return;
  }
  const cols = [
    {k:'name', l:'Stock', h:r=>{ const co = slbNameOf(r.sym); return `<div class="stk"><div>${CHEV}<div><span class="nm">${esc(r.sym)}</span><span class="sname">${dv==='all' ? esc(r.acct) : esc(co)}</span></div></div><span class="stk-tools"><span class="slbl-st slbl-${r.st.k}">${r.st.l}</span></span></div>`; }},
    {k:'ord', l:'Order date', h:r=>r.od ? fmtDate(r.od) : DASH},
    {k:'ed', l:'Expiry date', h:r=>two(r.ed ? fmtDate(r.ed) : DASH, esc(r.st.s))},
    {k:'qty', l:'Shares', h:r=>qf.format(+r.qty||0)},
    {k:'fee', l:'Fee / share', h:r=>price(+r.fee||0)},
    {k:'invested', l:'Gross fee', h:r=>price(r.c.g)},
    {k:'exp', l:'Total expense', h:r=>two(price(r.c.x), `brokerage ${+r.brk}% + GST`)},
    {k:'pl', l:'Net income', h:r=>`<span class="up"><b>${price(r.c.n)}</b></span>`}];
  sortRows(rows, cols);
  const tq = rows.reduce((t,r)=>t + (+r.qty||0), 0), tg = sum(rows,'g'), tx = sum(rows,'x'), tn = sum(rows,'n');
  const foot = `<td>Total · ${rows.length} lending${rows.length===1?'':'s'}</td><td></td><td></td><td>${qf.format(tq)}</td><td></td><td>${price(tg)}</td><td>${price(tx)}</td><td><span class="up"><b>${price(tn)}</b></span></td>`;
  const mTot = mcard({cls:'mc-tot', top:`${rows.length} lending${rows.length===1?'':'s'} · ${open.length} open`, name:'<span>Total</span>', invested:tg, invLabel:'Gross fee', l3:'', cur:tn, curLabel:'Net income', r4:`Expense <b>${money(tx)}</b>`});
  const detail = r => `<div class="xpanel"><div class="xtop"><span><b>${esc(r.sym)}</b> · ${esc(r.acct)}<span class="xhint">Ordered ${r.od ? fmtDate(r.od) : '—'}${r.ed ? ` · expires ${fmtDate(r.ed)}` : ''} · ${qf.format(+r.qty||0)} shares at ₹${slbN2(r.fee)}</span></span></div>
      <div class="slbm-calc">
        <span>Gross fee <b>₹${slbN2(r.c.g)}</b>${r.gross ? ' <small>(typed)</small>' : ''}</span><span>− Brokerage ${+r.brk}% <b>₹${slbN2(r.c.b)}</b></span><span>− GST 18% <b>₹${slbN2(r.c.t)}</b></span>${r.c.o ? `<span>− Other charges <b>₹${slbN2(r.c.o)}</b></span>` : ''}<span>= Net income <b class="up">₹${slbN2(r.c.n)}</b></span>
      </div>
      ${canSave ? `<div class="slbl-acts">${SLBL.del===r.id ? `<span class="slbl-cf">Delete this lending? <button type="button" class="btn danger sm" data-slbl-delok="${esc(r.id)}">Yes, delete</button> <button type="button" class="btn sm" data-slbl-delno>No</button></span>` : `<button type="button" class="btn sm" data-slbl-edit="${esc(r.id)}">Edit</button><button type="button" class="btn sm" data-slbl-del="${esc(r.id)}">Delete</button>`}</div>` : ''}
    </div>`;
  tbl.className = 'tbl-fno tbl-slbm';
  tbl.innerHTML = headRow(cols, effSort, sortDirFor(), 'sort').replace('</thead>', `<tr class="tot-row">${foot}${mTot}</tr></thead>`) + `<tbody>${rows.map(r=>{
      const op = SLBM_OPEN.has(r.id);
      const mc = mcard({top:`${esc(r.acct)} · ${qf.format(+r.qty||0)} shares · ₹${slbN2(r.fee)}/share`, name:`${CHEV}<span>${esc(r.sym)}</span>`, invested:r.c.g, invLabel:'Gross fee', r3:`<span class="slbl-st slbl-${r.st.k}">${r.st.l}</span> ${esc(r.st.s)}`, cur:r.c.n, curLabel:'Net income', r4:`Expense <b>${money(r.c.x)}</b>`});
      return `<tr tabindex="0" data-slbmrow="${esc(r.id)}" aria-expanded="${op}" class="${r.st.k==='done' ? 'zero-row' : ''}" aria-label="${esc(r.sym)}, ${esc(r.acct)}, ${op?'hide':'show'} details">${cols.map(c=>`<td>${c.h(r)}</td>`).join('')}${mc}</tr>`
        + (op ? `<tr class="xrow"><td colspan="${cols.length}">${detail(r)}</td></tr>` : ''); }).join('')
    || `<tr><td colspan="${cols.length}" class="empty" style="position:static">No SLBM lendings match “${esc(query)}”.</td></tr>`}</tbody>`;
}
function slbFormRead(form){
  const g = n => form.elements[n] ? form.elements[n].value : '', f = SLBL.form;
  f.pid = g('pid'); f.sym = g('sym').trim().toUpperCase(); f.od = g('od'); f.ed = g('ed'); f.qty = g('qty'); f.fee = g('fee'); f.brk = g('brk'); f.oth = g('oth');
  const gv = g('gross'), auto = ((+f.qty||0)*(+f.fee||0)).toFixed(2);
  f.grossTyped = gv!=='' && Math.abs(+gv - +auto) > 0.004; f.gross = f.grossTyped ? gv : '';
}
document.addEventListener('input', e=>{
  const form = e.target.closest && e.target.closest('#slbl-form'); if(!form || !SLBL.form) return;
  const nm = e.target.name; slbFormRead(form);
  if(nm==='qty' || nm==='fee'){ SLBL.form.grossTyped = false; SLBL.form.gross = ''; const gi = form.elements.gross; if(gi){ const c = (+SLBL.form.qty||0)*(+SLBL.form.fee||0); gi.value = c ? c.toFixed(2) : ''; } }
  const cl = document.getElementById('slbl-calc'); if(cl) cl.innerHTML = slbCalcLine(SLBL.form);
  const hn = document.getElementById('slbl-hint'); if(hn) hn.innerHTML = slbHint(SLBL.form);
});
document.addEventListener('change', e=>{ const form = e.target.closest && e.target.closest('#slbl-form'); if(!form || !SLBL.form) return; slbFormRead(form); const hn = document.getElementById('slbl-hint'); if(hn) hn.innerHTML = slbHint(SLBL.form); });
document.addEventListener('submit', async e=>{
  const form = e.target.closest && e.target.closest('#slbl-form'); if(!form) return; e.preventDefault();
  if(!SLBL.form || !canSave || !DB) return; slbFormRead(form); const f = SLBL.form;
  if(!f.sym || !(+f.qty > 0) || !(+f.fee >= 0) || !f.od){ SLBL.msg = 'Could not save: fill in the stock, shares, fee and order date.'; renderTable(); return; }
  const id = f.id || ('l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)), old = SLBL.lend.find(r=>r.id===id) || {};
  const doc = {pid:f.pid, sym:f.sym, od:f.od, ed:f.ed || '', qty:Math.round(+f.qty), fee:+f.fee, gross:f.grossTyped ? +f.gross : 0, brk:+f.brk || 0, oth:+f.oth || 0, createdAt:old.createdAt || new Date().toISOString(), updatedAt:new Date().toISOString()};
  try{ await DB.collection('slblend').doc(id).set(doc); SLBL.msg = `${f.id ? 'Saved' : 'Added'} ${f.sym} for ${(P(f.pid)||{name:''}).name}.`; SLBL.form = null; }
  catch(err){ SLBL.msg = 'Could not save just now. Try again.'; }
  renderTable();
});
document.addEventListener('click', e=>{
  if(!e.target.closest) return;
  if(e.target.closest('[data-slbl-add]')){ SLBL.form = slbNewForm(dataView()); SLBL.del = ''; SLBL.msg = ''; renderTable(); document.querySelector('#slbl-form [name=sym]')?.focus(); return; }
  if(e.target.closest('[data-slbl-cancel]')){ SLBL.form = null; renderTable(); return; }
  const ed = e.target.closest('[data-slbl-edit]'); if(ed){ const r = SLBL.lend.find(x=>x.id===ed.dataset.slblEdit); if(r){ SLBL.form = {id:r.id, pid:r.pid, sym:r.sym, od:r.od, ed:r.ed||'', qty:String(r.qty), fee:String(r.fee), gross:r.gross ? String(r.gross) : '', brk:r.brk, oth:r.oth ? String(r.oth) : '', grossTyped:!!r.gross}; SLBL.msg = ''; renderTable(); document.getElementById('slbl-form')?.scrollIntoView({block:'nearest'}); } return; }
  const dl = e.target.closest('[data-slbl-del]'); if(dl){ SLBL.del = dl.dataset.slblDel; renderTable(); return; }
  if(e.target.closest('[data-slbl-delno]')){ SLBL.del = ''; renderTable(); return; }
  const dk = e.target.closest('[data-slbl-delok]'); if(dk){ const id = dk.dataset.slblDelok, r = SLBL.lend.find(x=>x.id===id); SLBL.del = '';
    if(DB && canSave) DB.collection('slblend').doc(id).delete().then(()=>{ SLBL.msg = r ? `Deleted ${r.sym} for ${(P(r.pid)||{name:''}).name}.` : 'Deleted.'; SLBM_OPEN.delete(id); renderTable(); }, ()=>{ SLBL.msg = 'Could not delete just now. Try again.'; renderTable(); }); return; }
});
function renderFno(dv){
  const panel = document.getElementById('mtf-panel'), tbl = document.getElementById('tbl'), fd = fnoData(dv), T0 = fd.tot;
  document.getElementById('hold-title').textContent = dv==='all' ? 'Combined · F&O' : `${P(dv).name}'s F&O`;
  const q = query.trim().toLowerCase();
  const rows = fd.open.filter(r=>!q || r.name.toLowerCase().includes(q) || r.pf.toLowerCase().includes(q));
  panel.hidden = false; panel.dataset.form = '';
  panel.innerHTML = fd.noPrice ? `<p class="msg warnc">Some contracts have no live price yet. They come from the live price feed: option prices from NSE (or Kite, when it is logged in); futures only from Kite.</p>` : '';
  panel.hidden = !fd.noPrice;
  if(!fd.open.length && !fd.closed.length){
    tbl.className = 'tbl-fno';
    tbl.innerHTML = `<tbody><tr><td class="empty" style="position:static"><div class="mtf-empty">No F&amp;O trades yet${dv==='all' ? '' : ` in ${esc(P(dv).name)}`}. Upload F&amp;O contract notes in <b>Import → Contract notes</b>; their options and futures show up here with live prices and P&amp;L.</div></td></tr></tbody>`;
    return;
  }
  const gainCell = (v, pc) => two(signed(v), `${arrow(v)} ${pct(pc)}`, tone(v));
  const nameCellF = r => { const stock = fnoStockOf(r.under), btn = stock ? chBtn({type:'stocks', key:stock, closed:false}) + tvLink({type:'stocks', key:stock, closed:false}) : '';
    const tags = `<span class="ttag ${r.q<0?'sell':'buy'}">${r.side}</span>${r.itm!=null ? `<span class="ttag ${r.itm?'inh':'split'}">${r.itm?'ITM':'OTM'}</span>` : ''}${r.covered ? '<span class="ttag div" title="The portfolio holds at least as many shares as this short call">Covered</span>' : ''}<span class="ocnt" title="Expires ${fmtDate(r.expiry)}">${r.daysLeft}d</span>`;
    return `<div class="stk"><div>${CHEV}<div><span class="nm">${esc(r.name)}</span></div></div><span class="stk-tools">${btn}<span class="fno-tags">${tags}</span>${pidDots([r.pid])}</span></div>`; };
  const cols = [
    {k:'name', l:'Contract', h:nameCellF},
    {k:'qty', l:'Qty', h:r=>qf.format(r.qty)},
    {k:'avg', l:'Avg. price', h:r=>price(r.avg)},
    {k:'price', l:'Current price', h:r=>r.ltp!=null ? `<div class="cell2">${price(r.ltp)}<small class="${tone(r.dayChg)}">${arrow(r.dayChg)} ${pct(r.dayChgPct)}</small></div>` : '<span class="msg">no price yet</span>'},
    {k:'dayPL', l:"Day's gain / loss", h:r=>r.dayPL==null ? DASH : gainCell(r.dayPL, r.dayPct)},
    {k:'pl', l:'Total gain / loss', h:r=>gainCell(r.pl + r.realized, r.plPct)},
    {k:'invested', l:'Value at entry', h:r=>two(money(r.invested), r.q<0 ? 'premium received' : r.kind==='FUT' ? 'contract value' : 'premium paid')},
    {k:'cur', l:'Current value', h:r=>money(r.cur)}];
  sortRows(rows, cols);
  const foot = `<td>Total · ${rows.length} open position${rows.length===1?'':'s'}</td><td></td><td></td><td></td>
    <td>${gainCell(T0.dayPL, T0.cur ? T0.dayPL/T0.cur*100 : 0)}</td><td>${gainCell(T0.pl, T0.plPct)}</td><td>${money(T0.invested)}</td><td>${money(T0.cur)}</td>`;
  const tradeGrid = r => { const head = ['Date','Contract note','Side','Qty','Rate (WAP)','Brokerage + charges','Net amount','Net rate'];
    return `<div class="xpanel"><div class="xtop"><span><b>${r.trades.length} trade${r.trades.length===1?'':'s'}</b> in ${esc(r.name)} · ${esc(r.pf)}<span class="xhint">Expires ${fmtDate(r.expiry)} (${r.daysLeft} days)${r.spot ? ` · spot ${price(r.spot)}` : ''} · ${r.q<0 ? 'premium received' : 'paid'} ${money(r.invested)} · ${esc(r.kite.replace(/^[A-Z]+:/,''))}${r.realized ? ` · realised ${signed(r.realized)}` : ''}</span></span></div>
      <div class="xscroll"><div class="xgrid" style="grid-template-columns:max-content repeat(${head.length-1}, auto)">
        <div class="xr xh">${head.map(h=>`<span>${h}</span>`).join('')}</div>
        ${r.trades.map(t=>`<div class="xr"><span>${fmtDate(t.date)}</span><span>${esc(t.broker)} ${esc(t.cnNo)}</span><span><span class="ttag ${t.side}">${t.side==='buy'?'Buy':'Sell'}</span></span><span>${qf.format(t.qty)}</span>
          <span>${price(t.wap)}</span><span>${money((t.brokerage||0) + (t.charges||0))}</span><span>${money(t.amount)}</span><span>${price(t.price)}</span></div>`).join('')}
      </div></div></div>`; };
  tbl.className = 'tbl-fno';
  const mTotF = mcard({cls:'mc-tot', top:`${rows.length} open position${rows.length===1?'':'s'}`, name:'<span>Total</span>', pl:T0.pl, plPct:T0.plPct, invested:T0.invested, invLabel:'At entry', cur:T0.cur, day:T0.dayPL, dayPct: T0.cur ? T0.dayPL/T0.cur*100 : 0});
  tbl.innerHTML = headRow(cols, effSort, sortDirFor(), 'sort').replace('</thead>', `<tr class="tot-row">${foot}${mTotF}</tr></thead>`) + `<tbody>${rows.map(r=>{
      const open = FNO_OPEN.has(r.key);
      const mc = mcard({top:`<span class="${r.q<0?'down':'up'}">${r.side}</span> · ${qf.format(r.qty)} qty · Avg ${price(r.avg)} · ${r.daysLeft}d left`, name:`${CHEV}<span>${esc(r.name)}</span>`,
        pl:r.pl + r.realized, plPct:r.plPct, invested:r.invested, invLabel: r.q<0 ? 'Premium' : 'Paid', ltp:r.ltp, ltpPct:r.dayChgPct, cur:r.cur, day:r.dayPL, dayPct:r.dayPct});
      return `<tr tabindex="0" data-fnorow="${esc(r.key)}" aria-expanded="${open}" aria-label="${esc(r.name)}, ${open?'hide':'show'} its trades">${cols.map(c=>`<td>${c.h(r)}</td>`).join('')}${mc}</tr>`
        + (open ? `<tr class="xrow"><td colspan="${cols.length}">${tradeGrid(r)}</td></tr>` : ''); }).join('')
    || `<tr><td colspan="${cols.length}" class="empty" style="position:static">${q ? `No F&amp;O positions match “${esc(query)}”.` : 'No open F&amp;O positions.'}</td></tr>`}</tbody>`
    + (fd.closed.length ? `<tbody class="mtf-closed"><tr class="sep"><td colspan="${cols.length}"><button type="button" class="mtfc-tog" data-fnoc-tog aria-expanded="${FNOC_OPEN}"><span class="mtfc-chev" aria-hidden="true"></span><b>Closed &amp; expired</b> · ${fd.closed.length} · realised <span class="${tone(fd.closed.reduce((a,c)=>a+c.pl,0))}">${signed(fd.closed.reduce((a,c)=>a+c.pl,0))}</span><span class="mtfc-hint">${FNOC_OPEN ? 'Hide' : 'Show'}</span></button></td></tr>
      ${(FNOC_OPEN ? fd.closed.slice(0, 50) : []).map(c=>`<tr class="zero-row"><td><div class="stk"><div><span class="xchev" aria-hidden="true"></span><div><span class="nm">${esc(c.name)}</span><span class="sname">${dv==='all' ? esc(c.pf)+' · ' : ''}${fmtDate(c.expiry)} · ${c.expired ? `expired${c.settle!=null ? ` at ${price(c.settle)} (estimated)` : ''}` : 'closed '+fmtDate(c.last)}</span></div></div></div></td>
        <td>${qf.format(c.qty)}</td><td>${DASH}</td><td>${DASH}</td><td>${DASH}</td><td>${two(signed(c.pl), 'realised', tone(c.pl))}</td><td>${DASH}</td><td>${DASH}</td></tr>`).join('')}</tbody>` : '');
}
const SORT_OPTS = [
  {k:'dayPL', l:"Day's change (₹)", s:'Day ₹'},
  {k:'dayPct', l:"Day's change (%)", s:'Day %'},
  {k:'pl', l:'Total gain / loss (₹)', s:'Gain ₹'},
  {k:'plPct', l:'Total gain / loss (%)', s:'Gain %'},
  {k:'cur', l:'Current value', s:'Value'},
  {k:'invested', l:'Investment', s:'Investment'},
  {k:'name', l:'Name', s:'Name'},
];
const SORT_ALIAS = {dayPct:'dayPL', plPct:'pl'};   // sorted by %, shown on the ₹ column
let effSort = sortKey;
function sortRows(rows, cols){
  let k = sortKey;
  if(!cols.some(c=>c.k===k) && !SORT_ALIAS[k]) k = (k==='name' && cols.some(c=>c.k==='label')) ? 'label' : (k==='label' && cols.some(c=>c.k==='name')) ? 'name' : 'invested';
  const d = k===sortKey ? sortDir : (['name','label'].includes(k) ? 1 : -1);
  effSort = k;
  if(k==='vchg') rows.forEach(r=>{ r.vchg = vchg(r); });
  return rows.sort((a,b)=>{
    const x = a[k], y = b[k];
    if(x==null && y==null) return 0; if(x==null) return 1; if(y==null) return -1;
    return typeof x==='string' ? d*x.localeCompare(y) : d*(x-y);
  });
}
function sortDirFor(){ return effSort===sortKey ? sortDir : (['name','label'].includes(effSort) ? 1 : -1); }
function setSort(k, d){
  sortKey = k; sortDir = d!=null ? d : (['name','label'].includes(k) ? 1 : -1);
  try{ localStorage.setItem('rdv-sort2', JSON.stringify({k:sortKey,d:sortDir})); }catch(err){}
  renderTable(); renderSortMenu();
}
function renderSortMenu(){
  const o = SORT_OPTS.find(x=>x.k===sortKey) || SORT_OPTS.find(x=>x.k==='name' && sortKey==='label') || SORT_OPTS[5];
  const txt = ['name','label'].includes(sortKey) ? (sortDir>0?'A→Z':'Z→A') : (sortDir<0?'↓':'↑');
  const lbl = document.getElementById('sort-lbl'); if(lbl) lbl.textContent = `${o.s} ${txt}`;
  const m = document.getElementById('sort-menu'); if(!m) return;
  const isName = ['name','label'].includes(sortKey);
  m.innerHTML = `<div class="so-h">Sort by</div>` + SORT_OPTS.map(x=>{ const on = x.k===sortKey || (x.k==='name' && sortKey==='label');
      return `<button type="button" class="so-item" role="menuitemradio" aria-checked="${on}" data-so="${x.k}"><span class="tick">${on?'✓':''}</span>${x.l}</button>`; }).join('')
    + `<div class="so-h">Order</div><div class="so-dir">
        <button type="button" data-sod="${isName?1:-1}" aria-pressed="${isName?sortDir>0:sortDir<0}">${isName?'A → Z':'High → low'}</button>
        <button type="button" data-sod="${isName?-1:1}" aria-pressed="${isName?sortDir<0:sortDir>0}">${isName?'Z → A':'Low → high'}</button></div>
       <div class="so-note">The order updates by itself whenever live prices change.</div>`;
}
const headRow = (cols, key, dir, attr) => `<thead><tr>${cols.map(c=>{ const al = attr==='sort' && SORT_ALIAS[key]===c.k, on = c.k===key || al;
  return `<th scope="col" ${on?`aria-sort="${dir>0?'ascending':'descending'}"`:''}><button data-${attr}="${c.k}"${al?' title="Sorted by % change"':''}>${c.l}<span class="arr" aria-hidden="true">${on?(dir>0?'↑':'↓')+(al?'<small>%</small>':''):''}</span></button></th>`; }).join('')}</tr></thead>`;
function RAWZ_COUNT(dv){ const ps = dv==='all' ? PORTFOLIOS : [P(dv)]; ps.forEach(p=>rawPositions(p)); return new Set(ps.flatMap(p=>(RAWZ[p.id]||[]).map(r=>r.type+'|'+r.key+'|'+(dv==='all'?'':r.pid)))).size; }
/* Today's gain and loss shares (All investments): one row per stock, counted once across portfolios */
let MV_SEL = null;
function moverRows(list){
  const m = new Map();
  list.forEach(r=>{ if(r.type!=='stocks' || r.closed || !(r.qty>0) || !(r.prev>0) || r.price==null) return;
    const key = r.key || r.name; let g = m.get(key);
    if(!g){ g = {name:r.name, price:r.price, prev:r.prev, chgPct:(r.price - r.prev)/r.prev*100, qty:0, cur:0, dayPL:0, pfs:new Set()}; m.set(key, g); }
    g.qty += r.qty; g.cur += r.cur||0; g.dayPL += r.dayPL||0; (r.owners||[r.pid]).forEach(o=>o && g.pfs.add(o)); });
  return [...m.values()].map(g=>({...g, st: g.chgPct > 0.004 ? 'up' : g.chgPct < -0.004 ? 'down' : 'same'}));
}
function renderMovers(list){
  const el = document.getElementById('movers'); if(!el) return;
  const rows = assetType==='all' ? moverRows(list) : [];
  if(!rows.length){ el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  const grp = {up:[], down:[], same:[]}; rows.forEach(r=>grp[r.st].push(r));
  if(MV_SEL && !grp[MV_SEL].length) MV_SEL = null;
  const sum = (a,k) => a.reduce((x,r)=>x+r[k],0);
  const LBL = {up:'Gain', down:'Loss', same:'Unchanged'};
  const line = k => { const a = grp[k]; if(!a.length && k==='same') return '';
    const d = sum(a,'dayPL'), c = sum(a,'cur'), pv = c - d;
    return `<tr tabindex="0" role="button" data-mv="${k}" aria-pressed="${MV_SEL===k}" aria-label="${a.length} ${LBL[k].toLowerCase()} shares. ${MV_SEL===k?'Hide':'Show'} them">
      <td><span class="mv-st ${k}"><span class="mv-dot"></span>${k==='up'?'▲ ':k==='down'?'▼ ':''}${LBL[k]}</span><span class="mv-hint">${a.length ? (MV_SEL===k ? 'Click to hide ▴' : 'Click to see ▾') : ''}</span></td>
      <td><span class="mv-cnt">${a.length}</span></td><td>${(a.length/rows.length*100).toFixed(1)}%</td>
      <td>${a.length ? two(signed(d), `${arrow(d)} ${pct(pv ? d/pv*100 : 0)}`, tone(d)) : DASH}</td><td>${a.length ? money(c) : DASH}</td></tr>`; };
  const dT = sum(rows,'dayPL'), cT = sum(rows,'cur'), pvT = cT - dT;
  const listRow = k => {
    if(MV_SEL!==k) return '';
    const a = grp[k].slice().sort((x,y)=> k==='down' ? x.chgPct - y.chgPct : y.chgPct - x.chgPct);
    return `<tr class="mv-exp"><td colspan="5"><div class="mv-in">
      <div class="mv-note">${a.length} ${LBL[k].toLowerCase()} share${a.length===1?'':'s'} · ${k==='down' ? 'biggest fall first' : k==='up' ? 'biggest rise first' : 'no change from the previous close'} · quantity and value combined across ${dataView()==='all' ? 'all portfolios' : 'this portfolio'}</div>
      <div class="mv-scroll"><table class="mv-list"><thead><tr><th scope="col">Stock</th><th scope="col">Price today</th><th scope="col">Change</th><th scope="col">Quantity</th><th scope="col">Day's gain / loss</th><th scope="col">Current value</th></tr></thead><tbody>
      ${a.map(r=>`<tr><td><b>${esc(r.name)}</b>${dataView()==='all' && r.pfs.size ? `<small>${r.pfs.size} portfolio${r.pfs.size===1?'':'s'}</small>` : ''}</td>
        <td><div class="cell2">${price(r.price)}<small>prev. close ${price(r.prev)}</small></div></td>
        <td><span class="${tone(r.chgPct)}">${arrow(r.chgPct)} ${pct(r.chgPct)}</span></td>
        <td>${qf.format(r.qty)}</td><td>${two(signed(r.dayPL), '', tone(r.dayPL))}</td><td>${money(r.cur)}</td></tr>`).join('')}
      </tbody></table></div></div></td></tr>`;
  };
  el.innerHTML = `<div class="sec-head"><div><h2>Today's gain and loss shares</h2><div class="note">Shares whose price today is above (gain) or below (loss) the previous close; each stock is counted once. Click Gain or Loss to see those shares right below it.</div></div></div>
    <div class="tbl-box"><table class="mv-table" data-nosort><thead><tr><th scope="col">Today</th><th scope="col">Shares</th><th scope="col">Share of shares</th><th scope="col">Day's gain / loss</th><th scope="col">Current value</th></tr></thead>
    <tbody>${line('up')}${listRow('up')}${line('down')}${listRow('down')}${line('same')}${listRow('same')}</tbody>
    <tfoot><tr class="tot-row"><td>Total</td><td>${rows.length}</td><td>100%</td><td>${two(signed(dT), `${arrow(dT)} ${pct(pvT ? dT/pvT*100 : 0)}`, tone(dT))}</td><td>${money(cT)}</td></tr></tfoot></table></div>`;
}
document.addEventListener('click', e=>{ const tr = e.target.closest && e.target.closest('#movers [data-mv]'); if(!tr) return;
  const k = tr.dataset.mv; MV_SEL = MV_SEL===k ? null : k; renderMovers(positions(dataView())); });
document.addEventListener('keydown', e=>{ if(e.key!=='Enter' && e.key!==' ') return; const tr = e.target.closest && e.target.closest('#movers [data-mv]'); if(!tr) return;
  e.preventDefault(); const k = tr.dataset.mv; MV_SEL = MV_SEL===k ? null : k; renderMovers(positions(dataView()));
  const again = document.querySelector(`#movers [data-mv="${k}"]`); if(again) again.focus(); });
function renderTable(){
  floatDirty = true; requestAnimationFrame(stickHead);
  const dv = dataView(), list = positions(dv);
  renderAtabs(list);
  try{ renderMovers(list); }catch(e){ const mv = document.getElementById('movers'); if(mv) mv.hidden = true; }
  const who = dv==='all' ? 'Combined' : `${P(dv).name}'s`;
  const tbl = document.getElementById('tbl'), bar = document.getElementById('hold-alloc');
  document.getElementById('hold-note').textContent = NOTES[assetType] + (showZero && (RAWZ_COUNT(dv) > 0) ? ' Zero holdings (sold out) are shown faded; their gain is the profit booked.' : '');
  const zc = RAWZ_COUNT(dv), zEl = document.getElementById('zero-count'); if(zEl) zEl.textContent = zc ? `(${zc})` : '';
  const oz = document.getElementById('opt-zero'); if(oz) oz.checked = showZero;
  document.getElementById('act-btn').classList.toggle('on', showZero);
  document.getElementById('search-box').hidden = assetType==='all';
  const mp = document.getElementById('mtf-panel'); if(mp && assetType!=='mtf' && assetType!=='fno' && assetType!=='slbm'){ mp.hidden = true; mp.innerHTML = ''; }
  const am = document.getElementById('act-mtf');
  if(am){ am.hidden = !(assetType==='mtf' && canSave);
    am.innerHTML = am.hidden ? '' : `<button type="button" class="act-item act-btn" data-mtf-add><span><b>+ Add MTF trade</b><small>One MTF buy by hand: stock, date, quantity and rate.</small></span></button>
      <button type="button" class="act-item act-btn" data-mtf-pastebtn><span><b>Paste from sheet</b><small>Copy rows from your MTF sheet and paste them in.</small></span></button>
      <button type="button" class="act-item act-btn" data-mtf-set><span><b>MTF settings</b><small>Interest rate and your margin, for all or each portfolio.</small></span></button>`; }
  if(assetType==='mtf'){ bar.hidden = true; renderMtf(dv); return; }
  if(assetType==='fno'){ bar.hidden = true; renderFno(dv); return; }
  if(assetType==='slbm'){ bar.hidden = true; renderSlbmHead(dv); return; }

  if(assetType==='all'){
    document.getElementById('hold-title').textContent = dv==='all' ? 'All investments' : `${P(dv).name}'s investments`;
    const by = byType(list), g = totals(list);
    const rows = TYPES.filter(t=>by[t.id].count).map(t=>({...by[t.id], id:t.id, label:t.label, share:by[t.id].cur/g.cur*100}));
    const cols = [{k:'label',l:'Asset type'},{k:'count',l:'Holdings'},{k:'invested',l:'Total investment'},{k:'cur',l:'Current value'},
      {k:'share',l:'Share of total'},{k:'dayPL',l:"Day's gain / loss"},{k:'pl',l:'Total gain / loss'}];
    sortRows(rows, cols);
    if(!rows.length){
      bar.hidden = true; tbl.className = 'tbl-types';
      tbl.innerHTML = headRow(cols, effSort, sortDirFor(), 'sort') + `<tbody><tr><td colspan="${cols.length}" class="empty" style="position:static">No holdings in ${dv==='all'?'any portfolio':esc(P(dv).name)+"'s portfolio"} yet.</td></tr></tbody>`;
      return;
    }
    bar.hidden = false;
    bar.innerHTML = rows.map(r=>`<span style="width:${r.share}%;background:${tcol(r.id)}" title="${r.label} ${r.share.toFixed(1)}%"></span>`).join('');
    bar.setAttribute('aria-label', 'Share of value: ' + rows.map(r=>`${r.label} ${r.share.toFixed(1)}%`).join(', '));
    tbl.className = 'tbl-types';
    const tfoot = `<td>Total · ${g.count} investments</td><td>${g.count}</td><td>${money(g.invested)}</td><td>${money(g.cur)}</td><td>100%</td>
        <td>${two(signed(g.dayPL),`${arrow(g.dayPL)} ${pct(g.dayPct)}`,tone(g.dayPL))}</td>
        <td>${two(signed(g.pl),`${arrow(g.pl)} ${pct(g.plPct)}`,tone(g.pl))}</td>`
        + mcard({cls:'mc-tot', top:`${g.count} investments`, name:'<span>Total</span>', pl:g.pl, plPct:g.plPct, invested:g.invested, cur:g.cur, day:g.dayPL, dayPct:g.dayPct});
    tbl.innerHTML = headRow(cols, effSort, sortDirFor(), 'sort').replace('</thead>', `<tr class="tot-row">${tfoot}</tr></thead>`) + `<tbody>${rows.map(r=>`
      <tr tabindex="0" data-goto="${r.id}" aria-label="Show ${r.label}">
        <td><span class="pfname"><span class="dot" style="background:${tcol(r.id)}"></span>${r.label}</span></td>
        <td>${r.count}</td><td>${money(r.invested)}</td><td>${money(r.cur)}</td>
        <td><div class="sharecell"><span class="sharebar" style="--c:${tcol(r.id)}"><span style="width:${r.share}%"></span></span>${r.share.toFixed(1)}%</div></td>
        <td>${T(r.id).market || Math.abs(r.dayPL)>0.004 ? two(signed(r.dayPL),`${arrow(r.dayPL)} ${pct(r.dayPct)}`,tone(r.dayPL)) : DASH}</td>
        <td>${two(signed(r.pl),`${arrow(r.pl)} ${pct(r.plPct)}`,tone(r.pl))}</td>
        ${mcard({top:`${r.count} holding${r.count===1?'':'s'} · ${r.share.toFixed(1)}% of total`, name:`<span class="dot" style="background:${tcol(r.id)}"></span><span>${r.label}</span>`, pl:r.pl, plPct:r.plPct,
          invested:r.invested, cur:r.cur, day: T(r.id).market || Math.abs(r.dayPL)>0.004 ? r.dayPL : null, dayPct:r.dayPct})}
      </tr>`).join('')}</tbody>`;
    return;
  }

  bar.hidden = true;
  const type = T(assetType), cols = COLDEF[assetType];
  document.getElementById('hold-title').textContent = dv==='all' ? `Combined · ${type.label}` : `${who} ${type.lower}`;
  let rows = list.filter(r=>r.type===assetType);
  const q = query.trim().toLowerCase();
  if(q) rows = rows.filter(r=>r.name.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q));
  sortRows(rows, cols);
  tbl.className = 'tbl-'+assetType;
  const total = list.filter(r=>r.type===assetType).length;
  if(!rows.length){
    tbl.innerHTML = headRow(cols, effSort, sortDirFor(), 'sort') + `<tbody><tr><td colspan="${cols.length}" class="empty" style="position:static">${
      total ? `No ${type.many} match “${query.replace(/[<>&"]/g,'')}”.` : `No ${type.lower} in ${dv==='all'?'any portfolio':P(dv).name+"'s portfolio"} yet.`}</td></tr></tbody>`;
    return;
  }
  const t = totals(rows); XROWS = rows;
  const foot = cols.map((c,i)=>{
    if(i===0){ const n = rows.filter(r=>!r.closed).length, z = rows.length - n; return `<td>Total · ${n} ${n===1?type.one:type.many}${z?` · ${z} sold out`:''}</td>`; }
    if(c.sum==='money') return c.k==='cur' ? `<td><span class="xh" data-xk="*" tabindex="0">${money(rows.reduce((a,r)=>a+r[c.k],0))}</span></td>` : `<td>${money(rows.reduce((a,r)=>a+r[c.k],0))}</td>`;
    if(c.sum==='day') return `<td>${two(signed(t.dayPL),`${arrow(t.dayPL)} ${pct(t.dayPct)}`,tone(t.dayPL))}</td>`;
    if(c.sum==='pl') return `<td>${two(signed(t.pl),`${arrow(t.pl)} ${pct(t.plPct)}`,tone(t.pl))}</td>`;
    if(c.sum==='vchg'){ const w = rows.filter(r=>vchg(r)!=null); if(!w.length) return '<td></td>'; const ch = w.reduce((a,r)=>a+vchg(r),0), pv = w.reduce((a,r)=>a+r.prevCur,0); return `<td>${two(signed(ch),`${arrow(ch)} ${pct(pv > 0 ? ch/pv*100 : 0)}`,tone(ch))}</td>`; }
    return '<td></td>';
  }).join('');
  const nOpen = rows.filter(r=>!r.closed).length;
  const mTot = mcard({cls:'mc-tot', top:`${nOpen} ${nOpen===1?type.one:type.many}`, name:'<span>Total</span>', pl:t.pl, plPct:t.plPct,
    invested:rows.reduce((a,r)=>a+(r.invested||0),0), cur:rows.reduce((a,r)=>a+(r.cur||0),0), day: cols.some(c=>c.sum==='day') ? t.dayPL : null, dayPct:t.dayPct});
  tbl.innerHTML = headRow(cols, effSort, sortDirFor(), 'sort').replace('</thead>', `<tr class="tot-row">${foot}${mTot}</tr></thead>`) +
    `<tbody>${rows.map(r=>{ const k = r.type+'|'+r.key, open = expanded.has(k);
      return `<tr tabindex="0" class="${r.closed?'zero-row':''}" data-type="${r.type}" data-key="${esc(r.key)}" aria-expanded="${open}" aria-label="${esc(r.name)}, ${open?'hide':'show'} which portfolios hold it">${cols.map(c=>`<td>${c.h ? c.h(r) : r[c.k]}</td>`).join('')}${mcHolding(r, assetType)}</tr>`
        + (open ? `<tr class="xrow"><td colspan="${cols.length}">${xpanel(r)}</td></tr>` : ''); }).join('')}</tbody>`;
}

/* ================================================================
   DETAIL DRAWER (any holding)
   ================================================================ */
const tc = (html, v) => `<span class="${tone(v)}">${html}</span>`;
function fields(r){
  const gain = [r.type==='retire'||r.type==='fd' ? 'Interest earned' : 'Total gain', two(signed(r.pl), `${arrow(r.pl)} ${pct(r.plPct)}`, tone(r.pl))];
  switch(r.type){
    case 'stocks': return [['Quantity',qf.format(r.qty)],['Avg. price',r.avg==null?'—':price(r.avg)],['Investment',money(r.invested)],['Current value',money(r.cur)],["Day's P&amp;L",tc(signed(r.dayPL),r.dayPL)],gain];
    case 'mf': return [['Units',uf.format(r.qty)],['Avg. NAV',price(r.avg)],['Investment',money(r.invested)],['Current value',money(r.cur)],["Day's P&amp;L",tc(signed(r.dayPL),r.dayPL)],gain];
    case 'pe': return [['Quantity',qf.format(r.qty)],['Avg. price',price(r.avg)],['Investment',money(r.invested)],['Current value',money(r.cur)],gain];
    case 'aif': return [['Folio',r.folio||'—'],['Investment',money(r.invested)],['Current value',money(r.cur)],gain];
    case 'retire': return [['Contributions',money(r.invested)],['Balance',money(r.cur)],["Today's interest",tc(signed(r.dayPL),r.dayPL)],gain];
    case 'fd': return [['Principal',money(r.invested)],['Interest rate',`${r.rate.toFixed(2)}% p.a.`],['Start date',fmtDate(r.start)],['Maturity date',fmtDate(r.maturity)],['Value today',money(r.cur)],gain,['Maturity value',money(r.matVal)]];
  }
}
function renderDrawer(type, key){
  const pos = rawOf(type,key), all = aggregate(pos)[0], ty = T(type), multi = pos.length > 1;
  const isMkt = !!ty.market;
  const priceLine = isMkt
    ? `<span class="big">${price(all.price)}</span><span class="chip ${tone(all.dayChg)}">${arrow(all.dayChg)} ${signedPx(all.dayChg)} (${pct(all.dayChgPct)})</span><span class="sub">${type==='mf'?'NAV · previous':'Prev. close'} ${price(all.prev)}</span>`
    : `<span class="big">${money(all.cur)}</span><span class="chip ${tone(all.pl)}">${arrow(all.pl)} ${pct(all.plPct)}</span><span class="sub">${
        type==='pe' ? `Valued on ${fmtDate(all.valDate)}` : type==='aif' ? `NAV as of ${fmtDate(all.navDate)}` : type==='fd' ? `Matures ${fmtDate(all.maturity)}` : `${all.rate.toFixed(2)}% p.a.`}</span>`;
  const sub = type==='stocks' ? 'Listed stock' : type==='fd' ? all.sub : `${all.sub} · ${ty.label}`;
  const splitBy = isMkt ? 'qty' : 'invested';
  const gridOf = r => fields(r).map(([l,v])=>`<div><span>${l}</span><b class="num">${v}</b></div>`).join('');
  document.getElementById('drawer').innerHTML = `
    <div class="d-head">
      <div class="d-top">
        <div><h3 id="d-title" class="d-name">${esc(all.name)}</h3><p>${esc(sub)}</p></div>
        <button class="x" id="d-close" aria-label="Close details"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
      </div>
      <div class="d-price">${priceLine}</div>
    </div>
    <div class="d-body">
      <div>
        <p class="d-label" style="margin-bottom:8px">${multi ? `Combined across ${pos.length} portfolios` : 'Details'}</p>
        <div class="d-sum">${gridOf(all)}</div>
      </div>
      ${multi ? `
      <div style="display:flex;flex-direction:column;gap:8px">
        <p class="d-label">${isMkt ? (type==='mf'?'Units split':'Quantity split') : 'Investment split'}</p>
        <div class="qtybar">${pos.map(p=>`<span style="width:${p[splitBy]/all[splitBy]*100}%;background:${col(p.pid)}"></span>`).join('')}</div>
        <div class="sub" style="display:flex;gap:14px;flex-wrap:wrap">${pos.map(p=>`<span style="display:inline-flex;align-items:center;gap:6px"><span class="dot" style="background:${col(p.pid)}"></span>${P(p.pid).name} ${(p[splitBy]/all[splitBy]*100).toFixed(0)}%</span>`).join('')}</div>
      </div>` : ''}
      <p class="d-label">Held in</p>
      ${pos.map(p=>`
        <div class="pos ${p.pid===view?'cur':''}" style="--c:${col(p.pid)}">
          <div class="pos-h">
            <span class="pn"><span class="dot" style="background:${col(p.pid)}"></span>${P(p.pid).name}${p.pid===view?' <span class="tag">Viewing</span>':''}</span>
            ${p.pid===view?'':`<button class="linkbtn" data-view="${p.pid}">Open portfolio →</button>`}
          </div>
          ${multi ? `<dl class="kv">${fields(p).map(([l,v])=>`<dt>${l}</dt><dd class="num">${v}</dd>`).join('')}</dl>` : ''}
        </div>`).join('')}
    </div>`;
}
let drawerByRoute = false;
function openDrawer(type, key, byRoute){
  if(openKey && drawerByRoute && byRoute){ openKey = type+'|'+key; renderDrawer(type, key); return; }   // another holding's address
  openKey = type+'|'+key; lastFocus = document.activeElement; drawerByRoute = !!byRoute;
  renderDrawer(type, key);
  const d = document.getElementById('drawer'), o = document.getElementById('overlay');
  d.hidden = false; o.hidden = false;
  if(!drawerByRoute) window.ATCNav && ATCNav.open(closeDrawer);   // Back closes the drawer
  requestAnimationFrame(()=>{ d.classList.add('show'); o.classList.add('show'); document.getElementById('d-close').focus(); });
}
function closeDrawer(fromRoute){
  if(!openKey) return;
  openKey = null;
  if(drawerByRoute){ drawerByRoute = false; if(fromRoute!==true && window.ATCRouter) ATCRouter.stockClosed(); }   // back to the page's own address
  else window.ATCNav && ATCNav.close(closeDrawer);
  const d = document.getElementById('drawer'), o = document.getElementById('overlay');
  d.classList.remove('show'); o.classList.remove('show');
  setTimeout(()=>{ if(!openKey){ d.hidden = true; o.hidden = true; } }, 230);
  if(lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

/* ================================================================
   ANALYTICS: comparison, allocation, charts
   ================================================================ */
const CCOLS = [
  {k:'name',l:'Portfolio'},{k:'count',l:'Holdings'},{k:'invested',l:'Total investment'},{k:'cur',l:'Current value'},
  {k:'share',l:'Share of total'},{k:'dayPL',l:"Day's gain / loss"},{k:'pl',l:'Total gain / loss'},{k:'trend',l:'Last 1 month'},
];
function spark(vals){
  const w=84, h=26, mn=Math.min(...vals), mx=Math.max(...vals), r=(mx-mn)||1;
  const pts = vals.map((x,i)=>`${(i/(vals.length-1)*w).toFixed(1)},${(h-3-(x-mn)/r*(h-6)).toFixed(1)}`).join(' ');
  const c = vals[vals.length-1] >= vals[0] ? 'var(--gain)' : 'var(--loss)';
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
function renderCompare(){
  const g = totals(positions('all'));
  const list = PORTFOLIOS.map(p=>{
    const t = totals(positions(p.id)), m = series(p.id).slice(-23).map(d=>d.c);
    return {...t, id:p.id, name:p.name, share:g.cur?t.cur/g.cur*100:0, trend:m[0]?(m[m.length-1]/m[0]-1)*100:0, spark:m};
  });
  list.sort((a,b)=> cmpKey==='name' ? cmpDir*a.name.localeCompare(b.name) : cmpDir*(a[cmpKey]-b[cmpKey]));
  const gm = series('all').slice(-23).map(d=>d.c), gTrend = (gm[gm.length-1]/gm[0]-1)*100;
  const body = list.map(r=>`
    <tr tabindex="0" data-pf="${r.id}" aria-label="Open ${r.name}'s portfolio">
      <td><span class="pfname"><span class="dot" style="background:${col(r.id)}"></span>${r.name}</span></td>
      <td>${r.count}</td><td>${money(r.invested)}</td><td>${money(r.cur)}</td>
      <td><div class="sharecell"><span class="sharebar" style="--c:${col(r.id)}"><span style="width:${r.share}%"></span></span>${r.share.toFixed(1)}%</div></td>
      <td>${two(signed(r.dayPL),`${arrow(r.dayPL)} ${pct(r.dayPct)}`,tone(r.dayPL))}</td>
      <td>${two(signed(r.pl),`${arrow(r.pl)} ${pct(r.plPct)}`,tone(r.pl))}</td>
      <td><div class="trend">${spark(r.spark)}<span class="${tone(r.trend)}">${pct(r.trend)}</span></div></td>
    </tr>`).join('');
  const foot = `<tfoot><tr>
      <td>All ${list.length} portfolios</td><td>${g.count}</td><td>${money(g.invested)}</td><td>${money(g.cur)}</td><td>100%</td>
      <td>${two(signed(g.dayPL),`${arrow(g.dayPL)} ${pct(g.dayPct)}`,tone(g.dayPL))}</td>
      <td>${two(signed(g.pl),`${arrow(g.pl)} ${pct(g.plPct)}`,tone(g.pl))}</td>
      <td><div class="trend">${spark(gm)}<span class="${tone(gTrend)}">${pct(gTrend)}</span></div></td></tr></tfoot>`;
  document.getElementById('split').innerHTML = `
    <div class="sec-head"><div><h2>Portfolio comparison</h2><div class="note">${list.length} portfolios · all asset types · click a row to open its holdings</div></div></div>
    <div class="alloc" role="img" aria-label="Share of total value: ${list.map(x=>`${x.name} ${x.share.toFixed(1)}%`).join(', ')}">
      ${list.map(x=>`<span style="width:${x.share}%;background:${col(x.id)}" title="${x.name} ${x.share.toFixed(1)}%"></span>`).join('')}
    </div>
    <div class="tbl-box"><table id="cmp">${headRow(CCOLS, cmpKey, cmpDir, 'csort')}<tbody>${body}</tbody>${foot}</table></div>`;
}
/* With one investment type chosen: its holdings by value instead of the asset-type split */
function renderTypeHoldings(){
  const t = {label:anTypeLabel()}, list = anList().filter(r=>!r.closed && (r.cur || r.invested)), g = totals(list);
  const rows = list.slice().sort((a,b)=>b.cur - a.cur), top = rows.slice(0, 12), rest = rows.slice(12);
  const shown = top.map(r=>({name:r.name, cur:r.cur, pl:r.cur - r.invested, plPct:r.invested ? (r.cur - r.invested)/r.invested*100 : 0, n:(r.owners||[]).length}));
  if(rest.length){ const c = rest.reduce((a,r)=>a+r.cur,0), inv = rest.reduce((a,r)=>a+r.invested,0); shown.push({name:`${rest.length} others`, cur:c, pl:c-inv, plPct:inv ? (c-inv)/inv*100 : 0, other:true}); }
  const pal = i => `color-mix(in oklab, ${anTypeCol()} ${Math.max(28, 100 - i*6)}%, var(--surface))`;
  document.getElementById('al-label').textContent = `${anPf==='all'?'All portfolios':P(anPf).name+"'s portfolio"} · ${t.label} · holdings`;
  document.getElementById('al-sub').textContent = rows.length ? `${rows.length} holding${rows.length===1?'':'s'} · ${money(g.cur)}` : '';
  document.getElementById('al-body').innerHTML = !rows.length ? `<p class="msg">No ${esc(t.label.toLowerCase())} here.</p>` : `
    <div class="alloc big-alloc" role="img" aria-label="${shown.map(r=>`${esc(r.name)} ${(g.cur ? r.cur/g.cur*100 : 0).toFixed(1)}%`).join(', ')}">
      ${shown.map((r,i)=>`<span style="width:${g.cur ? r.cur/g.cur*100 : 0}%;background:${r.other ? 'var(--line)' : pal(i)}"></span>`).join('')}</div>
    <div class="arows">
      <div class="arow ahead"><span>${esc(t.label)}</span><span>Current value</span><span>Share</span><span>Total gain</span></div>
      ${shown.map((r,i)=>`
        <div class="arow">
          <span class="pfname"><span class="dot" style="background:${r.other ? 'var(--line)' : pal(i)}"></span>${esc(r.name)}${r.n > 1 ? `<small>${r.n} portfolios</small>` : ''}</span>
          <span class="num">${money(r.cur)}</span>
          <span class="sharecell"><span class="sharebar" style="--c:${anTypeCol()}"><span style="width:${g.cur ? r.cur/g.cur*100 : 0}%"></span></span><span class="num">${(g.cur ? r.cur/g.cur*100 : 0).toFixed(1)}%</span></span>
          <span class="num ${tone(r.pl)}">${pct(r.plPct)}</span>
        </div>`).join('')}
    </div>`;
}
function renderAllocPanel(){
  if(anType!=='all'){ renderTypeHoldings(); renderBreakdown(); return; }
  const list = positions(anPf), by = byType(list), g = totals(list);
  const rows = TYPES.filter(t=>by[t.id].count).map(t=>({t, ...by[t.id], share:g.cur?by[t.id].cur/g.cur*100:0})).sort((a,b)=>b.cur-a.cur);
  document.getElementById('al-label').textContent = `${anPf==='all'?'All portfolios':P(anPf).name+"'s portfolio"} · asset allocation`;
  document.getElementById('al-sub').textContent = `${rows.length} asset types · ${money(g.cur)}`;
  document.getElementById('al-body').innerHTML = `
    <div class="alloc big-alloc" role="img" aria-label="${rows.map(r=>`${r.t.label} ${r.share.toFixed(1)}%`).join(', ')}">
      ${rows.map(r=>`<span style="width:${r.share}%;background:${tcol(r.t.id)}"></span>`).join('')}</div>
    <div class="arows">
      <div class="arow ahead"><span>Asset type</span><span>Current value</span><span>Share</span><span>Total gain</span></div>
      ${rows.map(r=>`
        <button type="button" class="arow" data-go-pf="${anPf}" data-go-type="${r.t.id}" title="Show ${r.t.label}">
          <span class="pfname"><span class="dot" style="background:${tcol(r.t.id)}"></span>${r.t.label}<small>${r.count}</small></span>
          <span class="num">${money(r.cur)}</span>
          <span class="sharecell"><span class="sharebar" style="--c:${tcol(r.t.id)}"><span style="width:${r.share}%"></span></span><span class="num">${r.share.toFixed(1)}%</span></span>
          <span class="num ${tone(r.pl)}">${pct(r.plPct)}</span>
        </button>`).join('')}
    </div>`;
  renderBreakdown();
}

const RANGE_LABEL = {22:'1 month', 66:'3 months', 130:'6 months', 250:'1 year'};
let candleChart = null, candleS, chartsFailed = false, CS = null;
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function hexA(hex, a){ let h = hex.replace('#',''); if(h.length===3) h = h.split('').map(x=>x+x).join('');
  const n = parseInt(h,16); return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; }
function initCharts(){
  if(candleChart) return true;
  if(chartsFailed) return false;
  if(!window.LightweightCharts){
    chartsFailed = true;
    ['candle-chart'].forEach(id=>{ document.getElementById(id).innerHTML = '<div class="chart-msg">The chart library could not load. Check your internet connection and reload the page.</div>'; });
    return false;
  }
  const LW = window.LightweightCharts;
  const opts = () => ({ autoSize:true,
    localization:{ locale:'en-IN', priceFormatter: compact },
    rightPriceScale:{ scaleMargins:{ top:0.1, bottom:0.08 } },
    timeScale:{ fixLeftEdge:true, fixRightEdge:true },
    handleScroll:{ vertTouchDrag:false } });
  const idx = p => (p && p.point && p.logical!=null && CS && p.logical>=0 && p.logical<CS.sl.length) ? Math.round(p.logical) : null;
  candleChart = LW.createChart(document.getElementById('candle-chart'), {...opts(), rightPriceScale:{ scaleMargins:{ top:0.2, bottom:0.2 } }});
  candleS = candleChart.addCandlestickSeries({ priceLineVisible:false });
  candleChart.subscribeCrosshairMove(p=>candleHead(idx(p)));
  return true;
}
function applyChartTheme(){
  if(!candleChart) return;
  const surf = cssVar('--surface'), muted = cssVar('--muted'), line = cssVar('--line'), ink = cssVar('--ink');
  const gain = cssVar('--gain'), loss = cssVar('--loss');
  const theme = {
    layout:{ background:{ type:'solid', color:surf }, textColor:muted, fontFamily:"'IBM Plex Sans', system-ui, sans-serif", fontSize:11 },
    grid:{ vertLines:{ visible:false }, horzLines:{ color:hexA(line,0.8) } },
    rightPriceScale:{ borderVisible:false },
    timeScale:{ borderColor:line },
    crosshair:{ vertLine:{ color:muted, labelBackgroundColor:ink }, horzLine:{ color:muted, labelBackgroundColor:ink } } };
  const cs = { upColor:gain, downColor:loss, borderUpColor:gain, borderDownColor:loss, wickUpColor:gain, wickDownColor:loss };
  candleChart.applyOptions(theme); candleS.applyOptions(cs); if(CS) setDayBars();
}
/* Day-wise chart: candles of the total gain / loss (value − invested), like a stock's price chart.
   Colour = that day's result: green when the portfolio closed above the previous day's close (profit that day), red when below. */
function setDayBars(){
  if(!candleS || !CS) return;
  const inv = CS.inv, gain = cssVar('--gain'), loss = cssVar('--loss');
  candleS.setData(CS.sl.map((d,i)=>{ const c = d.c >= CS.prevs[i] ? gain : loss;
    return { time:d.time, open:d.o-inv, high:d.h-inv, low:d.l-inv, close:d.c-inv, color:c, borderColor:c, wickColor:c }; }));
}
/* Header: that day's gain or loss, and where the total gain stood at that day's close */
function candleHead(i){
  if(!CS) return;
  const { sl, prevs, inv } = CS, k = i==null ? sl.length-1 : i, d = sl[k], ch = d.c - prevs[k], g = d.c - inv;
  const v = document.getElementById('cd-val');
  v.innerHTML = `${signed0(ch)} <span class="chip ${tone(ch)}">${arrow(ch)} ${pct(ch/prevs[k]*100)}</span><span class="ph-tot">Total gain <b class="${tone(g)}">${signed0(g)}</b> <span class="${tone(g)}">(${pct(g/inv*100)})</span></span>`;
  v.className = `ph-val ${tone(ch)}`;
  document.getElementById('cd-sub').innerHTML = `${i==null?'Last trading day · ':''}${fmtD(d.time)} · Total gain: open ${signed0(d.o-inv)} · high ${signed0(d.h-inv)} · low ${signed0(d.l-inv)} · close ${signed0(g)}`;
}
function dayStats(){
  const { sl, prevs } = CS, ch = sl.map((d,i)=>d.c - prevs[i]);
  const up = ch.filter(x=>x>0).length, down = ch.filter(x=>x<0).length;
  const net = ch.reduce((a,x)=>a+x,0);
  let bi=0, wi=0; ch.forEach((x,i)=>{ if(x>ch[bi]) bi=i; if(x<ch[wi]) wi=i; });
  document.getElementById('daystats').innerHTML = `
    <div><span>Up / down days</span><b><span class="up">${up} up</span> · <span class="down">${down} down</span></b><small>out of ${ch.length} trading days</small></div>
    <div><span>Net gain / loss</span><b class="${tone(net)}">${signed0(net)}</b><small>${anRange ? `in the last ${RANGE_LABEL[anRange]}` : `since ${fmtDate(sl[0].time)}`}</small></div>
    <div><span>Best day</span><b class="up">${signed0(ch[bi])}</b><small>${pct(ch[bi]/prevs[bi]*100)} · ${(anRange ? fmtDs : fmtDate)(sl[bi].time)}</small></div>
    <div><span>Worst day</span><b class="down">${signed0(ch[wi])}</b><small>${pct(ch[wi]/prevs[wi]*100)} · ${(anRange ? fmtDs : fmtDate)(sl[wi].time)}</small></div>`;
}
function updateCharts(){
  const name = (anPf==='all' ? 'All portfolios' : `${P(anPf).name}'s portfolio`) + anTypeName();
  document.getElementById('cd-label').textContent = `${name} · day-wise gain / loss · daily candles`;
  if(!anList().length){
    CS = null;
    const cv = document.getElementById('cd-val'); cv.textContent = anType==='all' ? 'No holdings yet' : anType==='mtf' ? 'No open MTF positions here' : `No ${anTypeLabel().toLowerCase()} here`; cv.className = 'ph-val';
    ['cd-sub','daystats'].forEach(id=>document.getElementById(id).innerHTML='');
    renderAllocPanel();
    if(candleChart){ candleS.setData([]); }
    return;
  }
  const s = anRange ? series(anPf, anType) : seriesAll(anPf, anType), n = anRange ? Math.min(anRange, s.length) : s.length, start = s.length - n, sl = s.slice(start);
  const base = start>0 ? s[start-1].c : sl[0].o;
  CS = { sl, base, prevs: sl.map((d,i)=> i ? sl[i-1].c : base), inv: totals(anList()).invested };
  candleHead(null); dayStats(); renderAllocPanel();
  if(!candleChart) return;
  applyChartTheme();
  const inv = CS.inv;
  setDayBars();
  candleChart.timeScale().fitContent();
}
/* ================================================================
   STOCK PERFORMANCE — how each share did in a chosen period (a month, a calendar year, a financial
   year, custom dates or all time), using the real trades and real closing prices.
   Gain in the period = value at the end + money from sales + dividends − value at the start − money put into buys.
   Value at the start = shares held at the end of the day before the period × that day's closing price.
   Value at the end   = shares held at the end of the period × that day's closing price (today: the live price).
   Closing prices: "pxclose/<symbol>" (about 5 years of daily closes, saved from Kite), else the saved chart.
   ================================================================ */
const PERF = {kind:'month', m:'', y:0, fy:0, from:'', to:'', busy:false, msg:'', sort:null};
const PX = new Map();                       // exchange symbol -> {t:[day numbers], c:[closes]} | null (none saved)
let PXSYM = null;                           // "meta/pxsyms": symbols found on Kite for shares sold long ago that have none on the Tools page
const perfSym = name => SYMS[name] || (PXSYM && PXSYM[name]) || null;
async function pxSymsLoad(){ if(PXSYM || !DB) return; PXSYM = {}; try{ const sn = await DB.doc('meta/pxsyms').get(); if(sn.exists) PXSYM = thaw(sn.data().map) || {}; }catch(e){} }
const dayNum = d => Math.round(Date.parse(d+'T00:00:00Z')/864e5);
const dayIso = n => new Date(n*864e5).toISOString().slice(0,10);
function perfDefaults(){
  const t = todayIso();
  if(!PERF.m) PERF.m = t.slice(0,7);
  if(!PERF.y) PERF.y = +t.slice(0,4);
  if(!PERF.fy) PERF.fy = fyStart(t);
}
function perfRange(){
  perfDefaults();
  const t = todayIso();
  let a = '0000-01-01', b = t;
  if(PERF.kind==='month'){ const [y, m] = PERF.m.split('-').map(Number); a = `${PERF.m}-01`; b = iso(new Date(y, m, 0)); }
  else if(PERF.kind==='year'){ a = `${PERF.y}-01-01`; b = `${PERF.y}-12-31`; }
  else if(PERF.kind==='fy'){ a = `${PERF.fy}-04-01`; b = `${PERF.fy+1}-03-31`; }
  else if(PERF.kind==='custom'){ a = PERF.from || '0000-01-01'; b = PERF.to || t; }
  if(b > t) b = t;
  return [a, b];
}
function perfPeriodText(a, b){
  const t = todayIso(), to = b>=t ? `today (${fmtDate(t)})` : fmtDate(b);
  if(PERF.kind==='all' || a<='0001') return `All time, up to ${to}`;
  return `${fmtDate(a)} to ${to}`;
}
function pxOn(id, date){                    // last close on or before date
  const s = id && PX.get(id); if(!s || !s.t.length) return null;
  const n = dayNum(date); let lo = 0, hi = s.t.length-1, k = -1;
  while(lo <= hi){ const m = (lo+hi)>>1; if(s.t[m] <= n){ k = m; lo = m+1; } else hi = m-1; }
  return k < 0 ? null : {px:s.c[k], day:dayIso(s.t[k])};
}
function pxNear(id, date){                 // the close that day, else the first one after it (a newly listed demerged share)
  const p = pxOn(id, date); if(p && p.day===date) return p;
  const s = id && PX.get(id); if(!s || !s.t.length) return p;
  const n = dayNum(date), k = s.t.findIndex(x=>x >= n);
  return k >= 0 && s.t[k] - n <= 45 ? {px:s.c[k], day:dayIso(s.t[k])} : p;
}
function pxSave(id, name, v){
  if(canSave!==true || !DB || !v || !v.t.length) return;
  DB.doc('pxclose/' + chcKey(id)).set({id, name:name||'', at:new Date().toISOString(), t:v.t, c:v.c.map(x=>+(+x).toFixed(2))}).catch(()=>{});
}
async function pxLoad(list){              // list of [symbol, name]
  const need = list.filter(([id])=>id && !PX.has(id)); if(!need.length || !DB) return false;
  let i = 0, done = 0;
  await Promise.all(Array.from({length:6}, async ()=>{
    while(i < need.length){
      const [id, name] = need[i++]; let v = null;
      try{ const sn = await DB.doc('pxclose/' + chcKey(id)).get(); if(sn.exists){ const d = thaw(sn.data()); if(Array.isArray(d.t) && d.t.length) v = {t:d.t, c:d.c}; } }catch(e){}
      if(!v){ const cc = await chcLoad(id);
        if(cc && cc.d && cc.d.v){ const rows = chcUnpack('d', cc.d.v); if(rows.length){ v = {t:rows.map(r=>Math.round(r.ts/86400)), c:rows.map(r=>r.c)}; pxSave(id, name, v); } } }
      PX.set(id, v); done++;
      PERF.msg = `Loading closing prices… ${done} of ${need.length}`; perfMsg();
    }
  }));
  PERF.msg = ''; return true;
}
/* Prices missing from the saved history: fetch about 5 years of daily closes from Kite (the viewer's own Kite connection) */
async function pxFromKite(list){
  if(PERF.busy) return; if(!PXSYM) PXSYM = {}; PERF.busy = true; PERF.msg = 'Connecting to Kite…'; perfMsg();
  let got = 0, err = '';
  try{
    await chMcp();
    let found = 0;
    for(const it of list){ if(it[0]) continue;
      PERF.msg = `Finding ${it[1]} on Kite…`; perfMsg();
      try{ const r = await kiteSearch(it[1]), top = r && r.ranked && r.ranked[0]; if(top && top.score >= 2){ it[0] = `${top.ex}:${top.ts}`; PXSYM[it[1]] = it[0]; found++; } }catch(e){ if(/login|session|token|auth|expired/i.test(String(e && e.message))) throw e; }
    }
    if(found && canSave===true && DB) DB.doc('meta/pxsyms').set({map:PXSYM, at:new Date().toISOString()}).catch(()=>{});
    list = list.filter(([id])=>id);
    const ids = [...new Set(list.map(([id])=>id))], tok = {};
    for(let i = 0; i < ids.length; i += 400){ const d = await chKite({mode:'quote', instruments:ids.slice(i, i+400)}), data = d.data || d;
      Object.entries(data).forEach(([k, q])=>{ if(q && q.instrument_token) tok[k.toUpperCase()] = q.instrument_token; }); }
    let n = 0;
    for(const [id, name] of list){
      PERF.msg = `Getting prices from Kite… ${++n} of ${list.length}`; perfMsg();
      const t = tok[String(id).toUpperCase()]; if(!t) continue;
      try{ const rows = await chFetch(t, 'd'); if(rows.length){ const v = {t:rows.map(r=>Math.round(r.ts/86400)), c:rows.map(r=>r.c)}; PX.set(id, v); pxSave(id, name, v); got++; } }
      catch(e){ if(/login|session|token|auth|expired/i.test(String(e && e.message))) throw e; }
      await new Promise(r=>setTimeout(r, 300));
    }
  }catch(e){ err = chErrText(e); }
  PERF.busy = false; PERF.msg = err || (got ? '' : 'Kite had no prices for these shares.');
  renderPerf();
}
/* Every share (per portfolio) with its quantity at the start and end, money in and out, and values */
function perfData(){
  const [a, b] = perfRange(), t = todayIso(), all = PERF.kind==='all' || a<='0001';
  const s0 = all ? null : dayIso(dayNum(a) - 1);
  const pids = anPf==='all' ? PORTFOLIOS.map(p=>p.id) : [anPf];
  const rows = new Map(), items = [], dmIn = {};
  if(a > t) return {rows:[], a, b, s0, all, future:true};
  pids.forEach(pid=>{
    const p = P(pid); if(!p) return;
    const names = new Set(rawPositions(p).filter(r=>r.type==='stocks').map(r=>r.key));
    for(const [k, list] of TRADES){ if(k.startsWith(pid+'|') && list.length && !list.some(e=>e.asset && e.asset!=='stocks')) names.add(k.slice(pid.length+1)); }
    const c = tradeCutoff(p);
    names.forEach(name=>{
      const list = sortEv(TRADES.get(pid+'|'+name) || []);
      const st = tradeStart(pid, name, list);
      const evs = runTrades(list.filter(e=>st.fromReport ? afterCutoff(c, e.date) : true), st.q);
      const qAt = d => { let q = st.q; for(const e of evs){ if(e.date <= d) q = e.after; else break; } return Math.max(0, q); };
      const pos = rawPositions(p).find(r=>r.type==='stocks' && r.key===name);
      const q0 = s0 ? qAt(s0) : 0, q1 = b>=t && pos ? (pos.closed ? 0 : pos.qty) : qAt(b);
      const id = perfSym(name);
      let bought = 0, sold = 0, div = 0, nb = 0, ns = 0, tin = 0, tout = 0, nt = 0;
      const dem = [];
      evs.forEach(e=>{ if(e.date < a || e.date > b) return;
        const amt = +e.amount || (+e.qty||0)*(+e.price||0);
        if(e.type==='buy' && (e.dm || e.mg || e.xin || !(amt > 0))){   // shares received without paying (demerger, merger, transfer): counted at their market value that day
          const pp = pxNear(id, e.date), v = pp ? (+e.qty||0)*pp.px : 0; tin += v; nt++;
          if(!e.mg && !e.xin) dmIn[pid+'|'+e.date] = (dmIn[pid+'|'+e.date]||0) + v; }
        else if(e.type==='mergeout' || e.type==='xout'){ const pp = pxOn(id, e.date) || pxNear(id, e.date); tout += pp ? (+e.qty||0)*pp.px : 0; nt++; }
        else if(e.type==='demerger') dem.push(e.date);
        else if(e.type==='buy'){ bought += amt; if(amt > 0) nb++; }
        else if(e.type==='sell'){ sold += amt; ns++; }
        else if(e.type==='div') div += +e.amount||0; });
      if(q0 < 1e-9 && q1 < 1e-9 && !bought && !sold && !div && !tin && !tout) return;
      items.push({pid, p, name, id, pos, q0, q1, bought, sold, div, nb, ns, tin, tout, nt, dem});
    });
  });
  // a demerger moves part of the parent's value into the new shares: the parent is credited with what the new shares were worth
  items.forEach(it=>it.dem.forEach(d=>{ const v = dmIn[it.pid+'|'+d]; if(v){ it.tout += v; it.nt++; delete dmIn[it.pid+'|'+d]; } }));
  items.forEach(({pid, p, name, id, pos, q0, q1, bought, sold, div, nb, ns, tin, tout, nt})=>{
      const x = rows.get(name) || {name, id, q0:0, q1:0, v0:0, v1:0, bought:0, sold:0, div:0, tin:0, tout:0, nb:0, ns:0, nt:0, pfs:[], miss0:false, miss1:false, px0:null, px1:null, d0:null, d1:null};
      x.q0 += q0; x.q1 += q1; x.bought += bought; x.sold += sold; x.div += div; x.tin += tin; x.tout += tout; x.nb += nb; x.ns += ns; x.nt += nt; x.pfs.push(p.name);
      if(q0 > 1e-9){ const pp = pxOn(id, s0); if(pp){ x.v0 += q0*pp.px; x.px0 = pp.px; x.d0 = pp.day; } else x.miss0 = true; }
      else if(s0 && !x.px0){ const pp = pxOn(id, s0); if(pp){ x.px0 = pp.px; x.d0 = pp.day; } }
      if(b>=t && pos && !pos.closed && q1 > 1e-9){ x.v1 += pos.cur; x.px1 = pos.price; x.d1 = t; }
      else if(q1 > 1e-9){ const pp = pxOn(id, b); if(pp){ x.v1 += q1*pp.px; x.px1 = pp.px; x.d1 = pp.day; } else x.miss1 = true; }
      else if(!x.px1){ const pp = b>=t && pos ? {px:pos.price, day:t} : pxOn(id, b); if(pp){ x.px1 = pp.px; x.d1 = pp.day; } }
      rows.set(name, x);
  });
  const out = [...rows.values()].map(x=>{
    const miss = x.miss0 || x.miss1, gain = miss ? null : x.v1 + x.sold + x.tout + x.div - x.v0 - x.bought - x.tin, base = x.v0 + x.bought + x.tin;
    return {...x, miss, gain, ret: gain!=null && base > 0.5 ? gain/base*100 : null, chg: x.px0 && x.px1 && !all ? (x.px1/x.px0 - 1)*100 : null};
  });
  return {rows:out, a, b, s0, all};
}
function perfMsg(){ const m = document.getElementById('perf-msg'); if(m){ m.textContent = PERF.msg; m.hidden = !PERF.msg; } }
function perfOptions(){
  const t = todayIso(), first = firstInvestDate(anPf) || t;
  const months = [], years = [], fys = [];
  for(let d = new Date(+t.slice(0,4), +t.slice(5,7)-1, 1); iso(d).slice(0,7) >= first.slice(0,7) && months.length < 240; d.setMonth(d.getMonth()-1)) months.push(iso(d).slice(0,7));
  for(let y = +t.slice(0,4); y >= +first.slice(0,4); y--) years.push(y);
  for(let y = fyStart(t); y >= fyStart(first); y--) fys.push(y);
  return {months, years, fys};
}
function renderPerfCtl(){
  const box = document.getElementById('perf-ctl'); if(!box) return;
  if(box.contains(document.activeElement) && document.activeElement.tagName==='INPUT') return;   // don't redraw under the cursor
  perfDefaults();
  const o = perfOptions(), mName = m => new Date(+m.slice(0,4), +m.slice(5,7)-1, 1).toLocaleDateString('en-IN',{month:'long', year:'numeric'});
  const kinds = [['month','Month'], ['year','Year'], ['fy','Financial year'], ['custom','Custom dates'], ['all','All time']];
  let pick = '';
  if(PERF.kind==='month') pick = `<label class="sel">Month <select data-perf-m>${o.months.map(m=>`<option value="${m}"${m===PERF.m?' selected':''}>${mName(m)}</option>`).join('')}</select></label>`;
  else if(PERF.kind==='year') pick = `<label class="sel">Year <select data-perf-y>${o.years.map(y=>`<option value="${y}"${y===PERF.y?' selected':''}>${y}</option>`).join('')}</select></label>`;
  else if(PERF.kind==='fy') pick = `<label class="sel">Financial year <select data-perf-fy>${o.fys.map(y=>`<option value="${y}"${y===PERF.fy?' selected':''}>${fyName(y)}</option>`).join('')}</select></label>`;
  else if(PERF.kind==='custom') pick = `<label class="sel">From <input type="date" data-perf-from value="${PERF.from}" max="${todayIso()}"></label><label class="sel">To <input type="date" data-perf-to value="${PERF.to}" max="${todayIso()}"></label>`;
  box.innerHTML = `<div class="seg" role="group" aria-label="Period">${kinds.map(([k,l])=>`<button type="button" data-perf-kind="${k}" aria-pressed="${PERF.kind===k}">${l}</button>`).join('')}</div>${pick}`;
}
function renderPerf(){
  const body = document.getElementById('perf-body'); if(!body) return;
  { const pp = document.getElementById('perf-panel'); if(pp) pp.hidden = !(anType==='all' || anType==='stocks'); if(pp && pp.hidden) return; }
  renderPerfCtl();
  const name = anPf==='all' ? 'All portfolios' : (P(anPf)||{name:''}).name;
  document.getElementById('perf-label').textContent = `${name} · stock performance`;
  let d = perfData();
  document.getElementById('perf-sub').textContent = perfPeriodText(d.a, d.b);
  if(d.future){ body.innerHTML = `<p class="msg">This period hasn't started yet.</p>`; return; }
  // closing prices still to load for this view
  if(!PXSYM && !PERF.loading){ PERF.loading = true; pxSymsLoad().finally(()=>{ PERF.loading = false; renderPerf(); }); }
  const want = d.rows.filter(r=>r.id && !PX.has(r.id) && (r.q0 > 1e-9 || (r.q1 > 1e-9 && d.b < todayIso()) || !d.all)).map(r=>[r.id, r.name]);
  if(want.length && !PERF.loading){ PERF.loading = true; pxLoad(want).finally(()=>{ PERF.loading = false; renderPerf(); }); }
  const rows = d.rows.slice().sort((x,y)=> (y.gain ?? -Infinity) - (x.gain ?? -Infinity));
  const ok = rows.filter(r=>!r.miss), tot = {v0:0, v1:0, bought:0, sold:0, div:0, gain:0, tin:0};
  ok.forEach(r=>{ Object.keys(tot).forEach(k=>tot[k] += r[k]); });
  const base = tot.v0 + tot.bought + tot.tin, tret = base > 0.5 ? tot.gain/base*100 : null;
  const miss = rows.filter(r=>r.miss), noSym = miss.filter(r=>!r.id), kiteable = miss.filter(r=>r.id);
  const best = ok.filter(r=>r.gain > 0)[0], worst = ok.filter(r=>r.gain < 0).slice(-1)[0];
  const q = v => v > 1e-9 ? qf.format(+v.toFixed(4)) : '—';
  const startHead = d.all ? '' : `<th>Shares at start</th><th>Value at start<br><small>close ${d.s0 ? fmtDate(d.s0) : ''}</small></th>`;
  /* Sector-wise and market-cap-wise: the same sums as the stock rows, grouped (sector and size from Analytics → Breakdown) */
  const CAP_ORDER = ['Large','Mid','Small','Micro','Unlisted'];
  const group = keyOf => { const m = new Map();
    rows.forEach(r=>{ const k = keyOf(r.name) || 'Not classified', g = m.get(k) || {k, v0:0, v1:0, bought:0, sold:0, div:0, tin:0, tout:0, gain:0, n:0, left:0, best:null};
      if(r.miss) g.left++; else { ['v0','v1','bought','sold','div','tin','tout','gain'].forEach(f=>g[f] += r[f]); g.n++; if(!g.best || r.gain > g.best.gain) g.best = r; }
      m.set(k, g); });
    return [...m.values()].map(g=>{ const b = g.v0 + g.bought + g.tin; return {...g, ret: b > 0.5 ? g.gain/b*100 : null}; }); };
  const bySector = group(sectorOf).sort((x,y)=>y.gain - x.gain);
  const byCap = group(n=>capOf(n) ? capOf(n) + (/^(Large|Mid|Small|Micro)$/.test(capOf(n)) ? ' cap' : '') : '').sort((x,y)=>{ const i = c => { const j = CAP_ORDER.indexOf(String(c.k).replace(' cap','')); return j < 0 ? 99 : j; }; return i(x) - i(y); });
  const grpTable = (title, head, list) => `<h3 class="perf-h">${title}</h3><div class="tbl-box"><table class="rep-table perf-table perf-grp">
      <thead><tr><th class="tl">${head}</th><th>Gain / loss</th><th>Return</th>${d.all ? '' : `<th>Value at start<br><small>close ${d.s0 ? fmtDate(d.s0) : ''}</small></th>`}<th>Bought</th><th>Sold</th><th>Dividends</th><th>Value at end<br><small>${d.b >= todayIso() ? 'live price' : 'close ' + fmtDate(d.b)}</small></th></tr></thead>
      <tbody>${list.map(g=>`<tr><td class="tl"><span class="nm">${esc(g.k)}</span><small>${g.n} stock${g.n===1?'':'s'}${g.left ? ` · ${g.left} left out (no price)` : ''}${g.best && g.n > 1 && g.best.gain > 0 ? ` · best: ${esc(g.best.name)}` : ''}</small></td>
        <td class="${tone(g.gain)}"><b>${signed0(g.gain)}</b></td><td class="${g.ret==null?'':tone(g.ret)}">${g.ret==null ? '—' : pct(g.ret)}</td>
        ${d.all ? '' : `<td>${money0(g.v0)}</td>`}<td>${money0(g.bought + g.tin)}</td><td>${money0(g.sold + g.tout)}</td><td>${money0(g.div)}</td><td>${money0(g.v1)}${tot.v1 > 0.5 ? `<small>${(g.v1/tot.v1*100).toFixed(1)}% of total</small>` : ''}</td></tr>`).join('')}</tbody>
      <tfoot><tr class="perf-tot"><td class="tl"><b>Total · ${ok.length} stock${ok.length===1?'':'s'}</b></td><td class="${tone(tot.gain)}"><b>${signed0(tot.gain)}</b></td><td>${tret==null ? '—' : pct(tret)}</td>${d.all ? '' : `<td>${money0(tot.v0)}</td>`}<td>${money0(tot.bought + tot.tin)}</td><td>${money0(tot.sold + ok.reduce((a,r)=>a + r.tout, 0))}</td><td>${money0(tot.div)}</td><td>${money0(tot.v1)}</td></tr></tfoot>
    </table></div>`;
  const tr = r => `<tr class="${r.miss ? 'perf-miss' : ''}">
      <td class="tl"><span class="nm">${esc(r.name)}</span>${anPf==='all' ? `<small>${esc([...new Set(r.pfs)].join(', '))}</small>` : ''}</td>
      ${d.all ? '' : `<td>${q(r.q0)}</td><td>${r.q0 > 1e-9 ? (r.miss0 ? '<span class="msg">no price</span>' : money0(r.v0)) : '—'}</td>`}
      <td>${r.bought ? money0(r.bought) : '—'}${r.nb ? `<small>${r.nb} buy${r.nb>1?'s':''}</small>` : ''}${r.tin > 0.5 ? `<small title="Shares received in a demerger, merger or transfer, at their market value that day">+ ${money0(r.tin)} received</small>` : ''}</td>
      <td>${r.sold ? money0(r.sold) : '—'}${r.ns ? `<small>${r.ns} sale${r.ns>1?'s':''}</small>` : ''}${r.tout > 0.5 ? `<small title="Value that left in a demerger, merger or transfer, at market value that day">+ ${money0(r.tout)} moved out</small>` : ''}</td>
      <td>${r.div ? money0(r.div) : '—'}</td>
      <td>${q(r.q1)}</td>
      <td>${r.q1 > 1e-9 ? (r.miss1 ? '<span class="msg">no price</span>' : money0(r.v1)) : '—'}</td>
      <td class="${r.gain==null ? '' : tone(r.gain)}"><b>${r.gain==null ? '—' : signed0(r.gain)}</b></td>
      <td class="${r.ret==null ? '' : tone(r.ret)}">${r.ret==null ? '—' : pct(r.ret)}</td>
      ${d.all ? '' : `<td class="${r.chg==null ? '' : tone(r.chg)}">${r.chg==null ? '—' : pct(r.chg)}<small>${r.px0 ? `₹${(+r.px0).toFixed(2)} → ₹${(+r.px1).toFixed(2)}` : ''}</small></td>`}
    </tr>`;
  body.innerHTML = `
    <div class="daystats perf-tiles">
      <div><span>Gain / loss in this period</span><b class="${tone(tot.gain)}">${signed0(tot.gain)}</b><small>${tret==null ? '' : pct(tret) + ' on money at work'}</small></div>
      <div><span>Dividends received</span><b>${money0(tot.div)}</b><small>${ok.filter(r=>r.div).length} shares paid</small></div>
      <div><span>Best share</span><b class="up">${best ? signed0(best.gain) : '—'}</b><small>${best ? esc(best.name) : 'No share gained'}</small></div>
      <div><span>Worst share</span><b class="down">${worst ? signed0(worst.gain) : '—'}</b><small>${worst ? esc(worst.name) : 'No share lost'}</small></div>
    </div>
    <p class="msg" id="perf-msg"${PERF.msg ? '' : ' hidden'}>${esc(PERF.msg)}</p>
    ${rows.length ? grpTable('Performance by sector', 'Sector', bySector) + grpTable('Performance by market cap', 'Market cap', byCap) : `<p class="msg">No shares were held, bought or sold in this period.</p>`}
    ${miss.length ? `<p class="msg warnc">${miss.length} share${miss.length>1?'s have':' has'} no closing price for ${d.s0 && miss.some(r=>r.miss0) ? fmtDate(d.s0) : 'this period'} saved yet, so ${miss.length>1?'they are':'it is'} left out of the totals: ${esc(miss.map(r=>r.name).join(', '))}.
      <button type="button" class="btn sm" data-perf-kite${PERF.busy?' disabled':''}>Get their prices from Kite</button>
      <small class="perf-kite-note">Uses your own Kite connection; the prices are then saved for everyone.${noSym.length ? ` ${noSym.length} of them ${noSym.length>1?'have':'has'} no exchange symbol yet, so Kite is searched by name.` : ''}</small></p>` : ''}
    <p class="chart-note"><b>Gain / loss</b> = value at the end + money from sales + dividends − value at the start − money put into buys (buys and sales include brokerage and charges).
      ${d.all ? 'For all time there is no starting value: it is everything bought, sold and received since the first trade.' : `Value at the start uses the shares held and the closing price on ${fmtDate(d.s0)}, the day before the period starts.`}
      <b>Return</b> = gain ÷ (value at the start + money put into buys). ${d.all ? '' : '<b>Share price change</b> is the move in the share price alone over the period.'}
      Sector and market cap come from Analytics → Breakdown, where you can change them. Bought includes shares received in a demerger or merger at their value that day; sold includes value that moved out.
      Bonus shares and splits change the number of shares but no money. Shares received in a demerger, merger or transfer count as money put in at their market value that day, and the parent (or the account they left) gets the same value as money out, so no share shows a gain it didn't earn.</p>`;
}
function renderAnalysis(){
  const sel = document.getElementById('an-pf');
  sel.innerHTML = `<option value="all">All portfolios</option>` + PORTFOLIOS.map(p=>`<option value="${p.id}">${p.name}</option>`).join('');
  sel.value = anPf;
  { const ts = document.getElementById('an-type');
    if(ts){ const have = new Set(positions(anPf).filter(r=>!r.closed).map(r=>r.type));
      let hasMtf = false; try{ hasMtf = mtfData(anPf).open.length > 0; }catch(e){}
      ts.innerHTML = `<option value="all">All investments</option>` + TYPES.filter(t=>have.has(t.id) || t.id===anType).map(t=>`<option value="${t.id}">${t.label}</option>`
        + (t.id==='stocks' && (hasMtf || anType==='mtf') ? `<option value="mtf">MTF</option>` : '')).join('');
      ts.value = anType; } }
  document.querySelectorAll('#an-range button').forEach(b=>b.setAttribute('aria-pressed', String(+b.dataset.range===anRange)));
  renderCompare();
  initCharts();
  updateCharts();
  try{ renderPerf(); }catch(e){ console.error(e); }
}
try{ matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyChartTheme); }catch(e){}
try{ new MutationObserver(applyChartTheme).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']}); }catch(e){}
/* Light / dark toggle: remembered per browser; until chosen, the page follows the device setting. */
const sysDark = () => { try{ return matchMedia('(prefers-color-scheme: dark)').matches; }catch(e){ return false; } };
function currentTheme(){ const t = document.documentElement.dataset.theme; return t==='dark' || t==='light' ? t : (sysDark() ? 'dark' : 'light'); }
function syncThemeBtn(){
  const b = document.getElementById('theme-btn'); if(!b) return;
  const dark = currentTheme()==='dark';
  b.setAttribute('aria-pressed', String(dark));
  b.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  b.setAttribute('aria-label', dark ? 'Light mode' : 'Dark mode');
  b.querySelector('.theme-lab').textContent = dark ? 'Light' : 'Dark';
}
function setTheme(t){ document.documentElement.dataset.theme = t; try{ localStorage.setItem('rdv-theme', t); }catch(e){} syncThemeBtn(); }
try{ const t = localStorage.getItem('rdv-theme'); if(t==='dark' || t==='light') document.documentElement.dataset.theme = t; }catch(e){}
syncThemeBtn();
document.getElementById('theme-btn')?.addEventListener('click', ()=>setTheme(currentTheme()==='dark' ? 'light' : 'dark'));
try{ matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncThemeBtn); }catch(e){}

/* ================================================================
   IMPORT / TOOLS / HELP
   ================================================================ */
const MISC = {
  tools:{ title:'Tools', lead:'Calculators and utilities for your portfolios will live here.', icon:'tn-tools', items:[
      ['Your tools go here','This section is ready for the tools you add next.'] ] },
};
/* ================================================================
   DAY TRADES: every buy and sell on one day, account by account
   ================================================================ */
let DT = {date:null, picked:false};
const DT_ASSET = {stocks:'Stock', mf:'Mutual fund', pe:'Private equity', aif:'AIF', retire:'PPF / EPF', fd:'Fixed deposit', fno:'F&O'};
function dtAll(){
  const rows = [];
  for(const [k, list] of TRADES){
    const i = k.indexOf('|'), pid = k.slice(0, i), name = k.slice(i+1);
    if(!P(pid)) continue;
    const asset = (list.find(e=>e.asset)||{}).asset || 'stocks';
    list.forEach(e=>{
      if((e.type!=='buy' && e.type!=='sell') || !e.date) return;
      const qty = +e.qty || 0, amount = +e.amount || qty*(+e.price||0);
      rows.push({date:e.date, seq:e.seq||0, pid, name, asset, side:e.type, qty, rate: +e.wap || +e.price || (qty ? amount/qty : 0), wap:+e.wap || null,
        amount, charges:(+e.brokerage||0) + (+e.charges||0), brokerage:+e.brokerage||0, otherCharges:+e.charges||0, broker:e.broker||'', cn:e.cn||'', src:evSrc(e)});
    });
  }
  try{ fnoTrades().forEach(t=>{ if(!P(t.pid) || !t.date) return; const qty = +t.qty || 0;
    rows.push({date:t.date, seq:t.seq||0, pid:t.pid, name:t.label || t.cid || 'F&O contract', asset:'fno', side:t.side, qty, rate:+t.wap || +t.price || 0,
      amount:+t.amount || qty*(+t.price || +t.wap || 0), charges:(+t.brokerage||0) + (+t.charges||0), brokerage:+t.brokerage||0, otherCharges:+t.charges||0,
      gross:t.gross!=null ? +t.gross : null, wap:+t.wap || null, broker:t.broker||'', cn:t.cnNo||'', src:`${t.broker||'Broker'} contract note`}); }); }catch(e){}
  return rows;
}
/* Combined download: every account's trades for a day (or a range of days) in one Excel file */
let DTX = {from:'', to:'', range:false, busy:false, msg:'', err:false};
function dtDlHtml(d){
  const f = DTX.range && DTX.from ? DTX.from : d, t = DTX.range && DTX.to ? DTX.to : d, copy = DL_OK===false;
  return `<div class="dt-dl">
    <span class="eyebrow">Combined download · all accounts in one Excel, account by account</span>
    <div class="dt-dl-row">
      <div class="seg" role="group" aria-label="Days to download"><button type="button" data-dtx-range="0" aria-pressed="${!DTX.range}">This day</button><button type="button" data-dtx-range="1" aria-pressed="${DTX.range}">Choose dates</button></div>
      ${DTX.range ? `<label class="dt-date">From <input type="date" id="dtx-from" value="${f}" max="${todayIso()}"></label><label class="dt-date">To <input type="date" id="dtx-to" value="${t}" max="${todayIso()}"></label>` : ''}
      <button type="button" class="btn primary sm" data-dtx-go ${DTX.busy ? 'disabled' : ''}>${DTX.busy ? 'Preparing…' : copy ? 'Copy for Excel' : 'Download Excel'}</button>
    </div>
    ${copy ? '<p class="msg">Files can’t be saved in this view, so the table is copied instead: open a blank Excel or Google Sheet, click cell A1 and paste (Ctrl+V).</p>' : ''}
    ${DTX.msg ? `<p class="msg ${DTX.err ? 'err' : 'ok'}" role="status">${esc(DTX.msg)}</p>` : ''}
  </div>`;
}
/* The Excel layout the family office uses for a day's trades: one block per account (name, column headings,
   one row per security, the account's net amount), then TOTAL BUY and TOTAL SELL. A date range gets one sheet per day.
   Contract notes give each trade's brokerage and its share of the other charges; GST on brokerage is 18% of the
   brokerage, STT is 0.1% of the value for delivery trades (0.025% on the sell side of a same-day buy and sell),
   and other statutory levies (stamp duty, exchange and SEBI fees, GST on them) are the rest. */
let xlsxStyleP = null;
function loadXLSXStyle(){
  if(window.XLSX_STYLE) return Promise.resolve(window.XLSX_STYLE);
  return xlsxStyleP ||= new Promise((res, rej)=>{
    const before = window.XLSX, s = document.createElement('script');
    s.src = '/vendor/xlsx-js-style.bundle.js';
    s.onload = ()=>{ window.XLSX_STYLE = window.XLSX; if(before) window.XLSX = before; res(window.XLSX_STYLE); };
    s.onerror = ()=>{ xlsxStyleP = null; if(before) window.XLSX = before; rej(new Error('The Excel maker could not load. Check your internet connection and try again.')); };
    document.head.appendChild(s); });
}
const DT_HEAD = ['Security Description','Quantity Bought for you','Quantity Sold for you','Total gross (Rs.)','Average rate (Rs.)','Brokerage (Total)','Brokerage %',
  'GST on Brokerage (Rs.)','Total Security Transaction Tax (Rs.)','Other Statutory Levies (Rs.)','Net Amount (Rs.)','AVG PRICE'];
function dtLine(r, intraday){
  const qty = +r.qty || 0, brok = +r.brokerage || 0, charges = +r.otherCharges || 0, net = +r.amount || 0;
  const gross = r.gross != null ? +r.gross : r.wap ? qty * r.wap : (r.side==='buy' ? net - brok - charges : net + brok + charges);
  const gst = Math.round(brok * 0.18 * 100) / 100;
  let stt = 0;
  if(r.asset!=='fno' && charges) stt = Math.round(gross * (intraday ? (r.side==='sell' ? 0.00025 : 0) : 0.001));
  stt = Math.max(0, Math.min(stt, charges - gst));
  const other = Math.max(0, Math.round((charges - gst - stt) * 100) / 100);
  return {name:r.name, qb:r.side==='buy' ? qty : null, qs:r.side==='sell' ? qty : null, gross, rate:qty ? gross/qty : null, brok, brokPct:gross ? brok/gross : null,
    gst: brok ? gst : 0, stt, other, net, avg:qty ? net/qty : null, side:r.side};
}
function dtDaySheet(XS, rows, d){
  const B = {style:'thin', color:{rgb:'000000'}}, box = {top:B, bottom:B, left:B, right:B};
  const st = {
    title:{font:{bold:true, sz:14}, alignment:{horizontal:'left'}},
    name:{font:{bold:true, sz:14}, alignment:{horizontal:'center', vertical:'center'}, border:box},
    head:{font:{bold:true, sz:11}, alignment:{horizontal:'center', vertical:'center', wrapText:true}, border:box},
    txt:{alignment:{horizontal:'center', vertical:'center', wrapText:true}, border:box},
    num:{alignment:{horizontal:'center', vertical:'center'}, border:box},
    tot:{font:{bold:true}, alignment:{horizontal:'center'}, border:box},
    lab:{alignment:{horizontal:'center'}, border:box}};
  const aoa = [], cells = [], merges = [], heights = [];
  const put = (r, c, v, style, z) => { cells.push({r, c, v, style, z}); };
  let R = 0;
  put(R, 0, `Trades on ${fmtD(d)}`, st.title); merges.push({s:{r:R, c:0}, e:{r:R, c:5}}); R += 2;
  const ord = new Map(PORTFOLIOS.map((p,i)=>[p.id, i]));
  const pids = [...new Set(rows.map(r=>r.pid))].sort((a,b)=>ord.get(a)-ord.get(b));
  let totBuy = 0, totSell = 0;
  pids.forEach(pid=>{
    const list = rows.filter(r=>r.pid===pid);
    const keyOf = r => r.name.toLowerCase();
    const sides = new Map(); list.forEach(r=>{ const k = keyOf(r); sides.set(k, (sides.get(k)||new Set()).add(r.side)); });
    const lines = list.slice().sort((x,y)=> (x.side===y.side ? 0 : x.side==='buy' ? -1 : 1) || (x.seq||0)-(y.seq||0))
      .map(r=>dtLine(r, r.asset!=='fno' && sides.get(keyOf(r)).size > 1));
    put(R, 0, P(pid).name.toUpperCase(), st.name); for(let c = 1; c <= 2; c++) put(R, c, '', st.name);
    merges.push({s:{r:R, c:0}, e:{r:R, c:2}}); heights[R] = 22; R++;
    DT_HEAD.forEach((h, c)=>put(R, c, h, st.head)); heights[R] = 48; R++;
    lines.forEach(L=>{
      const vals = [L.name, L.qb, L.qs, L.gross, L.rate, L.brok, L.brokPct, L.gst, L.stt, L.other, L.net, L.avg];
      const fmts = [null, '#,##0', '#,##0', '0.00', '#,##0.00', '0.00', '0.00%', '0.00', '0', '0.00', '0.00', '0.00'];
      vals.forEach((v, c)=>put(R, c, v==null ? '' : c===0 ? v : Math.round(v*10000)/10000, c===0 ? st.txt : st.num, v==null ? null : fmts[c]));
      if(L.side==='buy') totBuy += L.net; else totSell += L.net;
      R++;
    });
    const net = lines.reduce((a,L)=>a + (L.side==='buy' ? L.net : -L.net), 0);
    put(R, 10, Math.round(net*10000)/10000, st.tot, '0.00'); R += 2;
  });
  put(R, 9, 'TOTAL BUY', st.lab); put(R, 10, Math.round(totBuy*1000)/1000, st.tot, '0.00'); R++;
  put(R, 9, 'TOTAL SELL', st.lab); put(R, 10, Math.round(totSell*1000)/1000, st.tot, '0.00');
  const ws = XS.utils.aoa_to_sheet([[]]);
  let maxR = 0;
  cells.forEach(({r, c, v, style, z})=>{ const ref = XS.utils.encode_cell({r, c});
    ws[ref] = typeof v==='number' ? {t:'n', v, s:style, ...(z ? {z} : {})} : {t:'s', v:String(v ?? ''), s:style}; maxR = Math.max(maxR, r); });
  ws['!ref'] = XS.utils.encode_range({s:{r:0, c:0}, e:{r:maxR, c:11}});
  ws['!merges'] = merges;
  ws['!cols'] = [24, 10, 10, 12, 11, 11, 9, 11, 13, 12, 13, 11].map(w=>({wch:w}));
  ws['!rows'] = Array.from({length:maxR+1}, (_, i)=> heights[i] ? {hpt:heights[i]} : null);
  return {ws, buy:totBuy, sell:totSell};
}
function dtBook(XS, a, b){
  const rows = dtAll().filter(r=>r.date>=a && r.date<=b);
  const days = [...new Set(rows.map(r=>r.date))].sort();
  const wb = XS.utils.book_new();
  days.forEach(d=>{ const {ws} = dtDaySheet(XS, rows.filter(r=>r.date===d), d);
    XS.utils.book_append_sheet(wb, ws, fmtDate(d).replace(/[\\/?*\[\]:]/g, '-').slice(0, 31)); });
  const fname = `ATC Trades - ${a===b ? fmtDate(a) : `${fmtDate(a)} to ${fmtDate(b)}`}.xlsx`;
  return {wb, fname, n:rows.length};
}
async function dtDownload(){
  if(DTX.busy) return;
  let a = DTX.range && DTX.from ? DTX.from : DT.date, b = DTX.range && DTX.to ? DTX.to : DT.date;
  if(a > b) [a, b] = [b, a];
  DTX.busy = true; DTX.msg = ''; DTX.err = false; renderDayTrades();
  try{
    const X = await loadXLSXStyle(), {wb, fname, n} = dtBook(X, a, b);
    if(!n) throw new Error(a===b ? `No trades on ${fmtD(a)}.` : `No trades from ${fmtDate(a)} to ${fmtDate(b)}.`);
    if(DL_OK===false){ dtCopy(X, wb, n); }
    else {
      const blob = new Blob([X.write(wb, {bookType:'xlsx', type:'array'})], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
      let dl = null; try{ dl = await window.claude.use('downloads'); }catch(e){ dl = null; }
      if(!dl){ DL_OK = false; dtCopy(X, wb, n); }
      else {
        try{ await dl.save({filename:fname, data:blob}); DL_OK = true; DTX.msg = `Downloaded ${fname} (${n} trade${n===1?'':'s'}).`; }
        catch(err){ const c = err && err.code;
          if(c==='declined') DTX.msg = 'Download cancelled.';
          else if(c==='rate_limited'){ DTX.err = true; DTX.msg = 'A download is already waiting for your OK. Try again in a moment.'; }
          else { DL_OK = false; dtCopy(X, wb, n); } }
      }
    }
  }catch(err){ DTX.err = true; DTX.msg = (err && err.message) || 'The Excel file could not be made. Try again.'; }
  DTX.busy = false; if(view==='daytrades') renderDayTrades();
}
function dtCopy(X, wb, n){
  const tsv = wb.SheetNames.map(nm=>{ const ws = wb.Sheets[nm];
    Object.keys(ws).forEach(k=>{ const c = ws[k]; if(k[0]==='!' || c.t!=='n') return; c.w = c.z==='0.00%' ? (c.v*100).toFixed(2)+'%' : String(c.v); });
    return X.utils.sheet_to_csv(ws, {FS:'\t', RS:'\n'}).replace(/\t+$/gm, ''); }).join('\n\n');
  let ok = false;
  try{ const ta = document.createElement('textarea'); ta.value = tsv; ta.setAttribute('readonly',''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); }catch(e){ ok = false; }
  if(!ok){ try{ navigator.clipboard.writeText(tsv); ok = true; }catch(e){ ok = false; } }
  DTX.err = !ok;
  DTX.msg = ok ? `Copied ${n} trade${n===1?'':'s'}, account by account. Open a blank Excel or Google Sheet, click cell A1 and paste.` : 'This browser blocked copying. Click the button once more.';
}
document.addEventListener('click', e=>{
  const r = e.target.closest && e.target.closest('[data-dtx-range]');
  if(r){ DTX.range = r.dataset.dtxRange==='1'; if(DTX.range && !DTX.from){ DTX.from = DT.date; DTX.to = DT.date; } DTX.msg = ''; renderDayTrades(); return; }
  if(e.target.closest && e.target.closest('[data-dtx-go]')) dtDownload();
});
document.addEventListener('change', e=>{ if(e.target.id==='dtx-from'){ DTX.from = e.target.value; DTX.msg = ''; } else if(e.target.id==='dtx-to'){ DTX.to = e.target.value; DTX.msg = ''; } });
function renderDayTrades(){
  const el = document.getElementById('misc'), all = dtAll(), today = todayIso();
  const counts = new Map(); all.forEach(r=>counts.set(r.date, (counts.get(r.date)||0) + 1));
  const days = [...counts.keys()].sort();
  if(!DT.picked) DT.date = days.filter(d=>d<=today).pop() || today;   // until a day is chosen, show the latest day with trades
  const d = DT.date, rows = all.filter(r=>r.date===d);
  const prev = days.filter(x=>x<d).pop(), next = days.find(x=>x>d);
  const sum = (a, side) => a.filter(r=>r.side===side).reduce((s,r)=>s+(r.amount||0), 0);
  const bought = sum(rows,'buy'), sold = sum(rows,'sell'), net = bought - sold;
  const pids = PORTFOLIOS.map(p=>p.id).filter(id=>rows.some(r=>r.pid===id));
  const recent = days.filter(x=>x<=today).slice(-10).reverse();
  const tile = (l, v, sub, cls='') => `<div class="dt-tile"><span class="eyebrow">${l}</span><b class="num ${cls}">${v}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const acct = pid => {
    const a = rows.filter(r=>r.pid===pid).sort((x,y)=> x.name.localeCompare(y.name) || (x.side==='buy' ? -1 : 1) || x.seq - y.seq);
    const b = sum(a,'buy'), s = sum(a,'sell'), brokers = [...new Set(a.map(r=>r.broker).filter(Boolean))];
    return `<section class="panel dt-acct" style="--c:${col(pid)}">
      <div class="dt-ah">
        <div class="dt-an"><span class="dot" style="background:${col(pid)}"></span><h3>${esc(P(pid).name)}</h3></div>
        <div class="dt-am"><span>${a.length} trade${a.length===1?'':'s'}</span>${b ? `<span>Bought <b class="num">${money(b)}</b></span>` : ''}${s ? `<span>Sold <b class="num">${money(s)}</b></span>` : ''}${brokers.length ? `<span>${esc(brokers.join(', '))}</span>` : ''}
          <button type="button" class="linkbtn" data-view="${esc(pid)}">Open portfolio →</button></div>
      </div>
      <div class="tbl-box"><table class="dt-table">
        <thead><tr><th scope="col">Stock / contract</th><th scope="col">Buy / sell</th><th scope="col">Quantity</th><th scope="col">Price</th><th scope="col">Amount</th><th scope="col">Brokerage &amp; charges</th><th scope="col">Contract note / source</th></tr></thead>
        <tbody>${a.map(r=>`<tr>
          <td><b>${esc(r.name)}</b>${r.asset!=='stocks' ? `<small>${DT_ASSET[r.asset] || esc(r.asset)}</small>` : ''}</td>
          <td><span class="ttag ${r.side}">${r.side==='buy' ? 'Buy' : 'Sell'}</span></td>
          <td>${qf.format(r.qty)}</td><td>${r.rate ? price(r.rate) : DASH}</td><td>${money(r.amount)}</td>
          <td>${r.charges ? money(r.charges) : DASH}</td>
          <td class="dt-src">${r.cn ? `${esc(r.broker || 'Contract note')} · <span class="num">${esc(r.cn)}</span>` : esc(r.src)}</td></tr>`).join('')}</tbody>
        <tfoot><tr class="tot-row"><td>Total</td><td></td><td></td><td></td><td>${b && s ? `<div class="cell2">${money(b)} bought<small>${money(s)} sold</small></div>` : money(b + s)}</td><td>${money(a.reduce((x,r)=>x+r.charges,0))}</td><td></td></tr></tfoot>
      </table></div>
    </section>`;
  };
  el.innerHTML = `
    <div><h2>Day trades</h2><p class="lead">Every buy and sell on one day, account by account, from contract notes, MProfit transactions and trades added by hand. Amounts include brokerage and charges.</p></div>
    <div class="panel dt-bar">
      <div class="dt-nav">
        <button type="button" class="btn sm" data-dt-go="${prev||''}" ${prev ? '' : 'disabled'} title="${prev ? 'Previous day with trades: ' + fmtDate(prev) : 'No earlier trades'}">‹ Previous</button>
        <label class="dt-date"><input type="date" id="dt-date" value="${d}" max="${today}" aria-label="Trade date"></label>
        <button type="button" class="btn sm" data-dt-go="${next||''}" ${next ? '' : 'disabled'} title="${next ? 'Next day with trades: ' + fmtDate(next) : 'No later trades'}">Next ›</button>
        <span class="dt-day">${fmtD(d)}</span>
      </div>
      ${dtDlHtml(d)}
      ${recent.length ? `<div class="dt-days"><span class="eyebrow">Recent trading days</span><div class="dt-chips">${recent.map(x=>`<button type="button" class="dt-chip" data-dt-go="${x}" aria-pressed="${x===d}">${fmtDate(x).replace(/ \d{4}$/,'')}<span>${counts.get(x)}</span></button>`).join('')}</div></div>` : ''}
    </div>
    ${rows.length ? `
      <div class="dt-tiles">
        ${tile('Trades', qf.format(rows.length), `${rows.filter(r=>r.side==='buy').length} buy · ${rows.filter(r=>r.side==='sell').length} sell`)}
        ${tile('Accounts', pids.length, pids.length===1 ? esc(P(pids[0]).name) : 'traded this day')}
        ${tile('Bought', money(bought), '')}
        ${tile('Sold', money(sold), '')}
        ${tile(net >= 0 ? 'Net bought' : 'Net sold', money(Math.abs(net)), 'bought − sold')}
      </div>
      ${pids.map(acct).join('')}`
    : `<div class="panel dt-empty"><p><b>No trades on ${fmtD(d)}.</b></p><p class="msg">${days.length ? 'Pick a day above, or use Previous / Next to jump to the nearest day with trades.' : 'Trades appear here once contract notes or MProfit transactions are imported.'}</p></div>`}`;
}
document.addEventListener('click', e=>{ const b = e.target.closest && e.target.closest('[data-dt-go]'); if(!b || !b.dataset.dtGo) return; DT.date = b.dataset.dtGo; DT.picked = true; renderDayTrades(); });
document.addEventListener('change', e=>{ if(e.target.id!=='dt-date' || !e.target.value) return; DT.date = e.target.value; DT.picked = true; renderDayTrades(); });
/* ================================================================
   DAY REPORT: how the portfolio did today, built to paste into an email.
   The report is plain tables with inline styles, so it keeps its look
   when copied into Gmail or Outlook, or saved as a file to attach.
   ================================================================ */
let DR = {pf:'all', msg:'', err:false};
const DRC = {ink:'#131A2E', muted:'#5B6478', line:'#E3E6EE', soft:'#F5F6FA', accent:'#2338A8', up:'#0E7A3E', down:'#C2372F', upBg:'#E8F5EC', downBg:'#FBEBEA'};
const drTone = v => v > 0.5 ? DRC.up : v < -0.5 ? DRC.down : DRC.muted;
const drPTone = v => v > 0.004 ? DRC.up : v < -0.004 ? DRC.down : DRC.muted;
function drPricesAsOf(){
  try{ if(LIVE && LIVE.at) return fmtStamp(LIVE.at); }catch(e){}
  try{ return fmtD(DATES[DATES.length-1]); }catch(e){ return fmtD(todayIso()); }
}
function drData(dv){
  const list = positions(dv), t = totals(list), movers = moverRows(list);
  const ups = movers.filter(r=>r.st==='up').sort((a,b)=>b.chgPct - a.chgPct), downs = movers.filter(r=>r.st==='down').sort((a,b)=>a.chgPct - b.chgPct);
  const accts = dv==='all' ? PORTFOLIOS.map(p=>({p, t:totals(positions(p.id))})).filter(x=>x.t.cur || x.t.invested) : [];
  const types = TYPES.map(T=>({T, t:totals(list.filter(r=>r.type===T.id))})).filter(x=>x.t.cur || x.t.invested);
  let mt = null, fd = null; try{ mt = mtfData(dv); }catch(e){} try{ fd = fnoData(dv); }catch(e){}
  let idx = []; try{ idx = idxSel().map(sym=>({sym, name:IDX_LABEL[sym], v:idxVal(sym)})).filter(x=>x.v && x.v.prev).slice(0, 6); }catch(e){ idx = []; }
  return {list, t, movers, ups, downs, same:movers.filter(r=>r.st==='same').length, accts, types, idx,
    mtf: mt && mt.open.length ? mt : null, fno: fd && (fd.open.length || fd.closed.length) ? fd : null};
}
function drSubject(dv){ return `ATC Portfolio · Day report · ${dv==='all' ? 'All portfolios' : P(dv).name} · ${fmtDate(todayIso())}`; }
function drHtml(dv){
  const D = drData(dv), t = D.t, C = DRC, scope = dv==='all' ? 'All portfolios' : P(dv).name;
  const td = (v, x='') => `<td style="padding:8px 10px;border-bottom:1px solid ${C.line};font-size:13px;color:${C.ink};text-align:left;${x}">${v}</td>`;
  const th = (v, x='') => `<th style="padding:8px 10px;border-bottom:2px solid ${C.line};font-size:11px;letter-spacing:.04em;text-transform:uppercase;color:${C.muted};font-weight:600;text-align:right;${x}">${v}</th>`;
  const R = 'text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;';
  /* Each section of the report has its own colour: a tinted heading bar with a coloured edge */
  const SEG = {market:['#2338A8','#ECEFFC'], up:['#0E7A3E','#E6F4EB'], down:['#C2372F','#FBECEA'], chart:['#6B3FA0','#F1ECF8'], accts:['#0B7285','#E6F3F5'],
    types:['#B26A00','#FDF3E3'], lev:['#475569','#EEF1F5'], mtf:['#C2410C','#FDEEE6'], fno:['#7C3AED','#F1EBFE']};
  const h2 = (txt, k='market') => { const [c, bg] = SEG[k] || SEG.market;
    return `<div style="margin:26px 0 8px;padding:9px 12px;background:${bg};border-left:5px solid ${c};border-radius:6px"><h2 style="margin:0;font-size:15px;color:${c};font-family:Arial,Helvetica,sans-serif">${txt}</h2></div>`; };
  const table = (head, rows) => `<table data-nosort cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif">${head}${rows}</table>`;
  const kpi = (label, v, sub, color) => `<td style="padding:14px 16px;border:1px solid ${C.line};vertical-align:top;width:25%;background:#FFFFFF">
      <div style="font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:${C.muted};font-weight:600">${label}</div>
      <div style="font-size:20px;font-weight:700;color:${color||C.ink};margin-top:6px;white-space:nowrap">${v}</div>
      ${sub ? `<div style="font-size:12.5px;color:${color||C.muted};margin-top:3px;font-weight:600">${sub}</div>` : ''}</td>`;
  /* Bar charts drawn with table cells, so they survive being pasted into an email */
  const dbar = (v, max) => { const w = max ? Math.max(3, Math.round(Math.abs(v)/max*100)) : 0;
    return `<table data-nosort cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse"><tr>
      <td align="right" style="width:50%;padding:0;text-align:right">${v < -0.5 ? `<div style="display:inline-block;width:${w}%;height:12px;background:${C.down};border-radius:3px 0 0 3px"></div>` : ''}</td>
      <td style="width:50%;padding:0;border-left:1px solid #B9BFCC">${v > 0.5 ? `<div style="display:inline-block;width:${w}%;height:12px;background:${C.up};border-radius:0 3px 3px 0"></div>` : ''}</td></tr></table>`; };
  const barChart = (rows, fmtV) => { const max = Math.max(...rows.map(r=>Math.abs(r.v)), 0);
    return table('', rows.map(r=>`<tr><td style="padding:6px 10px 6px 0;font-size:12.5px;color:${C.ink};white-space:nowrap;width:30%;border-bottom:1px solid ${C.soft}">${r.label}</td>
      <td style="padding:6px 0;border-bottom:1px solid ${C.soft}">${dbar(r.v, max)}</td>
      <td style="padding:6px 0 6px 10px;font-size:12.5px;font-weight:700;color:${drTone(r.v)};text-align:right;white-space:nowrap;width:22%;border-bottom:1px solid ${C.soft}">${fmtV(r)}</td></tr>`).join('')); };
  const breadth = () => { const n = D.movers.length; if(!n) return '';
    const up = D.ups.length, dn = D.downs.length, sm = D.same, w = x => (x/n*100).toFixed(1) + '%';
    return `<table data-nosort cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin-top:16px"><tr>
      ${up ? `<td style="width:${w(up)};height:16px;background:${C.up};border-radius:4px 0 0 4px"></td>` : ''}${sm ? `<td style="width:${w(sm)};height:16px;background:#C8CDD8"></td>` : ''}${dn ? `<td style="width:${w(dn)};height:16px;background:${C.down};border-radius:0 4px 4px 0"></td>` : ''}
    </tr></table>
    <div style="font-size:12.5px;color:${C.muted};margin-top:6px"><b style="color:${C.up}">▲ ${up} up</b> &nbsp;·&nbsp; ${sm ? `${sm} unchanged &nbsp;·&nbsp; ` : ''}<b style="color:${C.down}">▼ ${dn} down</b> &nbsp;·&nbsp; ${n} shares held</div>`; };
  const dayWord = t.dayPL > 0.5 ? 'up' : t.dayPL < -0.5 ? 'down' : 'flat';
  const headline = `${scope === 'All portfolios' ? 'The portfolio' : esc(scope) + '’s portfolio'} is <b style="color:${drTone(t.dayPL)}">${dayWord}${dayWord==='flat' ? '' : ' ' + money(Math.abs(t.dayPL)) + ' (' + pct(t.dayPct) + ')'}</b> today, at <b>${money(t.cur)}</b>.`
    + (D.movers.length ? ` ${D.ups.length} share${D.ups.length===1?'':'s'} rose and ${D.downs.length} fell${D.same ? `; ${D.same} unchanged` : ''}.` : '');
  const moverTable = (arr, up) => arr.length ? table(`<tr>${th('#', 'text-align:left;width:24px')}${th('Stock', 'text-align:left')}${th('Price')}${th('Change')}${th('Day’s gain / loss')}${th('Value')}</tr>`,
    arr.slice(0, 5).map((r, i)=>`<tr>${td(i+1, `color:${C.muted}`)}${td(`<b>${esc(r.name)}</b>`)}${td(price(r.price), R)}${td(`<span style="display:inline-block;padding:2px 8px;border-radius:999px;font-weight:700;background:${up ? C.upBg : C.downBg};color:${up ? C.up : C.down}">${arrow(r.chgPct)} ${pct(r.chgPct)}</span>`, R)}${td(signed(r.dayPL), R + `color:${drTone(r.dayPL)};font-weight:600`)}${td(money(r.cur), R)}</tr>`).join(''))
    : `<p style="margin:0;font-size:13px;color:${C.muted}">${up ? 'No share rose today.' : 'No share fell today.'}</p>`;
  const acctRows = D.accts.map(({p, t:a})=>`<tr>${td(`<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${col(p.id)};margin-right:6px"></span><b>${esc(p.name)}</b>`)}${td(money(a.cur), R)}${td(signed(a.dayPL), R + `color:${drTone(a.dayPL)};font-weight:600`)}${td(pct(a.dayPct), R + `color:${drPTone(a.dayPct)}`)}${td(signed(a.pl), R + `color:${drTone(a.pl)}`)}${td(pct(a.plPct), R + `color:${drPTone(a.plPct)}`)}</tr>`).join('');
  const totRow = (lbl, a) => `<tr style="background:${C.soft}">${td(`<b>${lbl}</b>`)}${td(`<b>${money(a.cur)}</b>`, R)}${td(`<b>${signed(a.dayPL)}</b>`, R + `color:${drTone(a.dayPL)}`)}${td(`<b>${pct(a.dayPct)}</b>`, R + `color:${drPTone(a.dayPct)}`)}${td(`<b>${signed(a.pl)}</b>`, R + `color:${drTone(a.pl)}`)}${td(`<b>${pct(a.plPct)}</b>`, R + `color:${drPTone(a.plPct)}`)}</tr>`;
  const head6 = first => `<tr>${th(first, 'text-align:left')}${th('Current value')}${th('Day’s gain / loss')}${th('Day %')}${th('Total gain / loss')}${th('Total %')}</tr>`;
  const typeRows = D.types.map(({T, t:a})=>`<tr>${td(`<b>${T.label}</b>`)}${td(money(a.cur), R)}${td(signed(a.dayPL), R + `color:${drTone(a.dayPL)};font-weight:600`)}${td(pct(a.dayPct), R + `color:${drPTone(a.dayPct)}`)}${td(signed(a.pl), R + `color:${drTone(a.pl)}`)}${td(pct(a.plPct), R + `color:${drPTone(a.plPct)}`)}</tr>`).join('');
  const lev = [];
  if(D.mtf) lev.push(`<tr>${td('<b>MTF</b>')}${td(signed(D.mtf.tot.dayPL||0), R + `color:${drTone(D.mtf.tot.dayPL||0)};font-weight:600`)}${td(signed(D.mtf.tot.pl), R + `color:${drTone(D.mtf.tot.pl)}`)}${td(money(D.mtf.tot.interest||0), R + `color:${C.down}`)}${td(`${D.mtf.open.length} open`, R + `color:${C.muted}`)}</tr>`);
  if(D.fno) lev.push(`<tr>${td('<b>F&amp;O</b>')}${td(signed(D.fno.tot.dayPL||0), R + `color:${drTone(D.fno.tot.dayPL||0)};font-weight:600`)}${td(signed(D.fno.tot.pl), R + `color:${drTone(D.fno.tot.pl)}`)}${td('—', R + `color:${C.muted}`)}${td(`${D.fno.open.length} open${D.fno.tot.realized ? ` · booked ${signed(D.fno.tot.realized)}` : ''}`, R + `color:${C.muted}`)}</tr>`);
  return `<div style="max-width:760px;margin:0 auto;background:#FFFFFF;color:${C.ink};font-family:Arial,Helvetica,sans-serif;line-height:1.45">
  <table data-nosort cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse"><tr><td style="background:${C.accent};padding:18px 20px;border-radius:10px 10px 0 0">
    <div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#C9D1FF;font-weight:700">ATC Portfolio · Day report</div>
    <div style="font-size:22px;font-weight:700;color:#FFFFFF;margin-top:4px">${new Date(todayIso()+'T12:00:00').toLocaleDateString('en-IN', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}</div>
    <div style="font-size:13px;color:#DDE2FF;margin-top:4px">${esc(scope)} · prices as of ${esc(drPricesAsOf())}</div>
  </td></tr></table>
  <div style="padding:18px 20px 22px;border:1px solid ${C.line};border-top:0;border-radius:0 0 10px 10px">
    <p style="margin:0 0 14px;font-size:15px;color:${C.ink}">${headline}</p>
    <table data-nosort cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse"><tr>
      ${kpi('Current value', money(t.cur), `${t.count} holding${t.count===1?'':'s'}`)}
      ${kpi('Day’s gain / loss', signed(t.dayPL), `${arrow(t.dayPL)} ${pct(t.dayPct)} since the previous close`, drTone(t.dayPL))}
      ${kpi('Total gain / loss', signed(t.pl), `${arrow(t.pl)} ${pct(t.plPct)} on investment`, drTone(t.pl))}
      ${kpi('Total investment', money(t.invested), '')}
    </tr></table>
    ${D.fno && Math.abs(D.fno.tot.dayPL||0) > 0.5 ? `<p style="margin:10px 0 0;font-size:13px;color:${C.muted}">With F&amp;O added, today’s total is <b style="color:${drTone(t.dayPL + D.fno.tot.dayPL)}">${signed(t.dayPL + D.fno.tot.dayPL)}</b> (holdings ${signed(t.dayPL)}, F&amp;O ${signed(D.fno.tot.dayPL)}).</p>` : ''}
    ${breadth()}
    ${D.idx.length ? `${h2('Market today', 'market')}${table(`<tr>${th('', 'text-align:left')}${th('Level')}${th('Change')}${th('Change %')}</tr>`,
      `<tr style="background:${C.soft}">${td(`<b>${esc(scope)}</b>`)}${td(money(t.cur), R)}${td(signed(t.dayPL), R + `color:${drTone(t.dayPL)};font-weight:600`)}${td(`<b>${pct(t.dayPct)}</b>`, R + `color:${drPTone(t.dayPct)}`)}</tr>`
      + D.idx.map(x=>{ const ch = x.v.ltp - x.v.prev, cp = ch/x.v.prev*100;
        return `<tr>${td(esc(x.name))}${td(x.v.ltp.toLocaleString('en-IN', {maximumFractionDigits:2}), R)}${td((ch>0?'+':ch<0?MINUS:'') + Math.abs(ch).toLocaleString('en-IN', {maximumFractionDigits:2}), R + `color:${drPTone(cp)}`)}${td(pct(cp), R + `color:${drPTone(cp)};font-weight:600`)}</tr>`; }).join(''))}` : ''}
    ${D.movers.length ? `${h2(`Top 5 gainers today <span style="font-weight:400;color:${C.muted};font-size:13px">· ${D.ups.length} shares up</span>`, 'up')}${moverTable(D.ups, true)}
    ${h2(`Top 5 losers today <span style="font-weight:400;color:${C.muted};font-size:13px">· ${D.downs.length} shares down</span>`, 'down')}${moverTable(D.downs, false)}` : ''}
    ${D.types.length ? `${h2('By asset type', 'types')}${table(head6('Asset type'), typeRows + (D.types.length > 1 ? totRow('Total', t) : ''))}` : ''}
    ${lev.length ? `${h2('MTF and F&amp;O summary', 'lev')}${table(`<tr>${th('', 'text-align:left')}${th('Day’s gain / loss')}${th('Total gain / loss')}${th('Interest')}${th('Positions')}</tr>`, lev.join(''))}` : ''}
    ${D.mtf ? `${h2(`MTF report <span style="font-weight:400;color:${C.muted};font-size:13px">· ${D.mtf.open.length} open position${D.mtf.open.length===1?'':'s'}</span>`, 'mtf')}
      ${(()=>{ const ord = new Map(PORTFOLIOS.map((p,i)=>[p.id, i])), sum = (a,k)=>a.reduce((x,r)=>x+(r[k]||0), 0);
        const groups = [...new Set(D.mtf.open.map(r=>r.pid))].sort((a,b)=>(ord.get(a)??99)-(ord.get(b)??99)).map(pid=>({pid, rows:D.mtf.open.filter(r=>r.pid===pid).sort((a,b)=>(b.dayPL||0)-(a.dayPL||0))}));
        const totRow = (label, a, strong) => { const day = sum(a,'dayPL'), pl = sum(a,'pl'), int = sum(a,'interest'), after = sum(a,'plAfter');
          return `<tr style="background:${strong ? '#FDEEE6' : C.soft}">${td(`<b>${label}</b><div style="font-size:11.5px;color:${C.muted}">after interest <b style="color:${drTone(after)}">${signed(after)}</b></div>`)}${td('')}${td('')}${td('')}${td(`<b>${signed(day)}</b>`, R + `color:${drTone(day)}`)}${td(`<b>${signed(pl)}</b>`, R + `color:${drTone(pl)}`)}${td(`<b>${money(int)}</b>`, R + `color:${C.down}`)}</tr>`; };
        return table(`<tr>${th('Stock', 'text-align:left')}${th('Qty')}${th('Avg. buy')}${th('Price')}${th('Day’s gain / loss')}${th('Total gain / loss')}${th('Interest so far')}</tr>`,
          groups.map(g=>`<tr><td colspan="7" style="padding:12px 10px 7px;border-bottom:2px solid #F3C7AE;font-size:13.5px;font-weight:700;color:${C.ink}"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${col(g.pid)};margin-right:7px"></span>${esc(P(g.pid) ? P(g.pid).name : g.rows[0].pf)} <span style="font-weight:400;color:${C.muted};font-size:12.5px">· ${g.rows.length} position${g.rows.length===1?'':'s'}</span></td></tr>`
            + g.rows.map(r=>`<tr>${td(`<b>${esc(r.name)}</b>`)}${td(qf.format(r.qty), R)}${td(price(r.avg), R)}${td(r.ltp ? price(r.ltp) : '—', R)}${td(r.dayPL!=null ? signed(r.dayPL) : '—', R + `color:${drTone(r.dayPL||0)};font-weight:600`)}${td(signed(r.pl), R + `color:${drTone(r.pl)}`)}${td(money(r.interest||0), R + `color:${C.down}`)}</tr>`).join('')
            + totRow(`${esc(P(g.pid) ? P(g.pid).name : '')} total`, g.rows, false)).join('')
          + (groups.length > 1 ? totRow('All accounts', D.mtf.open, true) : '')); })()}
      <p style="margin:6px 0 0;font-size:12px;color:${C.muted}">After interest, MTF is ${D.mtf.tot.plAfter >= 0 ? 'up' : 'down'} <b style="color:${drTone(D.mtf.tot.plAfter)}">${money(Math.abs(D.mtf.tot.plAfter))}</b> in total.</p>` : ''}
    ${D.fno && D.fno.open.length ? `${h2(`F&amp;O report <span style="font-weight:400;color:${C.muted};font-size:13px">· ${D.fno.open.length} open position${D.fno.open.length===1?'':'s'}</span>`, 'fno')}
      ${table(`<tr>${th('Contract', 'text-align:left')}${dv==='all' ? th('Account', 'text-align:left') : ''}${th('Side')}${th('Qty')}${th('Avg.')}${th('Price')}${th('Day’s gain / loss')}${th('Gain / loss')}</tr>`,
        D.fno.open.slice().sort((a,b)=>(b.dayPL||0)-(a.dayPL||0)).map(r=>`<tr>${td(`<b>${esc(r.name)}</b><div style="font-size:11.5px;color:${C.muted}">expires ${fmtDate(r.expiry)}</div>`)}${dv==='all' ? td(esc(r.pf), `color:${C.muted}`) : ''}${td(r.side, R)}${td(qf.format(r.qty), R)}${td(price(r.avg), R)}${td(r.ltp!=null ? price(r.ltp) : '—', R)}${td(signed(r.dayPL||0), R + `color:${drTone(r.dayPL||0)};font-weight:600`)}${td(signed(r.pl||0), R + `color:${drTone(r.pl||0)}`)}</tr>`).join('')
        + `<tr style="background:${C.soft}">${td('<b>Total</b>')}${dv==='all' ? td('') : ''}${td('')}${td('')}${td('')}${td('')}${td(`<b>${signed(D.fno.tot.dayPL||0)}</b>`, R + `color:${drTone(D.fno.tot.dayPL||0)}`)}${td(`<b>${signed(D.fno.tot.pl||0)}</b>`, R + `color:${drTone(D.fno.tot.pl||0)}`)}</tr>`)}
      ${D.fno.tot.realized ? `<p style="margin:6px 0 0;font-size:12px;color:${C.muted}">Booked on closed F&amp;O trades so far: <b style="color:${drTone(D.fno.tot.realized)}">${signed(D.fno.tot.realized)}</b>.</p>` : ''}` : ''}
    ${D.accts.length > 1 ? `${h2('Day’s gain / loss by account', 'chart')}${barChart(D.accts.slice().sort((a,b)=>b.t.dayPL - a.t.dayPL).map(({p, t:a})=>({label:esc(p.name), v:a.dayPL, a})), r=>`${signed(r.v)} <span style="font-weight:400">(${pct(r.a.dayPct)})</span>`)}` : ''}
    ${D.accts.length > 1 ? `${h2('Portfolio by account', 'accts')}${table(head6('Account'), acctRows + totRow('Total', t))}` : ''}
    <p style="margin:22px 0 0;font-size:11.5px;color:${C.muted}">Day’s gain / loss is the change since the previous close. A share held in several portfolios is counted once in the gainers and losers, with its quantity added up. MTF and F&amp;O are shown on their own. Made on ${fmtDate(todayIso())} from the ATC Portfolio Tracker.</p>
  </div></div>`;
}
function renderDayReport(){
  const el = document.getElementById('misc'), dv = DR.pf==='all' || P(DR.pf) ? DR.pf : 'all';
  const canDl = DL_OK!==false;
  el.innerHTML = `
    <div><h2>Day report</h2><p class="lead">How the portfolio did today: totals against the market, the top 5 shares up and down, each account, MTF and F&amp;O. Copy it into an email, or ${canDl ? 'download it as a file to attach' : 'paste it into a document'}.</p></div>
    <div class="panel dr-bar">
      <label class="dr-pf"><span class="eyebrow">Report for</span>
        <select id="dr-pf"><option value="all" ${dv==='all'?'selected':''}>All portfolios</option>${PORTFOLIOS.map(p=>`<option value="${esc(p.id)}" ${dv===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>
      <div class="dr-subj"><span class="eyebrow">Email subject</span><div class="dr-subj-row"><code id="dr-subject">${esc(drSubject(dv))}</code><button type="button" class="btn sm" data-dr-subj>Copy</button></div></div>
      <div class="dr-acts">
        <button type="button" class="btn primary" data-dr-copy>Copy report for email</button>
        ${canDl ? '<button type="button" class="btn" data-dr-dl>Download (.html)</button>' : ''}
      </div>
      <p class="msg ${DR.err ? 'err' : DR.msg ? 'ok' : ''}" id="dr-msg" role="status">${esc(DR.msg || 'After copying, open a new email in Gmail or Outlook, click in the message and paste (Ctrl+V): the tables and colours come along.')}</p>
    </div>
    <div id="dr-auto"></div>
    <div class="dr-paper"><div id="dr-mail">${drHtml(dv)}</div></div>`;
  drAutoRender();
}
/* ---- Day report by email: sent by the server at a set time (IST) to the logged-in account's email ----
   Offered when the page runs on its own server (window.claude.use('dayReport')); hidden elsewhere. */
let DRA = {info:null, cfg:null, msg:'', err:false, busy:false, loading:false};
async function drAutoRender(){
  // the Day report page is drawn again whenever prices change, so the box is looked up afresh after every wait
  const boxNow = () => document.getElementById('dr-auto');
  if(!boxNow()) return;
  let cap = null; try{ cap = await window.claude.use('dayReport'); }catch(e){ cap = null; }
  if(!boxNow()) return;
  if(!cap || canSave!==true){ boxNow().innerHTML = ''; return; }
  if(DRA.loadErr){ boxNow().innerHTML = `<div class="panel dr-auto"><p class="msg err">The email settings could not be loaded: ${esc(DRA.loadErr)}</p></div>`; return; }
  if(!DRA.info){
    boxNow().innerHTML = '<div class="panel dr-auto"><p class="msg">Loading the email settings…</p></div>';
    if(DRA.loading) return;   // the load already running draws the panel when it ends
    DRA.loading = true;
    try{ DRA.info = await cap.get(); DRA.cfg = {...DRA.info.settings}; DRA.loadErr = ''; }
    catch(e){ DRA.loadErr = (e && e.message) || 'error'; }
    DRA.loading = false;
    return drAutoRender();
  }
  const box = boxNow(); if(!box) return;
  // keep what is being typed when the page is drawn again
  if(box.contains(document.activeElement) && document.activeElement.id && document.activeElement.id.startsWith('dra-') && box.querySelector('.dr-auto-row')) return;
  const I = DRA.info, c = DRA.cfg, off = !I.mail || !I.browser;
  const last = I.settings.lastSentAt ? `Last sent ${fmtStamp(I.settings.lastSentAt)}.` : '';
  box.innerHTML = `<div class="panel dr-auto">
    <div class="dr-auto-head"><div><b>Email this report automatically</b>
      <p class="msg">The server makes this report and emails it to <b>${esc(I.email)}</b>${(I.settings.cc||[]).length ? `, with a copy (CC) to <b>${esc(I.settings.cc.join(', '))}</b>,` : ''} at the time you set (India time), even when no browser is open.</p></div>
      <label class="dr-switch"><input type="checkbox" id="dra-on" ${c.enabled?'checked':''} ${off?'disabled':''}> <span>${c.enabled ? 'On' : 'Off'}</span></label></div>
    <div class="dr-auto-row">
      <label class="fld"><span>Time</span><input type="time" id="dra-time" value="${esc(c.time)}" ${off?'disabled':''}></label>
      <label class="fld"><span>Days</span><select id="dra-days" ${off?'disabled':''}><option value="weekdays" ${c.days==='weekdays'?'selected':''}>Monday to Friday</option><option value="daily" ${c.days==='daily'?'selected':''}>Every day</option></select></label>
      <label class="fld"><span>Report for</span><select id="dra-pf" ${off?'disabled':''}><option value="all" ${c.pf==='all'?'selected':''}>All portfolios</option>${PORTFOLIOS.map(p=>`<option value="${esc(p.id)}" ${c.pf===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>
    </div>
    <label class="fld dr-cc"><span>CC <em>(optional, they get a copy)</em></span>
      <input type="text" id="dra-cc" inputmode="email" autocomplete="off" spellcheck="false" placeholder="name@example.com, other@example.com" value="${esc(Array.isArray(c.cc) ? c.cc.join(', ') : (c.cc || ''))}" ${off?'disabled':''}></label>
    <div class="btnrow"><button type="button" class="btn primary sm" data-dra-save ${off||DRA.busy?'disabled':''}>Save</button><button type="button" class="btn sm" data-dra-send ${off||DRA.busy?'disabled':''}>Send now</button></div>
    <p class="msg ${DRA.err ? 'err' : DRA.msg ? 'ok' : ''}" role="status">${esc(DRA.msg || (!I.mail ? 'Email is not set up on this server, so reports can’t be sent. The admin adds the SMTP settings in .env.'
      : !I.browser ? 'The server needs Chrome or Edge installed to make the report (or ATC_BROWSER_PATH in .env).'
      : I.settings.lastError ? `The last report could not be sent: ${I.settings.lastError}`
      : c.enabled ? `Sent ${c.days==='weekdays' ? 'Monday to Friday' : 'every day'} at ${c.time}. ${last}` : `Turn it on and choose a time, then Save. ${last}`))}</p>
  </div>`;
}
async function drAutoSave(){
  const cap = await window.claude.use('dayReport'); if(!cap) return;
  DRA.busy = true; DRA.msg = 'Saving…'; DRA.err = false; drAutoRender();
  try{ DRA.info = await cap.save(DRA.cfg); DRA.cfg = {...DRA.info.settings};
    const ccText = (DRA.cfg.cc||[]).length ? ` (CC: ${DRA.cfg.cc.join(', ')})` : '';
    DRA.msg = DRA.cfg.enabled ? `Saved. The report will be emailed to ${DRA.info.email}${ccText} ${DRA.cfg.days==='weekdays' ? 'Monday to Friday' : 'every day'} at ${DRA.cfg.time}.` : `Saved. Automatic emails are off.${ccText}`; DRA.err = false; }
  catch(e){ DRA.msg = (e && e.message) || 'Could not save.'; DRA.err = true; }
  DRA.busy = false; drAutoRender();
}
async function drAutoSend(){
  const cap = await window.claude.use('dayReport'); if(!cap) return;
  DRA.busy = true; DRA.msg = 'Making the report and sending it… (this takes about half a minute)'; DRA.err = false; drAutoRender();
  try{ const r = await cap.sendNow(DRA.cfg.pf || 'all', DRA.cfg.cc); DRA.msg = `Sent to ${r.to}${(r.cc||[]).length ? `, CC ${r.cc.join(', ')}` : ''}. Check the inbox (and the spam folder).`; DRA.err = false; }
  catch(e){ DRA.msg = (e && e.message) || 'The report could not be sent.'; DRA.err = true; }
  DRA.busy = false; drAutoRender();
}
document.addEventListener('click', e=>{
  if(!e.target.closest) return;
  if(e.target.closest('[data-dra-save]')){ drAutoSave(); return; }
  if(e.target.closest('[data-dra-send]')){ drAutoSend(); return; }
});
document.addEventListener('change', e=>{
  const t = e.target; if(!t || !t.id || !t.id.startsWith('dra-') || !DRA.cfg) return;
  if(t.id==='dra-on'){ DRA.cfg.enabled = t.checked; DRA.msg = 'Click Save to keep this.'; DRA.err = false; drAutoRender(); return; }
  if(t.id==='dra-time') DRA.cfg.time = t.value;
  if(t.id==='dra-days') DRA.cfg.days = t.value;
  if(t.id==='dra-pf') DRA.cfg.pf = t.value;
  if(t.id==='dra-cc') DRA.cfg.cc = t.value;
  DRA.msg = 'Click Save to keep this.'; DRA.err = false;
  const m = document.querySelector('#dr-auto .msg[role=status]'); if(m){ m.textContent = DRA.msg; m.className = 'msg'; }
});
function drMsg(m, err){ DR.msg = m; DR.err = !!err; const el = document.getElementById('dr-msg'); if(el){ el.textContent = m; el.className = 'msg ' + (err ? 'err' : 'ok'); } }
async function drCopy(){
  const node = document.getElementById('dr-mail'); if(!node) return;
  const html = node.innerHTML, text = node.innerText;
  let ok = false;
  try{ if(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write){
    await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html], {type:'text/html'}), 'text/plain':new Blob([text], {type:'text/plain'})})]); ok = true; } }catch(e){ ok = false; }
  if(!ok){ try{ const sel = getSelection(), r = document.createRange(); r.selectNodeContents(node); sel.removeAllRanges(); sel.addRange(r); ok = document.execCommand('copy'); sel.removeAllRanges(); }catch(e){ ok = false; } }
  drMsg(ok ? 'Copied. Open a new email, click in the message and paste (Ctrl+V).' : 'This view blocked copying. Select the report below with the mouse, copy it (Ctrl+C) and paste it into the email.', !ok);
}
async function drDownload(){
  const dv = DR.pf==='all' || P(DR.pf) ? DR.pf : 'all';
  const doc = `<!DOCTYPE html><html lang="en"><head></head><body style="margin:0;padding:24px 12px;background:#F0F2F7">${drHtml(dv)}</body></html>`;
  const fname = `ATC Day report - ${dv==='all' ? 'All portfolios' : P(dv).name} - ${fmtDate(todayIso())}.html`.replace(/[\\/:*?"<>|]/g, '-');
  let dl = null; try{ dl = await window.claude.use('downloads'); }catch(e){ dl = null; }
  if(!dl){ DL_OK = false; drMsg('Files can’t be saved in this view. Use “Copy report for email” instead.', true); return; }
  try{ await dl.save({filename:fname, data:new Blob([doc], {type:'text/html'})}); drMsg(`Downloaded ${fname}. Attach it to the email, or open it and copy from there.`); }
  catch(err){ const c = err && err.code; if(c==='declined') drMsg('Download cancelled.'); else drMsg('The file could not be saved here. Use “Copy report for email” instead.', true); }
}
document.addEventListener('click', e=>{
  if(!e.target.closest) return;
  if(e.target.closest('[data-dr-copy]')){ drCopy(); return; }
  if(e.target.closest('[data-dr-dl]')){ drDownload(); return; }
  if(e.target.closest('[data-dr-subj]')){ const t = (document.getElementById('dr-subject')||{}).textContent || '';
    const done = ok => drMsg(ok ? 'Subject copied.' : 'Select the subject and copy it (Ctrl+C).', !ok);
    try{ navigator.clipboard.writeText(t).then(()=>done(true), ()=>{ try{ const r = document.createRange(); r.selectNodeContents(document.getElementById('dr-subject')); getSelection().removeAllRanges(); getSelection().addRange(r); done(document.execCommand('copy')); }catch(x){ done(false); } }); }catch(x){ done(false); } }
});
document.addEventListener('change', e=>{ if(e.target.id==='dr-pf'){ DR.pf = e.target.value; DR.msg = ''; renderDayReport(); } });
/* ================================================================
   PERFORMANCE (More → Performance): XIRR, money in and out, gains and income,
   compared with an index over the same period, with a table by account.
   All to date: every asset type, from all trades (MProfit + contract notes); holdings
   without trades count their investment on their start date. XIRR uses the dated money
   in and out plus today's value. Realised = total gain − unrealised − income.
   Other periods: listed shares only (other assets have no past values), from the value
   at the start of the period (closing prices, as in Analytics → Stock performance).
   Index: price index from Kite (start-date close saved in meta/perfidx), today from the live feed.
   ================================================================ */
/* investment types the Performance page can be narrowed to; periods other than "All to date" work for listed shares only */
const PS_TYPES = [['all','All investments'], ['stocks','Stocks'], ['mf','Mutual funds'], ['pe','Private equity'], ['aif','AIF'], ['retire','PPF / EPF'], ['fd','Fixed deposits']];
const psTyName = t => (PS_TYPES.find(x=>x[0]===t) || PS_TYPES[0])[1];
const psPeriodOk = t => t==='all' || t==='stocks';
const PS = {per:'all', ty:'all', m:'', fy:0, idx:'NSE:NIFTY 50', imap:null, iload:false, ibusy:false, imsg:'', itried:{}, loading:false, busy:false, msg:'', dl:''};
const PS_PERIODS = [['all','All to date'], ['month','Month'], ['fy','Financial year'], ['1y','Last 1 year'], ['3y','Last 3 years'], ['5y','Last 5 years']];
const PS_IDX = [['NSE:NIFTY 50','Nifty 50'], ['BSE:SENSEX','Sensex'], ['NSE:NIFTY 500','Nifty 500'], ['NSE:NIFTY MIDCAP 150','Nifty Midcap 150'], ['NSE:NIFTY SMLCAP 250','Nifty Smallcap 250'], ['NSE:NIFTY BANK','Nifty Bank']];
try{ const s = localStorage.getItem('rdv-ps'); if(s){ const o = JSON.parse(s); if(PS_PERIODS.some(p=>p[0]===o.per)) PS.per = o.per; if(PS_IDX.some(p=>p[0]===o.idx)) PS.idx = o.idx; if(PS_TYPES.some(p=>p[0]===o.ty)) PS.ty = o.ty; if(/^\d{4}-\d{2}$/.test(o.m||'')) PS.m = o.m; if(+o.fy > 1990) PS.fy = +o.fy; } }catch(e){}
if(!psPeriodOk(PS.ty)) PS.per = 'all';
const psKeep = () => { try{ localStorage.setItem('rdv-ps', JSON.stringify({per:PS.per, ty:PS.ty, idx:PS.idx, m:PS.m, fy:PS.fy})); }catch(e){} };
let psTimer = null;
const psSoon = () => { if(view!=='performance') return; clearTimeout(psTimer); psTimer = setTimeout(()=>{ if(view==='performance') renderPerfSnap(); }, 300); };
/* [start, end] of the chosen period; end is today at most */
function psRange(){
  const t = todayIso(), y = +t.slice(0,4), md = t.slice(4);
  if(!PS.m) PS.m = t.slice(0,7);
  if(!PS.fy) PS.fy = fyStart(t);
  let a = null, b = t;
  if(PS.per==='month'){ const [yy, mm] = PS.m.split('-').map(Number); a = `${PS.m}-01`; b = iso(new Date(yy, mm, 0)); }
  else if(PS.per==='fy'){ a = `${PS.fy}-04-01`; b = `${PS.fy+1}-03-31`; }
  else { const n = {'1y':1, '3y':3, '5y':5}[PS.per]; if(n){ const d = parseDay(`${y-n}${md}`); d.setDate(d.getDate()+1); a = iso(d); } }
  if(b > t) b = t;
  return [a, b];
}
/* months and financial years from the first investment to today, latest first */
function psOptions(){
  const t = todayIso(), first = firstInvestDate('all') || t, months = [], fys = [];
  for(let d = new Date(+t.slice(0,4), +t.slice(5,7)-1, 1); iso(d).slice(0,7) >= first.slice(0,7) && months.length < 240; d.setMonth(d.getMonth()-1)) months.push(iso(d).slice(0,7));
  for(let y = fyStart(t); y >= fyStart(first); y--) fys.push(y);
  return {months, fys};
}
const psMonthName = m => new Date(+m.slice(0,4), +m.slice(5,7)-1, 1).toLocaleDateString('en-IN', {month:'long', year:'numeric'});
const psFyName = y => `FY ${y}-${String((y+1)%100).padStart(2,'0')}`;
/* shorter than a year: show the plain return for the period, not an annual rate */
const psPerLabel = () => PS.per==='month' ? psMonthName(PS.m || todayIso().slice(0,7)) : PS.per==='fy' ? psFyName(PS.fy || fyStart(todayIso())) : PS_PERIODS.find(p=>p[0]===PS.per)[1];
const psShort = (a, b) => a && (parseDay(b) - parseDay(a))/864e5 < 360;
function psXirr(flows){
  if(flows.length < 2 || !flows.some(x=>x.a > 0) || !flows.some(x=>x.a < 0)) return null;
  const t0 = parseDay(flows[0].d).getTime(), Y = 365*864e5;
  const f = flows.map(x=>({a:x.a, t:(parseDay(x.d).getTime() - t0)/Y}));
  if(f[f.length-1].t < 1/365) return null;
  const npv = r => f.reduce((s,x)=>s + x.a/Math.pow(1+r, x.t), 0);
  let lo = -0.9999, hi = 100, flo = npv(lo);
  if(flo*npv(hi) > 0) return null;
  for(let i = 0; i < 200; i++){ const m = (lo+hi)/2, fm = npv(m); if(flo*fm <= 0) hi = m; else { lo = m; flo = fm; } }
  return (lo+hi)/2*100;
}
const psOkDate = d => typeof d==='string' && /^\d{4}-\d{2}-\d{2}$/.test(d);
const psAmt = e => +e.amount || (+e.qty||0)*(+e.wap || +e.price || 0);
/* All to date, every asset type */
/* the investment type of each trade history (pid|name), from the holdings list, else from the trades themselves */
function psKeyTypes(){
  const m = new Map();
  PORTFOLIOS.forEach(p=>{ try{ rawPositions(p).forEach(r=>m.set(p.id+'|'+r.key, r.type)); }catch(e){} });
  return m;
}
function psKeyType(m, k, evs){
  if(m.has(k)) return m.get(k);
  const a = (evs||[]).find(e=>e.asset); if(a) return a.asset==='stocks' ? 'stocks' : a.asset;
  const name = k.slice(k.indexOf('|')+1); return typeof FUNDS!=='undefined' && FUNDS[name] ? 'mf' : 'stocks';
}
function psAll(pid, ty = PS.ty){
  const today = todayIso(), tmap = ty==='all' ? null : psKeyTypes();
  const flows = [], keys = new Set(); let inv = 0, wd = 0, inc = 0;
  TRADES.forEach((evs, k)=>{ if(pid!=='all' && !k.startsWith(pid+'|')) return; if(tmap && psKeyType(tmap, k, evs)!==ty) return; keys.add(k);
    (evs||[]).forEach(e=>{ if(!psOkDate(e.date)) return; const amt = psAmt(e); if(!(amt > 0)) return;
      if(e.type==='buy' && !e.dm && !e.mg && !e.xin){ inv += amt; flows.push({d:e.date, a:-amt}); }
      else if(e.type==='sell'){ wd += amt; flows.push({d:e.date, a:amt}); }
      else if(e.type==='div'){ inc += amt; flows.push({d:e.date, a:amt}); } }); });
  const rows = positions(pid).filter(r=>ty==='all' || r.type===ty);
  const first = ty==='all' ? (firstInvestDate(pid) || today) : (flows.reduce((a,f)=>f.d < a ? f.d : a, today));
  rows.forEach(r=>{ if(r.closed || keys.has(r.pid+'|'+r.key)) return;
    const d = [r.date, r.start, r.lots && r.lots[0] && r.lots[0].d].find(psOkDate) || first;
    if(r.invested > 0){ inv += r.invested; flows.push({d, a:-r.invested}); } });
  const t = totals(rows);
  if(t.cur > 0) flows.push({d:today, a:t.cur});
  flows.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  const gain = t.cur + wd + inc - inv, unreal = t.pl;
  const first2 = flows.some(f=>f.d < today) ? flows[0].d : (ty==='all' ? first : null);   // no dated money in or out: no XIRR and no first date
  return {all:true, first:first2, start:first2, end:today, cur:t.cur, inv, wd, inc, gain, unreal, realised:gain - unreal - inc, gainPct:inv ? gain/inv*100 : null, xirr:psXirr(flows), miss:0, n:rows.filter(r=>!r.closed).length};
}
/* A period: listed shares, valued at the start with closing prices */
function psPer(pid, a, b){
  const sv = {kind:PERF.kind, from:PERF.from, to:PERF.to}, sp = anPf, t = b;
  PERF.kind = 'custom'; PERF.from = a; PERF.to = b; anPf = pid;
  let d; try{ d = perfData(); } finally{ Object.assign(PERF, sv); anPf = sp; }
  const ok = d.rows.filter(r=>!r.miss), s = {v0:0, v1:0, bought:0, sold:0, div:0, tin:0, tout:0, gain:0};
  ok.forEach(r=>{ for(const k in s) s[k] += r[k] || 0; });
  const names = new Set(ok.map(r=>r.name)), pids = pid==='all' ? PORTFOLIOS.map(p=>p.id) : [pid];
  const flows = []; if(s.v0 > 0) flows.push({d:d.s0 || a, a:-s.v0});
  pids.forEach(p=>names.forEach(n=>(TRADES.get(p+'|'+n)||[]).forEach(e=>{ if(!psOkDate(e.date) || e.date < a || e.date > t) return;
    const amt = psAmt(e); if(!(amt > 0)) return;
    if(e.type==='buy' && !e.dm && !e.mg && !e.xin) flows.push({d:e.date, a:-amt});
    else if(e.type==='sell') flows.push({d:e.date, a:amt});
    else if(e.type==='div') flows.push({d:e.date, a:+e.amount||0}); })));
  if(s.v1 > 0) flows.push({d:t, a:s.v1});
  flows.sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:0);
  const base = s.v0 + s.bought + s.tin;
  return {all:false, start:a, end:b, first:a, open:s.v0, cur:s.v1, inv:s.bought, wd:s.sold, inc:s.div, gain:s.gain, gainPct:base > 0.5 ? s.gain/base*100 : null,
    xirr:psXirr(flows), miss:d.rows.length - ok.length, missRows:d.rows.filter(r=>r.miss), want:d.rows.filter(r=>r.id && !PX.has(r.id)).map(r=>[r.id, r.name]), n:ok.length};
}
const psData = pid => { if(PS.per==='all' || !psPeriodOk(PS.ty)) return psAll(pid); const [a, b] = psRange(); return psPer(pid, a, b); };
/* Index return over the same dates */
async function psIdxLoad(){
  if(PS.imap || PS.iload || !DB) return; PS.iload = true;
  try{ const sn = await DB.doc('meta/perfidx').get(); PS.imap = sn.exists ? (thaw(sn.data().map) || {}) : {}; }catch(e){ PS.imap = {}; }
  PS.iload = false; psSoon();
}
function psIdxStartPx(sym, d){
  const m = PS.imap && PS.imap[sym]; if(m && m[d] != null) return m[d] > 0 ? m[d] : 0;
  const p = pxOn(sym, dayIso(dayNum(d) - 1)); return p && dayNum(d) - dayNum(p.day) <= 10 ? p.px : null;
}
function psIdxEndPx(sym, b){
  if(b >= todayIso()) return psIdxNow(sym);
  const m = PS.imap && PS.imap[sym]; if(m && m[b] != null) return m[b] > 0 ? m[b] : 0;
  const p = pxOn(sym, b); return p && dayNum(b) - dayNum(p.day) <= 10 ? p.px : null;
}
function psIdxNow(sym){ const v = idxVal(sym); if(v) return v.ltp; const m = PS.imap && PS.imap[sym]; return m && Array.isArray(m.now) ? +m.now[1] : null; }
const psPrevDay = d => dayIso(dayNum(d) - 1);
function psIdxRet(sym, d, e){
  const a = psIdxStartPx(sym, psPrevDay(d)), b = psIdxEndPx(sym, e); if(!(a > 0) || !(b > 0)) return {ret:null, a, b};
  if(psShort(d, e)) return {ret:(b/a - 1)*100, a, b, short:true};
  const yrs = (parseDay(e) - parseDay(d))/(365.25*864e5); if(yrs < 1/365) return {ret:null, a, b};
  return {ret:(Math.pow(b/a, 1/yrs) - 1)*100, a, b, yrs};
}
/* dates whose index close is still unknown */
function psIdxNeed(sym, d, e){ const out = []; if(psIdxStartPx(sym, psPrevDay(d))==null) out.push(psPrevDay(d)); if(e < todayIso() && psIdxEndPx(sym, e)==null) out.push(e); return out; }
async function psIdxFetch(sym, dates){
  if(PS.ibusy) return; PS.ibusy = true; PS.imsg = 'Getting index prices from Kite…'; psSoon();
  try{
    const q = await chKite({mode:'quote', instruments:[sym]}), qq = (q.data || q)[sym];
    if(!qq || !qq.instrument_token) throw {code:'no_quote'};
    const day = async (f, t) => { const r = await chKite({mode:'historical', instrument_token:qq.instrument_token, interval:'day', from_date:chDT(f), to_date:chDT(t)});
      return (Array.isArray(r.data) ? r.data : []).filter(x=>+x.close > 0); };
    PS.imap = PS.imap || {}; const m = PS.imap[sym] = {...(PS.imap[sym]||{})}; let none = '';
    for(const d of dates){
      const at = parseDay(d), back = new Date(at.getTime() - 15*864e5), end = new Date(at); end.setHours(23, 59);
      let rows = await day(back, end), px = rows.length ? +rows[rows.length-1].close : 0;
      if(!px){ rows = await day(at, new Date(at.getTime() + 30*864e5)); px = rows.length ? +rows[0].close : 0; }
      m[d] = px; if(!px) none = d;
    }
    if(+qq.last_price > 0) m.now = [todayIso(), +qq.last_price];
    if(canSave===true && DB) DB.doc('meta/perfidx').set({map:PS.imap, at:new Date().toISOString()}).catch(()=>{});
    PS.imsg = none ? `Kite has no ${psIdxName(sym)} prices for ${fmtDate(none)}.` : '';
  }catch(e){ PS.imsg = e && e.code==='no_mcp' ? 'Index figures come from Kite. Open this page with Kite connected to load them.' : chErrText(e); }
  PS.ibusy = false; psSoon();
}
const psIdxName = sym => (PS_IDX.find(x=>x[0]===sym) || [sym, IDX_LABEL[sym] || sym])[1];
/* Rendering */
const psClamp = v => Math.max(-40, Math.min(40, v));
const psCls = v => v > 0.004 ? 'up' : v < -0.004 ? 'dn' : '';
const psSg = v => (v > 0.5 ? '+' : v < -0.5 ? MINUS : '') + compact(Math.abs(v));
const psPct = (v, dp=2) => v==null ? '—' : (v > 0.004 ? '' : v < -0.004 ? MINUS : '') + Math.abs(v).toFixed(dp) + '%';
const psSPct = v => v==null ? '' : (v > 0.004 ? '+' : v < -0.004 ? MINUS : '') + Math.abs(v).toFixed(2) + '%';
function psBar(label, v, col){
  if(v==null) return `<div class="ps-bar"><span>${esc(label)}</span><div class="ps-track"></div><b>—</b></div>`;
  const c = psClamp(v), w = Math.abs(c)/80*100, left = c >= 0 ? 50 : 50 - w;
  return `<div class="ps-bar"><span>${esc(label)}</span><div class="ps-track"><div class="ps-fill" style="left:${left}%;width:${w}%;background:${col}"></div></div><b class="${psCls(v)}">${psPct(v, 1)}</b></div>`;
}
const PS_TICKS = `<span>${MINUS}40%</span><span>${MINUS}20%</span><span>0%</span><span>20%</span><span>40%</span>`;
/* ================================================================
   SLBM LIST (More → SLBM list): NSE securities lending and borrowing, Series B, for the
   next two months, only for shares the family holds. NSE's own API is read through the
   viewer's "Parallel Search" connector (the page can't reach NSE itself). The list is
   saved once a day in live/slbm, so it refreshes on the first visit of each day.
   ================================================================ */
var SLB = {saved:null, busy:false, err:'', tried:'', ser:0, only:false, open:new Set()};
const SLB_HOST = 'https://www.nseindia.in';
const SLB_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const SLB_KEY = ['X1','X2','X3','X4','X5','X6','X7','X8','X9','XO','XN','XD'];
function slbHeld(){
  const m = new Map();
  PORTFOLIOS.forEach(p=>{ let rows = []; try{ rows = rawPositions(p); }catch(e){}
    rows.forEach(r=>{ if(r.type!=='stocks' || !(r.qty > 0)) return;
      const sym = String((SYMS||{})[r.key] || '').toUpperCase().replace(/^(NSE|BSE):/, ''); if(!sym) return;
      const h = m.get(sym) || {sym, name:r.key, qty:0, by:[]}; h.qty += r.qty; h.by.push([p.name, r.qty, p.id]); m.set(sym, h); }); });
  return m;
}
async function slbFetchJson(url){
  const d = await psCall('web_fetch', {urls:[url], objective:'Raw JSON from the NSE SLB API', full_content:true});
  const r = d && d.results && d.results[0], t = r && (r.full_content || (Array.isArray(r.excerpts) ? r.excerpts.join('') : ''));
  if(!t) throw {message:'NSE sent nothing back'};
  return JSON.parse(t);
}
function slbNextSeries(master){
  const now = new Date(), cur = now.getFullYear()*12 + now.getMonth();
  let list = [];
  try{ list = ((master && master.data && master.data['Series B']) || []).filter(x=>/^X/.test(x.key) && /^[A-Z][a-z]{2}-\d{4}$/.test(x.value))
    .map(x=>({key:x.key, month:x.value, n:Number(x.value.slice(4))*12 + SLB_MON.indexOf(x.value.slice(0,3))})).filter(x=>x.n > cur).sort((a,b)=>a.n - b.n); }catch(e){ list = []; }
  if(list.length < 2){ list = [1,2].map(k=>{ const n = cur + k, y = Math.floor(n/12), mo = n % 12; return {key:SLB_KEY[mo], month:`${SLB_MON[mo]}-${y}`, n}; }); }
  return list.slice(0, 2);
}
async function slbRefresh(manual){
  if(SLB.busy) return; SLB.busy = true; SLB.err = ''; SLB.tried = todayIso(); if(view==='slbm') renderSlbm();
  try{
    let master = null; try{ master = await slbFetchJson(SLB_HOST + '/api/live-analysis-slb-series-master'); }catch(e){ if(e && e.code) throw e; }
    const ser = slbNextSeries(master), held = slbHeld();
    if(!held.size) throw {message:'Holdings are still loading'};
    const got = await Promise.all(ser.map(x=>slbFetchJson(SLB_HOST + '/api/live-analysis-slb?series=' + x.key)));
    const series = ser.map((x, i)=>{ const a = got[i] || {}, all = Array.isArray(a.data) ? a.data : [];
      const rows = all.filter(r=>held.has(String(r.symbol||'').toUpperCase())).map(r=>({s:String(r.symbol).toUpperCase(), bq:+r.buyOrderQty1||0, bp:+r.buyOrderPrice1||0, op:+r.sellOrderPrice1||0, oq:+r.sellQty1||0,
        ltp:+r.lastTradedPrice||0, u:+r.underLyingLtp||0, f:+r.futuresLtp||0, oi:+r.openPositions||0, y:+r.annualisedYieldPer||0, v:+r.volumecsv||0, tv:+r.transactionValuecsv||0, ca:String(r.ca||'').trim().slice(0, 120)}));
      return {key:x.key, month:x.month, ts:String(a.timestamp||''), total:all.length, rows}; });
    if(!series.some(x=>x.total)) throw {message:'NSE sent no SLB rows'};
    const doc = {at:new Date().toISOString(), day:todayIso(), series};
    SLB.saved = doc; SLB.ser = 0;
    if(canSave && DB){ try{ await DB.doc('live/slbm').set(doc); }catch(e){} }
  }catch(e){ SLB.err = (e && e.code) ? psErr(e) : 'Could not read the SLB list from NSE just now' + (manual ? '. Try again in a minute.' : '.'); }
  finally{ SLB.busy = false; if(view==='slbm') renderSlbm(); }
}
function renderSlbm(){
  const el = document.getElementById('misc'); if(!el) return;
  const keepAuto = document.getElementById('slb-auto');   // the email settings box keeps what is being typed when the list is drawn again
  const sv = SLB.saved, today = todayIso();
  const nowN = new Date().getFullYear()*12 + new Date().getMonth(), slbN = m => /^[A-Z][a-z]{2}-\d{4}$/.test(m||'') ? Number(m.slice(4))*12 + SLB_MON.indexOf(m.slice(0,3)) : 1e9;
  // open SLBM lendings (the SLBM head), by account and stock: those accounts show in red
  const lent = new Map(); SLBL.lend.forEach(l=>{ if(slbStatus(l).k!=='open') return; const k = l.pid+'|'+String(l.sym||'').toUpperCase(), x = lent.get(k) || {q:0, ed:''}; x.q += +l.qty||0; if(l.ed && (!x.ed || l.ed > x.ed)) x.ed = l.ed; lent.set(k, x); });
  const lentN = r => r.h.by.filter(b=>lent.has(b[2]+'|'+r.s)).length;
  const held = slbHeld(), series = ((sv && sv.series) || []).filter(x=>slbN(x.month) > nowN), si = Math.min(SLB.ser, Math.max(0, series.length - 1)), cur = series[si];
  if((!sv || sv.day !== today || !series.length) && held.size && !SLB.busy && SLB.tried !== today) setTimeout(()=>slbRefresh(false), 0);
  const n2 = v => v ? (+v).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2}) : '—', q = v => v ? qf.format(Math.round(v)) : '—';
  const stamp = sv ? (cur && cur.ts ? `NSE data as on ${esc(cur.ts)}` : `Saved ${fmtDate(sv.day)}`) + (sv.day !== today ? ' · not updated today yet' : '') : 'Not loaded yet';
  let body = '';
  if(cur){
    const by = new Map(cur.rows.map(r=>[r.s, r]));
    let rows = cur.rows.filter(r=>held.has(r.s)).map(r=>({...r, h:held.get(r.s)}));
    const bids = rows.filter(r=>r.bp > 0), shown = SLB.only ? bids : rows;
    shown.sort((a,b)=>((b.bp > 0 || b.ltp > 0) - (a.bp > 0 || a.ltp > 0)) || b.y - a.y || b.oi - a.oi || a.s.localeCompare(b.s));
    const none = [...held.values()].filter(h=>!by.has(h.sym)).sort((a,b)=>a.name.localeCompare(b.name));
    body = `<div class="slb-sum"><span><b>${rows.length}</b> of your ${held.size} shares are in ${esc(cur.month)}</span><span><b>${bids.length}</b> have a borrower bid</span><span>${q(cur.total)} shares listed in this series</span></div>
      <div class="tbl-box"><table class="rep-table slb-table">
        <thead><tr><th class="tl">Share</th><th>Your qty</th><th>Best bid<small>₹ a share × qty</small></th><th>Best offer<small>₹ a share × qty</small></th><th>Last traded<small>₹ a share</small></th><th>Yield<small>% a year</small></th><th>Open positions</th><th>Volume</th><th>Share price<small>spot · futures</small></th></tr></thead>
        <tbody>${shown.length ? shown.map(r=>{ const op = SLB.open.has(r.s); return `<tr class="slb-row ${r.bp > 0 ? 'slb-bid' : ''}" data-slb-row="${esc(r.s)}" tabindex="0" role="button" aria-expanded="${op}" title="Click to see the accounts">
          <td class="tl"><span class="nm">${CHEV}${esc(r.h.name)}</span><small>${esc(r.s)}</small></td>
          <td>${q(r.h.qty)}<small>${r.h.by.length} account${r.h.by.length===1?'':'s'}${lentN(r) ? ` · <span class="down">${lentN(r)} lent</span>` : ''}</small></td>
          <td>${r.bp > 0 ? `<b class="up">₹${n2(r.bp)}</b><small>× ${q(r.bq)}</small>` : '—'}</td>
          <td>${r.op > 0 ? `₹${n2(r.op)}<small>× ${q(r.oq)}</small>` : '—'}</td>
          <td>${r.ltp > 0 ? '₹' + n2(r.ltp) : '—'}</td>
          <td>${r.y > 0 ? (+r.y).toFixed(2) + '%' : '—'}</td>
          <td>${q(r.oi)}</td><td>${q(r.v)}</td>
          <td>${r.u > 0 ? '₹' + n2(r.u) : '—'}<small>${r.f > 0 ? '₹' + n2(r.f) : ''}</small></td></tr>${op ? `<tr class="slb-acc" data-sort-child><td colspan="9"><div class="slb-accs">${[...r.h.by].sort((a,b)=>b[1]-a[1]).map(([n,v,pid])=>{ const L = lent.get(pid+'|'+r.s); return L ? `<span class="slb-lent"><b>${esc(n)}</b> ${q(v)} share${v===1?'':'s'}<small>Lent ${q(L.q)}${L.ed ? ` till ${fmtDate(L.ed)}` : ''}</small></span>`
    : `<span><b>${esc(n)}</b> ${q(v)} share${v===1?'':'s'}${r.bp > 0 ? `<small>if all lent at ₹${n2(r.bp)}: ₹${qf.format(Math.round(v*r.bp))}</small>` : ''}</span>`; }).join('')}</div>${r.ca ? `<p class="msg">Last corporate action: ${esc(r.ca)}</p>` : ''}</td></tr>` : ''}`; }).join('') : `<tr><td class="tl" colspan="9">No borrower bids on your shares in ${esc(cur.month)} right now.</td></tr>`}</tbody>
      </table></div>
      ${none.length ? `<details class="slb-none"><summary>Your shares not in ${esc(cur.month)} SLB (${none.length})</summary><p>${none.map(h=>`${esc(h.name)} <span class="sname">${esc(h.sym)} · ${q(h.qty)}</span>`).join(' · ')}</p></details>` : ''}`;
  } else if(!SLB.busy && !SLB.err){ body = `<p class="msg">${sv && (sv.series||[]).length ? 'A new month has started: getting the next two months from NSE…' : 'Loading…'}</p>`; }
  el.innerHTML = `
    <div><h2>SLBM list</h2><p class="lead">NSE securities lending and borrowing, Series B, for the next two months, showing only shares you hold. The best bid is what a borrower offers to pay you per share for the whole period. The list updates itself the first time the page is opened each day.</p></div>
    <div id="slb-auto"></div>
    <div class="panel">
      <div class="slb-bar">
        ${series.length ? `<div class="seg" role="group" aria-label="Month">${series.map((x, i)=>`<button type="button" data-slb-ser="${i}" aria-pressed="${i===si}">${esc(x.month)} <small>(${esc(x.key)})</small></button>`).join('')}</div>` : ''}
        ${cur ? `<div class="seg" role="group" aria-label="Show"><button type="button" data-slb-only="0" aria-pressed="${!SLB.only}">All</button><button type="button" data-slb-only="1" aria-pressed="${SLB.only}">With bids</button></div>` : ''}
        <p class="msg ${SLB.err ? 'err' : ''}" role="status">${SLB.busy ? 'Getting the latest list from NSE…' : SLB.err ? esc(SLB.err) : stamp}</p>
        <button type="button" class="btn sm" data-slb-refresh ${SLB.busy ? 'disabled' : ''}>Refresh now</button>
      </div>
      ${body}
      <p class="msg">Source: <a href="${SLB_HOST}/market-data/securities-lending-and-borrowing" target="_blank" rel="noopener">NSE · Securities Lending &amp; Borrowing</a>. Click a share to see how many each account holds. The list comes from NSE through this site’s server.</p>
    </div>`;
  const fresh = document.getElementById('slb-auto');
  if(keepAuto && keepAuto.firstChild && fresh){ fresh.replaceWith(keepAuto); slbAutoRender(); } else slbAutoRender();
}
/* ---- SLBM list by email: the server gets the day's list and emails it at a set time (IST) ----
   The server opens this page in a hidden browser and calls slbMailMake(), which gets today's list from NSE
   (through the server) and returns the email: both months, only the shares held, borrower bids first. */
function slbMailHtml(sv){
  /* one table: a row per share held, and each month's bid, offer and yield side by side */
  const C = DRC, today = todayIso(), held = slbHeld();
  const n2 = v => v ? (+v).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2}) : '—', q = v => v ? qf.format(Math.round(v)) : '—';
  const B = `border:1px solid ${C.line};`, R = 'text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;';
  const MC = [['#2338A8','#ECEFFC'], ['#6B3FA0','#F1ECF8']];   // a colour for each month
  const td = (v, x='') => `<td style="padding:6px 8px;${B}font-size:12.5px;color:${C.ink};text-align:left;vertical-align:top;${x}">${v}</td>`;
  const th = (v, x='') => `<th style="padding:6px 8px;${B}font-size:11px;letter-spacing:.03em;text-transform:uppercase;color:${C.muted};font-weight:600;background:${C.soft};text-align:right;vertical-align:bottom;${x}">${v}</th>`;
  const small = v => `<div style="font-size:11px;color:${C.muted};font-weight:400">${v}</div>`;
  const nowN = new Date().getFullYear()*12 + new Date().getMonth(), slbN = m => /^[A-Z][a-z]{2}-\d{4}$/.test(m||'') ? Number(m.slice(4))*12 + SLB_MON.indexOf(m.slice(0,3)) : 1e9;
  const series = (sv.series || []).filter(x=>slbN(x.month) > nowN).slice(0, 2);
  const maps = series.map(s=>new Map(s.rows.filter(r=>held.has(r.s)).map(r=>[r.s, r])));
  const bidCount = maps.map(m=>[...m.values()].filter(r=>r.bp > 0).length), bidsAll = bidCount.reduce((a,b)=>a+b, 0);
  const syms = [...held.keys()].filter(s=>maps.some(m=>m.has(s)));
  const row1 = s => maps.map(m=>m.get(s)).find(Boolean) || {};
  const best = s => Math.max(0, ...maps.map(m=>{ const r = m.get(s); return r && r.bp > 0 ? 1 + (r.y||0) : 0; }));
  syms.sort((a,b)=>best(b) - best(a) || held.get(a).name.localeCompare(held.get(b).name));
  const none = [...held.values()].filter(h=>!syms.includes(h.sym)).sort((a,b)=>a.name.localeCompare(b.name));
  const cells = (r, i) => { const [c, bg] = MC[i], first = `border-left:2px solid ${c};`;
    if(!r) return td('<span style="color:#9AA1B2">not in this series</span>', `${first}text-align:center;color:${C.muted}`) .replace('<td ', '<td colspan="3" ');
    return td(r.bp > 0 ? `<b style="color:${C.up}">₹${n2(r.bp)}</b>${small('× ' + q(r.bq))}` : '—', R + first + (r.bp > 0 ? `background:${C.upBg};` : ''))
      + td(r.op > 0 ? `₹${n2(r.op)}${small('× ' + q(r.oq))}` : '—', R)
      + td(r.y > 0 ? (+r.y).toFixed(2) + '%' : '—', R + (r.bp > 0 ? 'font-weight:700;' : '')); };
  const body = syms.map(s=>{ const h = held.get(s), r0 = row1(s);
    return `<tr>${td(`<b>${esc(h.name)}</b>${small(esc(s))}`)}${td(`${q(h.qty)}${h.by.length > 1 ? small(h.by.map(([n,v])=>`${esc(n)} ${q(v)}`).join('<br>')) : small(esc(h.by[0][0]))}`, R + 'white-space:normal')}${maps.map((m, i)=>cells(m.get(s), i)).join('')}${td(r0.u > 0 ? '₹' + n2(r0.u) : '—', R + `border-left:2px solid ${C.line};`)}</tr>`; }).join('');
  const head = `<tr>${th('Share', 'text-align:left')}${th('Your qty')}${series.map((x, i)=>{ const [c, bg] = MC[i];
      return `<th colspan="3" style="padding:7px 8px;${B}border-left:2px solid ${c};background:${bg};color:${c};font-size:13px;font-weight:700;text-align:center">${esc(x.month)} <span style="font-weight:400">(${esc(x.key)})</span><div style="font-size:11px;font-weight:400;color:${C.muted}">${bidCount[i]} with a bid${x.ts ? ' · ' + esc(x.ts) : ''}</div></th>`; }).join('')}${th('Share price', `border-left:2px solid ${C.line}`)}</tr>
    <tr>${th('')}${th('')}${series.map((x, i)=>th('Best bid<br>₹ × qty', `border-left:2px solid ${MC[i][0]}`) + th('Best offer<br>₹ × qty') + th('Yield<br>% a year')).join('')}${th('Spot', `border-left:2px solid ${C.line}`)}</tr>`;
  const html = `<div style="max-width:900px;margin:0 auto;background:#FFFFFF;color:${C.ink};font-family:Arial,Helvetica,sans-serif;line-height:1.4">
  <table data-nosort cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse"><tr><td style="background:${C.accent};padding:18px 20px;border-radius:10px 10px 0 0">
    <div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#C9D1FF;font-weight:700">ATC Portfolio · SLBM list</div>
    <div style="font-size:22px;font-weight:700;color:#FFFFFF;margin-top:4px">${new Date(today+'T12:00:00').toLocaleDateString('en-IN', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}</div>
    <div style="font-size:13px;color:#DDE2FF;margin-top:4px">NSE securities lending and borrowing, Series B · ${syms.length} of your ${held.size} shares · ${series.map((x, i)=>`${esc(x.month)}: ${bidCount[i]} with a bid`).join(' · ')}</div>
  </td></tr></table>
  <div style="padding:16px 20px 22px;border:1px solid ${C.line};border-top:0;border-radius:0 0 10px 10px">
    <p style="margin:0 0 14px;font-size:13.5px">The best bid is what a borrower offers to pay you per share for the whole period; bids are shaded green. Shares with a bid come first.</p>
    ${syms.length ? `<table data-nosort cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif">${head}${body}</table>`
      : `<p style="margin:0;font-size:13px;color:${C.muted}">None of your shares are in the SLB list for these months.</p>`}
    ${none.length ? `<p style="margin:10px 0 0;font-size:12px;color:${C.muted}">Not in SLB these months: ${none.map(h=>esc(h.name)).join(', ')}</p>` : ''}
    <p style="margin:18px 0 0;font-size:12px;color:${C.muted}">Source: NSE · Securities Lending &amp; Borrowing (${SLB_HOST}/market-data/securities-lending-and-borrowing). Sent by ATC Portfolio Tracker; change or stop it on the SLBM list page.</p>
  </div></div>`;
  return {html, bids:bidsAll};
}
async function slbMailMake(){
  if(!slbHeld().size) throw new Error('No shares are held in the portfolios, so there is no SLBM list to send.');
  await slbRefresh(true);
  const sv = SLB.saved;
  if(!sv || !(sv.series||[]).length || (SLB.err && sv.day !== todayIso())) throw new Error(SLB.err || 'NSE sent no SLB list.');
  const m = slbMailHtml(sv);
  return {subject:`ATC Portfolio · SLBM list · ${fmtDate(todayIso())} · ${m.bids} borrower bid${m.bids===1?'':'s'} on your shares`, html:m.html};
}
let SLA = {info:null, cfg:null, msg:'', err:false, busy:false, loading:false, loadErr:'', ccDraft:''};
const slaCc = () => Array.isArray(SLA.cfg && SLA.cfg.cc) ? SLA.cfg.cc : [];
/* CC: addresses are added with "Add" (or Enter) and removed with ×; each change is saved straight away */
function slaCcAdd(){
  const a = document.activeElement; if(a && a.id==='sla-cc'){ SLA.refocus = true; a.blur(); }   // the box is drawn again (it is not while typing in it)
  const list = String(SLA.ccDraft || '').split(/[\s,;]+/).map(x=>x.trim().toLowerCase()).filter(Boolean);
  if(!list.length){ SLA.msg = 'Type an email address to add.'; SLA.err = true; slbAutoRender(); return; }
  const bad = list.filter(x=>!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x));
  if(bad.length){ SLA.msg = `Not a valid email address: ${bad.join(', ')}`; SLA.err = true; slbAutoRender(); return; }
  const before = slaCc();
  SLA.cfg.cc = [...new Set([...before, ...list])]; SLA.ccDraft = '';
  slbAutoSave(SLA.cfg.cc.length > before.length ? `Added to CC: ${list.join(', ')}.` : 'Already in CC.', before);
}
function slaCcDel(addr){
  const before = slaCc(); SLA.cfg.cc = before.filter(x=>x !== addr);
  slbAutoSave(`Removed ${addr} from CC.`, before);
}
async function slbAutoRender(){
  const boxNow = () => document.getElementById('slb-auto');
  if(!boxNow()) return;
  let cap = null; try{ cap = await window.claude.use('slbMail'); }catch(e){ cap = null; }
  if(!boxNow()) return;
  if(!cap || canSave!==true){ boxNow().innerHTML = ''; return; }
  if(SLA.loadErr){ boxNow().innerHTML = `<div class="panel dr-auto"><p class="msg err">The email settings could not be loaded: ${esc(SLA.loadErr)}</p></div>`; return; }
  if(!SLA.info){
    boxNow().innerHTML = '<div class="panel dr-auto"><p class="msg">Loading the email settings…</p></div>';
    if(SLA.loading) return;
    SLA.loading = true;
    try{ SLA.info = await cap.get(); SLA.cfg = {...SLA.info.settings}; SLA.loadErr = ''; }
    catch(e){ SLA.loadErr = (e && e.message) || 'error'; }
    SLA.loading = false;
    return slbAutoRender();
  }
  const box = boxNow(); if(!box) return;
  if(box.contains(document.activeElement) && document.activeElement.id && document.activeElement.id.startsWith('sla-')) return;   // keep what is being typed
  const I = SLA.info, c = SLA.cfg, off = !I.mail || !I.browser;
  const last = I.settings.lastSentAt ? `Last sent ${fmtStamp(I.settings.lastSentAt)}.` : '';
  box.innerHTML = `<div class="panel dr-auto">
    <div class="dr-auto-head"><div><b>Email this list every morning</b>
      <p class="msg">The server gets the day’s list from NSE and emails it to <b>${esc(I.email)}</b>${(I.settings.cc||[]).length ? `, with a copy (CC) to <b>${esc(I.settings.cc.join(', '))}</b>,` : ''} at the time you set (India time), even when no browser is open. NSE’s SLB market opens at 9:00 am, so a time after 9:15 gets the day’s bids.</p></div>
      <label class="dr-switch"><input type="checkbox" id="sla-on" ${c.enabled?'checked':''} ${off?'disabled':''}> <span>${c.enabled ? 'On' : 'Off'}</span></label></div>
    <div class="dr-auto-row">
      <label class="fld"><span>Time</span><input type="time" id="sla-time" value="${esc(c.time)}" ${off?'disabled':''}></label>
      <label class="fld"><span>Days</span><select id="sla-days" ${off?'disabled':''}><option value="weekdays" ${c.days==='weekdays'?'selected':''}>Monday to Friday</option><option value="daily" ${c.days==='daily'?'selected':''}>Every day</option></select></label>
    </div>
    <div class="fld dr-cc"><label for="sla-cc">CC <em>(optional, they get a copy)</em></label>
      ${slaCc().length ? `<ul class="cc-chips" aria-label="CC addresses">${slaCc().map(e=>`<li class="cc-chip"><span>${esc(e)}</span><button type="button" data-sla-ccdel="${esc(e)}" aria-label="Remove ${esc(e)} from CC" title="Remove from CC" ${off||SLA.busy?'disabled':''}>×</button></li>`).join('')}</ul>` : ''}
      <div class="cc-add"><input type="text" id="sla-cc" inputmode="email" autocomplete="off" spellcheck="false" placeholder="name@example.com" value="${esc(SLA.ccDraft || '')}" ${off?'disabled':''}>
        <button type="button" class="btn sm" data-sla-ccadd ${off||SLA.busy?'disabled':''}>Add</button></div></div>
    <div class="btnrow"><button type="button" class="btn primary sm" data-sla-save ${off||SLA.busy?'disabled':''}>Save</button><button type="button" class="btn sm" data-sla-send ${off||SLA.busy?'disabled':''}>Send now</button></div>
    <p class="msg ${SLA.err ? 'err' : SLA.msg ? 'ok' : ''}" role="status">${esc(SLA.msg || (!I.mail ? 'Email is not set up on this server, so the list can’t be sent. The admin adds the SMTP settings in .env.'
      : !I.browser ? 'The server needs Chrome or Edge installed to make the email (or ATC_BROWSER_PATH in .env).'
      : I.settings.lastError ? `The last email could not be sent: ${I.settings.lastError}`
      : c.enabled ? `Sent ${c.days==='weekdays' ? 'Monday to Friday' : 'every day'} at ${c.time}. ${last}` : `Turn it on and choose a time, then Save. ${last}`))}</p>
  </div>`;
  if(SLA.refocus && !SLA.busy){ SLA.refocus = false; const i = document.getElementById('sla-cc'); if(i) i.focus(); }
}
async function slbAutoSave(done, ccBefore){
  const cap = await window.claude.use('slbMail'); if(!cap) return;
  if(!done && String(SLA.ccDraft || '').trim()) return slaCcAdd();   // Save with an address typed but not added: add it too
  SLA.busy = true; SLA.msg = 'Saving…'; SLA.err = false; slbAutoRender();
  try{ SLA.info = await cap.save(SLA.cfg); SLA.cfg = {...SLA.info.settings};
    const ccText = (SLA.cfg.cc||[]).length ? ` (CC: ${SLA.cfg.cc.join(', ')})` : '';
    SLA.msg = done ? done : SLA.cfg.enabled ? `Saved. The SLBM list will be emailed to ${SLA.info.email}${ccText} ${SLA.cfg.days==='weekdays' ? 'Monday to Friday' : 'every day'} at ${SLA.cfg.time}.` : `Saved. Automatic emails are off.${ccText}`; SLA.err = false; }
  catch(e){ SLA.msg = (e && e.message) || 'Could not save.'; SLA.err = true; if(ccBefore) SLA.cfg.cc = ccBefore; }
  SLA.busy = false; slbAutoRender();
}
async function slbAutoSend(){
  const cap = await window.claude.use('slbMail'); if(!cap) return;
  SLA.busy = true; SLA.msg = 'Getting the list from NSE and sending it… (this takes about half a minute)'; SLA.err = false; slbAutoRender();
  try{ const r = await cap.sendNow('all', SLA.cfg.cc); SLA.msg = `Sent to ${r.to}${(r.cc||[]).length ? `, CC ${r.cc.join(', ')}` : ''}. Check the inbox (and the spam folder).`; SLA.err = false; }
  catch(e){ SLA.msg = (e && e.message) || 'The list could not be sent.'; SLA.err = true; }
  SLA.busy = false; slbAutoRender();
}
document.addEventListener('click', e=>{
  if(!e.target.closest) return;
  if(e.target.closest('[data-sla-save]')){ slbAutoSave(); return; }
  if(e.target.closest('[data-sla-ccadd]')){ SLA.refocus = true; slaCcAdd(); return; }   // back to the box, ready for the next address
  const del = e.target.closest('[data-sla-ccdel]'); if(del){ slaCcDel(del.dataset.slaCcdel); return; }
  if(e.target.closest('[data-sla-send]')){ slbAutoSend(); return; }
});
document.addEventListener('change', e=>{
  const t = e.target; if(!t || !t.id || !t.id.startsWith('sla-') || !SLA.cfg) return;
  if(t.id==='sla-on'){ SLA.cfg.enabled = t.checked; SLA.msg = 'Click Save to keep this.'; SLA.err = false; slbAutoRender(); return; }
  if(t.id==='sla-time') SLA.cfg.time = t.value;
  if(t.id==='sla-days') SLA.cfg.days = t.value;
  if(t.id==='sla-cc'){ SLA.ccDraft = t.value; return; }
  SLA.msg = 'Click Save to keep this.'; SLA.err = false;
  const m = document.querySelector('#slb-auto .msg[role=status]'); if(m){ m.textContent = SLA.msg; m.className = 'msg'; }
});
document.addEventListener('input', e=>{ if(e.target && e.target.id==='sla-cc') SLA.ccDraft = e.target.value; });
document.addEventListener('keydown', e=>{ if(e.key==='Enter' && e.target && e.target.id==='sla-cc'){ e.preventDefault(); SLA.ccDraft = e.target.value; slaCcAdd(); } });
document.addEventListener('keydown', e=>{ if((e.key==='Enter' || e.key===' ') && e.target.closest && e.target.closest('[data-slb-row]')){ e.preventDefault(); e.target.click(); } });
document.addEventListener('click', e=>{
  if(!e.target.closest) return;
  const rw = e.target.closest('[data-slb-row]'); if(rw){ const k = rw.dataset.slbRow; if(SLB.open.has(k)) SLB.open.delete(k); else SLB.open.add(k); renderSlbm(); return; }
  const a = e.target.closest('[data-slb-ser]'); if(a){ SLB.ser = +a.dataset.slbSer; renderSlbm(); return; }
  const o = e.target.closest('[data-slb-only]'); if(o){ SLB.only = o.dataset.slbOnly==='1'; renderSlbm(); return; }
  if(e.target.closest('[data-slb-refresh]')) slbRefresh(true);
});
function renderPerfSnap(){
  const el = document.getElementById('misc'); if(!el) return;
  if(!PS.imap) psIdxLoad();
  if(PS.per!=='all' && !PXSYM && !PS.loading){ PS.loading = true; pxSymsLoad().finally(()=>{ PS.loading = false; psSoon(); }); }
  const d = psData('all'), all = (PS.per==='all' || !psPeriodOk(PS.ty)), perLbl = psPerLabel(), t = todayIso(), sh = !all && psShort(d.start, d.end), mName = sh ? 'Return' : 'XIRR';
  const endTxt = d.end >= t ? 'today' : fmtDate(d.end), opts = psOptions();
  if(!all && d.want.length && !PS.loading){ PS.loading = true; pxLoad(d.want).finally(()=>{ PS.loading = false; psSoon(); }); }
  const x = sh ? d.gainPct : d.xirr, gx = x==null ? 50 : (psClamp(x)+40)/80*100;
  const ir = d.start ? psIdxRet(PS.idx, d.start, d.end) : {ret:null}, need = PS.imap && d.start && d.start < t ? psIdxNeed(PS.idx, d.start, d.end) : [], nk = PS.idx+'|'+need.join(',');
  if(need.length && !PS.itried[nk] && !PS.ibusy){ PS.itried[nk] = true; psIdxFetch(PS.idx, need); }
  const accs = PORTFOLIOS.map(p=>({p, d:psData(p.id)})).filter(a=>a.d.inv > 1 || a.d.cur > 1 || (a.d.open||0) > 1).sort((a,b)=>b.d.cur - a.d.cur);
  const kv = (l, v, cls='', small='') => `<div class="ps-k"><span class="ps-lbl">${l}</span><span class="ps-v ${cls}">${v}${small ? `<small>${small}</small>` : ''}</span></div>`;
  const idxNote = PS.ibusy ? 'Getting index prices from Kite…' : PS.imsg ? esc(PS.imsg)
    : ir.ret==null ? 'Index figure not available yet.'
    : x==null ? '' : (x >= ir.ret ? `Ahead of ${esc(psIdxName(PS.idx))} by <b class="up">${(x-ir.ret).toFixed(1)} pts</b>${sh ? ' in this period' : ' a year'}.` : `Behind ${esc(psIdxName(PS.idx))} by <b class="dn">${(ir.ret-x).toFixed(1)} pts</b>${sh ? ' in this period' : ' a year'}.`);
  el.innerHTML = `
  <div class="ps-head">
    <div><h2>Performance</h2><p class="lead">${all ? (PS.ty==='all' ? 'How the whole family portfolio has done since the first transaction.' : `${psTyName(PS.ty)} only, since the first transaction.`) : `Listed shares, ${fmtDate(d.start)} to ${endTxt}.`}</p></div>
    <div class="ps-ctl">
      <div class="ps-tabs" role="group" aria-label="Pages"><button type="button" data-view="dayreport">Today</button><button type="button" data-view="all">Holdings</button><button type="button" aria-pressed="true">Performance</button></div>
      <label>Type <select id="ps-ty">${PS_TYPES.map(([k,l])=>`<option value="${k}" ${k===PS.ty?'selected':''}>${l}</option>`).join('')}</select></label>
      <label>Period <select id="ps-per">${PS_PERIODS.map(([k,l])=>`<option value="${k}" ${k===PS.per?'selected':''} ${k!=='all' && !psPeriodOk(PS.ty) ? 'disabled' : ''}>${l}${k!=='all' && !psPeriodOk(PS.ty) ? ' (shares only)' : ''}</option>`).join('')}</select></label>
      ${PS.per==='month' ? `<select id="ps-m" aria-label="Month">${opts.months.map(m=>`<option value="${m}" ${m===PS.m?'selected':''}>${psMonthName(m)}</option>`).join('')}</select>` : ''}
      ${PS.per==='fy' ? `<select id="ps-fy" aria-label="Financial year">${opts.fys.map(y=>`<option value="${y}" ${y===PS.fy?'selected':''}>${psFyName(y)}${y===fyStart(t) ? ' (so far)' : ''}</option>`).join('')}</select>` : ''}
      <button class="ps-btn" type="button" id="ps-dl" ${PS.busy?'disabled':''}><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2v8m0 0l-3-3m3 3l3-3M3 13h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${PS.busy ? 'Preparing…' : 'Download'}</button>
    </div>
  </div>
  ${PS.dl ? `<p class="ps-note" role="status">${esc(PS.dl)}</p>` : ''}
  ${!all && (PS.loading || d.miss) ? `<p class="ps-warn">${PS.loading ? 'Loading closing prices…' : `${d.miss} share${d.miss===1?'':'s'} left out: no closing price for the start of the period. <button type="button" class="ps-link" id="ps-kite">Get prices from Kite</button>`}</p>` : ''}
  <div class="ps-grid">
    <div class="ps-left">
      <div class="panel ps-xirr ${x!=null && x < 0 ? 'neg' : ''}">
        <div><span class="ps-lbl">${mName}</span><span class="ps-chip">${esc(perLbl)}</span>${sh ? '<span class="ps-lbl ps-sub">for the period, not a yearly rate</span>' : ''}</div>
        <div class="ps-big">${x==null ? '—' : psPct(x)}</div>
        <div class="ps-gauge" role="img" aria-label="${mName} on a scale from minus 40 to 40 percent"><i style="left:${gx}%"></i></div>
        <div class="ps-ticks">${PS_TICKS}</div>
      </div>
      <div class="panel">
        <div class="ps-row">
          ${all ? kv('First transaction date', d.first ? fmtDate(d.first) : DASH) : kv('Value at start', compact(d.open), '', fmtDate(d.start))}
          ${kv(all ? 'Current valuation' : d.end < t ? 'Value at end' : 'Value today', compact(d.cur), '', !all && d.end < t ? fmtDate(d.end) : '')}
        </div>
        <div class="ps-row ps-split">
          ${kv('Total investment', compact(d.inv))}
          ${kv('Total withdrawal', compact(d.wd))}
        </div>
        <div class="ps-k ps-gain ps-split"><span class="ps-lbl">Total gain</span><span class="ps-v ${psCls(d.gain)}">${psSg(d.gain)}${d.gainPct!=null ? `<span class="ps-pct ${psCls(d.gainPct)}">${psSPct(d.gainPct)}</span>` : ''}</span></div>
        <div class="ps-row ps-split">
          ${all ? kv('Realised P&amp;L', psSg(d.realised), psCls(d.realised)) + kv('Unrealised P&amp;L', psSg(d.unreal), psCls(d.unreal)) : ''}
          ${kv('Total income', compact(d.inc), '', 'dividends &amp; interest')}
        </div>
      </div>
    </div>
    <div class="panel ps-cmp">
      <div class="ps-cmp-top"><h3>${sh ? 'My return vs index return' : 'My XIRR vs index CAGR'}</h3>
        <select id="ps-idx" aria-label="Change index">${PS_IDX.map(([k,l])=>`<option value="${esc(k)}" ${k===PS.idx?'selected':''}>${l}</option>`).join('')}</select></div>
      <p class="ps-note">${d.start ? `Same period: ${fmtDate(d.start)} to ${endTxt}` : 'No dated investments for this type, so there is no XIRR to compare.'}</p>
      <div class="ps-bars">
        ${psBar(sh ? 'My return' : 'My XIRR', x, 'var(--accent)')}
        ${psBar(psIdxName(PS.idx), ir.ret, 'var(--muted)')}
      </div>
      <div class="ps-axis"><span></span><div>${PS_TICKS}</div><span></span></div>
      <p class="ps-note">${idxNote}</p>
      ${ir.ret!=null ? `<p class="ps-note">${esc(psIdxName(PS.idx))}: ${idxNum.format(ir.a)} → ${idxNum.format(ir.b)}. Price index, dividends not included.</p>` : ''}
    </div>
  </div>
  <div class="panel ps-acc">
    <h3>By account</h3>
    <div class="ps-tbl"><table>
      <thead><tr><th>Account</th><th>${all ? 'First trade' : 'Value at start'}</th><th>Investment</th><th>Withdrawal</th><th>${!all && d.end < t ? 'Value at end' : 'Current value'}</th>${all ? '<th>Realised</th><th>Unrealised</th>' : ''}<th>Income</th><th>Total gain</th><th>${mName}</th></tr></thead>
      <tbody>${accs.map(({p, d:a})=>psRow(esc(p.name), a, all, sh)).join('') || `<tr><td colspan="10">No data for this period.</td></tr>`}</tbody>
      <tfoot>${psRow('All accounts', d, all, sh)}</tfoot>
    </table></div>
  </div>
  ${renderPnlCal()}`;
}
function psRow(name, a, all, sh){
  const r = sh ? a.gainPct : a.xirr;
  return `<tr><td>${name}</td><td>${all ? (a.first ? fmtDate(a.first) : DASH) : compact(a.open)}</td><td>${compact(a.inv)}</td><td>${compact(a.wd)}</td><td>${compact(a.cur)}</td>
    ${all ? `<td class="${psCls(a.realised)}">${psSg(a.realised)}</td><td class="${psCls(a.unreal)}">${psSg(a.unreal)}</td>` : ''}<td>${compact(a.inc)}</td>
    <td class="${psCls(a.gain)}">${psSg(a.gain)}</td><td class="${psCls(r||0)}">${r==null ? '—' : psPct(r)}</td></tr>`;
}
async function psDownload(){
  if(PS.busy) return; PS.busy = true; PS.dl = ''; renderPerfSnap();
  try{
    const X = await loadXLSX(), all = (PS.per==='all' || !psPeriodOk(PS.ty)), d = psData('all'), t = todayIso(), ir = psIdxRet(PS.idx, d.start, d.end), sh = !all && psShort(d.start, d.end), mName = sh ? 'Return %' : 'XIRR %';
    const perLbl = psPerLabel(), r2 = v => v==null ? '' : Math.round(v*100)/100, r0 = v => Math.round(v||0);
    const aoa = [['ATC Portfolio · Performance'], ['Type', psTyName(PS.ty)], ['Period', all ? `All to date (${d.first ? fmtDate(d.first) : '—'} to ${fmtDate(t)})` : `${perLbl} (${fmtDate(d.start)} to ${fmtDate(d.end)}) · listed shares`], [],
      [mName, r2(sh ? d.gainPct : d.xirr)], [all ? 'First transaction date' : 'Value at start', all ? d.first : r0(d.open)], [all ? 'Current valuation' : d.end < t ? 'Value at end' : 'Value today', r0(d.cur)],
      ['Total investment', r0(d.inv)], ['Total withdrawal', r0(d.wd)], ['Total gain', r0(d.gain)], ['Total gain %', r2(d.gainPct)],
      ...(all ? [['Realised P&L', r0(d.realised)], ['Unrealised P&L', r0(d.unreal)]] : []), ['Total income', r0(d.inc)],
      [`${psIdxName(PS.idx)} ${sh ? 'return' : 'CAGR'} % (price index)`, r2(ir.ret)], [],
      ['Account', all ? 'First trade' : 'Value at start', 'Investment', 'Withdrawal', 'Current value', ...(all ? ['Realised', 'Unrealised'] : []), 'Income', 'Total gain', mName]];
    const row = (n, a) => [n, all ? a.first : r0(a.open), r0(a.inv), r0(a.wd), r0(a.cur), ...(all ? [r0(a.realised), r0(a.unreal)] : []), r0(a.inc), r0(a.gain), r2(sh ? a.gainPct : a.xirr)];
    PORTFOLIOS.map(p=>({p, d:psData(p.id)})).filter(a=>a.d.inv > 1 || a.d.cur > 1 || (a.d.open||0) > 1).sort((a,b)=>b.d.cur - a.d.cur).forEach(({p, d:a})=>aoa.push(row(p.name, a)));
    aoa.push(row('All accounts', d));
    const ws = X.utils.aoa_to_sheet(aoa); ws['!cols'] = [{wch:30}, {wch:18}, ...Array(9).fill({wch:15})];
    const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, 'Performance');
    const fname = `ATC-performance-${PS.per==='month' ? PS.m : PS.per==='fy' ? psFyName(PS.fy).replace(' ', '') : PS.per}-${t}.xlsx`;
    const blob = new Blob([X.write(wb, {bookType:'xlsx', type:'array'})], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    let dl = null; try{ dl = await window.claude.use('downloads'); }catch(e){ dl = null; }
    if(!dl) PS.dl = 'Downloads aren’t available in this view.';
    else { try{ await dl.save({filename:fname, data:blob}); PS.dl = `Downloaded ${fname}.`; }catch(e){ PS.dl = e && /declin|cancel|denied/i.test(String(e.code||e.message)) ? 'Download cancelled.' : 'The download didn’t go through. Try again.'; } }
  }catch(e){ PS.dl = 'Couldn’t prepare the file. Try again.'; }
  PS.busy = false; renderPerfSnap();
}
document.addEventListener('change', e=>{
  if(e.target.id==='ps-per'){ PS.per = e.target.value; PS.dl = ''; psKeep(); renderPerfSnap(); }
  else if(e.target.id==='ps-ty'){ PS.ty = e.target.value; if(!psPeriodOk(PS.ty)) PS.per = 'all'; PS.dl = ''; psKeep(); renderPerfSnap(); }
  else if(e.target.id==='ps-m'){ PS.m = e.target.value; PS.dl = ''; psKeep(); renderPerfSnap(); }
  else if(e.target.id==='ps-fy'){ PS.fy = +e.target.value; PS.dl = ''; psKeep(); renderPerfSnap(); }
  else if(e.target.id==='ps-idx'){ PS.idx = e.target.value; PS.imsg = ''; psKeep(); renderPerfSnap(); }
});
document.addEventListener('click', e=>{
  if(!e.target.closest) return;
  if(e.target.closest('#ps-dl')){ psDownload(); return; }
  if(e.target.closest('#ps-kite')){ const d = psData('all'); pxFromKite((d.missRows||[]).map(r=>[r.id, r.name])).finally(()=>psSoon()); }
});

/* ================================================================
   P&L CALENDAR (Performance page): realised profit or loss on each day shares were sold,
   first-in first-out, with bonuses, splits and demergers applied (same lots as the capital-gains report).
   Views: month, quarter, financial year, custom range. Filters: segment (equity / MTF), account, symbol.
   ================================================================ */
const PC = {view:'fy', seg:'all', pid:'all', sym:'', fy:0, m:'', q:'', from:'', to:''};
try{ const s = JSON.parse(localStorage.getItem('rdv-pc')||'null'); if(s) Object.assign(PC, s); }catch(e){}
const pcKeep = () => { try{ localStorage.setItem('rdv-pc', JSON.stringify(PC)); }catch(e){} };
const PC_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const pcIso = (y,m,d) => `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
const pcLast = (y,m) => new Date(y, m+1, 0).getDate();
const pcFyName = y => `FY ${y}-${String((y+1)%100).padStart(2,'0')}`;
function pcDays(){
  const days = new Map(), byStock = new Map(); let first = null;
  TRADES.forEach((evs, k)=>{
    const i = k.indexOf('|'), pid = k.slice(0,i), name = k.slice(i+1);
    if(!P(pid) || (PC.pid!=='all' && pid!==PC.pid)) return;
    if(PC.sym && !name.toLowerCase().includes(PC.sym.toLowerCase())) return;
    if(!evs.length || PC.seg==='fno') return;
    const isMf = evs.some(e=>e.asset==='mf') || (typeof FUNDS!=='undefined' && FUNDS[name] && evs.every(e=>!e.asset || e.asset==='mf'));
    if(!isMf && !evs.every(e=>!e.asset || e.asset==='stocks')) return;
    if(isMf ? !['all','mf'].includes(PC.seg) : PC.seg==='mf') return;
    const h = {lots:[], f:1};
    evs.slice().sort(evOrder).forEach(e=>{
      const before = h.realized || 0; lotStep(h, e, false);
      if(e.type!=='sell' || !e.date) return;
      const pl = (h.realized || 0) - before, mtf = !!e.mtf;
      if(!isMf){ if(PC.seg==='mtf' && !mtf) return; if(PC.seg==='eq' && mtf) return; }
      if(!first || e.date < first) first = e.date;
      const d = days.get(e.date) || {pl:0, n:0, names:new Map()}; d.pl += pl; d.n++; d.names.set(name, (d.names.get(name)||0) + pl); days.set(e.date, d);
      const s = byStock.get(name) || new Map(); s.set(e.date, (s.get(e.date)||0) + pl); byStock.set(name, s);
    });
  });
  /* F&O: profit or loss booked on the day a contract is squared off (first in, first out), or on expiry when it ran
     to settlement (valued at the underlying's price, as on the F&O page) */
  if(PC.seg==='all' || PC.seg==='fno'){
    const add = (date, name, pl) => { if(!date) return; if(!first || date < first) first = date;
      const d = days.get(date) || {pl:0, n:0, names:new Map()}; d.pl += pl; d.n++; d.names.set(name, (d.names.get(name)||0) + pl); days.set(date, d);
      const s = byStock.get(name) || new Map(); s.set(date, (s.get(date)||0) + pl); byStock.set(name, s); };
    const G = new Map();
    fnoTrades().forEach(t=>{ if(!P(t.pid) || (PC.pid!=='all' && t.pid!==PC.pid)) return; const k = t.pid+'|'+t.cid; (G.get(k) || G.set(k, []).get(k)).push(t); });
    G.forEach(list=>{
      const c = list[0], name = c.kind==='FUT' ? `${c.under} FUT` : `${c.under} ${c.strike} ${c.opt}`;
      if(PC.sym && !name.toLowerCase().includes(PC.sym.toLowerCase())) return;
      const lots = [];
      list.forEach(t=>{ let rem = t.side==='buy' ? +t.qty : -t.qty, booked = 0, hit = false; const px = +t.price || +t.wap;
        while(Math.abs(rem) > 1e-9 && lots.length && Math.sign(lots[0].q) !== Math.sign(rem)){
          const L = lots[0], m = Math.min(Math.abs(rem), Math.abs(L.q)); hit = true;
          booked += L.q > 0 ? (px - L.px)*m : (L.px - px)*m;
          L.q -= Math.sign(L.q)*m; rem -= Math.sign(rem)*m; if(Math.abs(L.q) < 1e-9) lots.shift(); }
        if(Math.abs(rem) > 1e-9) lots.push({q:rem, px});
        if(hit) add(t.date, name, booked); });
      if(lots.length && todayIso() > c.expiry){ const spot = fnoSpot(c.under);
        const settle = c.kind==='FUT' ? spot : spot==null ? null : Math.max(0, c.opt==='CE' ? spot - c.strike : c.strike - spot);
        if(settle!=null) add(c.expiry, name, lots.reduce((a,L)=>a + (L.q > 0 ? (settle - L.px)*Math.abs(L.q) : (L.px - settle)*Math.abs(L.q)), 0)); }
    });
  }
  return {days, byStock, first};
}
function pcScale(days, a, b){
  const v = [...days].filter(([d])=>d>=a && d<=b).map(([,x])=>Math.abs(x.pl)).sort((x,y)=>x-y);
  return v.length ? (v[Math.floor(v.length*0.85)] || v[v.length-1] || 1) : 1;
}
const pcLv = (pl, sc) => Math.min(4, Math.floor(Math.abs(pl)/sc*4));
function pcCol(pl, sc){ if(!pl) return ''; return `background:color-mix(in srgb,var(${pl>0?'--gain':'--loss'}) ${[28,45,62,80,100][pcLv(pl, sc)]}%,var(--surface))`; }
function pcStats(days, a, b){
  const s = {net:0, pd:0, ld:0, pp:0, ll:0, best:null, worst:null, n:0};
  days.forEach((x, d)=>{ if(d<a || d>b) return; s.n++; s.net += x.pl;
    if(x.pl > 0.5){ s.pd++; s.pp += x.pl; } else if(x.pl < -0.5){ s.ld++; s.ll += x.pl; }
    if(!s.best || x.pl > s.best[1]) s.best = [d, x.pl]; if(!s.worst || x.pl < s.worst[1]) s.worst = [d, x.pl]; });
  return s;
}
const pcCls = v => v > 0.5 ? 'pc-up' : v < -0.5 ? 'pc-dn' : '';
const pcSg = v => (v>0.5?'+':v<-0.5?MINUS:'') + compact(Math.abs(v));
const pcShort = v => { const a = Math.abs(v), s = v>0.5?'+':v<-0.5?MINUS:''; return s + (a>=1e7 ? (a/1e7).toFixed(1)+'Cr' : a>=1e5 ? (a/1e5).toFixed(1)+'L' : a>=1e3 ? Math.round(a/1e3)+'K' : Math.round(a)); };
function pcMonthGrid(y, m, days, sc){
  const lead = (new Date(y, m, 1).getDay()+6)%7, n = pcLast(y, m), cells = [];
  for(let i=0;i<lead;i++) cells.push('<i class="pc-c pc-e"></i>');
  for(let d=1; d<=n; d++){ const iso = pcIso(y,m,d), x = days.get(iso), wd = (lead+d-1)%7;
    cells.push(`<i class="pc-c${wd>4?' wk':''}${x?' on':''}" ${x?`data-pcd="${iso}" tabindex="0" role="button" aria-label="${fmtDate(iso)}: ${pcSg(x.pl)}"`:''} style="${x?pcCol(x.pl, sc):''}"></i>`); }
  return `<div class="pc-m"><div class="pc-grid">${cells.join('')}</div><button type="button" class="pc-ml" data-pcm="${pcIso(y,m,1).slice(0,7)}" title="Open ${PC_MON[m]} ${y}">${PC_MON[m].toUpperCase()}${m===0||m===3?` ’${String(y).slice(2)}`:''}</button></div>`;
}
function pcCalendar(y, m, days, sc, small){
  const lead = (new Date(y, m, 1).getDay()+6)%7, n = pcLast(y, m), out = [];
  (small ? ['M','T','W','T','F','S','S'] : ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']).forEach(h=>out.push(`<div class="dh">${h}</div>`));
  for(let i=0;i<lead;i++) out.push('<div class="d pc-e"></div>');
  for(let d=1; d<=n; d++){ const iso = pcIso(y,m,d), x = days.get(iso);
    out.push(`<div class="d${x && pcLv(x.pl, sc) >= 3 ? ' dk' : ''}${x?' on':''}" ${x?`data-pcd="${iso}" tabindex="0" role="button"`:''} style="${x?pcCol(x.pl, sc):''}"><span class="n">${d}</span>${x ? `${small ? `<span class="v">${pcShort(x.pl)}</span>` : `<span class="v vl ${pcCls(x.pl)}">${pcSg(x.pl)}</span><span class="v vs ${pcCls(x.pl)}">${pcShort(x.pl)}</span>`}${small?'':`<span class="t">${x.n} sale${x.n===1?'':'s'}</span>`}` : ''}</div>`); }
  return `<div class="pc-cal">${out.join('')}</div>`;
}
function pcHeat(months, days, sc){
  return `<div class="pc-heat"><div class="pc-wrap"><div class="pc-days"><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span><span>Sun</span></div><div class="pc-months">${months.map(([y,m])=>pcMonthGrid(y, m, days, sc)).join('')}</div></div></div>
    <div class="pc-leg">Loss <i style="${pcCol(-sc,sc)}"></i><i style="${pcCol(-sc*.5,sc)}"></i><i style="${pcCol(-sc*.1,sc)}"></i><i style="background:var(--sunken)"></i><i style="${pcCol(sc*.1,sc)}"></i><i style="${pcCol(sc*.5,sc)}"></i><i style="${pcCol(sc,sc)}"></i> Profit</div>`;
}
function pcMonthTable(months, days, label){
  const rows = months.map(([y,m])=>({l:`${PC_MON[m]} ${y}`, k:pcIso(y,m,1).slice(0,7), s:pcStats(days, pcIso(y,m,1), pcIso(y,m,pcLast(y,m)))}));
  const all = pcStats(days, pcIso(months[0][0], months[0][1], 1), pcIso(months[months.length-1][0], months[months.length-1][1], pcLast(months[months.length-1][0], months[months.length-1][1])));
  const mx = Math.max(1, ...rows.map(r=>Math.abs(r.s.net)));
  return `<div class="pc-tbl"><table data-nosort><thead><tr><th>Month</th><th>Trading days</th><th>Profit days</th><th>Loss days</th><th>Profit</th><th>Loss</th><th>Net realised P&amp;L</th></tr></thead><tbody>${rows.map(r=>`<tr><td><button type="button" class="pc-lnk" data-pcm="${r.k}">${r.l}</button></td><td>${r.s.n||DASH}</td><td>${r.s.pd||DASH}</td><td>${r.s.ld||DASH}</td><td class="pc-up">${r.s.pp?compact(r.s.pp):DASH}</td><td class="pc-dn">${r.s.ll?MINUS+compact(-r.s.ll):DASH}</td><td class="${pcCls(r.s.net)}">${r.s.n?pcSg(r.s.net):DASH}<span class="pc-bar" style="width:${Math.round(Math.abs(r.s.net)/mx*80)}px;background:${r.s.net>=0?'var(--gain)':'var(--loss)'}"></span></td></tr>`).join('')}</tbody>
    <tfoot><tr><td>${esc(label)}</td><td>${all.n}</td><td>${all.pd}</td><td>${all.ld}</td><td class="pc-up">${compact(all.pp)}</td><td class="pc-dn">${all.ll?MINUS+compact(-all.ll):DASH}</td><td class="${pcCls(all.net)}">${pcSg(all.net)}</td></tr></tfoot></table></div>`;
}
function pcMonthsBetween(a, b){ const out = []; let y = +a.slice(0,4), m = +a.slice(5,7)-1; const ye = +b.slice(0,4), me = +b.slice(5,7)-1;
  while((y < ye || (y===ye && m <= me)) && out.length < 120){ out.push([y,m]); m++; if(m>11){ m=0; y++; } } return out; }
function renderPnlCal(){
  const {days, byStock, first} = pcDays(), t = todayIso(), f0 = first || t;
  const fys = []; for(let y = fyStart(t); y >= fyStart(f0); y--) fys.push(y);
  const months = []; for(let y = +t.slice(0,4), m = +t.slice(5,7)-1; pcIso(y,m,1).slice(0,7) >= f0.slice(0,7); m--){ if(m < 0){ m = 11; y--; } if(pcIso(y,m,1).slice(0,7) < f0.slice(0,7)) break; months.push(pcIso(y,m,1).slice(0,7)); }
  const qs = []; fys.forEach(y=>[4,3,2,1].forEach(q=>{ const s0 = 3 + (q-1)*3, qa = pcIso(y + (s0>=12?1:0), s0%12, 1), e0 = s0+2, yb = y + (e0>=12?1:0), qb = pcIso(yb, e0%12, pcLast(yb, e0%12)); if(qa <= t && qb >= f0) qs.push(`${y}:${q}`); }));
  if(!PC.fy || !fys.includes(+PC.fy)) PC.fy = fys[0];
  if(!PC.m || !months.includes(PC.m)) PC.m = months[0];
  if(!PC.q || !qs.includes(PC.q)) PC.q = qs[0] || `${fyStart(t)}:1`;
  if(!PC.from) PC.from = `${fyStart(t)}-04-01`; if(!PC.to) PC.to = t;
  let a, b, title, body = '', table = '';
  if(PC.view==='m'){
    const [yy, mm] = PC.m.split('-').map(Number); title = `${PC_MON[mm-1]} ${yy}`;
    a = pcIso(yy, mm-1, 1); b = pcIso(yy, mm-1, pcLast(yy, mm-1));
    body = pcCalendar(yy, mm-1, days, pcScale(days, a, b), false);
    const st = [...byStock].map(([n, m])=>{ let pl = 0, c = 0; m.forEach((v, d)=>{ if(d>=a && d<=b){ pl += v; c++; } }); return {n, pl, c}; }).filter(x=>x.c).sort((x,y)=>y.pl-x.pl);
    table = st.length ? `<div class="pc-tbl"><table data-nosort><thead><tr><th>${PC.seg==='fno' ? 'Contract' : PC.seg==='mf' ? 'Fund' : 'Holding'}</th><th>Days sold</th><th>Realised P&amp;L</th></tr></thead><tbody>${st.map(x=>`<tr><td>${esc(x.n)}</td><td>${x.c}</td><td class="${pcCls(x.pl)}">${pcSg(x.pl)}</td></tr>`).join('')}</tbody></table></div>` : '';
  } else if(PC.view==='q'){
    const [fy, q] = PC.q.split(':').map(Number), m0 = 3 + (q-1)*3; title = `Q${q} · ${pcFyName(fy)}`;
    const ms = [0,1,2].map(i=>[fy + (m0+i>=12?1:0), (m0+i)%12]);
    a = pcIso(ms[0][0], ms[0][1], 1); b = pcIso(ms[2][0], ms[2][1], pcLast(ms[2][0], ms[2][1]));
    const sc = pcScale(days, a, b);
    body = `<div class="pc-q">${ms.map(([yy,mm])=>{ const s = pcStats(days, pcIso(yy,mm,1), pcIso(yy,mm,pcLast(yy,mm)));
      return `<div class="pc-qm"><h4><button type="button" class="pc-lnk" data-pcm="${pcIso(yy,mm,1).slice(0,7)}">${PC_MON[mm]} ${yy}</button><span class="${pcCls(s.net)}">${s.n?pcSg(s.net):DASH}</span></h4>${pcCalendar(yy, mm, days, sc, true)}</div>`; }).join('')}</div>`;
    const qrows = [1,2,3,4].map(k=>{ const s0 = 3+(k-1)*3, ya = fy+(s0>=12?1:0), e0 = (s0+2)%12, yb = fy+(s0+2>=12?1:0);
      return {k, l:`Q${k} (${PC_MON[s0%12]}–${PC_MON[e0]})`, s:pcStats(days, pcIso(ya, s0%12, 1), pcIso(yb, e0, pcLast(yb, e0)))}; });
    table = `<div class="pc-tbl"><table data-nosort><thead><tr><th>Quarter · ${pcFyName(fy)}</th><th>Trading days</th><th>Profit days</th><th>Loss days</th><th>Win rate</th><th>Best day</th><th>Worst day</th><th>Net realised P&amp;L</th></tr></thead><tbody>${qrows.map(r=>`<tr${r.k===q?' class="pc-sel"':''}><td><button type="button" class="pc-lnk" data-pcq="${fy}:${r.k}">${r.l}</button></td><td>${r.s.n||DASH}</td><td>${r.s.pd||DASH}</td><td>${r.s.ld||DASH}</td><td>${r.s.n?Math.round(r.s.pd/r.s.n*100)+'%':DASH}</td><td class="pc-up">${r.s.best&&r.s.best[1]>0.5?compact(r.s.best[1]):DASH}</td><td class="pc-dn">${r.s.worst&&r.s.worst[1]<-0.5?MINUS+compact(-r.s.worst[1]):DASH}</td><td class="${pcCls(r.s.net)}">${r.s.n?pcSg(r.s.net):DASH}</td></tr>`).join('')}</tbody></table></div>`;
  } else {
    let ms;
    if(PC.view==='custom'){ a = PC.from <= PC.to ? PC.from : PC.to; b = PC.from <= PC.to ? PC.to : PC.from; ms = pcMonthsBetween(a, b); title = `${fmtDate(a)} – ${fmtDate(b)}`; if(ms.length >= 120) b = pcIso(ms[119][0], ms[119][1], pcLast(ms[119][0], ms[119][1])); }
    else { const fy = +PC.fy; a = `${fy}-04-01`; b = `${fy+1}-03-31`; title = pcFyName(fy) + (fy===fyStart(t) ? ' (so far)' : ''); ms = pcMonthsBetween(a, b); }
    body = pcHeat(ms, days, pcScale(days, a, b));
    table = pcMonthTable(ms, days, title);
  }
  const s = pcStats(days, a, b), shownTo = b < t ? b : t;
  const opt = (v, l, cur) => `<option value="${esc(String(v))}" ${String(v)===String(cur)?'selected':''}>${esc(l)}</option>`;
  const pick = PC.view==='m' ? `<label class="pc-f">Month<select id="pc-m">${months.map(m=>opt(m, `${PC_MON[+m.slice(5)-1]} ${m.slice(0,4)}`, PC.m)).join('')}</select></label>`
    : PC.view==='q' ? `<label class="pc-f">Quarter<select id="pc-q">${qs.map(x=>{ const [y,q] = x.split(':'); return opt(x, `Q${q} · ${pcFyName(+y)}`, PC.q); }).join('')}</select></label>`
    : PC.view==='fy' ? `<label class="pc-f">Year<select id="pc-fy">${fys.map(y=>opt(y, pcFyName(y) + (y===fyStart(t)?' (so far)':''), PC.fy)).join('')}</select></label>`
    : `<label class="pc-f">From<input type="date" id="pc-from" value="${esc(PC.from)}" max="${t}"></label><label class="pc-f">To<input type="date" id="pc-to" value="${esc(PC.to)}" max="${t}"></label>`;
  return `<section class="panel pc" id="pnl-cal">
    <div class="pc-head"><div><h3>P&amp;L calendar</h3><p>Realised profit or loss on each day shares or fund units were sold, or an F&amp;O position was closed (first in, first out). Darker means bigger.</p></div></div>
    <div class="pc-ctl">
      <label class="pc-f">Segment<select id="pc-seg">${opt('all','All segments',PC.seg)}${opt('eq','Equity (delivery)',PC.seg)}${opt('mtf','MTF',PC.seg)}${opt('fno','F&O',PC.seg)}${opt('mf','Mutual funds',PC.seg)}</select></label>
      <label class="pc-f">Account<select id="pc-pid">${opt('all','All portfolios',PC.pid)}${PORTFOLIOS.map(p=>opt(p.id, p.name, PC.pid)).join('')}</select></label>
      <label class="pc-f">Symbol<input id="pc-sym" placeholder="e.g. Infosys, NIFTY" value="${esc(PC.sym)}" list="pc-syms" autocomplete="off"><datalist id="pc-syms">${[...byStock.keys()].sort().slice(0,400).map(n=>`<option value="${esc(n)}">`).join('')}</datalist></label>
      <div class="pc-f">View<div class="pc-seg" role="group" aria-label="Calendar view">${[['m','Month'],['q','Quarter'],['fy','Financial year'],['custom','Custom']].map(([k,l])=>`<button type="button" data-pcv="${k}" aria-pressed="${PC.view===k}">${l}</button>`).join('')}</div></div>
      ${pick}
      <button class="pc-go" type="button" id="pc-go" aria-label="Show">→</button>
      ${PC.sym || PC.pid!=='all' || PC.seg!=='all' ? '<button type="button" class="pc-lnk pc-clear" id="pc-clear">Clear filters</button>' : ''}
    </div>
    <div class="pc-kpis">
      <div class="pc-k"><span>Realised P&amp;L</span><b class="${pcCls(s.net)}">${s.n ? pcSg(s.net) : DASH}</b><small>${esc(title)}</small></div>
      <div class="pc-k"><span>Profit days</span><b class="pc-up">${s.pd}</b><small>${compact(s.pp)} made</small></div>
      <div class="pc-k"><span>Loss days</span><b class="pc-dn">${s.ld}</b><small>${compact(-s.ll)} lost</small></div>
      <div class="pc-k"><span>Win rate</span><b>${s.n?Math.round(s.pd/s.n*100)+'%':DASH}</b><small>${s.n} trading day${s.n===1?'':'s'}</small></div>
      <div class="pc-k"><span>Best day</span><b class="pc-up">${s.best&&s.best[1]>0.5?'+'+compact(s.best[1]):DASH}</b><small>${s.best&&s.best[1]>0.5?fmtDate(s.best[0]):''}</small></div>
      <div class="pc-k"><span>Worst day</span><b class="pc-dn">${s.worst&&s.worst[1]<-0.5?MINUS+compact(-s.worst[1]):DASH}</b><small>${s.worst&&s.worst[1]<-0.5?fmtDate(s.worst[0]):''}</small></div>
    </div>
    <div class="pc-range">${fmtDate(a)} to ${fmtDate(shownTo)}${s.n ? '' : ' · no shares sold in this period'}</div>
    ${body}
    ${table}
  </section>`;
}
/* tooltip for a day */
let pcTipEl = null;
function pcTipHide(){ if(pcTipEl){ pcTipEl.remove(); pcTipEl = null; } }
function pcTipShow(cell){
  pcTipHide();
  const sec = cell.closest('.pc'); if(!sec) return;
  const {days} = pcDays(), x = days.get(cell.dataset.pcd); if(!x) return;
  const top = [...x.names].sort((p,q)=>Math.abs(q[1])-Math.abs(p[1])), more = top.length - 4;
  const tip = document.createElement('div'); tip.className = 'pc-tip'; tip.setAttribute('role', 'status');
  tip.innerHTML = `${fmtDate(cell.dataset.pcd)} · ${x.n} sale${x.n===1?'':'s'}<br>Realised <b>${pcSg(x.pl)}</b>${top.slice(0,4).map(([n,v])=>`<br><span class="pc-tn">${esc(n)}</span> <b>${pcSg(v)}</b>`).join('')}${more > 0 ? `<br><span class="pc-tn">+${more} more</span>` : ''}`;
  sec.appendChild(tip);
  const r = cell.getBoundingClientRect(), sr = sec.getBoundingClientRect();
  let left = r.left - sr.left + r.width + 8; if(left + tip.offsetWidth > sr.width - 8) left = Math.max(8, r.left - sr.left - tip.offsetWidth - 8);
  tip.style.left = left + 'px'; tip.style.top = Math.max(8, r.top - sr.top - 8) + 'px';
  pcTipEl = tip;
}
let pcBusy = false;
function pcRerender(){ if(pcBusy) return; pcTipHide(); const el = document.getElementById('pnl-cal'); if(!el || !el.isConnected) return; pcBusy = true; try{ const y = window.scrollY, h = renderPnlCal(); el.outerHTML = h; window.scrollTo(0, y); } finally { pcBusy = false; } }
document.addEventListener('mouseover', e=>{ const c = e.target.closest && e.target.closest('#pnl-cal [data-pcd]'); if(c) pcTipShow(c); else if(pcTipEl && !(e.target.closest && e.target.closest('.pc-tip'))) pcTipHide(); });
document.addEventListener('focusin', e=>{ const c = e.target.closest && e.target.closest('#pnl-cal [data-pcd]'); if(c) pcTipShow(c); });
document.addEventListener('click', e=>{
  if(!e.target.closest) return;
  const c = e.target.closest('#pnl-cal [data-pcd]'); if(c){ pcTipShow(c); return; }
  const v = e.target.closest('[data-pcv]'); if(v){ PC.view = v.dataset.pcv; pcKeep(); pcRerender(); return; }
  const m = e.target.closest('#pnl-cal [data-pcm]'); if(m){ PC.view = 'm'; PC.m = m.dataset.pcm; pcKeep(); pcRerender(); document.getElementById('pnl-cal')?.scrollIntoView({block:'start'}); return; }
  const q = e.target.closest('#pnl-cal [data-pcq]'); if(q){ PC.view = 'q'; PC.q = q.dataset.pcq; pcKeep(); pcRerender(); return; }
  if(e.target.closest('#pc-go')){ const s = document.getElementById('pc-sym'); if(s) PC.sym = s.value.trim(); pcKeep(); pcRerender(); return; }
  if(e.target.closest('#pc-clear')){ PC.sym = ''; PC.pid = 'all'; PC.seg = 'all'; pcKeep(); pcRerender(); return; }
  if(pcTipEl && !e.target.closest('.pc-tip')) pcTipHide();
});
document.addEventListener('change', e=>{
  const id = e.target.id; if(!id || !id.startsWith('pc-')) return;
  const k = {'pc-seg':'seg', 'pc-pid':'pid', 'pc-m':'m', 'pc-q':'q', 'pc-fy':'fy', 'pc-from':'from', 'pc-to':'to', 'pc-sym':'sym'}[id]; if(!k) return;
  const v = k==='fy' ? +e.target.value : k==='sym' ? e.target.value.trim() : e.target.value; if(PC[k]===v) return;
  PC[k] = v; pcKeep(); pcRerender();
});
document.addEventListener('keydown', e=>{
  if(e.key==='Enter' && e.target.id==='pc-sym'){ e.preventDefault(); PC.sym = e.target.value.trim(); pcKeep(); pcRerender(); setTimeout(()=>document.getElementById('pc-sym')?.focus(), 0); }
  if(e.key==='Escape') pcTipHide();
});


/* ================================================================
   XIRR ON HOVER: rest the pointer on a Current value for 2 seconds (or focus it) to see that holding's XIRR:
   every buy as money in, every sale and dividend as money out, and today's value at the end. A holding with
   no trade history counts its investment on its start date. The total row gives the XIRR of the whole table.
   ================================================================ */
let xTimer = null, xTip = null, xFor = null;
function xFlows(type, key, owners, first){
  const flows = [], ok = d => typeof d==='string' && /^\d{4}-\d{2}-\d{2}$/.test(d), today = todayIso();
  rawOf(type, key).filter(x=>!owners || owners.includes(x.pid)).forEach(x=>{
    const evs = TRADES.get(x.pid+'|'+x.key);
    if(evs && evs.length && (type==='stocks' || type==='mf' || evs.some(e=>e.type==='sell' || e.type==='div'))){
      evs.forEach(e=>{ if(!ok(e.date)) return; const amt = +e.amount || (+e.qty||0)*(+e.wap || +e.price || 0); if(!(amt > 0)) return;
        if(e.type==='buy' && !e.dm && !e.mg && !e.xin) flows.push({d:e.date, a:-amt});
        else if(e.type==='sell' || e.type==='div') flows.push({d:e.date, a:amt}); });
    } else if(!x.closed && x.invested > 0){
      const d = [x.date, x.start, x.lots && x.lots[0] && x.lots[0].d].find(ok) || first || firstInvestDate(x.pid);
      if(ok(d)) flows.push({d, a:-x.invested});
    }
    if(!x.closed && x.cur > 0) flows.push({d:today, a:x.cur});
  });
  return flows;
}
function xCalc(el){
  let flows = [];
  if(el.dataset.xk==='*') XROWS.forEach(r=>{ flows = flows.concat(xFlows(r.type, r.key, r.owners || [r.pid])); });
  else { const i = el.dataset.xk.indexOf('|'); flows = xFlows(el.dataset.xk.slice(0,i), el.dataset.xk.slice(i+1), (el.dataset.xo||'').split(',').filter(Boolean)); }
  flows.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  const x = flows.length ? psXirr(flows) : null, first = flows.length ? flows[0].d : null;
  return {x, first, n:flows.length};
}
function xHide(){ clearTimeout(xTimer); xTimer = null; xFor = null; if(xTip){ xTip.remove(); xTip = null; } }
function xShow(el){
  if(!el.isConnected) return;
  const {x, first} = xCalc(el), tip = document.createElement('div');
  tip.className = 'xirr-tip'; tip.setAttribute('role', 'tooltip');
  const yrs = first ? (parseDay(todayIso()) - parseDay(first))/(365.25*864e5) : 0;
  tip.innerHTML = x==null ? `<b>XIRR</b> not available<br><small>${first ? 'Not enough money in and out to work it out.' : 'No dated investment found.'}</small>`
    : `<span>XIRR</span> <b class="${x >= 0 ? 'up' : 'down'}">${pct(x)}</b> <small>a year</small><br><small>Since ${fmtDate(first)}${yrs < 1 ? ' · held under a year' : ''}</small>`;
  document.body.appendChild(tip);
  const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  let left = r.left + r.width/2 - w/2; left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
  let top = r.top - h - 8; if(top < 8) top = r.bottom + 8;
  tip.style.left = left + 'px'; tip.style.top = top + 'px';
  xTip = tip;
}
function xArm(el){ if(xFor===el) return; xHide(); xFor = el; xTimer = setTimeout(()=>xShow(el), 2000); }
document.addEventListener('mouseover', e=>{ const el = e.target.closest && e.target.closest('.xh[data-xk]'); if(el) xArm(el); else if(xFor) xHide(); });
document.addEventListener('focusin', e=>{ const el = e.target.closest && e.target.closest('.xh[data-xk]'); if(el) xArm(el); });
document.addEventListener('focusout', e=>{ if(e.target.closest && e.target.closest('.xh[data-xk]')) xHide(); });
window.addEventListener('scroll', ()=>{ if(xTip || xTimer) xHide(); }, {passive:true});
document.addEventListener('keydown', e=>{ if(e.key==='Escape') xHide(); });


/* ================================================================
   PROFILE MENU (top right): who is signed in (through Claude) and what they can do, Support, Dark mode,
   Versions, Tools & backup, Help, and how to log out. The old Support / Dark / Versions buttons stay in the
   page but are hidden on wide screens; the menu presses them.
   ================================================================ */
let PF_INNER = false;   // the menu is pressing one of the hidden buttons itself
function pfSync(){
  const dark = document.documentElement.getAttribute('data-theme')==='dark';
  const t = document.getElementById('pf-theme'), sub = document.getElementById('pf-theme-sub');
  if(t) t.setAttribute('aria-checked', String(dark)); if(sub) sub.textContent = dark ? 'Light mode' : 'Dark mode';
  const v = document.getElementById('pf-versions'), vb = document.getElementById('vh-btn'); if(v) v.hidden = !vb || vb.hidden;
  /* on this site: who is logged in, and the Server (data, live prices, backup) and Account panels of the page around the tracker */
  const sh = window.ATC_SHELL || null, a = sh && sh.account, $ = id => document.getElementById(id);
  const show = (id, on) => { const x = $(id); if(x) x.hidden = !on; };
  show('pf-server', !!(sh && sh.data)); show('pf-admin', !!(a && a.isAdmin)); show('pf-account', !!a); show('pf-logout', !!a); show('pf-sep-out', !!a);
  show('pf-sep-acc', !!(sh && (sh.data || a))); show('pf-k', !!a); show('pf-email', !!(a && a.email));
  if(sh && $('pf-server-l')) $('pf-server-l').textContent = sh.mode==='api' ? 'Server' : 'Data (this browser)';
  if(a){
    $('pf-name').textContent = a.name || a.email || '';
    $('pf-role').textContent = [a.viewing ? 'Viewing ' + a.viewing + ' (view only)' : 'Owner', a.isAdmin ? 'Admin' : ''].filter(Boolean).join(' · ');
    $('pf-email').textContent = a.email || '';
    $('pf-init').textContent = String(a.name || a.email || 'A').trim().charAt(0).toUpperCase() || 'A';
  }
}
let PF_FROM = 'pf-btn';
function pfMenu(open, from){
  if(from) PF_FROM = from;
  const m = document.getElementById('pf-menu'), b = document.getElementById(PF_FROM); if(!m || !b) return;
  if(open){
    pfSync(); m.hidden = false;
    const r = b.getBoundingClientRect(), w = m.offsetWidth;
    m.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + 'px'; m.style.top = (r.bottom + 6) + 'px';
    b.setAttribute('aria-expanded', 'true'); (m.querySelector('.tn-mi:not([hidden])')).focus();
  } else { m.hidden = true; b.setAttribute('aria-expanded', 'false'); }
}
document.addEventListener('click', e=>{
  if(!e.target.closest) return;
  const pb = e.target.closest('#pf-btn, #pf-logo'); if(pb){ pfMenu(document.getElementById('pf-menu').hidden, pb.id); return; }
  const it = e.target.closest('#pf-menu [data-pf]');
  if(it){
    const k = it.dataset.pf;
    if(k==='theme'){ PF_INNER = true; try{ document.getElementById('theme-btn')?.click(); } finally { PF_INNER = false; } pfSync(); return; }   // menu stays open
    pfMenu(false);
    if(k==='support') document.getElementById('sup-btn')?.click();
    else if(k==='versions') document.getElementById('vh-btn')?.click();
    else if(k==='ai' || k==='ca') document.getElementById(k==='ai' ? 'ai-btn' : 'caup-btn')?.click();
    else if(k==='tools' || k==='help') setView(k);
    else if(k==='server' || k==='account' || k==='admin' || k==='logout') window.dispatchEvent(new CustomEvent('atc-pf', {detail:k}));
    return;
  }
  const m = document.getElementById('pf-menu'); if(m && !m.hidden && !PF_INNER && !e.target.closest('#pf-menu')) pfMenu(false);
});
document.addEventListener('keydown', e=>{
  const m = document.getElementById('pf-menu'); if(!m || m.hidden) return;
  if(e.key==='Escape'){ pfMenu(false); document.getElementById(PF_FROM)?.focus(); return; }
  if(e.key==='ArrowDown' || e.key==='ArrowUp'){ e.preventDefault(); const its = [...m.querySelectorAll('.tn-mi:not([hidden])')], i = its.indexOf(document.activeElement);
    its[(i + (e.key==='ArrowDown' ? 1 : -1) + its.length) % its.length].focus(); }
});
window.addEventListener('resize', ()=>pfMenu(false));
(async()=>{
  try{ const u = await window.claude.use('user'); const role = document.getElementById('pf-role'); if(!role) return;
    if(!u){ role.textContent = 'Not signed in'; return; }
    const own = u.isOwner(), edit = await u.canEdit();
    role.textContent = own ? 'Owner' : edit ? 'Editor' : 'Viewer';
    document.querySelectorAll('.pf-av').forEach(a=>{ a.dataset.role = own ? 'owner' : edit ? 'editor' : 'viewer'; });
  }catch(e){}
})();

function renderMisc(){
  if(view==='import'){ if(importFresh){ importFresh = false; renderImport(); } else updateImportList(); return; }
  if(view==='tools'){ renderTools(); return; }
  if(view==='daytrades'){ renderDayTrades(); return; }
  if(view==='dayreport'){ renderDayReport(); return; }
  if(view==='performance'){ renderPerfSnap(); return; }
  if(view==='slbm'){ renderSlbm(); return; }
  if(view==='reports'){ renderReports(); return; }
  if(view==='audit'){ renderAudit(); return; }
  const el = document.getElementById('misc');
  if(view==='help'){
    el.innerHTML = `
      <div><h2>Help</h2><p class="lead">What each number on this site means and how it is calculated.</p></div>
      <div class="panel">
        <dl class="gloss">
          <dt>Total investment</dt><dd>Money you put in: quantity × average buy price for stocks and funds, amount paid for PE, amount called for AIFs, contributions for PPF / EPF, and principal for FDs.</dd>
          <dt>Current value</dt><dd>What it is worth now: latest price for stocks, latest NAV for mutual funds, latest valuation for PE and AIFs, account balance for PPF / EPF, and principal plus accrued interest for FDs.</dd>
          <dt>Day's gain / loss</dt><dd>Change since the previous close. Only stocks and mutual funds have a daily price, so only they count here.</dd>
          <dt>Total gain / loss</dt><dd>Current value − total investment, with the % return on the amount invested. For PPF / EPF and FDs this is the interest earned.</dd>
          <dt>Avg. buy price / Avg. NAV</dt><dd>Average price paid per share or unit. The combined average is total investment ÷ total quantity, so bigger purchases count for more.</dd>
          <dt>NAV</dt><dd>Net Asset Value: the price of one mutual fund unit, published once a day after market close.</dd>
          <dt>Private equity</dt><dd>Unlisted company shares or PE fund holdings. They are shown at the value recorded in MProfit, which is the cost unless it has been revalued, so they have no daily gain or loss.</dd>
          <dt>AIF</dt><dd>Alternative Investment Funds. Amount invested is the money paid into the fund; current value is its latest NAV statement value as recorded in MProfit.</dd>
          <dt>PPF / EPF</dt><dd>Government-backed savings accounts. The balance and today's interest are as shown in MProfit. PPF matures 15 full financial years after the year it was opened.</dd>
          <dt>Fixed deposit</dt><dd>Value today = principal with interest compounded quarterly up to today. Maturity value is the amount due on the maturity date.</dd>
          <dt>Share of total</dt><dd>A portfolio's or asset type's current value as a % of the total.</dd>
          <dt>Daily candle</dt><dd>One candle per trading day showing the open, high, low and close of the portfolio's value. Green means it closed higher than it opened; red means lower.</dd>
          <dt>Data source</dt><dd>Holdings, prices and today's gain come from MProfit Portfolio Summary reports as on 4–5 Nov 2026 (each portfolio's own report time is used for its trades). Prices are the last close on ${fmtD(DATES[DATES.length-1])}. The reports have no price history, so the daily charts on Analytics are simulated from today's holdings.</dd>
        </dl>
      </div>`;
    return;
  }
  const m = MISC[view], ico = document.querySelector('#'+m.icon+' svg').outerHTML.replace(/width="16" height="16"/,'width="22" height="22"');
  el.innerHTML = `
    <div><h2>${m.title}<span class="tag-soon">Coming soon</span></h2><p class="lead">${m.lead}</p></div>
    ${m.items.map(([h,p])=>`<div class="panel soon"><div class="big-ico">${ico}</div><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}`;
}

/* ================================================================
   ADD PORTFOLIO: saved portfolios (db), MProfit upload, manual entry
   Built-in portfolios come from the page data above. Portfolios added
   here are saved in this page's database (collection "portfolios") and
   merged on top: a saved portfolio with the same id replaces the
   built-in one (a newer report), otherwise it is added.
   ================================================================ */
/* Database snapshots are read-only objects: copy them before the page changes anything inside. */
const thaw = v => v==null ? v : JSON.parse(JSON.stringify(v));
const BASE_STOCKS = JSON.parse(JSON.stringify(STOCKS));
const BASE_FUNDS = JSON.parse(JSON.stringify(FUNDS));
const BASE_ASOF = '2026-11-05T00:00';   // latest built-in report; each portfolio also carries its own asOf
let SAVED = [];                 // [{id, ...doc}]
let DB = null, dbState = 'loading', canSave = null, dbNote = '';
function resetCaches(){ [RAW, RAWZ, POS, SERIES, SERIES_ALL, HIST].forEach(o=>{ for(const k in o) delete o[k]; }); }
/* A portfolio's name is shown in many places, some of them written as HTML: keep it plain text (no < > "). */
const plainName = s => String(s ?? '').replace(/[<>"]/g, '').trim() || 'Portfolio';
function mergePortfolios(){
  for(const k in STOCKS) delete STOCKS[k];
  Object.assign(STOCKS, JSON.parse(JSON.stringify(BASE_STOCKS)));
  for(const k in FUNDS) delete FUNDS[k];
  Object.assign(FUNDS, JSON.parse(JSON.stringify(BASE_FUNDS)));
  const map = new Map(BASE_PORTFOLIOS.map(p=>[p.id, {...p, origin:'report', asOf:p.asOf||BASE_ASOF}]));
  SAVED.forEach(d=>{ const b = BASE_PORTFOLIOS.find(x=>x.id===d.id); d.stale = !!(b && String(d.asOf||'') <= String(b.asOf||BASE_ASOF)); });
  SAVED.filter(d=>!d.stale).sort((a,b)=>String(a.asOf||'').localeCompare(String(b.asOf||''))).forEach(d=>{
    const newer = String(d.asOf||'') > BASE_ASOF;
    (d.stocks||[]).forEach(([n,,,ltp,prev])=>{ if(!STOCKS[n] || newer) STOCKS[n] = {ltp, prev}; });
    (d.mf||[]).forEach(([n,,,nav,prev])=>{ if(!FUNDS[n] || newer) FUNDS[n] = {name:n, cat:'Equity mutual fund', nav, prev}; });
    map.set(d.id, {id:d.id, name:plainName(d.name), asOf:d.asOf||d.savedAt||null, source:plainName(d.reportName||d.name), origin: BASE_PORTFOLIOS.some(p=>p.id===d.id) ? 'updated' : 'added',
      stocks:(d.stocks||[]).map(([n,q,inv])=>[n,q,inv]), mf:(d.mf||[]).map(([n,u,inv,,,folio])=>[n,u,inv,folio||'']), pe:d.pe||[], retire:d.retire||[], aif:d.aif||[],
      cleared: !!d.cleared || (!d.asOf && !['stocks','mf','pe','retire','aif'].some(k=>(d[k]||[]).length)),   // no holdings report: every trade counts
      demo: !!d.demo});
  });
  orphanPortfolios().forEach(id=>{ if(!map.has(id)) map.set(id, {id, name:plainName(nameFromId(id)), source:plainName(reportNameFromId(id)), origin:'data', asOf:null, cleared:true, stocks:[], mf:[], pe:[], retire:[], aif:[]}); });
  ORPHANS = orphanPortfolios().join('|');
  const list = [...map.values()].sort((a,b)=>a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
  PORTFOLIOS.splice(0, PORTFOLIOS.length, ...list);
  overlayLive();
  applyColors(); resetCaches();
  SIDE_VIEWS.splice(0, SIDE_VIEWS.length, 'all', ...PORTFOLIOS.map(p=>p.id));
  VIEWS.splice(0, VIEWS.length, ...SIDE_VIEWS, ...TOP_VIEWS);
}

/* Portfolios that have trades (or an MProfit export) but no saved record */
let ORPHANS = '';
function orphanPortfolios(){
  const ids = new Set();
  try{ for(const k of TDOC.keys()) ids.add(k.slice(0, k.indexOf('|'))); for(const k of MPX.keys()) ids.add(k); }catch(e){}
  SAVED.forEach(d=>ids.delete(d.id));
  return [...ids].filter(Boolean).sort();
}
/* A portfolio's name from its id: "rajesh-kumar-emkay" → "Rajesh Kumar · Emkay" */
const nameFromId = id => id==='aif' ? 'AIF' : displayName(String(id).split('-').filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1)).join(' '));
const reportNameFromId = id => nameFromId(id).replace(' · Emkay',' Emkay').replace(/\bPvt Ltd$/,'Private Limited');
/* Once per account: the portfolios of the old built-in list that have data are saved as the account's own */
let adopted = false;
async function adoptOldPortfolios(){
  if(adopted || canSave!==true || !DB) return; adopted = true;
  try{
    const ids = new Set();
    (await DB.collection('trades').get()).docs.forEach(d=>{ const v = d.data(); if(v && v.pid) ids.add(v.pid); });
    (await DB.collection('mptx').get()).docs.forEach(d=>ids.add(d.id));
    const now = new Date().toISOString();
    for(const id of ids){ if(!id || SAVED.some(x=>x.id===id)) continue;
      const name = nameFromId(id);
      await DB.collection('portfolios').doc(id).set({name, reportName:reportNameFromId(id), source:'manual', asOf:null, asOfText:'', savedAt:now, stocks:[], mf:[], cleared:true}); }
  }catch(e){ adopted = false; }
}
/* Everything saved for one portfolio: its record, trades, MProfit export and contract notes */
async function dropPortfolioData(pid){
  const del = [];
  (await DB.collection('trades').get()).docs.forEach(d=>{ const v = d.data(); if(v && v.pid===pid) del.push(d.ref.path); });
  (await DB.collection('contracts').get()).docs.forEach(d=>{ const v = d.data(); if(v && v.pid===pid) del.push(d.ref.path); });
  if(MPX.has(pid) || (await DB.doc('mptx/'+pid).get()).exists) del.push('mptx/'+pid);
  for(const p of del) await DB.doc(p).delete();
  await DB.collection('portfolios').doc(pid).delete();
}

/* Names and ids: same rules used for the built-in reports */
function displayName(raw){
  let n = String(raw||'').trim().replace(/\s+/g,' ');
  if(n && n === n.toUpperCase() && /[A-Z]{3}/.test(n)) n = n.toLowerCase().replace(/\b[a-z]/g, c=>c.toUpperCase());
  n = n.replace(/\bPrivate Limited\b/i,'Pvt Ltd').replace(/\s+emkay$/i,' · Emkay');
  return n;
}
const slugify = n => String(n).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80) || 'portfolio';
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* MProfit "Portfolio Summary Report" (.xlsx) parser */
const numv = v => { if(typeof v==='number') return v; if(v==null) return null; const t = String(v).replace(/,/g,'').trim(); return t!=='' && isFinite(+t) ? +t : null; };
function parseMProfit(rows, fileName, rawText){
  const hi = rows.findIndex(r=>Array.isArray(r) && r.some(c=>String(c??'').trim()==='Asset Name'));
  if(hi<0) throw new Error('This is not an MProfit Portfolio Summary report: no “Asset Name” column was found.');
  const H = rows[hi].map(c=>String(c??'').trim()), ix = n => H.indexOf(n);
  const cN = ix('Asset Name'), cQ = ix('Quantity'), cInv = ix('Amt. Invested'), cPx = ix('Curr. Price'), cTG = ix("Today's Gain"), cCV = ix('Current Value'), cF = ix('Folio / Ref. No.');
  if([cQ,cInv,cPx].some(i=>i<0)) throw new Error('The report is missing a Quantity, Amt. Invested or Curr. Price column.');
  const top = rows.slice(0,hi).map(r=>(r||[]).find(c=>c!=null && String(c).trim()!=='')).filter(v=>v!=null).map(String);
  const reportName = top[0] || fileName.replace(/\.[^.]+$/,'');
  // The date sits in a rich-text cell some readers skip; fall back to the file's raw strings.
  const asOfLine = top.find(s=>/as on/i.test(s)) || ((rawText||'').match(/as on\s*\d{1,2}\/\d{1,2}\/\d{4}(?:\s+\d{1,2}:\d{2})?/i)||[''])[0];
  const m = asOfLine.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
  const asOf = m ? `${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}T${(m[4]||'00').padStart(2,'0')}:${m[5]||'00'}` : null;
  let cat = null; const stocks = [], mf = [], pe = [], retire = [], aif = [], skipped = {};
  const isHeading = n => /^(stocks?|equity|mutual funds?\b.*|private equity|ppf\s*\/\s*epf|aifs?|alternative investment.*|bonds?\b.*|fixed deposits?|fds?|gold\b.*|real estate|insurance\b.*|nps|ulips?|cash|others?)$/i.test(n.trim());
  for(const r of rows.slice(hi+1)){
    if(!Array.isArray(r)) continue;
    const n = r[cN]!=null ? String(r[cN]).trim() : '';
    if(!n) continue;
    if(/^powered by mprofit/i.test(n)) break;
    const q = numv(r[cQ]), c = String(cat||'Stocks').toLowerCase();
    const inv = numv(r[cInv]), px = numv(r[cPx]), tg = cTG>=0 ? (numv(r[cTG])||0) : 0, cv = cCV>=0 ? numv(r[cCV]) : null;
    if(q==null){
      if(/^net worth$/i.test(n)) continue;
      if(isHeading(n) || inv==null){ cat = n; continue; }                                                   // a category heading row
      const r2 = v => Math.round(v*100)/100;
      if(/ppf|epf/.test(c)){ retire.push([n, r2(inv), cv ?? inv, tg]); continue; }                          // a PPF / EPF account line
      if(/aif|alternative/.test(c)){ aif.push([n, cF>=0 ? String(r[cF]??'') : '', r2(inv), cv ?? inv]); continue; }   // an AIF line (no quantity)
      skipped[cat] = (skipped[cat]||0) + 1; continue;
    }
    if(!(q>0) || inv==null) continue;
    const r2 = v => Math.round(v*100)/100;
    if(/private/.test(c)) pe.push([n, q, r2(inv), cv ?? inv]);
    else if(px==null) continue;
    else if(/mutual/.test(c)) mf.push([n, q, r2(inv), px, px - tg/q, cF>=0 ? String(r[cF]??'') : '']);
    else if(/stock|equit|share/.test(c)) stocks.push([n, q, r2(inv), px, px - tg/q]);
    else skipped[cat] = (skipped[cat]||0) + 1;
  }
  return {reportName, name:displayName(reportName), defaultName:displayName(reportName), asOf, asOfText:asOfLine.replace(/^.*as on\s*/i,''), stocks, mf, pe, retire, aif, skipped};
}
let xlsxP = null;
function loadXLSX(){
  if(window.XLSX) return Promise.resolve(window.XLSX);
  return xlsxP ||= new Promise((res,rej)=>{ const s = document.createElement('script');
    s.src = '/vendor/xlsx.full.min.js';
    s.onload = ()=>res(window.XLSX); s.onerror = ()=>{ xlsxP = null; rej(new Error('The Excel reader could not load. Check your internet connection and try again.')); };
    document.head.appendChild(s); });
}

/* Database wiring */
/* tells the page shell the first data is on screen (it then removes the skeleton loading screen) */
let readySent = false;
function signalReady(){ if(readySent) return; readySent = true; requestAnimationFrame(()=>{ try{ window.dispatchEvent(new Event('atc-ready')); }catch(e){} }); }
async function initDb(){
  const c = window.claude;
  if(!c || typeof c.use!=='function'){ dbState = 'off'; onDbChange(); signalReady(); return; }
  try{ DB = await c.use('db'); }catch(e){ DB = null; }
  if(!DB){ dbState = 'off'; onDbChange(); if(window.ATCRouter) ATCRouter.syncTracker(); signalReady(); return; }
  try{ const u = await c.use('user'); if(u){ canSave = await u.canEdit(); try{ DATAW = await u.can('data.write'); }catch(e){ DATAW = null; } } }catch(e){}
  try{ if(view==='import') renderCA(); }catch(e){}
  try{ subscribeSupport(); }catch(e){}
  const timer = setTimeout(()=>{ if(dbState==='loading'){ dbNote = 'Saved portfolios can’t be reached yet. Built-in portfolios are shown.'; onDbChange(); } signalReady(); }, 10000);
  subscribeTrades();
  subscribeContracts();
  subscribeLive();
  try{ if(canSave===true && localStorage.getItem('rdv-live-feed')==='on') setTimeout(startRelay, 1500); }catch(e){}
  DB.collection('portfolios').onSnapshot(snap=>{
    SAVED = snap.docs.filter(d=>d.exists).map(d=>({id:d.id, ...thaw(d.data())}));
    if(!snap.metadata.fromCache){ clearTimeout(timer); dbNote = ''; }
    dbState = 'ready';
    const keepView = view, wanted = location.hash.slice(1);
    mergePortfolios();
    if(!snap.metadata.fromCache) adoptOldPortfolios();
    if(window.ATCRouter){ if(!ATCRouter.syncTracker()) renderAll(); }
    else if(!VIEWS.includes(keepView)) setView('all', false, true);
    else if(wanted && wanted!==keepView && VIEWS.includes(wanted)) setView(wanted, true);
    else { renderAll(); }
    signalReady();
  }, err=>{ clearTimeout(timer); dbState = 'error'; dbNote = 'Saved portfolios could not be loaded right now.'; onDbChange(); if(window.ATCRouter) ATCRouter.syncTracker(); signalReady(); });
}
function onDbChange(){ if(view==='import') renderMisc(); }
async function savePortfolio(id, body){
  if(!DB) throw new Error('Saving isn’t available in this view.');
  try{ await DB.collection('portfolios').doc(id).set(body); }
  catch(e){
    if(e && e.code==='invalid_argument' && canSave!==true) throw new Error('You don’t have permission to add portfolios here. Ask the owner for edit access.');
    if(e && e.code==='quota_exceeded') throw new Error('The page’s storage is full. Remove a portfolio you no longer need and try again.');
    throw new Error((e && e.message) || 'The portfolio could not be saved. Try again.');
  }
}

/* Import page */
let importFresh = true, pending = [], removeAsk = null, manualRows = null;
const blankRow = () => ({name:'', qty:'', avg:'', px:''});
function writeBlocked(){
  if(dbState==='off') return 'Saving isn’t available in this view. Open this page in Claude, signed in, to add portfolios.';
  if(dbState==='error') return dbNote || 'Saved portfolios could not be loaded right now.';
  if(canSave===false) return 'You can view these portfolios but not add new ones. Ask the owner for edit access.';
  return '';
}
function renderImport(){
  if(!manualRows) manualRows = [blankRow(), blankRow(), blankRow()];
  const el = document.getElementById('misc');
  el.innerHTML = `
    <div><h2>Add a portfolio</h2><p class="lead">Upload a broker contract note or an MProfit Portfolio Summary report, or create a portfolio by hand. Saved portfolios appear in the sidebar for everyone who can open this page.</p></div>
    <div id="imp-status"></div>
    <section class="panel imp" id="cn-sec">
      <div><h3>Upload a contract note (PDF)</h3>
        <p class="hint">Upload the broker’s contract note to add that day’s trades. Broker, client, trade date, each security’s quantity, rate, brokerage and the note’s charges (STT, GST, stamp duty, exchange and SEBI fees) are read from the PDF and shown for you to check before anything is saved.</p></div>
      <div id="cn-body"></div>
      <div id="cn-list"></div>
    </section>
    <section class="panel imp" id="mptx">
      <div><h3>Upload MProfit transactions</h3>
        <p class="hint">In MProfit, open <b>Transactions</b> for a portfolio and export it (.csv or Excel). Buys, sells, bonus, splits and dividends of stocks are added to each stock’s trade history, and its holding is rebuilt from them. Private equity investments and distributions are kept for reference. First choose the portfolio, then the file; you check everything before it’s saved.</p></div>
      <div id="mptx-body"></div>
    </section>
    <section class="panel imp" id="corp">
      <div><h3>Corporate actions</h3>
        <p class="hint">Add a bonus, split, consolidation, dividend, demerger, merger, rights issue or buyback once and it is applied to every portfolio that held the stock the day before the ex-date. Each one is logged with the day it was added, and the same stock, action and ex-date can’t be added twice. Portfolios whose trade history already has it (for example from an MProfit export) are left alone. <b>Check and update all holdings</b> adds every announcement on file in one go; or add one by hand and click <b>Check</b> to see the effect first.</p></div>
      <div id="ca-body"></div>
    </section>
    <div class="imp-grid">
      <section class="panel imp">
        <div><h3>Upload an MProfit report</h3>
          <p class="hint">In MProfit, open <b>Portfolio Summary</b> and export it to Excel (.xlsx). First choose the portfolio the data should go into, then choose the file. Nothing is saved until you confirm.</p></div>
        <div class="step"><span class="stepn">1</span><b>Which portfolio should this data go into?</b></div>
        <div id="imp-target-box"></div>
        <div class="step"><span class="stepn">2</span><b>Choose the MProfit report</b></div>
        <label class="drop" id="imp-drop" for="imp-file">
          <svg width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 10.5V2.5M4.5 6L8 2.5 11.5 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.5 11v1.5A1.5 1.5 0 004 14h8a1.5 1.5 0 001.5-1.5V11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          <span id="imp-drop-text"></span>
          <input type="file" id="imp-file" accept=".xlsx,.xls">
        </label>
        <div id="imp-preview"></div>
      </section>
      <section class="panel imp">
        <div><h3>Create by hand</h3>
          <p class="hint">Type a stock name to pick from stocks already in your portfolios; its current price fills in. For a new stock, enter its current price.</p></div>
        <label class="fld" for="mn-name"><span>Portfolio name</span><input id="mn-name" type="text" placeholder="e.g. Rajesh Jain · Zerodha" autocomplete="off"></label>
        <div class="mgrid" id="mn-rows"></div>
        <div class="btnrow">
          <button type="button" class="btn" id="mn-add">+ Add stock</button>
          <button type="button" class="btn primary" id="mn-save">Save portfolio</button>
        </div>
        <p class="msg" id="mn-msg" role="status"></p>
        <datalist id="stock-list">${Object.keys(STOCKS).sort().map(n=>`<option value="${esc(n)}"></option>`).join('')}</datalist>
      </section>
    </div>
    <section class="panel imp" id="tru">
      <div><h3>Upload trade history</h3>
        <p class="hint">Excel (.xlsx) or CSV with one row per trade. Columns needed: <b>Date</b>, <b>Stock</b> (or Asset Name / Scrip), <b>Type</b> (Buy, Sell, Bonus, Split), <b>Quantity</b> and <b>Price</b>. Amount and Ratio (e.g. 1:1 bonus, 1:5 split) are optional. Trades are matched to the portfolio's stocks by name, and the position they add up to is checked against the current holding before anything is saved.</p></div>
      <div id="tru-body"></div>
    </section>
    <section class="panel" id="imp-saved"></section>`;
  renderManualRows(); renderPending(); updateImportList();
  const f = document.getElementById('imp-file'), drop = document.getElementById('imp-drop');
  f.addEventListener('change', ()=>{ handleFiles(f.files); f.value = ''; });
  drop.addEventListener('dragover', e=>{ e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', ()=>drop.classList.remove('over'));
  drop.addEventListener('drop', e=>{ e.preventDefault(); drop.classList.remove('over'); if(impTarget) handleFiles(e.dataTransfer.files); });
  renderTarget();
  renderTradeUpload();
  renderMpUpload();
  renderCA();
  renderContractUpload();
  document.getElementById('mn-name').addEventListener('input', e=>{ manualName = e.target.value; });
  document.getElementById('mn-name').value = manualName;
}
let manualName = '';
function updateImportList(){
  const st = document.getElementById('imp-status'); if(!st) return;
  const blocked = writeBlocked();
  st.innerHTML = blocked ? `<div class="banner warn">${blocked}</div>` : dbState==='loading' ? `<div class="banner">${dbNote || 'Connecting to saved portfolios…'}</div>` : dbNote ? `<div class="banner">${dbNote}</div>` : '';
  document.querySelectorAll('#mn-save, #imp-save').forEach(b=>b.disabled = !!blocked || dbState==='loading');
  const box = document.getElementById('imp-saved');
  const list = SAVED.slice().sort((a,b)=>String(b.savedAt||'').localeCompare(String(a.savedAt||'')));
  box.innerHTML = `<div class="sec-head"><div><h3>Added or updated here</h3><div class="note">${list.length ? 'Removing a portfolio also removes its trades and contract notes.' : 'Portfolios you add or update will be listed here.'}</div></div></div>
    ${list.length ? `<div class="slist">${list.map(d=>{ const p = P(d.id), upd = BASE_PORTFOLIOS.some(b=>b.id===d.id);
      const n = (d.stocks||[]).length + (d.mf||[]).length + (d.pe||[]).length + (d.retire||[]).length + (d.aif||[]).length;
      return `<div class="srow">
        <span class="pfname">${p?`<span class="dot" style="background:${col(d.id)}"></span>`:''}${esc(d.name)}</span>
        <span class="stag ${upd?'upd':''}">${d.stale ? 'Older than the built-in report · not used' : (upd?'Updated':'Added')} · ${d.source==='manual'?'by hand':'MProfit report'}</span>
        <span class="smeta">${n} holdings${d.asOfText?` · report ${esc(d.asOfText)}`:''}</span>
        <span class="sact">${removeAsk===d.id
          ? `<button type="button" class="btn danger" data-rm-yes="${esc(d.id)}">${upd?'Undo update':'Remove'}</button><button type="button" class="btn" data-rm-no>Keep</button>`
          : `<button type="button" class="btn" data-view="${esc(d.id)}">Open</button><button type="button" class="btn" data-rm="${esc(d.id)}" ${writeBlocked()?'disabled':''}>${upd?'Undo update':'Remove'}</button>`}</span>
      </div>`; }).join('')}</div>` : ''}`;
}
let impTarget = '', impNewName = '';          // '' = not chosen yet, '__new__' = new portfolio, else a portfolio id
const targetName = () => impTarget==='__new__' ? displayName(impNewName) : (P(impTarget)?.name || '');
function renderTarget(){
  const box = document.getElementById('imp-target-box'); if(!box) return;
  box.innerHTML = `
    <label class="fld" for="imp-target"><span>Portfolio</span>
      <select id="imp-target" data-imp="target">
        <option value="" ${impTarget===''?'selected':''} disabled>Choose a portfolio…</option>
        <option value="__new__" ${impTarget==='__new__'?'selected':''}>+ New portfolio</option>
        <optgroup label="Existing portfolios · holdings will be replaced">
          ${PORTFOLIOS.map(p=>`<option value="${esc(p.id)}" ${impTarget===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}
        </optgroup>
      </select></label>
    ${impTarget==='__new__' ? `<label class="fld" for="imp-newname"><span>New portfolio name</span><input type="text" id="imp-newname" data-imp="newname" value="${esc(impNewName)}" placeholder="e.g. Rajesh Jain · Zerodha" autocomplete="off"></label>` : ''}`;
  const on = !!impTarget, drop = document.getElementById('imp-drop'), inp = document.getElementById('imp-file');
  drop.classList.toggle('off', !on); inp.disabled = !on;
  document.getElementById('imp-drop-text').innerHTML = on
    ? `<b>Choose the .xlsx file</b> or drop it here · data goes into <b class="tname">${esc(targetName() || 'the new portfolio')}</b>`
    : 'Choose the portfolio in step 1 first';
}
async function handleFiles(files){
  const file = [...(files||[])][0]; if(!file || !impTarget) return;
  const prev = document.getElementById('imp-preview');
  prev.innerHTML = `<p class="msg">Reading ${esc(file.name)}…</p>`;
  let X; try{ X = await loadXLSX(); }catch(e){ prev.innerHTML = `<p class="msg err">${esc(e.message)}</p>`; return; }
  try{
    const wb = X.read(await file.arrayBuffer(), {type:'array', bookFiles:true});
    let raw = ''; try{ const f = wb.files && wb.files['xl/sharedStrings.xml']; if(f && f.content) raw = typeof f.content==='string' ? f.content : new TextDecoder().decode(f.content); }catch(e){}
    const rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {header:1, defval:null, raw:true});
    const parsed = parseMProfit(rows, file.name, raw);
    if(!parsed.stocks.length && !parsed.mf.length && !parsed.pe.length && !parsed.retire.length && !parsed.aif.length) parsed.empty = true;
    if(impTarget==='__new__' && !impNewName.trim()){ impNewName = parsed.name; renderTarget(); }
    pending = [{file:file.name, parsed}];
  }catch(e){ pending = [{file:file.name, error:e.message||'This file could not be read.'}]; }
  renderPending();
}
function pendingTotals(p){ const mk = [...p.stocks, ...p.mf], pe = p.pe||[], rt = p.retire||[], af = p.aif||[];
  return {n:mk.length+pe.length+rt.length+af.length,
    inv:mk.reduce((a,r)=>a+r[2],0) + pe.reduce((a,r)=>a+r[2],0) + rt.reduce((a,r)=>a+r[1],0) + af.reduce((a,r)=>a+r[2],0),
    cur:mk.reduce((a,r)=>a+r[1]*r[3],0) + pe.reduce((a,r)=>a+r[3],0) + rt.reduce((a,r)=>a+r[2],0) + af.reduce((a,r)=>a+r[3],0)}; }
function targetCheck(p){
  // Returns {ok, html} describing where the data goes and any problem to fix first.
  if(!impTarget) return {ok:false, html:'<span class="msg err">Choose the portfolio in step 1.</span>'};
  if(impTarget==='__new__'){
    const n = displayName(impNewName);
    if(!n) return {ok:false, html:'<span class="msg err">Enter a name for the new portfolio.</span>'};
    const clash = PORTFOLIOS.find(x=>x.id===slugify(n));
    if(clash) return {ok:false, html:`<span class="msg err">“${esc(clash.name)}” already exists. Choose it from the list in step 1 to replace its holdings, or use another name.</span>`};
    return {ok:true, html:`<span class="stag">Creates a new portfolio: ${esc(n)}</span>`};
  }
  const tp = P(impTarget); if(!tp) return {ok:false, html:'<span class="msg err">That portfolio no longer exists. Choose another.</span>'};
  const same = tp.source===p.reportName || tp.id===slugify(p.name);
  return {ok:true, html:`<span class="stag upd">Replaces all holdings of ${esc(tp.name)}</span>${same ? '' : `<span class="msg warnc">This report is for “${esc(p.reportName)}”, but you chose “${esc(tp.name)}”. Check before saving.</span>`}`};
}
function renderPending(){
  const box = document.getElementById('imp-preview'); if(!box) return;
  if(!pending.length){ box.innerHTML = ''; return; }
  const x = pending[0];
  if(x.error){ box.innerHTML = `<div class="ptable"><div class="prow err"><span class="pfname">${esc(x.file)}</span><span class="msg err">${esc(x.error)}</span><button type="button" class="linkbtn" data-pend-x="0">Remove</button></div></div>`; return; }
  const p = x.parsed, t = pendingTotals(p), chk = targetCheck(p);
  const skipped = Object.entries(p.skipped).map(([c,n])=>`${n} ${c}`).join(', ');
  box.innerHTML = `<div class="ptable"><div class="prow">
      <div class="pmeta"><span class="pfname">${esc(p.reportName)}</span><span>${esc(x.file)}</span></div>
      <div class="pmeta"><span>${t.n} holdings${p.asOfText?` · as on ${esc(p.asOfText)}`:''}</span>
        <span>Invested <b>${money(t.inv)}</b> · Current value <b>${money(t.cur)}</b></span>
        ${chk.html}
        ${skipped ? `<span class="msg">Not added yet (type not supported): ${esc(skipped)}</span>` : ''}
        ${p.empty ? `<span class="msg err">No holdings found in this report.</span>` : ''}</div>
      <button type="button" class="linkbtn" data-pend-x="0">Remove</button>
    </div></div>
    <div class="btnrow"><button type="button" class="btn primary" id="imp-save" ${chk.ok && !p.empty ? '' : 'disabled'}>Save into ${esc(targetName() || 'portfolio')}</button>
      <button type="button" class="btn" id="imp-clear">Cancel</button></div>
    <p class="msg" id="imp-msg" role="status"></p>`;
  updateImportList();
  const sb = document.getElementById('imp-save'); if(sb && !(chk.ok && !p.empty)) sb.disabled = true;
}
async function savePending(){
  const msg = document.getElementById('imp-msg'), btn = document.getElementById('imp-save');
  const x = pending[0]; if(!x || !x.parsed || x.parsed.empty) return;
  const p = x.parsed, chk = targetCheck(p); if(!chk.ok){ renderPending(); return; }
  const isNew = impTarget==='__new__', name = targetName(), id = isNew ? slugify(name) : impTarget;
  btn.disabled = true; msg.className = 'msg'; msg.textContent = `Saving into ${name}…`;
  try{
    await savePortfolio(id, {name, reportName:p.reportName, source:'mprofit',
      asOf:p.asOf, asOfText:p.asOfText, savedAt:new Date().toISOString(), stocks:p.stocks, mf:p.mf, pe:p.pe, retire:p.retire, aif:p.aif});
  }catch(e){ msg.className = 'msg err'; msg.textContent = e.message; btn.disabled = false; return; }
  pending = []; impTarget = ''; impNewName = '';
  renderTarget(); renderPending();
  const box = document.getElementById('imp-preview');
  box.innerHTML = `<p class="msg ok">Saved. ${esc(name)} now has ${pendingTotals(p).n} holdings from this report. <button type="button" class="linkbtn" data-view="${esc(id)}">Open ${esc(name)} →</button></p>`;
}
function renderManualRows(){
  const box = document.getElementById('mn-rows'); if(!box) return;
  box.innerHTML = `<span class="mh">Stock</span><span class="mh">Quantity</span><span class="mh">Avg. buy price</span><span class="mh">Current price</span><span></span>` +
    manualRows.map((r,i)=>`
      <input type="text" list="stock-list" id="mn-s-${i}" data-mr="${i}" data-f="name" value="${esc(r.name)}" placeholder="Stock name" aria-label="Stock name, row ${i+1}">
      <input type="number" inputmode="decimal" min="0" step="any" id="mn-q-${i}" data-mr="${i}" data-f="qty" value="${esc(r.qty)}" aria-label="Quantity, row ${i+1}">
      <input type="number" inputmode="decimal" min="0" step="any" id="mn-a-${i}" data-mr="${i}" data-f="avg" value="${esc(r.avg)}" aria-label="Average buy price, row ${i+1}">
      <input type="number" inputmode="decimal" min="0" step="any" id="mn-p-${i}" data-mr="${i}" data-f="px" value="${esc(r.px)}" aria-label="Current price, row ${i+1}">
      <button type="button" class="xbtn" data-mr-x="${i}" aria-label="Remove row ${i+1}" ${manualRows.length===1?'disabled':''}>×</button>`).join('');
}
async function saveManual(){
  const msg = document.getElementById('mn-msg'); msg.className = 'msg err';
  const name = displayName(manualName);
  if(!name){ msg.textContent = 'Enter a portfolio name.'; document.getElementById('mn-name').focus(); return; }
  const id = slugify(name);
  if(PORTFOLIOS.some(p=>p.id===id)){ msg.textContent = `A portfolio called “${name}” already exists. Choose another name, or upload a newer MProfit report to update it.`; return; }
  const stocks = [];
  for(const [i,r] of manualRows.entries()){
    const n = r.name.trim(); if(!n && !r.qty && !r.avg) continue;
    const q = numv(r.qty), a = numv(r.avg), known = STOCKS[n]; let px = numv(r.px);
    if(!n || !(q>0) || !(a>0)){ msg.textContent = `Row ${i+1}: enter the stock name, quantity and average buy price.`; return; }
    if(!(px>0)){ if(known) px = known.ltp; else { msg.textContent = `Row ${i+1}: enter the current price of ${n}.`; return; } }
    const prev = known && Math.abs(known.ltp - px) < 1e-9 ? known.prev : px;
    stocks.push([n, q, Math.round(q*a*100)/100, px, prev]);
  }
  const now = new Date();
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try{
    await savePortfolio(id, {name, reportName:name, source:'manual', asOf:null, asOfText:'', savedAt:now.toISOString(), stocks, mf:[]});
    manualRows = [blankRow(), blankRow(), blankRow()]; manualName = '';
    document.getElementById('mn-name').value = ''; renderManualRows();
    msg.className = 'msg ok'; msg.textContent = `Saved “${name}”${stocks.length?` with ${stocks.length} stock${stocks.length===1?'':'s'}`:''}. It is now in the sidebar.`;
  }catch(e){ msg.className = 'msg err'; msg.textContent = e.message; }
}
async function removeSaved(id){
  removeAsk = null;
  try{ await dropPortfolioData(id); if(view===id) setView('all', false, true); }
  catch(e){ const st = document.getElementById('imp-status'); if(st) st.innerHTML = `<div class="banner warn">${esc((e&&e.message)||'Could not remove the portfolio.')}</div>`; }
  updateImportList();
}
document.addEventListener('click', e=>{
  const t = e.target;
  if(t.closest('#imp-save')){ savePending(); return; }
  if(t.closest('#imp-clear')){ pending = []; renderPending(); return; }
  const px = t.closest('[data-pend-x]'); if(px){ pending.splice(+px.dataset.pendX,1); renderPending(); return; }
  if(t.closest('#mn-add')){ manualRows.push(blankRow()); renderManualRows(); document.getElementById('mn-s-'+(manualRows.length-1))?.focus(); return; }
  const mx = t.closest('[data-mr-x]'); if(mx){ manualRows.splice(+mx.dataset.mrX,1); renderManualRows(); return; }
  if(t.closest('#mn-save')){ saveManual(); return; }
  const rm = t.closest('[data-rm]'); if(rm){ removeAsk = rm.dataset.rm; updateImportList(); return; }
  if(t.closest('[data-rm-no]')){ removeAsk = null; updateImportList(); return; }
  const ry = t.closest('[data-rm-yes]'); if(ry){ removeSaved(ry.dataset.rmYes); return; }
});
document.addEventListener('input', e=>{
  const t = e.target;
  if(t.dataset && t.dataset.mr!=null){
    const r = manualRows[+t.dataset.mr]; r[t.dataset.f] = t.value;
    if(t.dataset.f==='name' && STOCKS[t.value.trim()] && !r.px){ r.px = String(STOCKS[t.value.trim()].ltp); const p = document.getElementById('mn-p-'+t.dataset.mr); if(p) p.value = r.px; }
  }
  if(t.dataset && t.dataset.imp==='newname'){ impNewName = t.value;
    const tn = document.querySelector('#imp-drop-text .tname'); if(tn) tn.textContent = targetName() || 'the new portfolio'; }
});
document.addEventListener('change', e=>{
  const t = e.target;
  if(t.dataset && t.dataset.imp==='target'){ impTarget = t.value; renderTarget(); renderPending();
    if(impTarget==='__new__') document.getElementById('imp-newname')?.focus(); else document.getElementById('imp-target')?.focus(); }
  if(t.dataset && t.dataset.imp==='newname'){ renderPending(); }
});

/* ================================================================
   TRADE HISTORY (per portfolio, per stock)
   Saved in this page's database, collection "trades": one document per
   portfolio + stock, {pid, stock, events:[{id, date, type, qty, price, a, b, n, seq}]}.
   type: buy | sell | bonus (a new shares for every b held) | split (each share becomes n).
   The MProfit holdings report has no purchase history, so trades start empty.
   ================================================================ */
const TRADES = new Map();                 // `${pid}|${stock}` -> events[] (both sources merged)
const TDOC = new Map();                   // from the "trades" collection: contract notes, uploads, hand-entered trades
const MPX = new Map();                    // from the "mptx" collection: one document per portfolio with its MProfit transaction export
function rebuildTrades(){
  TRADES.clear();
  for(const [k, evs] of TDOC){ const pid = k.slice(0, k.indexOf('|')); TRADES.set(k, MPX.has(pid) ? evs.filter(e=>e.src!=='mp') : evs.slice()); }
  for(const [pid, d] of MPX) for(const [key, evs] of Object.entries(d.assets||{})){ const k = pid+'|'+key; TRADES.set(k, [...(TRADES.get(k)||[]), ...evs]); }
  for(const [k, evs] of [...TRADES]) if(!evs.length) TRADES.delete(k);
  if(orphanPortfolios().join('|') !== ORPHANS) mergePortfolios();
  try{ psSoon(); }catch(e){}
}
/* Save one holding's full trade list: MProfit rows go to the portfolio's mptx document, the rest to its trades document. */
async function writeKey(pid, key, next){
  const k = pid+'|'+key, own = next.filter(e=>e.src!=='mp'), mp = next.filter(e=>e.src==='mp');
  const ref = DB.collection('trades').doc(tradeDocId(pid, key)), now = new Date().toISOString();
  const hadOwn = TDOC.get(k) || [];
  if(own.length) await ref.set({pid, stock:key, events:own, updatedAt:now}); else if(TDOC.has(k)) await ref.delete();
  if(own.length) TDOC.set(k, own); else TDOC.delete(k);
  const d = MPX.get(pid);
  if(d){ const cur = (d.assets||{})[key] || [];
    if(JSON.stringify(cur) !== JSON.stringify(mp)){ const assets = {...d.assets}; if(mp.length) assets[key] = mp; else delete assets[key];
      const nd = {...d, assets, updatedAt:now}; await DB.collection('mptx').doc(pid).set(nd); MPX.set(pid, nd); } }
  else if(mp.length && !hadOwn.some(e=>e.src==='mp')){ /* nothing to keep them in */ }
  rebuildTrades();
}
const openTrades = new Set();             // `${type}|${key}|${pid}`
const TF = {};                            // add-trade form state, same key
let trDel = null;
const TRMSG = {};                         // per-block error note (e.g. a blocked delete)                         // event id awaiting remove confirmation
/* Stock names saved with a spelling mistake (from a contract note): shown and stored under the right name */
const NAME_FIX = {'Ptc Industires':'PTC Industries'};
/* "Limited"/"Ltd" written with no space before it (a contract note said "XPRO INDIALIMITED") is not part of the name:
   "Xpro Indialimited" → "Xpro India". Names ending in "unlimited" are left alone. */
const gluedSuffix = s => String(s ?? '').replace(/^(.*[a-z])(limited|ltd\.?)$/i, (m, a, b) => /un$/i.test(a) ? m : a);
const fixName = s => { if(typeof s !== 'string') return s; const t = NAME_FIX[s] || s, g = gluedSuffix(t).trim(); return g && g !== t ? g : t; };
/* Contract-note buys the broker did not label MTF, confirmed as MTF by the owner (event ids) */
const MTF_MARK = new Set([   // checked against the owner's MTF sheet of 1 Dec 2026
  'cn-hdfc-securities-262715183833-INE118H01025-buy',   // Hitesh Jain · BSE Ltd · 2,500 · 30 Nov 2026
  'cn-hdfc-securities-262715220769-INE526E01018-buy',   // Amit Jain · SPR Auto Technologies (NSE:SHRIPISTON) · 1,000 · 30 Nov 2026
  'cn-hdfc-securities-262714623600-INE118H01025-buy']);   // Abhay Kumar Jain · BSE Ltd · 910 · 20 Nov 2026
/* Trades the owner confirmed as normal (not MTF), even if the note marks them MTF */
const MTF_UNMARK = new Set([]);
const mergeEvents = (a, b) => { const seen = new Set(a.map(e=>e && e.id).filter(Boolean)); return [...a, ...b.filter(e=>!(e && e.id && seen.has(e.id)))]; };
const NAME_FIXING = new Set();
async function fixTradeNames(fixes){
  let u = null; try{ u = await window.claude.use('user'); }catch(e){}
  if(!u || !DB) return; let ok = false; try{ ok = await u.canEdit(); }catch(e){} if(!ok) return;
  for(const f of fixes){
    if(NAME_FIXING.has(f.id)) continue; NAME_FIXING.add(f.id);
    const newId = tradeDocId(f.pid, f.stock);
    try{
      await DB.collection('trades').doc(newId).set({pid:f.pid, stock:f.stock, events:TDOC.get(f.pid+'|'+f.stock) || [], updatedAt:new Date().toISOString()});
      if(newId !== f.id) await DB.collection('trades').doc(f.id).delete();
    }catch(e){ NAME_FIXING.delete(f.id); }
  }
}
const tradeDocId = (pid, name) => (slugify(pid) + '__' + slugify(name)).slice(0, 190);
const TT = {buy:'Buy', sell:'Sell', bonus:'Bonus', split:'Split'};
const todayIso = () => iso(new Date());
function tradeEvents(pid, name){
  return (TRADES.get(pid+'|'+name) || []).slice()
    .sort((a,b)=> a.date<b.date ? -1 : a.date>b.date ? 1 : (a.seq||0)-(b.seq||0));
}
function runTrades(evs, q0 = 0){
  let q = q0;
  return evs.map(e=>{
    let add = 0;
    if(e.type==='buy') add = +e.qty;
    else if(e.type==='sell' || e.type==='writeoff' || e.type==='mergeout' || e.type==='xout') add = -e.qty;
    else if(e.type==='div' || e.type==='ppf') add = 0;
    else if(e.to!=null) add = +e.to - q;
    else if(e.type==='bonus') add = e.a ? Math.floor(q * e.a / e.b) : +e.qty||0;   // ratio, or shares received; fractions are settled in cash
    else if(e.type==='split') add = e.n ? (e.fl ? Math.floor(q*e.n + 1e-9) : q*e.n) - q : +e.qty||0;
    q += add;
    return {...e, add, after:q};
  });
}
/* Position from trades, average-cost method: a sale reduces cost at the running average; bonus and split add shares at no cost. */
function tradePosition(evs, q0 = 0, c0 = 0){
  const h = {lots: q0 > 0 ? [{q:q0, c:c0}] : [], f:1};
  evs.slice().sort(evOrder).forEach(e=>lotStep(h, e, false));
  let qty = lotsQ(h), cost = lotsC(h);
  if(qty<=1e-9){ qty = 0; cost = 0; }
  return {qty, cost, avg: qty>0 ? cost/qty : 0, realized: h.realized||0, div: h.div||0};
}
const holdingOn = (evs, date, q0 = 0) => runTrades(evs.filter(e=>e.date<=date), q0).reduce((q,e)=>e.after, q0);
/* Where a stock's trade list starts. With no trade before the report date, the list is only new activity,
   so it starts from the holding in the report. With earlier trades, it is the full history and starts at zero. */
function tradeStart(pid, key, evs){
  const pf = P(pid), c = pf && tradeCutoff(pf);
  const row = pf && ([...(pf.stocks||[]), ...(pf.mf||[])].find(x=>x[0]===key));
  if(!row || evs.some(e=>e.src==='mp' || (e.date && !afterCutoff(c, e.date)))) return {q:0, cost:0, fromReport:false};
  return {q:row[1], cost:row[2], fromReport:true, text:c ? c.text : ''};
}
const sortEv = l => l.slice().sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.seq||0)-(b.seq||0));
const tradeWritable = () => !!DB && dbState==='ready' && canSave!==false;
const fid = (k, f) => `tf-${hashStr(k)}-${f}`;

function tradeBlock(r, p){
  const k = `${r.type}|${r.key}|${p.pid}`, rawEvs = tradeEvents(p.pid, r.key), st = tradeStart(p.pid, r.key, rawEvs);
  const evs = runTrades(rawEvs, st.q), cut = tradeCutoff(P(p.pid));
  const last = evs.length ? evs[evs.length-1].after : st.q, unit = r.type==='mf' ? 'units' : 'shares';
  const bought = evs.filter(e=>e.type==='buy'), boughtAmt = bought.reduce((a,e)=>a+e.qty*e.price,0);
  const divs = evs.filter(e=>e.type==='div').reduce((a,e)=>a+(+e.amount||0),0);
  const fmtQ = q => r.type==='mf' ? uf.format(q) : qf.format(q);
  let note = '';
  if(!evs.length) note = `<p class="msg">No trades recorded yet for ${esc(P(p.pid).name)}. The MProfit holdings report shows only the current position, not when it was bought.</p>`;
  else if(Math.abs(last - p.qty) > 1e-6) note = `<p class="msg warnc">Trades add up to <b>${fmtQ(last)} ${unit}</b>, but the holding shows <b>${fmtQ(p.qty)}</b>. Some trades may be missing.</p>`;
  else note = `<p class="msg ok">${st.fromReport ? `Starting from the report holding, these trades give the current holding of ${fmtQ(p.qty)} ${unit}.` : `Trades match the current holding of ${fmtQ(p.qty)} ${unit}.`}</p>`;
  const MTF_TAG_HTML = ' <span class="ttag mtf" title="Margin Trading Facility: bought with money funded by the broker. Shown on the MTF page.">MTF</span>';
  const typeCell = e => typeCell0(e) + (e.mtf && (e.type==='buy' || e.type==='sell') ? MTF_TAG_HTML : '');
  const typeCell0 = e => {
    const mpT = e.src==='mp' ? ' <span class="ttag cn">MProfit</span>' : e.src==='ca' ? ' <span class="ttag cn" title="Added from Import → Corporate actions; remove it there">Corporate action</span>' : '';
    if(e.type==='bonus') return `<span class="ttag bonus">Bonus${e.a?` ${e.a}:${e.b}`:''}</span>${mpT}`;
    if(e.type==='split' && e.cons) return `<span class="ttag split">Consolidation ${e.ca_a||''}${e.ca_a?':':''}${e.ca_b||''}</span>${mpT}`;
    if(e.type==='split') return `<span class="ttag split">Split${e.n?` 1:${+e.n.toFixed(4)}`:''}</span>${mpT}`;
    if(e.rt) return `<span class="ttag buy" title="Shares bought in a rights issue">Rights</span>${mpT}`;
    if(e.bb) return `<span class="ttag sell" title="Shares sold back to the company in a buyback">Buyback</span>${mpT}`;
    if(e.type==='demerger') return `<span class="ttag split" title="Holding and its cost after the demerger">Demerger</span>${mpT}`;
    if(e.type==='writeoff') return `<span class="ttag sell" title="Shares written off: their cost is booked as a loss">Write-off</span>${mpT}`;
    if(e.type==='div') return `<span class="ttag div">Dividend</span>${mpT}`;
    if(e.dm) return `<span class="ttag buy" title="Shares received in a demerger, with part of the parent’s cost">Demerger · new</span>${mpT}`;
    if(e.mg) return `<span class="ttag buy" title="Shares received in a merger, at the old company’s cost">Merger · new</span>${mpT}`;
    if(e.xin) return `<span class="ttag buy" title="Shares moved in from another account, at their original cost">Transfer in</span>${mpT}`;
    if(e.type==='mergeout') return `<span class="ttag split" title="Shares replaced in a merger; their cost moves to the new company">Merged</span>${mpT}`;
    if(e.type==='xout') return `<span class="ttag split" title="Shares moved to another account at cost, no gain or loss">Transfer out</span>${mpT}`;
    if(e.src==='mp') return `<span class="ttag ${e.type}">${TT[e.type]}</span> <span class="ttag cn" title="${esc(`From MProfit transaction export · price ₹${(+e.wap).toFixed(2)} · amount with charges ₹${(+e.amount).toFixed(2)}`)}">MProfit</span>`;
    return `<span class="ttag ${e.type}">${TT[e.type]}</span>${e.src==='contract' ? ` <span class="ttag cn" title="${esc(`${e.broker} contract note ${e.cn} · rate ₹${(+e.wap).toFixed(2)} + brokerage ₹${(+e.brokerage).toFixed(2)} + charges ₹${(+e.charges).toFixed(2)} = ₹${(+e.amount).toFixed(2)}`)}">${esc(String(e.broker).split(' ')[0])} · CN ${esc(e.cn)}</span>` : ''}`;
  };
  const w = tradeWritable();
  const f = TF[k];
  const formHtml = !w || !f ? '' : `
    <div class="tform" data-tk="${esc(k)}">
      ${f.editId ? `<div class="tf-title">Edit trade</div>` : ''}
      <label class="fld" for="${fid(k,'date')}"><span>Date</span><input type="date" id="${fid(k,'date')}" data-tf="date" value="${esc(f.date)}" max="${todayIso()}"></label>
      <label class="fld" for="${fid(k,'type')}"><span>Type</span><select id="${fid(k,'type')}" data-tf="type">
        ${Object.entries(TT).map(([v,l])=>`<option value="${v}" ${f.type===v?'selected':''}>${l}</option>`).join('')}</select></label>
      ${f.type==='buy'||f.type==='sell' ? `
      <label class="fld" for="${fid(k,'qty')}"><span>Quantity</span><input type="number" inputmode="decimal" min="0" step="any" id="${fid(k,'qty')}" data-tf="qty" value="${esc(f.qty)}"></label>
      <label class="fld" for="${fid(k,'price')}"><span>Price per ${r.type==='mf'?'unit':'share'}</span><input type="number" inputmode="decimal" min="0" step="any" id="${fid(k,'price')}" data-tf="price" value="${esc(f.price)}"></label>
      <div class="fld"><span>Amount</span><b class="tamt">${numv(f.qty)>0 && numv(f.price)>0 ? money(numv(f.qty)*numv(f.price)) : '—'}</b></div>
      ${r.type==='stocks' ? `<label class="fld tf-mtf" for="${fid(k,'mtf')}" title="Margin Trading Facility: the broker funded part of the buy. MTF trades also show on the MTF page, with interest."><span>MTF</span>
        <span class="tf-chk"><input type="checkbox" id="${fid(k,'mtf')}" data-tf="mtf" ${f.mtf?'checked':''}> ${f.type==='sell' ? 'Sale of MTF shares' : 'Bought on MTF'}</span></label>` : ''}` : f.type==='bonus' ? `
      <label class="fld" for="${fid(k,'a')}"><span>Bonus shares</span><input type="number" min="1" step="1" id="${fid(k,'a')}" data-tf="a" value="${esc(f.a)}"></label>
      <label class="fld" for="${fid(k,'b')}"><span>For every … held</span><input type="number" min="1" step="1" id="${fid(k,'b')}" data-tf="b" value="${esc(f.b)}"></label>
      <div class="fld"><span>Shares added</span><b class="tamt">${tfPreview(r, p, f)}</b></div>` : `
      <label class="fld" for="${fid(k,'n')}"><span>Each share becomes</span><input type="number" min="0" step="any" id="${fid(k,'n')}" data-tf="n" value="${esc(f.n)}"></label>
      <div class="fld"><span>Shares added</span><b class="tamt">${tfPreview(r, p, f)}</b></div>`}
      <div class="btnrow"><button type="button" class="btn primary sm" data-tr-save="${esc(k)}">${f.editId ? 'Save changes' : 'Save'}</button><button type="button" class="btn sm" data-tr-cancel="${esc(k)}">Cancel</button></div>
      <p class="msg ${f.err?'err':''}" role="status">${esc(f.msg||'')}</p>
    </div>`;
  const opening = st.fromReport && evs.length ? `
    <div class="tr-r tr-open"><span>${esc(st.text)}</span><span><span class="ttag inh">In report</span></span><span>${fmtQ(st.q)}</span><span>${st.q?price(st.cost/st.q):'—'}</span><span>${money(st.cost)}</span><span>${fmtQ(st.q)}</span><span class="flat">Holding in MProfit report</span></div>` : '';
  // newest first; the opening holding from the report is the oldest line, so it goes last
  const rows = evs.slice().reverse().map(e=>`
    <div class="tr-r">
      <span>${fmtDate(e.date)}</span><span>${typeCell(e)}</span>
      <span class="${e.add<0?'down':e.add>0?'up':''}">${e.type==='div' ? '—' : `${e.add>0?'+':e.add<0?MINUS:''}${fmtQ(Math.abs(e.add))}`}</span>
      <span>${e.type==='buy'||e.type==='sell' ? price(e.price) : '—'}</span>
      <span class="${e.type==='div'?'up':''}">${e.type==='buy'||e.type==='sell' ? money(e.qty*e.price) : e.type==='div' ? money(+e.amount||0) : e.type==='demerger' && e.cost!=null ? `cost ${money(+e.cost)}` : '—'}</span>
      <span>${fmtQ(e.after)}${afterCutoff(cut, e.date) && !cut.all ? ' <span class="ttag inh" title="Dated after the report, so it is added to the current holding">In holding</span>' : ''}</span>
      <span>${!w ? '' : trDel===e.id
        ? `<span class="tr-ask">Delete this trade?</span><button type="button" class="btn danger sm" data-tr-del-yes="${esc(k)}" data-ev="${esc(e.id)}">Delete</button><button type="button" class="btn sm" data-tr-del-no>Keep</button>`
        : `${e.src==='ca' || !(['buy','sell','bonus'].includes(e.type) && !e.dm && !e.mg && !e.xin || (e.type==='split' && e.to==null)) ? '' : `<button type="button" class="btn sm" data-tr-edit="${esc(k)}" data-ev="${esc(e.id)}" aria-label="Edit trade of ${fmtDate(e.date)}">Edit</button>`}<button type="button" class="btn sm del" data-tr-del="${esc(e.id)}" aria-label="Delete trade of ${fmtDate(e.date)}">Delete</button>`}</span>
    </div>${f && f.editId===e.id ? `<div class="tr-editrow">${formHtml}</div>` : ''}`).join('') + opening;
  const form = !w ? '' : !f ? `<button type="button" class="btn sm" data-tr-add="${esc(k)}">+ Add trade, bonus or split</button>` : f.editId ? '' : formHtml;
  return `<div class="xtr">
    <div class="tr-head"><b>Trade history · ${esc(P(p.pid).name)}</b>${bought.length?`<span>${bought.length} purchase${bought.length===1?'':'s'} · ${money(boughtAmt)} bought in total</span>`:''}</div>
    ${evs.length ? (()=>{ const ps = tradePosition(rawEvs, st.q, st.cost); return `<div class="tr-pos"><span>Position from trades</span><b>${fmtQ(ps.qty)} ${unit}</b><span>Avg. buy price</span><b>${ps.qty>0?price(ps.avg):'—'}</b><span>Invested</span><b>${ps.qty>0?money(ps.cost):'—'}</b><span>Value today</span><b>${ps.qty>0?money(ps.qty*p.price):'—'}</b>${divs?`<span>Dividends received</span><b class="up">${money(divs)}</b>`:''}</div>`; })() : ''}
    ${evs.length ? `<div class="tr-scroll"><div class="tr-grid">
      <div class="tr-r tr-h"><span>Date</span><span>Type</span><span>Qty</span><span>Price</span><span>Amount</span><span>Holding after</span><span></span></div>
      ${rows}</div></div>` : ''}
    ${TRMSG[k] ? `<p class="msg err" role="status">${esc(TRMSG[k])}</p>` : ''}${note}
    ${rawEvs.some(e=>e.src==='mp') ? `<p class="msg">This is the full history from an MProfit transaction export${P(p.pid).cleared ? '' : ', which is newer than the holdings report'}, so the holding is built from these trades, first in, first out. Quantity, average price, value and gains update everywhere on the site.</p>`
      : cut && cut.all ? `<p class="msg">Every trade here counts towards the holding, so quantity, average price, value and gains update everywhere on the site.</p>`
      : cut ? `<p class="msg">Trades dated ${cut.incl?'on or after':'after'} ${cut.text} (the report date) are added to the holding, so quantity, average price, value and gains update everywhere on the site. Earlier trades are history and are already in the report.</p>` : ''}${form}
  </div>`;
}
/* Private equity: capital calls and distributions from an MProfit transaction export, for reference.
   Investment and value stay as in the MProfit holdings report, which also accounts for revaluations. */
function peBlock(r, p){
  const k = `${r.type}|${r.key}|${p.pid}`, evs = tradeEvents(p.pid, r.key), w = tradeWritable();
  if(!evs.length) return `<div class="xtr"><p class="msg">No transactions recorded for ${esc(P(p.pid).name)}. Upload an MProfit transaction export on the Import page to see each capital call and distribution.</p></div>`;
  const put = evs.filter(e=>e.type==='buy').reduce((a,e)=>a+(+e.amount||e.qty*e.price),0), back = evs.filter(e=>e.type==='sell').reduce((a,e)=>a+(+e.amount||e.qty*e.price),0);
  return `<div class="xtr">
    <div class="tr-head"><b>Transactions · ${esc(P(p.pid).name)}</b><span>${evs.length} transaction${evs.length===1?'':'s'} · ${fmtDate(evs[0].date)} to ${fmtDate(evs[evs.length-1].date)}</span></div>
    <div class="tr-pos"><span>Invested (capital calls)</span><b>${money(put)}</b><span>Received back</span><b class="up">${money(back)}</b><span>Net invested</span><b>${money(put-back)}</b><span>${r.type==='aif' || P(p.pid).cleared ? 'Value' : 'Value in MProfit report'}</span><b>${money(p.cur)}</b></div>
    <div class="tr-scroll"><div class="tr-grid pe-grid">
      <div class="tr-r tr-h"><span>Date</span><span>Type</span><span>Amount</span><span>Running net invested</span><span></span></div>
      ${(()=>{ let run = 0; return evs.map(e=>{ const amt = +e.amount || e.qty*e.price; run += e.type==='buy' ? amt : -amt;  /* running total in date order, shown newest first */
        return `<div class="tr-r"><span>${fmtDate(e.date)}</span><span><span class="ttag ${e.type==='div'?'div':e.type}">${e.type==='buy'?'Investment':e.type==='div'?'Income':e.type==='sell'&&r.type==='aif'?'Withdrawal':e.type==='writeoff'?'Write-off':e.type==='split'?'Split':'Distribution'}</span>${e.src==='mp'?' <span class="ttag cn">MProfit</span>':''}</span>
        <span class="${e.type==='sell'?'up':''}">${e.type==='sell'?'+':''}${money(amt)}</span><span>${money(run)}</span>
        <span>${!w ? '' : trDel===e.id ? `<span class="tr-ask">Delete this transaction?</span><button type="button" class="btn danger sm" data-tr-del-yes="${esc(k)}" data-ev="${esc(e.id)}">Delete</button><button type="button" class="btn sm" data-tr-del-no>Keep</button>`
          : `<button type="button" class="btn sm del" data-tr-del="${esc(e.id)}" aria-label="Delete transaction of ${fmtDate(e.date)}">Delete</button>`}</span></div>`; }).reverse().join(''); })()}
    </div></div>
    <p class="msg">${r.type==='aif' || P(p.pid).cleared ? `${r.type==='aif' ? 'Investment is the amount still invested after withdrawals.' : 'The holding is built from these transactions: units left after distributions, at their average cost.'} Value: ${esc((p.val||{}).how || 'at cost')}. <button type="button" class="linkbtn" data-val-go="${esc(r.type+'|'+r.key)}">Change the value or see its history →</button>` : 'Investment and value above the table come from the MProfit holdings report, which also includes any revaluation. These transactions are for reference and don’t change those figures.'}</p>
  </div>`;
}
function tfPreview(r, p, f){
  if(!f.date) return '—';
  const evX = tradeEvents(p.pid, r.key).filter(e=>e.id!==f.editId), q = holdingOn(evX, f.date, tradeStart(p.pid, r.key, [...evX, {date:f.date}]).q);
  if(f.type==='bonus'){ const a = numv(f.a), b = numv(f.b); return a>0 && b>0 ? `+${qf.format(Math.floor(q*a/b))} (holding ${qf.format(q)})` : '—'; }
  const n = numv(f.n); return n>0 && n!==1 ? `${n>1?'+':MINUS}${qf.format(Math.abs(q*n-q))} (holding ${qf.format(q)})` : '—';
}
function splitTk(k){ const i = k.indexOf('|'), j = k.lastIndexOf('|'); return {type:k.slice(0,i), key:k.slice(i+1,j), pid:k.slice(j+1)}; }
async function saveTrade(k){
  const f = TF[k], {key, pid} = splitTk(k), evs = tradeEvents(pid, key).filter(e=>e.id!==f.editId);
  const fail = m => { f.msg = m; f.err = true; renderTable(); };
  if(!f.date) return fail('Choose the trade date.');
  if(f.date > todayIso()) return fail('The date can’t be in the future.');
  const ev = {id: Date.now().toString(36) + Math.random().toString(36).slice(2,6), date:f.date, type:f.type, seq:Date.now()};
  if(f.type==='buy' || f.type==='sell'){
    const q = numv(f.qty), px = numv(f.price);
    if(!(q>0) || !(px>0)) return fail('Enter the quantity and the price.');
    const h0 = holdingOn(evs, f.date, tradeStart(pid, key, [...evs, {date:f.date}]).q);
    if(f.type==='sell' && q > h0 + 1e-9) return fail(`Only ${qf.format(h0)} held on that date, so ${qf.format(q)} can’t be sold.`);
    Object.assign(ev, {qty:q, price:px});
    if(f.mtf) ev.mtf = true;
  } else if(f.type==='bonus'){
    const a = numv(f.a), b = numv(f.b);
    if(!(a>0) || !(b>0)) return fail('Enter the bonus ratio, e.g. 1 bonus share for every 1 held.');
    Object.assign(ev, {a, b});
  } else {
    const n = numv(f.n);
    if(!(n>0) || n===1) return fail('Enter how many shares each share becomes, e.g. 5 for a 1:5 split.');
    ev.n = n;
  }
  const cur = TRADES.get(pid+'|'+key)||[];
  const e0 = f.editId ? cur.find(e=>e.id===f.editId) : null;
  const onlyMtf = e0 && (f.type==='buy' || f.type==='sell') && e0.date===ev.date && e0.type===ev.type && Math.abs((+e0.qty||0) - ev.qty) < 1e-9 && Math.abs((+e0.price||0) - ev.price) < 1e-9;
  const withMtf = e => { const o = {...e}; if(ev.mtf) o.mtf = true; else delete o.mtf; return o; };
  const next = onlyMtf ? cur.map(e=>e.id===f.editId ? withMtf(e) : e) : f.editId ? cur.map(e=>e.id===f.editId ? {...ev, id:e.id, seq:e.seq, ...(e.src==='mp' ? {src:'mp'} : {}), ...(e.asset ? {asset:e.asset} : {}), ...(e.folio ? {folio:e.folio} : {})} : e) : [...cur, ev];
  if(f.editId){   // a changed trade must not leave a later sale selling more than is held
    let bad = null; runTrades(sortEv(next), tradeStart(pid, key, next).q).forEach(e=>{ if(!bad && e.after < -1e-9) bad = e; });
    if(bad) return fail(`With this change, the sale on ${fmtDate(bad.date)} would sell more than was held. Fix that trade first.`);
  }
  f.msg = 'Saving…'; f.err = false; renderTable();
  try{
    await writeKey(pid, key, next); delete TF[k]; resetCaches(); renderAll();
  }catch(e){ fail(e && e.code==='invalid_argument' ? 'You don’t have permission to add trades here.' : 'The trade could not be saved. Try again.'); }
}
async function removeTrade(k, id){
  const {key, pid} = splitTk(k), next = (TRADES.get(pid+'|'+key)||[]).filter(e=>e.id!==id);
  trDel = null;
  let bad = null; if(!k.startsWith('pe|') && !k.startsWith('aif|')) runTrades(sortEv(next), tradeStart(pid, key, next).q).forEach(e=>{ if(!bad && e.after < -1e-9) bad = e; });
  if(bad){ TRMSG[k] = `This trade can’t be deleted: the sale on ${fmtDate(bad.date)} would then sell more than was held. Delete or edit that sale first.`; renderTable(); return; }
  delete TRMSG[k];
  try{ await writeKey(pid, key, next); }catch(e){}
  resetCaches(); renderAll();
}
let tradesIn = false;   // the first list of trades has arrived (holdings built from trades are complete)
function subscribeTrades(){
  if(!DB) return;
  const refresh = () => {
    tradesIn = true;
    rebuildTrades();
    const typing = document.activeElement && document.activeElement.closest && document.activeElement.closest('.tform');
    resetCaches();
    if(!typing) renderAll();
    if(window.ATCRouter) ATCRouter.syncTracker();   // a holding's address may work now that its trades are in
  };
  DB.collection('trades').onSnapshot(snap=>{
    TDOC.clear(); const fixes = [];
    snap.docs.forEach(d=>{ const v = d.exists ? thaw(d.data()) : null; if(!(v && v.pid && v.stock)) return;
      const stock = fixName(v.stock), k = v.pid+'|'+stock;
      let ev = Array.isArray(v.events) ? v.events : [], marked = false;
      ev = ev.map(e=> e && MTF_MARK.has(e.id) && !e.mtf ? (marked = true, {...e, mtf:true})
        : e && MTF_UNMARK.has(e.id) && e.mtf ? (marked = true, (({mtf, ...rest})=>rest)(e)) : e);
      TDOC.set(k, TDOC.has(k) ? mergeEvents(TDOC.get(k), ev) : ev);
      if(stock !== v.stock || marked) fixes.push({id:d.id, pid:v.pid, stock}); });
    refresh();
    if(fixes.length) fixTradeNames(fixes);
  }, ()=>{});
  subscribeClassify(); subscribeCA(); subscribeVals();
  DB.collection('mptx').onSnapshot(snap=>{
    MPX.clear();
    snap.docs.forEach(d=>{ const v = d.exists ? thaw(d.data()) : null; if(v && v.pid && v.assets) MPX.set(v.pid, v); });
    refresh();
  }, ()=>{});
}
document.addEventListener('click', e=>{
  const t = e.target;
  const add = t.closest('[data-tr-add]'); if(add){ const k = add.dataset.trAdd; TF[k] = {date:todayIso(), type:'buy', qty:'', price:'', a:'1', b:'1', n:'', mtf:false, msg:''}; renderTable(); document.getElementById(fid(k,'qty'))?.focus(); return; }
  const ed = t.closest('[data-tr-edit]'); if(ed){ const k = ed.dataset.trEdit, {key, pid} = splitTk(k), e0 = (TRADES.get(pid+'|'+key)||[]).find(x=>x.id===ed.dataset.ev); if(!e0) return;
    TF[k] = {editId:e0.id, date:e0.date, type:e0.type, qty:e0.qty!=null?String(e0.qty):'', price:e0.price!=null?String(e0.price):'', a:String(e0.a??1), b:String(e0.b??1), n:e0.n!=null?String(e0.n):'', mtf:!!e0.mtf, msg:''};
    trDel = null; renderTable(); document.getElementById(fid(k,'date'))?.focus(); return; }
  const cn = t.closest('[data-tr-cancel]'); if(cn){ delete TF[cn.dataset.trCancel]; renderTable(); return; }
  const sv = t.closest('[data-tr-save]'); if(sv){ saveTrade(sv.dataset.trSave); return; }
  const dl = t.closest('[data-tr-del]'); if(dl){ trDel = dl.dataset.trDel; renderTable(); return; }
  if(t.closest('[data-tr-del-no]')){ trDel = null; renderTable(); return; }
  const dy = t.closest('[data-tr-del-yes]'); if(dy){ removeTrade(dy.dataset.trDelYes, dy.dataset.ev); return; }
  if(t.closest('button, input, select, label, a, .xtr')) return;
  const tg = t.closest('[data-trk]'); if(tg){ const k = tg.dataset.trk; if(openTrades.has(k)) openTrades.delete(k); else openTrades.add(k); renderTable(); }
});
document.addEventListener('keydown', e=>{
  const tg = e.target.closest && e.target.closest('[data-trk-key]');
  if(tg && (e.key==='Enter' || e.key===' ')){ e.preventDefault(); const k = tg.dataset.trkKey; if(openTrades.has(k)) openTrades.delete(k); else openTrades.add(k); renderTable();
    document.querySelector(`[data-trk-key="${window.CSS&&CSS.escape?CSS.escape(k):k}"]`)?.focus(); }
});
document.addEventListener('input', e=>{
  const t = e.target, form = t.closest && t.closest('.tform'); if(!form || !t.dataset.tf) return;
  const f = TF[form.dataset.tk]; if(!f) return; f[t.dataset.tf] = t.type==='checkbox' ? t.checked : t.value;
  const amt = form.querySelector('.tamt');
  if(amt && (t.dataset.tf==='qty' || t.dataset.tf==='price')) amt.textContent = numv(f.qty)>0 && numv(f.price)>0 ? money(numv(f.qty)*numv(f.price)) : '—';
});
document.addEventListener('change', e=>{
  const t = e.target, form = t.closest && t.closest('.tform'); if(!form || !t.dataset.tf) return;
  const f = TF[form.dataset.tk]; if(f) f[t.dataset.tf] = t.type==='checkbox' ? t.checked : t.value;
  if(['type','date','a','b','n'].includes(t.dataset.tf)){ renderTable(); document.getElementById(t.id)?.focus(); }
});

/* ================================================================
   TRADE HISTORY UPLOAD (Excel or CSV) into a chosen portfolio
   Recognises common column names (MProfit, brokers or a simple sheet):
   Date · Stock / Asset Name / Scrip · Type (Buy, Sell, Bonus, Split) ·
   Quantity · Price / Rate · Amount (optional) · Ratio (optional, for bonus/split).
   Saving replaces the trade history of the stocks in the file; other stocks keep theirs.
   ================================================================ */
let trTarget = '', trPending = null;
const H_ALIASES = {
  date:['date','trade date','trans date','trans. date','transaction date','txn date','order date','deal date','execution date'],
  stock:['asset name','stock','stock name','scrip','scrip name','security','security name','company','company name','instrument','symbol','name'],
  type:['type','trans type','trans. type','transaction type','txn type','trade type','buy/sell','buy / sell','b/s','action','side'],
  qty:['quantity','qty','qty.','shares','units','no. of shares','traded qty'],
  price:['price','rate','trade price','price per share','unit price','avg price','avg. price','buy price','sell price','pur. price','purchase price','trans. price'],
  amount:['amount','amt','amt.','value','trade value','net amount','gross amount','total','total amount','amt. invested','consideration'],
  ratio:['ratio','split ratio','bonus ratio'],
};
const normH = s => String(s??'').toLowerCase().replace(/\s+/g,' ').trim();
function mapHeader(row){
  const H = row.map(normH), m = {};
  for(const [k, al] of Object.entries(H_ALIASES)){
    let i = H.findIndex(h=>al.includes(h));
    if(i<0) i = H.findIndex(h=>h && al.some(a=>a.length>3 && h.includes(a)));
    if(i>=0 && !Object.values(m).includes(i)) m[k] = i;
  }
  return m;
}
const MON = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12};
function parseTradeDate(v){
  if(v==null || v==='') return null;
  const ok = (y,m,d) => (y>1900 && m>=1 && m<=12 && d>=1 && d<=31) ? `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}` : null;
  if(typeof v==='number'){ if(v<1 || v>80000) return null; const dt = new Date(Math.round((v-25569)*864e5)); return ok(dt.getUTCFullYear(), dt.getUTCMonth()+1, dt.getUTCDate()); }
  if(v instanceof Date && !isNaN(v)) return ok(v.getFullYear(), v.getMonth()+1, v.getDate());
  const s = String(v).trim(); let m;
  if((m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))) return ok(+m[1], +m[2], +m[3]);
  if((m = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/))) return ok(+m[3] < 100 ? 2000 + +m[3] : +m[3], +m[2], +m[1]);   // Indian order: dd/mm/yyyy
  if((m = s.match(/^(\d{1,2})[-\s\/]([A-Za-z]{3,4})[A-Za-z]*[-\s\/,]+(\d{2,4})/))) return ok(+m[3] < 100 ? 2000 + +m[3] : +m[3], MON[m[2].toLowerCase()]||0, +m[1]);
  return null;
}
function parseTradeType(v, qty){
  const t = normH(v);
  if(/bonus/.test(t)) return 'bonus';
  if(/split|sub-?division/.test(t)) return 'split';
  if(/sell|sale|sold|redeem|redemption|transfer out|^s$|^sl$/.test(t)) return 'sell';
  if(/buy|purchase|bought|ipo|allot|transfer in|opening|^b$|^p$/.test(t)) return 'buy';
  if(!t && qty!=null) return qty < 0 ? 'sell' : 'buy';
  return null;
}
const nameKey = s => normH(gluedSuffix(normH(s))).replace(/&/g,' and ').replace(/\b(ltd|limited|pvt|private|the|inc|co|company|india)\b\.?/g,' ').replace(/[^a-z0-9]+/g,'');
function matchStock(name, pid){
  const held = (P(pid)?.stocks || []).map(r=>r[0]);
  const exact = held.find(h=>normH(h)===normH(name)); if(exact) return exact;
  const k = nameKey(name); return held.find(h=>nameKey(h)===k) || Object.keys(STOCKS).find(h=>nameKey(h)===k) || null;
}
function parseTradeRows(rows){
  let hi = -1, map = null;
  for(let i=0; i<Math.min(rows.length, 40); i++){
    const r = rows[i]; if(!Array.isArray(r)) continue;
    const m = mapHeader(r); if(m.date!=null && m.stock!=null && m.qty!=null){ hi = i; map = m; break; }
  }
  if(hi<0) throw new Error('No trade table was found. The sheet needs columns for Date, Stock (or Asset Name), Quantity and Price, plus Type (Buy / Sell / Bonus / Split).');
  const out = [], skipped = [];
  rows.slice(hi+1).forEach((r, j)=>{
    if(!Array.isArray(r) || r.every(c=>c==null || String(c).trim()==='')) return;
    const line = hi + j + 2, cell = k => map[k]!=null ? r[map[k]] : null;
    const stock = String(cell('stock')??'').trim();
    if(!stock || /^(total|net worth|grand total)/i.test(stock) || /^powered by/i.test(stock)) return;
    const date = parseTradeDate(cell('date')); let qty = numv(cell('qty'));
    const type = parseTradeType(cell('type'), qty);
    if(!date){ skipped.push(`Row ${line}: date not recognised`); return; }
    if(!type){ skipped.push(`Row ${line}: type “${cell('type')}” not recognised`); return; }
    if(qty!=null) qty = Math.abs(qty);
    const ev = {stock, date, type};
    if(type==='buy' || type==='sell'){
      let px = numv(cell('price')); const amt = numv(cell('amount'));
      if(!(px>0) && amt && qty) px = Math.abs(amt)/qty;
      if(!(qty>0) || !(px>0)){ skipped.push(`Row ${line}: quantity or price missing`); return; }
      Object.assign(ev, {qty, price:px});
    } else {
      const ratio = String(cell('ratio')??'').match(/(\d+(?:\.\d+)?)\s*[:\/]\s*(\d+(?:\.\d+)?)/);
      if(type==='bonus'){ if(ratio){ ev.a = +ratio[1]; ev.b = +ratio[2]; } else if(qty>0) ev.qty = qty; else { skipped.push(`Row ${line}: bonus needs a quantity or ratio`); return; } }
      else { if(ratio && +ratio[1]>0) ev.n = +ratio[2] / +ratio[1]; else if(qty>0) ev.qty = qty; else { skipped.push(`Row ${line}: split needs a quantity or ratio`); return; } }
    }
    out.push(ev);
  });
  return {trades: out, skipped};
}
function groupTrades(pid, trades){
  const g = new Map();
  trades.forEach((t, i)=>{
    const held = matchStock(t.stock, pid), key = held || t.stock;
    if(!g.has(key)) g.set(key, {stock:key, fileName:t.stock, held:!!(held && (P(pid)?.stocks||[]).some(r=>r[0]===held)), events:[]});
    const {stock, ...ev} = t;
    g.get(key).events.push({...ev, id:`u${i.toString(36)}${Math.random().toString(36).slice(2,6)}`, seq:i});
  });
  return [...g.values()].map(x=>{
    const pos = tradePosition(x.events.slice().sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.seq-b.seq));
    const h = (P(pid)?.stocks || []).find(r=>r[0]===x.stock);
    return {...x, pos, holdQty: h ? h[1] : 0, holdInv: h ? h[2] : 0};
  }).sort((a,b)=>a.stock.localeCompare(b.stock));
}
function renderTradeUpload(){
  const box = document.getElementById('tru-body'); if(!box) return;
  const on = !!trTarget;
  box.innerHTML = `
    <div class="step"><span class="stepn">1</span><b>Which portfolio are these trades for?</b></div>
    <label class="fld" for="tru-target"><span>Portfolio</span>
      <select id="tru-target" data-tru="target">
        <option value="" ${!trTarget?'selected':''} disabled>Choose a portfolio…</option>
        ${PORTFOLIOS.map(p=>`<option value="${esc(p.id)}" ${trTarget===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}
      </select></label>
    <div class="step"><span class="stepn">2</span><b>Choose the trade history file</b></div>
    <label class="drop ${on?'':'off'}" id="tru-drop" for="tru-file">
      <svg width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 10.5V2.5M4.5 6L8 2.5 11.5 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.5 11v1.5A1.5 1.5 0 004 14h8a1.5 1.5 0 001.5-1.5V11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      <span>${on ? `<b>Choose an .xlsx or .csv file</b> or drop it here · trades go into <b>${esc(P(trTarget)?.name||'')}</b>` : 'Choose the portfolio in step 1 first'}</span>
      <input type="file" id="tru-file" accept=".xlsx,.xls,.csv" ${on?'':'disabled'}>
    </label>
    <div id="tru-preview"></div>`;
  const f = document.getElementById('tru-file'), drop = document.getElementById('tru-drop');
  f.addEventListener('change', ()=>{ handleTradeFile(f.files[0]); f.value = ''; });
  drop.addEventListener('dragover', e=>{ e.preventDefault(); if(trTarget) drop.classList.add('over'); });
  drop.addEventListener('dragleave', ()=>drop.classList.remove('over'));
  drop.addEventListener('drop', e=>{ e.preventDefault(); drop.classList.remove('over'); if(trTarget) handleTradeFile(e.dataTransfer.files[0]); });
  renderTradePreview();
}
async function handleTradeFile(file){
  if(!file || !trTarget) return;
  const prev = document.getElementById('tru-preview');
  prev.innerHTML = `<p class="msg">Reading ${esc(file.name)}…</p>`;
  let X; try{ X = await loadXLSX(); }catch(e){ prev.innerHTML = `<p class="msg err">${esc(e.message)}</p>`; return; }
  try{
    const wb = X.read(await file.arrayBuffer(), {type:'array'});
    let parsed = null, lastErr = null;
    for(const sn of wb.SheetNames){
      try{ parsed = parseTradeRows(X.utils.sheet_to_json(wb.Sheets[sn], {header:1, defval:null, raw:true})); if(parsed.trades.length) break; }
      catch(e){ lastErr = e; }
    }
    if(!parsed) throw lastErr || new Error('No trades were found in this file.');
    if(!parsed.trades.length) throw new Error(parsed.skipped.length ? `No rows could be read. ${parsed.skipped.slice(0,3).join('; ')}` : 'No trades were found in this file.');
    trPending = {file:file.name, pid:trTarget, groups:groupTrades(trTarget, parsed.trades), skipped:parsed.skipped, count:parsed.trades.length};
  }catch(e){ trPending = {file:file.name, error:e.message || 'This file could not be read.'}; }
  renderTradePreview();
}
function renderTradePreview(){
  const box = document.getElementById('tru-preview'); if(!box) return;
  const x = trPending; if(!x){ box.innerHTML = ''; return; }
  if(x.error){ box.innerHTML = `<p class="msg err">${esc(x.file)}: ${esc(x.error)}</p>`; return; }
  if(x.pid!==trTarget){ box.innerHTML = `<p class="msg warnc">You changed the portfolio. Choose the file again to read it for ${esc(P(trTarget)?.name||'')}.</p>`; return; }
  const dates = x.groups.flatMap(g=>g.events.map(e=>e.date)).sort();
  const matched = x.groups.filter(g=>Math.abs(g.pos.qty - g.holdQty) < 1e-6 && g.holdQty>0).length;
  const notHeld = x.groups.filter(g=>!g.holdQty).length;
  const fq = q => Number.isInteger(q) ? qf.format(q) : uf.format(q);
  const existing = x.groups.filter(g=>(TRADES.get(x.pid+'|'+g.stock)||[]).length).length;
  box.innerHTML = `
    <div class="tru-sum"><span><b>${x.count}</b> trades · <b>${x.groups.length}</b> stocks · ${fmtDate(dates[0])} to ${fmtDate(dates[dates.length-1])}</span>
      <span><b class="up">${matched}</b> match the current holding · ${x.groups.length - matched - notHeld ? `<b class="warnc">${x.groups.length - matched - notHeld}</b> differ · ` : ''}${notHeld ? `${notHeld} not in current holdings` : ''}</span>
      ${existing ? `<span class="msg warnc">${existing} stock${existing===1?' already has':'s already have'} trades saved; saving replaces them with this file.</span>` : ''}
      ${x.skipped.length ? `<details><summary class="msg warnc">${x.skipped.length} row${x.skipped.length===1?'':'s'} skipped</summary><p class="msg">${x.skipped.slice(0,20).map(esc).join('<br>')}${x.skipped.length>20?'<br>…':''}</p></details>` : ''}</div>
    <div class="tr-scroll"><div class="tru-grid">
      <div class="tr-r tr-h"><span>Stock</span><span>Trades</span><span>Position from trades</span><span>Avg. buy price</span><span>Invested</span><span>Current holding</span><span>Status</span></div>
      ${x.groups.map(g=>{ const ok = g.holdQty>0 && Math.abs(g.pos.qty-g.holdQty)<1e-6;
        return `<div class="tr-r"><span>${esc(g.stock)}${g.fileName!==g.stock?` <small class="flat">(${esc(g.fileName)})</small>`:''}</span><span>${g.events.length}</span>
        <span>${fq(g.pos.qty)}</span><span>${g.pos.qty>0?price(g.pos.avg):'—'}</span><span>${g.pos.qty>0?money(g.pos.cost):'—'}</span>
        <span>${g.holdQty ? fq(g.holdQty) : '—'}</span>
        <span>${ok ? '<span class="ttag buy">Matches</span>' : !g.holdQty ? (g.pos.qty>0 ? '<span class="ttag sell">Not in holdings</span>' : '<span class="ttag split">Fully sold</span>') : `<span class="ttag sell">Differs by ${fq(g.pos.qty-g.holdQty)}</span>`}</span></div>`; }).join('')}
    </div></div>
    <div class="btnrow"><button type="button" class="btn primary" id="tru-save" ${tradeWritable()?'':'disabled'}>Save trade history into ${esc(P(x.pid)?.name||'')}</button>
      <button type="button" class="btn" id="tru-cancel">Cancel</button></div>
    <p class="msg" id="tru-msg" role="status"></p>`;
}
async function saveTradeUpload(){
  const x = trPending; if(!x || x.error) return;
  const msg = document.getElementById('tru-msg'), btn = document.getElementById('tru-save');
  btn.disabled = true; let done = 0;
  for(const g of x.groups){
    msg.className = 'msg'; msg.textContent = `Saving ${done+1} of ${x.groups.length}: ${g.stock}…`;
    try{ await DB.collection('trades').doc(tradeDocId(x.pid, g.stock)).set({pid:x.pid, stock:g.stock, events:g.events, source:'upload', file:x.file, updatedAt:new Date().toISOString()});
      TDOC.set(x.pid+'|'+g.stock, g.events); rebuildTrades(); done++; }
    catch(e){ msg.className = 'msg err'; msg.textContent = `Saved ${done} of ${x.groups.length}. ${e && e.code==='invalid_argument' ? 'You don’t have permission to add trades here.' : e && e.code==='quota_exceeded' ? 'The page’s storage is full.' : 'Saving stopped; try again.'}`; btn.disabled = false; return; }
  }
  resetCaches(); renderTabs(); renderSummary();
  const name = P(x.pid)?.name || '', pid = x.pid; trPending = null; trTarget = '';
  renderTradeUpload();
  document.getElementById('tru-preview').innerHTML = `<p class="msg ok">Saved the trade history of ${done} stock${done===1?'':'s'} into ${esc(name)}. Open a stock in that portfolio and click ${esc(name)} to see its trades. <button type="button" class="linkbtn" data-view="${esc(pid)}">Open ${esc(name)} →</button></p>`;
}
document.addEventListener('click', e=>{
  if(e.target.closest('#tru-save')){ saveTradeUpload(); return; }
  if(e.target.closest('#tru-cancel')){ trPending = null; renderTradePreview(); }
});
document.addEventListener('change', e=>{
  const t = e.target; if(!(t.dataset && t.dataset.tru==='target')) return;
  trTarget = t.value; renderTradeUpload(); document.getElementById('tru-target')?.focus();
});

/* ================================================================
   MPROFIT TRANSACTION EXPORT (CSV or Excel) into a chosen portfolio
   MProfit → Transactions → Export. Columns: Date, Trans. Type, Asset Type,
   Asset, Qty, Price, Amount (+ bank columns, ignored).
   Stocks & ETFs: buys, sells, bonus, split and dividends are saved as that
   stock's trade history (src 'mp'). The export is newer than the holdings
   report and has the full history, so the stock's position is rebuilt from it.
   Private equity: capital calls and distributions are kept for reference.
   Amount includes brokerage and charges, so the net rate is Amount ÷ Qty.
   ================================================================ */
let mpTarget = '', mpPending = null, mpBusy = false, mpDelAsk = false;
const MP_H = {
  date:['date','trans. date','trans date','transaction date','trade date'],
  ttype:['trans. type','trans type','transaction type','txn type','type'],
  atype:['asset type','asset class','instrument type'],
  asset:['asset','asset name','scrip','security','stock','name'],
  qty:['qty','qty.','quantity','units'],
  price:['price','rate','nav'],
  amount:['amount','amt','value'],
  folio:['folio / ref #','folio','folio no','folio no.','folio number'],
};
function mpAsset(t){ const s = normH(t);
  if(/private equity|unlisted|pre-?ipo/.test(s)) return 'pe';
  if(/ppf|epf|provident/.test(s)) return 'retire';
  if(/mutual/.test(s)) return 'mf';
  if(/stock|equit|etf|share/.test(s)) return 'stocks';
  if(/\baif\b|alternative/.test(s)) return 'aif';
  return 'other'; }
const MP_ANAME = {other:'This asset type'};
function mpType(v){ const t = normH(v);
  if(/demerger\s*\(?new/.test(t)) return 'dmnew';
  if(/demerger/.test(t)) return 'demerger';
  if(/merged/.test(t)) return 'mergeout';          // old company's shares, replaced in a merger
  if(/merger|amalgamat/.test(t)) return 'mgnew';     // new company's shares, cost carried over
  if(/transfer(red)?\s*out/.test(t)) return 'xout';
  if(/transfer(red)?\s*in/.test(t)) return 'xin';
  if(/interest/.test(t)) return 'income';
  if(/write\s*-?off/.test(t)) return 'writeoff';
  if(/reinvest/.test(t)) return 'buy';
  if(/dividend/.test(t)) return 'div';
  if(/bonus/.test(t)) return 'bonus';
  if(/split|sub-?division|consolidat/.test(t)) return 'split';
  if(/sell|sale|sold|redeem|redemption|transfer out|switch out|buyback|buy back|withdraw/.test(t)) return 'sell';
  if(/buy|purchase|ipo|allot|transfer in|switch in|opening|rights|sip/.test(t)) return 'buy';
  if(/investment|deposit|contribution/.test(t)) return 'deposit';
  return null; }
function parseMpRows(rows){
  let hi = -1, m = null;
  for(let i=0; i<Math.min(rows.length, 30); i++){
    const r = rows[i]; if(!Array.isArray(r)) continue;
    const H = r.map(normH), map = {};
    for(const [k, al] of Object.entries(MP_H)){ const j = H.findIndex((h,ix)=>al.includes(h) && !Object.values(map).includes(ix)); if(j>=0) map[k] = j; }
    if(map.date!=null && map.ttype!=null && map.asset!=null && map.amount!=null && (map.atype!=null || H.some(h=>/trans\.? type/.test(h)))){ hi = i; m = map; break; }
  }
  if(hi<0) throw new Error('This isn’t an MProfit transaction export. It needs the columns Date, Trans. Type, Asset Type, Asset, Qty, Price and Amount.');
  const tx = [], skipped = [];
  rows.slice(hi+1).forEach((r, j)=>{
    if(!Array.isArray(r) || r.every(c=>c==null || String(c).trim()==='')) return;
    const line = hi + j + 2, cell = k => m[k]!=null ? r[m[k]] : null;
    const name = String(cell('asset')??'').trim().replace(/\s+/g,' ');
    if(!name || /^(total|grand total)/i.test(name)) return;
    const date = parseTradeDate(cell('date')), asset = m.atype!=null ? mpAsset(cell('atype')) : 'stocks';
    let type = mpType(cell('ttype'));
    const qty = Math.abs(numv(cell('qty'))||0), px = Math.abs(numv(cell('price'))||0), amount = Math.abs(numv(cell('amount'))||0);
    const folio = String(cell('folio')??'').trim();
    const tt = cell('ttype');
    if(!date){ skipped.push(`Row ${line}: date “${cell('date')}” not recognised`); return; }
    if(asset==='other'){ skipped.push(`Row ${line}: ${name} · ${MP_ANAME[asset]} rows aren’t imported yet`); return; }
    if(asset==='retire'){
      if(type==='deposit' || type==='buy'){ if(!(amount>0)){ skipped.push(`Row ${line}: ${name} · deposit without an amount`); return; } tx.push({line, date, type:'ppf', asset, name, qty:0, px:0, amount, folio}); return; }
      skipped.push(`Row ${line}: ${name} · PPF/EPF “${tt}” isn’t imported`); return;
    }
    if(type==='deposit') type = 'buy';
    if(type==='income') type = 'div';
    if(!type){ skipped.push(`Row ${line}: ${name} · “${tt}” isn’t imported`); return; }
    if(asset==='aif'){   // AIFs are tracked by amount; units are often not given
      if(!(amount>0)) return;
      if(!['buy','sell','div','xin','xout'].includes(type)){ skipped.push(`Row ${line}: ${name} · AIF “${tt}” isn’t imported`); return; }
      tx.push({line, date, type: type==='xin' ? 'buy' : type==='xout' ? 'sell' : type, asset, name, qty, px, amount, folio}); return;
    }
    if(type==='div' && !(amount>0)){ skipped.push(`Row ${line}: ${name} · dividend without an amount`); return; }
    if(type!=='div' && !(qty>0)){ skipped.push(`Row ${line}: ${name} · “${tt}” without a quantity`); return; }
    tx.push({line, date, type, asset, name, qty, px, amount, folio});
  });
  return {tx, skipped};
}
function mpKey(t, pid){
  const pf = P(pid), k = nameKey(t.name);
  if(t.asset==='pe') return (pf?.pe||[]).map(r=>r[0]).find(n=>normH(n)===normH(t.name) || nameKey(n)===k) || t.name;
  if(t.asset==='retire') return (pf?.retire||[]).map(r=>r[0]).find(n=>normH(n)===normH(t.name)) || t.name;
  if(t.asset==='mf'){ if(FUNDS[t.name]) return t.name; return Object.keys(FUNDS).find(n=>nameKey(n)===k || nameKey(FUNDS[n].name||'')===k) || t.name; }
  return matchStock(t.name, pid) || fixName(t.name);
}
// Same-day order: purchases first, then splits and demergers, then sales (a file can list an intraday sale above its purchase)
const MP_RANK = {buy:0, dmnew:0, mgnew:0, xin:0, ppf:0, div:0, split:1, demerger:1, mergeout:1, bonus:1.5, sell:2, writeoff:2, xout:2};
function mpEvent(t, id, seq){
  let ev;
  if(t.type==='div') ev = {date:t.date, type:'div', amount:+t.amount.toFixed(2)};
  else if(t.type==='ppf') ev = {date:t.date, type:'ppf', amount:+t.amount.toFixed(2)};
  else if(t.asset==='aif') ev = {date:t.date, type:t.type, qty:t.qty, price:t.qty ? +(t.amount/t.qty).toFixed(6) : 0, amount:+t.amount.toFixed(2)};
  else if(['buy','sell','dmnew','mgnew','xin'].includes(t.type)){ const net = t.amount > 0 ? t.amount/t.qty : t.px;
    ev = {date:t.date, type:t.type==='sell'?'sell':'buy', qty:t.qty, price:+net.toFixed(6), wap:t.px || +net.toFixed(4), amount:+t.amount.toFixed(2)};
    if(t.type==='dmnew') ev.dm = true; if(t.type==='mgnew') ev.mg = true; if(t.type==='xin') ev.xin = true; }
  else if(t.type==='mergeout' || t.type==='xout') ev = {date:t.date, type:t.type, qty:t.qty, amount:+t.amount.toFixed(2)};   // shares leave at their cost, no gain or loss
  else if(t.type==='writeoff') ev = {date:t.date, type:'writeoff', qty:t.qty, price:0, amount:+t.amount.toFixed(2)};
  else if(t.type==='split') ev = {date:t.date, type:'split', to:t.qty};          // MProfit gives the holding after the split
  else if(t.type==='demerger') ev = {date:t.date, type:'demerger', to:t.qty, cost:+t.amount.toFixed(2)};   // holding and its cost after the demerger
  else ev = {date:t.date, type:'bonus', qty:t.qty};                                 // bonus shares received
  Object.assign(ev, {id, src:'mp', seq});
  if(t.asset!=='stocks') ev.asset = t.asset;
  if(t.folio && (t.asset==='mf' || t.asset==='aif')) ev.folio = t.folio;
  return ev;
}
function mpGroups(pid, tx){
  const desc = tx.length > 1 && tx[0].date > tx[tx.length-1].date, N = tx.length, g = new Map();
  tx.forEach((t, i)=>{
    const key = mpKey(t, pid), gk = t.asset + '|' + key, ord = desc ? N - i : i + 1, seq = MP_RANK[t.type]*100000 + ord;
    if(!g.has(gk)) g.set(gk, {key, asset:t.asset, fileName:t.name, events:[]});
    g.get(gk).events.push(mpEvent(t, `mp-${t.date}-${t.type}-${ord}`, seq));
  });
  // A merger keeps the old company's purchase lots: the new shares get one lot per old lot, each with its own cost.
  const groups = [...g.values()]; groups.forEach(x=>x.events.sort(evOrder));
  groups.forEach(B=>{
    B.events = B.events.flatMap(ev=>{
      if(!(ev.mg && ev.qty > 0)) return [ev];
      const cands = groups.filter(A=>A!==B && A.asset===B.asset).flatMap(A=>A.events.filter(o=>o.type==='mergeout' && o.date===ev.date).map(o=>({A, o})));
      const hit = cands.find(c=>Math.abs((c.o.amount||0) - ev.amount) < 1) || (cands.length===1 ? cands[0] : null);
      if(!hit) return [ev];
      const h = {lots:[], f:1}; for(const o of hit.A.events){ if(o===hit.o) break; lotStep(h, o, false); }
      const q0 = lotsQ(h), c0 = lotsC(h); if(!(q0 > 0) || h.lots.length < 2) return [ev];
      const r = ev.qty/q0, k = c0 > 0 && ev.amount > 0 ? ev.amount/c0 : 1;
      return h.lots.map((l, j)=>{ const q = l.q*r, c = l.c*k; return {...ev, id:`${ev.id}-${j}`, ...(l.d ? {ld:l.d} : {}), qty:+q.toFixed(6), price:q ? +(c/q).toFixed(6) : 0, amount:+c.toFixed(2), seq:ev.seq + j/1000}; });
    });
  });
  const pf = P(pid);
  return groups.map(x=>{
    x.events.sort(evOrder);
    if(x.asset==='aif'){
      const a = aifPos(x.events), rep = (pf?.aif||[]).find(r=>r[0]===x.key), vk = valKey(REPORT_VAL.aif, x.key);
      return {...x, ...a, put:x.events.filter(e=>e.type==='buy').reduce((s,e)=>s+e.amount,0), back:x.events.filter(e=>e.type==='sell').reduce((s,e)=>s+e.amount,0),
        value: vk ? a.cost*REPORT_VAL.aif[vk].ratio : a.cost, valued:!!vk, rep: rep ? {inv:rep[2], cur:rep[3]} : null};
    }
    if(x.asset==='retire'){
      const v = ppfValue(x.events, /\bEPF\b|provident/i.test(x.key) ? EPF_RATE : PPF_RATE, ASOF);
      const rep = (pf?.retire||[]).find(r=>r[0]===x.key);
      return {...x, inv:v.inv, bal:v.bal, rep: rep ? {inv:rep[1], cur:rep[2]} : null};
    }
    const h = {lots:[], f:1}; let over = false;
    x.events.forEach(e=>{ if((e.type==='sell' || e.type==='writeoff') && e.qty > lotsQ(h) + 1e-6) over = true; lotStep(h, e, false); });
    const q = lotsQ(h) < 1e-9 ? 0 : lotsQ(h), inv = q ? lotsC(h) : 0;
    const realized = h.realized||0, sold = h.soldQty||0, div = h.div||0;
    if(x.asset==='pe'){
      const put = x.events.filter(e=>e.type==='buy').reduce((a,e)=>a+(+e.amount||0),0), back = x.events.filter(e=>e.type==='sell').reduce((a,e)=>a+(+e.amount||0),0);
      const rep = (pf?.pe||[]).find(r=>r[0]===x.key);
      return {...x, put, back, q, inv, rep: rep ? {q:rep[1], inv:rep[2], cur:rep[3]} : null};
    }
    const rep = (x.asset==='mf' ? pf?.mf : pf?.stocks)?.find(r=>r[0]===x.key);
    const repQ = rep ? rep[1] : null;
    const status = over ? 'over' : repQ!=null && Math.abs(repQ - q) < (x.asset==='mf' ? 0.01 : 1e-6) ? 'match' : q===0 && sold ? 'sold' : repQ==null && q>0 ? 'new' : q===0 ? 'divonly' : 'diff';
    return {...x, q, inv, realized, sold, div, repQ, status};
  }).sort((a,b)=>{ const o = {stocks:0, mf:1, pe:2, aif:3, retire:4}; return (o[a.asset]-o[b.asset]) || a.key.localeCompare(b.key); });
}
function mpGuess(fname){
  const f = normH(fname).replace(/\.(csv|xlsx?)$/,'').replace(/[^a-z0-9]/g,''); let best = null;
  // the portfolio name usually ends the file name (MProfit_Transaction_Export_<group>_<portfolio>)
  PORTFOLIOS.forEach(p=>[p.name, p.source].filter(Boolean).forEach(nm=>{ const n = normH(nm).replace(/[^a-z0-9]/g,'');
    const score = n && f.endsWith(n) ? 1000 + n.length : n.length >= 4 && f.includes(n) ? n.length : 0;
    if(score && (!best || score > best.s)) best = {id:p.id, s:score}; }));
  return best ? best.id : null;
}
const mpImported = pid => [...TRADES].filter(([k])=>k.startsWith(pid+'|')).reduce((a,[,evs])=>a + evs.filter(e=>e.src==='mp').length, 0);
function renderMpUpload(){
  const box = document.getElementById('mptx-body'); if(!box) return;
  const on = !!mpTarget, had = on ? mpImported(mpTarget) : 0;
  box.innerHTML = `
    <div class="step"><span class="stepn">1</span><b>Which portfolio are these transactions for?</b></div>
    <label class="fld" for="mp-target"><span>Portfolio</span>
      <select id="mp-target" data-mp="target">
        <option value="" ${!mpTarget?'selected':''} disabled>Choose a portfolio…</option>
        ${PORTFOLIOS.map(p=>`<option value="${esc(p.id)}" ${mpTarget===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}
      </select></label>
    ${had ? `<p class="msg">${esc(P(mpTarget).name)} already has <b>${had}</b> MProfit transaction${had===1?'':'s'}. Uploading a new export replaces them.
      ${!tradeWritable() ? '' : mpDelAsk ? ` <span class="tr-ask">Remove them?</span> <button type="button" class="btn danger sm" id="mp-del-yes">Remove</button> <button type="button" class="btn sm" id="mp-del-no">Keep</button>`
        : ` <button type="button" class="btn sm del" id="mp-del">Remove MProfit transactions</button>`}</p>` : ''}
    <div class="step"><span class="stepn">2</span><b>Choose the MProfit transaction export</b></div>
    <label class="drop ${on?'':'off'}" id="mp-drop" for="mp-file">
      <svg width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 10.5V2.5M4.5 6L8 2.5 11.5 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.5 11v1.5A1.5 1.5 0 004 14h8a1.5 1.5 0 001.5-1.5V11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      <span>${on ? `<b>Choose the .csv or .xlsx export</b> or drop it here · transactions go into <b>${esc(P(mpTarget)?.name||'')}</b>` : 'Choose the portfolio in step 1 first'}</span>
      <input type="file" id="mp-file" accept=".csv,.xlsx,.xls" ${on?'':'disabled'}>
    </label>
    <div id="mp-preview"></div>`;
  const f = document.getElementById('mp-file'), drop = document.getElementById('mp-drop');
  f.addEventListener('change', ()=>{ handleMpFile(f.files[0]); f.value = ''; });
  drop.addEventListener('dragover', e=>{ e.preventDefault(); if(mpTarget) drop.classList.add('over'); });
  drop.addEventListener('dragleave', ()=>drop.classList.remove('over'));
  drop.addEventListener('drop', e=>{ e.preventDefault(); drop.classList.remove('over'); if(mpTarget) handleMpFile(e.dataTransfer.files[0]); });
  renderMpPreview();
}
async function handleMpFile(file){
  if(!file || !mpTarget) return;
  const prev = document.getElementById('mp-preview');
  prev.innerHTML = `<p class="msg">Reading ${esc(file.name)}…</p>`;
  let X; try{ X = await loadXLSX(); }catch(e){ prev.innerHTML = `<p class="msg err">${esc(e.message)}</p>`; return; }
  try{
    const isCsv = /\.csv$/i.test(file.name) || file.type==='text/csv';
    // CSV is read as plain text so that dd/mm/yyyy dates aren't turned into US dates
    const wb = isCsv ? X.read(await file.text(), {type:'string', raw:true}) : X.read(await file.arrayBuffer(), {type:'array'});
    let parsed = null, lastErr = null;
    for(const sn of wb.SheetNames){
      try{ parsed = parseMpRows(X.utils.sheet_to_json(wb.Sheets[sn], {header:1, defval:null, raw:true})); if(parsed.tx.length) break; }
      catch(e){ lastErr = e; }
    }
    if(!parsed) throw lastErr || new Error('No transactions were found in this file.');
    if(!parsed.tx.length) throw new Error(parsed.skipped.length ? `No rows could be imported. ${parsed.skipped.slice(0,3).join('; ')}` : 'No transactions were found in this file.');
    mpPending = {file:file.name, pid:mpTarget, tx:parsed.tx, skipped:parsed.skipped, guess:mpGuess(file.name), groups:mpGroups(mpTarget, parsed.tx)};
  }catch(e){ mpPending = {file:file.name, error:e.message || 'This file could not be read.'}; }
  renderMpPreview();
}
const MP_STATUS = {
  match:['buy','Matches report'], sold:['split','Sold out'], new:['buy','New since report'],
  diff:['sell','Report differs'], over:['sell','Sells more than bought'], divonly:['split','Dividends only'],
};
function mpTable(list, pf, unit){
  const fq = q => Number.isInteger(q) ? qf.format(q) : uf.format(q);
  return `<div class="tr-scroll"><div class="tru-grid mp-grid">
    <div class="tr-r tr-h"><span>${unit==='units'?'Fund':'Stock'}</span><span>Transactions</span><span>${unit==='units'?'Units now':'Qty now'}</span><span>${unit==='units'?'Avg. NAV':'Avg. buy price'}</span><span>Invested</span><span>Booked on sales</span><span>Dividends</span><span>In report</span><span>Status</span></div>
    ${list.map(g=>{ const [c, l] = pf?.cleared && g.status==='new' ? ['buy','Held'] : MP_STATUS[g.status];
      return `<div class="tr-r"><span>${esc(g.key)}${normH(g.fileName)!==normH(g.key)?` <small class="flat">(${esc(g.fileName)})</small>`:''}</span><span>${g.events.length}</span>
      <span>${fq(g.q)}</span><span>${g.q>0?price(g.inv/g.q):'—'}</span><span>${g.q>0?money(g.inv):'—'}</span>
      <span class="${g.sold?tone(g.realized):''}">${g.sold?signed(g.realized):'—'}</span><span class="${g.div?'up':''}">${g.div?money(g.div):'—'}</span>
      <span>${g.repQ!=null ? fq(g.repQ) : '—'}</span><span><span class="ttag ${c}">${l}</span></span></div>`; }).join('')}
  </div></div>`;
}
function renderMpPreview(){
  const box = document.getElementById('mp-preview'); if(!box) return;
  const x = mpPending; if(!x){ box.innerHTML = ''; return; }
  if(x.error){ box.innerHTML = `<p class="msg err">${esc(x.file)}: ${esc(x.error)}</p>`; return; }
  if(x.pid!==mpTarget){ x.pid = mpTarget; x.groups = mpGroups(mpTarget, x.tx); }
  const pf = P(x.pid), by = a => x.groups.filter(g=>g.asset===a);
  const st = by('stocks'), mf = by('mf'), pe = by('pe'), rt = by('retire'), af = by('aif');
  const held = st.filter(g=>g.q>0 || g.status==='over'), gone = st.filter(g=>!(g.q>0) && g.status!=='over');
  const n = (...t) => x.tx.filter(e=>t.includes(e.type)).length, dates = x.tx.map(t=>t.date).sort();
  const divs = [...st, ...mf].reduce((a,g)=>a+g.div,0), booked = [...st, ...mf].reduce((a,g)=>a+g.realized,0);
  const notInFile = (pf?.stocks||[]).filter(r=>!st.some(g=>g.key===r[0])).map(r=>r[0]);
  const changed = [...st, ...mf].filter(g=>g.status!=='match' && g.status!=='divonly');
  const guessName = x.guess && x.guess!==x.pid ? P(x.guess)?.name : '';
  const fq = q => Number.isInteger(q) ? qf.format(q) : uf.format(q);
  const other = [[n('split'),'splits'],[n('bonus'),'bonus'],[n('demerger','dmnew'),'demerger'],[n('writeoff'),'write-off'],[n('ppf'),'PPF/EPF deposits']].filter(([c])=>c).map(([c,l])=>`<b>${c}</b> ${l}`).join(' · ');
  box.innerHTML = `
    ${guessName ? `<p class="msg warnc">The file name points to <b>${esc(guessName)}</b>, but you chose ${esc(pf?.name||'')}. <button type="button" class="linkbtn" id="mp-use-guess">Use ${esc(guessName)} instead</button></p>` : ''}
    <div class="tru-sum"><span><b>${x.tx.length}</b> transactions · ${fmtDate(dates[0])} to ${fmtDate(dates[dates.length-1])} · <b>${n('buy','dmnew')}</b> buys · <b>${n('sell')}</b> sells${n('div')?` · <b>${n('div')}</b> dividends (${money(divs)})`:''}${other?` · ${other}`:''}</span>
      <span><b>${held.length}</b> stocks held${gone.length?` · <b>${gone.length}</b> sold out`:''}${mf.length?` · <b>${mf.length}</b> mutual fund${mf.length===1?'':'s'}`:''}${pe.length?` · <b>${pe.length}</b> private equity`:''}${af.length?` · <b>${af.length}</b> AIF`:''}${rt.length?` · <b>${rt.length}</b> PPF/EPF`:''}${booked?` · booked gain / loss on sales <b class="${booked>=0?'up':'down'}">${signed(booked)}</b>`:''}</span>
      ${x.skipped.length ? `<details><summary class="msg warnc">${x.skipped.length} row${x.skipped.length===1?'':'s'} not imported</summary><p class="msg">${x.skipped.slice(0,25).map(esc).join('<br>')}${x.skipped.length>25?'<br>…':''}</p></details>` : ''}</div>
    ${held.length ? `<h4 class="mp-h">Stocks held</h4>${mpTable(held, pf, 'shares')}` : ''}
    ${gone.length ? `<details class="mp-gone"><summary><h4 class="mp-h">Sold out · ${gone.length} stock${gone.length===1?'':'s'} <span class="flat">· booked ${signed(gone.reduce((a,g)=>a+g.realized,0))}</span></h4></summary>${mpTable(gone, pf, 'shares')}</details>` : ''}
    ${mf.length ? `<h4 class="mp-h">Mutual funds</h4>${mpTable(mf, pf, 'units')}` : ''}
    ${pe.length ? `<h4 class="mp-h">Private equity <span class="flat">· ${pe.some(g=>g.rep) ? 'in the holdings report, so kept for reference' : 'holding built from transactions, valued at cost'}</span></h4>
    <div class="tr-scroll"><div class="tru-grid mp-pe">
      <div class="tr-r tr-h"><span>Company / fund</span><span>Transactions</span><span>Invested</span><span>Received back</span><span>Units held</span><span>Holding</span></div>
      ${pe.map(g=>`<div class="tr-r"><span>${esc(g.key)}</span><span>${g.events.length}</span><span>${money(g.put)}</span><span class="up">${money(g.back)}</span><span>${g.rep ? qf.format(g.rep.q ?? 0) : fq(g.q)}</span><span>${g.rep ? money(g.rep.cur) + ' (report)' : g.q > 0 ? money(g.inv) + ' at cost' : 'Fully exited'}</span></div>`).join('')}
    </div></div>` : ''}
    ${af.length ? `<h4 class="mp-h">AIF <span class="flat">· tracked by amount invested; value from the ${REPORT_VAL.asOf} MProfit report where known, otherwise cost</span></h4>
    <div class="tr-scroll"><div class="tru-grid mp-pe">
      <div class="tr-r tr-h"><span>Fund</span><span>Transactions</span><span>Invested</span><span>Withdrawn</span><span>Held at cost</span><span>Value</span></div>
      ${af.map(g=>`<div class="tr-r"><span>${esc(g.key)}</span><span>${g.events.length}</span><span>${money(g.put)}</span><span class="up">${g.back?money(g.back):'—'}</span><span>${g.cost>0?money(g.cost):'Fully exited'}</span><span>${g.cost>0?money(g.value)+(g.valued?'':' at cost'):`booked ${signed(g.realized)}`}</span></div>`).join('')}
    </div></div>` : ''}
    ${rt.length ? `<h4 class="mp-h">PPF / EPF <span class="flat">· balance worked out from deposits with interest</span></h4>
    <div class="tr-scroll"><div class="tru-grid mp-pe">
      <div class="tr-r tr-h"><span>Account</span><span>Deposits</span><span>Total deposited</span><span>Interest so far</span><span>Balance today</span><span>In report</span></div>
      ${rt.map(g=>`<div class="tr-r"><span>${esc(g.key)}</span><span>${g.events.length}</span><span>${money(g.inv)}</span><span class="up">${money(g.bal-g.inv)}</span><span>${money(g.bal)}</span><span>${g.rep ? money(g.rep.cur) : '—'}</span></div>`).join('')}
    </div></div>` : ''}
    <div class="mp-notes">
      <p class="msg">${pf?.cleared ? 'Each holding’s quantity, average price and gains are built from its transactions, everywhere on the site.' : 'This export is newer than the holdings report, so each holding’s quantity, average price and gains are rebuilt from its transactions, everywhere on the site.'}${changed.length && !pf?.cleared ? ` That changes <b>${changed.length}</b>: ${changed.map(g=>esc(g.key)).join(', ')}.` : ''}${gone.length ? ' Fully sold stocks show as zero holdings when <b>Actions → Show zero holdings</b> is on.' : ''}</p>
      <p class="msg">Cost is worked out first in, first out, as in MProfit: a sale uses up the oldest shares first. A split keeps the cost and changes the quantity to the one in the file; a demerger moves part of the cost to the new company.</p>
      ${notInFile.length ? `<p class="msg">Not in this file, so kept as in the report: ${notInFile.map(esc).join(', ')}.</p>` : ''}
      ${st.some(g=>g.status==='over') ? `<p class="msg warnc">Some stocks sell more shares than the file buys; the file may start after their first purchase.</p>` : ''}
      <p class="msg">Contract-note and hand-entered trades are kept, and a trade already there (same date, type and quantity) isn’t added twice.</p>
    </div>
    <div class="btnrow"><button type="button" class="btn primary" id="mp-save" ${tradeWritable() && !mpBusy ?'':'disabled'}>Save ${x.tx.length} transactions into ${esc(pf?.name||'')}</button>
      <button type="button" class="btn" id="mp-cancel">Cancel</button></div>
    <p class="msg" id="mp-msg" role="status">${tradeWritable() ? '' : esc(writeBlocked() || 'Saving isn’t available right now.')}</p>`;
}
const sameTrade = (a, b) => a.date===b.date && a.type===b.type && (a.type==='div' || a.type==='ppf' ? Math.abs((+a.amount||0)-(+b.amount||0)) < 1 : Math.abs((+a.qty||0)-(+b.qty||0)) < 1e-6);
/* Earlier imports kept MProfit rows inside each holding's trades document; move them out. */
async function dropLegacyMp(pid){
  for(const [k, evs] of [...TDOC]){
    if(!k.startsWith(pid+'|') || !evs.some(e=>e.src==='mp')) continue;
    const key = k.slice(pid.length+1), own = evs.filter(e=>e.src!=='mp'), ref = DB.collection('trades').doc(tradeDocId(pid, key));
    if(own.length){ await ref.set({pid, stock:key, events:own, updatedAt:new Date().toISOString()}); TDOC.set(k, own); } else { await ref.delete(); TDOC.delete(k); }
  }
}
function mpDoc(x){
  let dup = 0; const assets = {};
  x.groups.forEach(g=>{
    const keep = (TDOC.get(x.pid+'|'+g.key)||[]).filter(e=>e.src!=='mp');
    const add = g.events.filter(ev=>!keep.some(k=>sameTrade(k, ev) || (k.src==='ca' && caSame(ev, k.type, k.date)))); dup += g.events.length - add.length;
    if(add.length) assets[g.key] = [...(assets[g.key]||[]), ...add];
  });
  return {doc:{pid:x.pid, file:x.file, count:x.tx.length, savedAt:new Date().toISOString(), assets}, dup};
}
async function saveMp(){
  const x = mpPending; if(!x || x.error || mpBusy) return;
  const pid = x.pid, msg = document.getElementById('mp-msg');
  mpBusy = true; document.getElementById('mp-save').disabled = true;
  const {doc, dup} = mpDoc(x);
  msg.className = 'msg'; msg.textContent = 'Saving…';
  try{
    if(JSON.stringify(doc).length > 950000) throw {code:'too_big'};
    await DB.collection('mptx').doc(pid).set(doc); MPX.set(pid, doc);
    await dropLegacyMp(pid); rebuildTrades();
  }catch(e){
    mpBusy = false; msg.className = 'msg err';
    msg.textContent = e && e.code==='invalid_argument' ? 'You don’t have permission to save trades here.' : e && e.code==='quota_exceeded' ? 'The page’s storage is full.' : e && e.code==='too_big' ? 'This file is too large to save in one go. Export a shorter date range from MProfit.' : 'Saving stopped; try again. Nothing is counted twice when you retry.';
    document.getElementById('mp-save').disabled = false; return;
  }
  mpBusy = false; mpPending = null;
  const name = P(pid)?.name || '', saved = x.tx.length - dup;
  resetCaches(); renderTabs(); renderSummary(); renderMpUpload();
  document.getElementById('mp-preview').innerHTML = `<p class="msg ok">Saved ${saved} transaction${saved===1?'':'s'} into ${esc(name)}${dup?` (${dup} already there from a contract note or by hand)`:''}. Holdings, gains and totals are updated everywhere. <button type="button" class="linkbtn" data-view="${esc(pid)}">Open ${esc(name)} →</button></p>`;
}
async function removeMp(pid){
  mpDelAsk = false;
  try{ if(MPX.has(pid)){ await DB.collection('mptx').doc(pid).delete(); MPX.delete(pid); } await dropLegacyMp(pid); }catch(e){}
  rebuildTrades(); resetCaches(); renderTabs(); renderSummary(); renderMpUpload();
}
document.addEventListener('click', e=>{
  const t = e.target;
  if(t.closest('#mp-save')){ saveMp(); return; }
  if(t.closest('#mp-cancel')){ mpPending = null; renderMpPreview(); return; }
  if(t.closest('#mp-use-guess')){ mpTarget = mpPending.guess; renderMpUpload(); return; }
  if(t.closest('#mp-del')){ mpDelAsk = true; renderMpUpload(); document.getElementById('mp-del-yes')?.focus(); return; }
  if(t.closest('#mp-del-no')){ mpDelAsk = false; renderMpUpload(); return; }
  if(t.closest('#mp-del-yes')){ removeMp(mpTarget); return; }
});
document.addEventListener('change', e=>{
  const t = e.target; if(!(t.dataset && t.dataset.mp==='target')) return;
  mpTarget = t.value; mpDelAsk = false; renderMpUpload(); document.getElementById('mp-target')?.focus();
});
/* ================================================================
   BREAKDOWN: long term vs short term, sector, market cap
   Holding period is worked out lot by lot from the purchase dates in the trade history
   (first in, first out). Indian rules: listed shares and equity funds turn long term after
   12 months; unlisted shares after 24 months; debt funds bought from 1 Apr 2023 are always
   short term (taxed at slab), earlier ones after 24 months.
   Sector and market-cap groups are Claude's classification (NSE industry, AMFI-style size:
   large ≈ top 100, mid ≈ 101–250, small below that, micro under ≈ ₹5,000 cr). Owners can change them.
   ================================================================ */
const CLASSIFY = {"Laurus Labs": ["Pharma & Healthcare", "Large"], "Neuland Laboratories": ["Pharma & Healthcare", "Small"], "Divi's Laboratories": ["Pharma & Healthcare", "Large"], "Sai Life Sciences": ["Pharma & Healthcare", "Mid"], "Shilpa Medicare": ["Pharma & Healthcare", "Small"], "Wockhardt": ["Pharma & Healthcare", "Mid"], "Onesource Specialty Pharma": ["Pharma & Healthcare", "Small"], "Orchid Pharma": ["Pharma & Healthcare", "Micro"], "Natco Pharma": ["Pharma & Healthcare", "Small"], "Ennature Bio Pharma": ["Pharma & Healthcare", "Micro"], "Jeena Sikho Lifecare": ["Pharma & Healthcare", "Small"], "Gujarat Fluorochemicals": ["Chemicals", "Mid"], "Navin Fluorine International": ["Chemicals", "Mid"], "Neogen Chemicals": ["Chemicals", "Small"], "GOCL Corporation": ["Chemicals", "Micro"], "India Glycols": ["Chemicals", "Micro"], "IOL Chemicals": ["Chemicals", "Small"], "Bodal Chemicals": ["Chemicals", "Micro"], "Alkyl Amines Chemicals": ["Chemicals", "Small"], "Aether Industries": ["Chemicals", "Small"], "Deepak Nitrite": ["Chemicals", "Small"], "Tatva Chintan Pharma Chem": ["Chemicals", "Micro"], "Styrenix Performance Materials": ["Chemicals", "Micro"], "SRF Limited": ["Chemicals", "Mid"], "Acutaas Chemicals": ["Chemicals", "Small"], "National Stock Exchange Of India": ["Capital Markets", "Unlisted"], "Computer Age Management Services": ["Capital Markets", "Small"], "BSE Ltd": ["Capital Markets", "Large"], "KFin Technologies": ["Capital Markets", "Small"], "ICICI Prudential Asset Management Company": ["Capital Markets", "Large"], "360 One Wam": ["Capital Markets", "Mid"], "HDFC Asset Management Company": ["Capital Markets", "Large"], "Motilal Oswal Financial": ["Capital Markets", "Mid"], "Central Depository Services (India)": ["Capital Markets", "Small"], "Nippon Life India Asset Management": ["Capital Markets", "Mid"], "Billionbrains Garage Ventures": ["Capital Markets", "Large"], "Prudent Corporate Advisory Services": ["Capital Markets", "Small"], "Piramal Finance": ["Banks & NBFCs", "Mid"], "Jio Financial Services": ["Banks & NBFCs", "Large"], "Shriram Finance": ["Banks & NBFCs", "Large"], "Paul Merchants": ["Banks & NBFCs", "Micro"], "One 97 Communications": ["Fintech & Internet", "Large"], "Eternal": ["Fintech & Internet", "Large"], "Meesho": ["Fintech & Internet", "Large"], "Nazara Technologies": ["Fintech & Internet", "Small"], "Urban Company": ["Fintech & Internet", "Small"], "TBO Tek": ["Fintech & Internet", "Small"], "Protean eGov Technologies": ["Fintech & Internet", "Small"], "Ather Energy": ["Automobile & Auto Parts", "Mid"], "Sona BLW Precision Forgings": ["Automobile & Auto Parts", "Mid"], "Sansera Engineering": ["Automobile & Auto Parts", "Small"], "Uniparts India": ["Automobile & Auto Parts", "Micro"], "Tata Motors": ["Automobile & Auto Parts", "Large"], "Tata Motors Passenger Vehicles": ["Automobile & Auto Parts", "Large"], "S J S Enterprises": ["Automobile & Auto Parts", "Small"], "SPR Auto Technologies": ["Automobile & Auto Parts", "Small"], "Indo-MIM": ["Automobile & Auto Parts", "Small"], "Sedemac Mechatronics": ["Automobile & Auto Parts", "Small"], "Siemens Energy India": ["Capital Goods", "Large"], "Larsen & Toubro": ["Capital Goods", "Large"], "VA Tech Wabag": ["Capital Goods", "Small"], "John Cockerill India": ["Capital Goods", "Micro"], "Technocraft Industries": ["Capital Goods", "Small"], "Grindwell Norton": ["Capital Goods", "Small"], "Shakti Pumps": ["Capital Goods", "Micro"], "Praj Industries": ["Capital Goods", "Micro"], "R R Kabel": ["Capital Goods", "Small"], "Azad Engineering": ["Aerospace & Defence", "Small"], "PTC Industries": ["Aerospace & Defence", "Mid"], "Unimech Aerospace and Manufacturing": ["Aerospace & Defence", "Small"], "Solar Industries India": ["Aerospace & Defence", "Large"], "Kaynes Technology India": ["Electronics (EMS)", "Small"], "Cyient DLM": ["Electronics (EMS)", "Small"], "Syrma SGS Technology": ["Electronics (EMS)", "Small"], "Avalon Technologies": ["Electronics (EMS)", "Small"], "Dixon Technologies (India)": ["Electronics (EMS)", "Mid"], "Amber Enterprises India": ["Electronics (EMS)", "Small"], "Lloyds Metals and Energy": ["Metals & Mining", "Mid"], "APL Apollo Tubes": ["Metals & Mining", "Mid"], "Gravita India": ["Metals & Mining", "Small"], "Nile Limited": ["Metals & Mining", "Micro"], "SG Mart": ["Metals & Mining", "Small"], "Lenskart Solutions": ["Consumer & Retail", "Large"], "Ethos": ["Consumer & Retail", "Small"], "Goldiam International": ["Consumer & Retail", "Micro"], "PC Jeweller": ["Consumer & Retail", "Small"], "Radico Khaitan": ["Food, Beverages & Spirits", "Mid"], "Tilaknagar Industries": ["Food, Beverages & Spirits", "Small"], "IGL Spirits": ["Food, Beverages & Spirits", "Micro"], "Sukhjit Starch": ["Food, Beverages & Spirits", "Micro"], "Inventurus Knowledge Solutions": ["IT & Services", "Small"], "Shadowfax Technologies": ["Logistics", "Small"], "Samhi Hotels": ["Hotels", "Micro"], "Vardhman Textiles": ["Textiles", "Small"], "Star Paper Mills": ["Paper, Films & Packaging", "Micro"], "Xpro India": ["Paper, Films & Packaging", "Micro"], "Garware Hi-Tech Films": ["Paper, Films & Packaging", "Small"], "Kama Holdings": ["Holding & Diversified", "Small"], "Vardhman Holdings": ["Holding & Diversified", "Micro"], "Jai Corp": ["Holding & Diversified", "Micro"], "Reliance Ind. Infrastructure": ["Holding & Diversified", "Micro"]};
const CAPS = ['Large','Mid','Small','Micro','Unlisted'];
const CAP_LABEL = {Large:'Large cap', Mid:'Mid cap', Small:'Small cap', Micro:'Micro cap', Unlisted:'Unlisted', '':'Not classified'};
const CAP_NOTE = {Large:'about the top 100 companies', Mid:'about 101st to 250th', Small:'below the top 250', Micro:'under about ₹5,000 cr', Unlisted:'not traded on an exchange'};
const BD_PAL = ['#2F6FD6','#0F8A72','#C2543B','#7A4BC4','#B58A0B','#C23E6A','#2A8FB8','#5E7F1F','#8A5A3C','#D06A9A','#3E5C99','#9C7A2E','#4E9A8B','#A04848','#6B6BB8','#7C8A99','#B0603A','#3F8F4F'];
const CAP_COL = {Large:'#2338A8', Mid:'#4C7BE0', Small:'#2E9E8C', Micro:'#B58A0B', Unlisted:'#C23E6A', '':'#7C8A99'};
let CLASS_OV = {s:{}, c:{}};       // owner changes, kept in the database (meta/classify)
let bdTab = 'term', bdOpen = new Set(), bdAll = false, bdEdit = false, bdSoonAll = false;
try{ const t = localStorage.getItem('rdv-bd'); if(['term','sector','cap'].includes(t)) bdTab = t; }catch(e){}
const sectorOf = n => CLASS_OV.s[n] || (CLASSIFY[n]||[])[0] || 'Not classified';
const capOf = n => CLASS_OV.c[n] || (CLASSIFY[n]||[])[1] || '';
const SECTORS = () => [...new Set([...Object.values(CLASSIFY).map(v=>v[0]), ...Object.values(CLASS_OV.s)])].sort();
const sectorCol = s => { const all = SECTORS(); const i = all.indexOf(s); return i < 0 ? '#7C8A99' : BD_PAL[i % BD_PAL.length]; };
function todayISO(){ const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
function ltDate(d, months){ const x = new Date(d+'T00:00:00'); const day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth()+months);
  x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth()+1, 0).getDate())); x.setDate(x.getDate()+1);
  return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`; }
const isDebtFund = n => /ultra short|liquid|overnight|money market|gilt|debt|bond|credit risk|duration|banking (and|&) psu|corporate|floater|arbitrage|savings fund|income fund/i.test(n) && !/balanced|equity|hybrid aggressive/i.test(n);
const bdRows = () => anType==='mtf' ? mtfPosRows(anPf) : (anPf==='all' ? PORTFOLIOS : [P(anPf)]).flatMap(p=>rawPositions(p)).filter(r=>!r.closed && r.qty > 1e-9 && anFilt(r));

function termData(){
  const today = todayISO(), soon = ltDate(today, 0) /* tomorrow */, in90 = (()=>{ const x = new Date(); x.setDate(x.getDate()+30); return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`; })();   // the next 30 days
  const tot = {lt:{inv:0,cur:0,n:0}, st:{inv:0,cur:0,n:0}, slab:{inv:0,cur:0,n:0}, unk:{inv:0,cur:0,n:0}};
  const rows = [];
  bdRows().filter(r=>['stocks','mf','pe'].includes(r.type)).forEach(r=>{
    const pu = r.qty ? r.cur/r.qty : 0, debt = r.type==='mf' && isDebtFund(r.key);
    const months = r.type==='pe' || (r.type==='stocks' && capOf(r.key)==='Unlisted') ? 24 : debt ? 24 : 12;
    const lots = r.lots && r.lots.length ? r.lots : null;
    const h = {r, lt:{q:0,inv:0,cur:0}, st:{q:0,inv:0,cur:0}, slab:{q:0,inv:0,cur:0}, unk:{q:0,inv:0,cur:0}, next:null, nextQ:0, soonQ:0, debt, months};
    const ratio = r.invested ? r.cur/r.invested : 1;   // unlisted holdings are valued as a whole, so each lot keeps the same value-to-cost ratio
    const add = (b, q, c) => { h[b].q += q; h[b].inv += c; h[b].cur += r.type==='pe' ? c*ratio : q*pu; };
    if(!lots) add('unk', r.qty, r.invested);
    else lots.forEach(l=>{
      if(!l.d){ add('unk', l.q, l.c); return; }
      if(debt && l.d >= '2023-04-01'){ add('slab', l.q, l.c); return; }
      const on = ltDate(l.d, months);
      if(today >= on) add('lt', l.q, l.c);
      else { add('st', l.q, l.c); if(!h.next || on < h.next){ h.next = on; h.nextQ = 0; } if(on===h.next) h.nextQ += l.q; if(on <= in90) h.soonQ += l.q; }
    });
    ['lt','st','slab','unk'].forEach(b=>{ if(h[b].q > 1e-9){ tot[b].inv += h[b].inv; tot[b].cur += h[b].cur; tot[b].n++; } });
    rows.push(h);
  });
  return {tot, rows, in90};
}
function bdCard(label, sub, t, cls){
  const g = t.cur - t.inv, p = t.inv ? g/t.inv*100 : 0;
  return `<div class="bd-card ${cls}"><span class="eyebrow">${label}</span><b class="bd-big">${money(t.cur)}</b>
    <span class="bd-line">Invested ${money(t.inv)} · ${t.n} holding${t.n===1?'':'s'}</span>
    <span class="bd-line ${tone(g)}">${signed(g)} · ${arrow(g)} ${pct(p)}</span><span class="bd-sub">${sub}</span></div>`;
}
function renderTerm(){
  const {tot, rows, in90} = termData(), fq = q => Number.isInteger(+q.toFixed(6)) ? qf.format(Math.round(q)) : uf.format(q);
  if(!rows.length) return `<p class="msg">No stocks, mutual funds or unlisted shares here.</p>`;
  const soon = rows.filter(h=>h.soonQ > 0).sort((a,b)=>a.next < b.next ? -1 : 1);
  const list = rows.slice().sort((a,b)=>(b.st.cur + b.slab.cur) - (a.st.cur + a.slab.cur) || b.lt.cur - a.lt.cur);
  const shown = bdAll ? list : list.slice(0, 25);
  const nm = h => `${esc(h.r.name)}${anPf==='all' ? `<small>${esc(P(h.r.pid).name)}</small>` : `<small>${T(h.r.type).label}</small>`}`;
  const cell = (b, show) => b.q > 1e-9 ? `<span class="num">${fq(b.q)}</span><span class="num ${tone(b.cur-b.inv)}">${signed(b.cur-b.inv)}</span>` : `<span class="num muted">—</span><span class="num muted">—</span>`;
  return `
    <div class="bd-cards">
      ${bdCard('Long term', 'Held more than 12 months (24 for unlisted shares). Gains taxed as LTCG.', tot.lt, 'lt')}
      ${bdCard('Short term', 'Held 12 months or less (24 for unlisted shares). Gains taxed as STCG.', tot.st, 'st')}
      ${tot.slab.n ? bdCard('Debt funds (slab rate)', 'Debt fund units bought from 1 Apr 2023: always short term, taxed at your slab.', tot.slab, 'slab') : ''}
      ${tot.unk.n ? bdCard('Purchase date not known', 'No trade history for these, so the holding period can’t be worked out.', tot.unk, 'unk') : ''}
    </div>
    ${soon.length ? `<h4 class="bd-h">Turning long term in the next 30 days</h4>
    <div class="bd-soon">${(bdSoonAll ? soon : soon.slice(0,12)).map(h=>`<div class="bd-chip"><b>${esc(h.r.name)}</b><span>${fq(h.nextQ)} on ${fmtDate(h.next)}</span>${anPf==='all'?`<small>${esc(P(h.r.pid).name)}</small>`:''}</div>`).join('')}${soon.length>12?`<button type="button" class="bd-chip more" id="bd-soon-all" aria-expanded="${bdSoonAll}">${bdSoonAll ? 'Show fewer' : `+${soon.length-12} more · show all`}</button>`:''}</div>` : ''}
    <h4 class="bd-h">By holding <span class="flat">· sorted by short-term value</span></h4>
    <div class="tr-scroll"><div class="bd-grid term">
      <div class="bd-r bd-hd"><span>Holding</span><span>Long-term qty</span><span>Long-term gain</span><span>Short-term qty</span><span>Short-term gain</span><span>Next to turn long term</span></div>
      ${shown.map(h=>{ const st = {q:h.st.q + h.slab.q + h.unk.q, inv:h.st.inv + h.slab.inv + h.unk.inv, cur:h.st.cur + h.slab.cur + h.unk.cur};
        return `<div class="bd-r"><span class="bd-name">${nm(h)}</span>${cell(h.lt)}${cell(st)}
        <span class="num">${h.slab.q > 1e-9 ? 'Slab rate (debt fund)' : h.next ? `${fq(h.nextQ)} on ${fmtDate(h.next)}` : h.unk.q > 1e-9 ? 'Date not known' : '—'}</span></div>`; }).join('')}
    </div></div>
    ${list.length > 25 ? `<button type="button" class="linkbtn" id="bd-all">${bdAll ? 'Show fewer' : `Show all ${list.length} holdings`}</button>` : ''}
    <p class="msg">Worked out from each purchase lot’s date, first in, first out, as on ${fmtDate(todayISO())}. Bonus shares count from their allotment date. For shares received in a transfer or demerger, the date in the MProfit file is used. This is a guide, not tax advice.</p>`;
}
function groupData(keyOf){
  const g = new Map(), stocks = bdRows().filter(r=>r.type==='stocks');
  stocks.forEach(r=>{ const k = keyOf(r.key);
    if(!g.has(k)) g.set(k, {k, inv:0, cur:0, day:0, names:new Map()});
    const x = g.get(k); x.inv += r.invested; x.cur += r.cur; x.day += r.dayPL||0;
    const s = x.names.get(r.key) || {name:r.key, inv:0, cur:0, day:0, pids:new Set()}; s.inv += r.invested; s.cur += r.cur; s.day += r.dayPL||0; s.pids.add(r.pid); x.names.set(r.key, s); });
  const total = [...g.values()].reduce((a,x)=>a+x.cur,0);
  const other = bdRows().filter(r=>r.type!=='stocks').reduce((a,r)=>{ a[r.type] = (a[r.type]||0) + r.cur; return a; }, {});
  return {groups:[...g.values()].map(x=>({...x, share: total ? x.cur/total*100 : 0})).sort((a,b)=>b.cur-a.cur), total, other};
}
function renderGroups(kind){
  const keyOf = kind==='sector' ? sectorOf : capOf, colOf = kind==='sector' ? sectorCol : (k=>CAP_COL[k]||CAP_COL['']);
  const lab = kind==='sector' ? (k=>k) : (k=>CAP_LABEL[k] || 'Not classified');
  const {groups, total, other} = groupData(keyOf);
  if(!groups.length) return `<p class="msg">No direct stock holdings here.</p>`;
  const edit = bdEdit && canSave===true;
  const otherTxt = Object.entries(other).filter(([,v])=>v>0).map(([t,v])=>`${T(t).label} ${money(v)}`).join(' · ');
  if(kind==='cap'){ groups.sort((a,b)=>{ const o = k => { const i = CAPS.indexOf(k); return i<0 ? 99 : i; }; return o(a.k)-o(b.k); }); }
  return `
    <div class="alloc big-alloc" role="img" aria-label="${groups.map(x=>`${lab(x.k)} ${x.share.toFixed(1)}%`).join(', ')}">
      ${groups.map(x=>`<span style="width:${x.share}%;background:${colOf(x.k)}" title="${esc(lab(x.k))} ${x.share.toFixed(1)}%"></span>`).join('')}</div>
    <div class="tr-scroll"><div class="bd-grid grp">
      <div class="bd-r bd-hd"><span>${kind==='sector'?'Sector':'Market cap'}</span><span>Stocks</span><span>Invested</span><span>Current value</span><span>Share</span><span>Day's gain</span><span>Total gain</span></div>
      ${groups.map(x=>{ const open = bdOpen.has(kind+'|'+x.k), pl = x.cur - x.inv;
        return `<button type="button" class="bd-r bd-g" data-bd-open="${esc(kind+'|'+x.k)}" aria-expanded="${open}">
          <span class="bd-name"><span class="dot" style="background:${colOf(x.k)}"></span>${esc(lab(x.k))}${kind==='cap' && CAP_NOTE[x.k] ? `<small>${CAP_NOTE[x.k]}</small>` : ''}</span>
          <span class="num">${x.names.size}</span><span class="num">${money(x.inv)}</span><span class="num">${money(x.cur)}</span>
          <span class="sharecell"><span class="sharebar" style="--c:${colOf(x.k)}"><span style="width:${x.share}%"></span></span><span class="num">${x.share.toFixed(1)}%</span></span>
          <span class="num ${tone(x.day)}">${signed(x.day)}</span>
          <span class="num ${tone(pl)}">${signed(pl)}<small>${pct(x.inv ? pl/x.inv*100 : 0)}</small></span></button>
          ${open ? [...x.names.values()].sort((a,b)=>b.cur-a.cur).map(s=>{ const sp = s.cur - s.inv;
            return `<div class="bd-r bd-sub-r"><span class="bd-name">${esc(s.name)}<small>${kind==='sector' ? esc(CAP_LABEL[capOf(s.name)]||'Not classified') : esc(sectorOf(s.name))}${anPf==='all' && s.pids.size>1 ? ` · in ${s.pids.size} portfolios` : ''}</small>
              ${edit ? `<span class="bd-edit"><select data-cls-s="${esc(s.name)}" aria-label="Sector of ${esc(s.name)}">${[...new Set([...SECTORS(), sectorOf(s.name)])].map(o=>`<option ${o===sectorOf(s.name)?'selected':''}>${esc(o)}</option>`).join('')}</select>
                <select data-cls-c="${esc(s.name)}" aria-label="Market cap of ${esc(s.name)}">${['', ...CAPS].map(o=>`<option value="${o}" ${o===capOf(s.name)?'selected':''}>${esc(CAP_LABEL[o])}</option>`).join('')}</select></span>` : ''}</span>
              <span></span><span class="num">${money(s.inv)}</span><span class="num">${money(s.cur)}</span><span class="num">${total ? (s.cur/total*100).toFixed(1) : 0}%</span>
              <span class="num ${tone(s.day)}">${signed(s.day)}</span><span class="num ${tone(sp)}">${signed(sp)}<small>${pct(s.inv ? sp/s.inv*100 : 0)}</small></span></div>`; }).join('') : ''}`; }).join('')}
    </div></div>
    <p class="msg">Direct stocks only (${money(total)}).${otherTxt ? ` Not included: ${otherTxt}.` : ''} Click a row to see its stocks. ${kind==='cap' ? 'Size groups follow the AMFI method (large ≈ top 100 by market value, mid ≈ next 150, small the rest; micro is under about ₹5,000 cr); they are Claude’s classification, so check any that look off.' : 'Sectors are Claude’s classification based on NSE industry groups.'}
      ${canSave===true ? `<button type="button" class="linkbtn" id="bd-edit">${bdEdit ? 'Done changing' : 'Change a sector or size group'}</button>` : ''}</p>`;
}
function renderBreakdown(){
  const box = document.getElementById('bd-body'); if(!box) return;
  document.querySelectorAll('#bd-tabs button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.bd===bdTab)));
  document.getElementById('bd-label').textContent = `${anPf==='all'?'All portfolios':P(anPf).name+"'s portfolio"}${anTypeName()} · ${bdTab==='term'?'long term vs short term':bdTab==='sector'?'sector-wise':'market-cap-wise'}`;
  box.innerHTML = bdTab==='term' ? renderTerm() : renderGroups(bdTab);
}
async function saveClassify(){
  try{ await DB.doc('meta/classify').set({s:CLASS_OV.s, c:CLASS_OV.c, updatedAt:new Date().toISOString()}); }catch(e){}
}
function subscribeClassify(){
  if(!DB) return;
  DB.doc('meta/classify').onSnapshot(s=>{ const v = s.exists ? thaw(s.data()) : null; CLASS_OV = {s:(v&&v.s)||{}, c:(v&&v.c)||{}}; if(view==='analytics') renderBreakdown(); }, ()=>{});
}
document.addEventListener('click', e=>{
  const t = e.target;
  const tab = t.closest('#bd-tabs button'); if(tab){ bdTab = tab.dataset.bd; bdAll = false; try{ localStorage.setItem('rdv-bd', bdTab); }catch(err){} renderBreakdown(); return; }
  if(t.closest('#bd-all')){ bdAll = !bdAll; renderBreakdown(); return; }
  if(t.closest('#bd-soon-all')){ bdSoonAll = !bdSoonAll; renderBreakdown(); document.getElementById('bd-soon-all')?.focus({preventScroll:true}); return; }
  if(t.closest('#bd-edit')){ bdEdit = !bdEdit; renderBreakdown(); return; }
  if(t.closest('.bd-edit')) return;
  const op = t.closest('[data-bd-open]'); if(op){ const k = op.dataset.bdOpen; bdOpen.has(k) ? bdOpen.delete(k) : bdOpen.add(k); renderBreakdown(); return; }
});
document.addEventListener('change', e=>{
  const t = e.target;
  if(t.dataset && t.dataset.clsS!=null){ const n = t.dataset.clsS; CLASS_OV = {...CLASS_OV, s:{...CLASS_OV.s, [n]:t.value}}; saveClassify(); renderBreakdown(); }
  else if(t.dataset && t.dataset.clsC!=null){ const n = t.dataset.clsC; CLASS_OV = {...CLASS_OV, c:{...CLASS_OV.c, [n]:t.value}}; saveClassify(); renderBreakdown(); }
});
/* ================================================================
   SORTING FOR EVERY TABLE
   Any table or grid on the page (other than the holdings and comparison tables, which sort
   themselves) gets clickable column headings: first click sorts (numbers and dates high to low,
   text A to Z), second click reverses, third click returns to the original order.
   Rows that belong to a row (a trade history under a portfolio, the stocks under a sector)
   move with it; total rows stay at the bottom. The choice is kept while the page is open.
   ================================================================ */
const SORT_KINDS = [
  {grid:'.tr-grid, .tru-grid, .bd-grid', head:'.tr-h, .bd-hd', row:'.tr-r, .bd-r', child:'.bd-sub-r', pin:'.tr-total'},
  {grid:'.xgrid', head:'.xh', row:'.xr', child:null, pin:'.xt'},
  {grid:'.arows', head:'.ahead', row:'.arow', child:null, pin:null},
];
const SORTS = {};   // table key -> {i, dir}
const SORT_MON = {jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,sept:8,oct:9,nov:10,dec:11};
function sortVal(cell){
  if(!cell) return null;
  const inp = cell.querySelector('input:not([type=hidden])');
  if(inp && !cell.querySelector('.bd-edit')) return textVal(inp.value);
  const sel = cell.querySelector('select:not(.bd-edit select)');
  if(sel && !cell.querySelector('.bd-edit')) return textVal(sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : '');
  const c = cell.cloneNode(true);
  c.querySelectorAll('small,select,.bd-edit,.tcount,.tag,.xhint,button,.sym-drop,.sort-ind,.dot,svg').forEach(x=>x.remove());
  return textVal(c.textContent);
}
function textVal(raw){
  const t = String(raw||'').replace(/\s+/g,' ').trim();
  if(!t || /^[—–-]$/.test(t)) return null;
  const dm = t.match(/(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)[a-z]* (\d{4})/i);
  if(dm) return {k:1, v:new Date(+dm[3], SORT_MON[dm[2].toLowerCase()], +dm[1]).getTime()};
  const nm = t.match(/^[^0-9A-Za-z]*?([−\-+(]?)\s*(?:₹|Rs\.?)?\s*([\d,]*\.?\d+)\s*(cr|l|lakh|k)?/i);
  if(nm && /^[\s▲▼↑↓+−\-(₹Rs.]*[\d.,]/.test(t)){
    let v = parseFloat(nm[2].replace(/,/g,'')); if(nm[1]==='−' || nm[1]==='-' || nm[1]==='(' || /^▼/.test(t)) v = -v;
    const u = (nm[3]||'').toLowerCase(); if(u==='cr') v *= 1e7; else if(u==='l' || u==='lakh') v *= 1e5; else if(u==='k') v *= 1e3;
    return {k:0, v};
  }
  return {k:2, v:t.toLowerCase()};
}
function sortKeyOf(grid, labels){
  const host = grid.closest('[id]');
  return (host ? host.id : '') + '|' + labels.join('|');
}
function headCells(head){ return head.tagName==='TR' ? [...head.children] : [...head.children]; }
function units(grid, kind, rowsSel){
  // a unit: a row plus anything that follows it until the next row (expanded detail, sub-rows, forms)
  const out = []; let cur = null;
  [...grid.children].forEach(el=>{
    if(el.matches(kind.head)) return;
    const isRow = el.matches(rowsSel) && !(kind.child && el.matches(kind.child));
    if(isRow){ cur = {row:el, els:[el], pin: kind.pin && el.matches(kind.pin)}; out.push(cur); }
    else if(cur) cur.els.push(el);
    else out.push(cur = {row:null, els:[el], lead:true});
  });
  return out;
}
function applySort(grid){
  const st = SORTS[grid.dataset.sortKey], kind = grid._sortKind;
  // a table row marked data-sort-child (an opened detail line) stays right under the row above it
  const tUnits = () => { const out = []; [...grid.tBodies].forEach(b=>[...b.rows].forEach(r=>{ if(r.hasAttribute('data-sort-child') && out.length) out[out.length-1].els.push(r); else out.push({row:r, els:[r], body:b}); })); return out; };
  const list = kind.table ? tUnits() : units(grid, kind, kind.row);
  list.forEach((u, i)=>{ if(u.row && u.row.dataset.ord==null) u.row.dataset.ord = i; });
  const lead = list.filter(u=>u.lead), pins = list.filter(u=>u.pin), body = list.filter(u=>!u.lead && !u.pin);
  const cellOf = u => kind.table ? u.row.cells[st.i] : u.row.children[st.i];
  if(st && st.dir){
    const vals = new Map(body.map(u=>[u, sortVal(cellOf(u))]));
    body.sort((a,b)=>{ const x = vals.get(a), y = vals.get(b);
      if(x==null && y==null) return (+a.row.dataset.ord) - (+b.row.dataset.ord);
      if(x==null) return 1; if(y==null) return -1;
      if(x.k!==y.k) return x.k - y.k;
      const c = x.k===2 ? x.v.localeCompare(y.v) : x.v - y.v;
      return c ? c * st.dir : (+a.row.dataset.ord) - (+b.row.dataset.ord);
    });
  } else body.sort((a,b)=>(+a.row.dataset.ord) - (+b.row.dataset.ord));
  if(kind.table){ const tb = grid.tBodies[0]; if(tb) [...body, ...pins].forEach(u=>u.els.forEach(el=>tb.appendChild(el))); }
  else [...lead, ...body, ...pins].forEach(u=>u.els.forEach(el=>grid.appendChild(el)));
  try{ grid.dispatchEvent(new Event('rowsorted')); }catch(e){}
  // headings
  grid._sortHeads.forEach((h, i)=>{ const on = st && st.i===i && st.dir;
    h.setAttribute('aria-sort', on ? (st.dir===1 ? 'ascending' : 'descending') : 'none');
    const ind = h.querySelector('.sort-ind'); if(ind) ind.textContent = on ? (st.dir===1 ? '▲' : '▼') : '↕'; });
}
function enhanceSortable(grid, kind){
  if(grid.dataset.sorten) return; grid.dataset.sorten = '1';
  const head = kind.table ? (grid.tHead && grid.tHead.rows[0]) : [...grid.children].find(c=>c.matches(kind.head));
  if(!head) return;
  const cells = headCells(head);
  const labels = cells.map(c=>c.textContent.replace(/\s+/g,' ').trim());
  const rowCount = kind.table ? [...grid.tBodies].reduce((a,b)=>a+b.rows.length,0) : units(grid, kind, kind.row).filter(u=>u.row && !u.pin).length;
  if(rowCount < 2 || (kind.table && grid.tBodies[0] && grid.tBodies[0].querySelector('td[colspan]') && rowCount < 3)) return;
  grid._sortKind = kind; grid._sortHeads = cells; grid.dataset.sortKey = sortKeyOf(grid, labels);
  cells.forEach((h, i)=>{
    if(!labels[i]) return;
    h.classList.add('sortable-h'); h.tabIndex = 0; h.setAttribute('role', kind.table ? 'columnheader' : 'button');
    h.setAttribute('aria-label', `Sort by ${labels[i]}`);
    h.innerHTML = `<span class="sh-in">${h.innerHTML}<span class="sort-ind" aria-hidden="true">↕</span></span>`;
    const go = () => { const k = grid.dataset.sortKey, s = SORTS[k];
      // first click: numbers and dates high to low, text A to Z; then reverse; then original order
      const firstDir = () => { const rows = kind.table ? [...grid.tBodies[0].rows] : units(grid, kind, kind.row).filter(u=>u.row && !u.pin).map(u=>u.row);
        const sample = rows.map(r=>sortVal((kind.table ? r.cells : r.children)[i])).find(v=>v); return sample && sample.k===2 ? 1 : -1; };
      if(!s || s.i!==i || !s.dir) SORTS[k] = {i, dir:firstDir()};
      else if(!s.flipped) SORTS[k] = {i, dir:-s.dir, flipped:true};
      else SORTS[k] = {i, dir:0};
      applySort(grid); h.focus({preventScroll:true}); };
    h.addEventListener('click', e=>{ if(e.target.closest('button,a,input,select')) return; e.preventDefault(); e.stopPropagation(); go(); });
    h.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); go(); } });
  });
  if(SORTS[grid.dataset.sortKey]) applySort(grid);
}
function scanSortables(){
  SORT_KINDS.forEach(k=>{ document.querySelectorAll(k.grid).forEach(g=>{ if(!g.dataset.sorten) enhanceSortable(g, k); }); });
  document.querySelectorAll('table:not(#tbl):not(#cmp):not([data-nosort])').forEach(t=>{ if(!t.dataset.sorten) enhanceSortable(t, {table:true}); });
}
let sortScanQueued = false;
new MutationObserver(()=>{ if(sortScanQueued) return; sortScanQueued = true; requestAnimationFrame(()=>{ sortScanQueued = false; scanSortables(); }); })
  .observe(document.body, {childList:true, subtree:true});
/* ================================================================
   CORPORATE ACTIONS (bonus, split, dividend)
   Entered once for a stock and applied to every portfolio that held it the day before the
   ex-date. Each action is logged in the "corpactions" collection with the day it was added;
   the same stock + action + ex-date can't be added twice, and a portfolio whose trade history
   already has that action (for example from an MProfit export) is left alone.
   ================================================================ */
const caStamp = t => new Date(t).toLocaleString('en-IN', {day:'numeric', month:'short', year:'numeric', hour:'numeric', minute:'2-digit'});
let DATAW = null;   // user.can('data.write'): true for Contributors and up, false for view-only, null = not told
let CA_LOCAL = [];  // announcements found by a viewer who can't save them: shown in this view only
const caCanWrite = () => !!DB && dbState==='ready' && (canSave===true || DATAW===true);
const caSugAll = () => [...CA_SUG, ...CA_LOCAL.filter(l=>!CA_SUG.some(x=>x.id===l.id))];
let CORPS = [], CA_SUG = [], caRun = null;   // CA_SUG: announcements Claude found for the holdings ("corpsuggest")                     // [{id, stock, type, a, b, n, dps, exDate, addedAt, applied:[], skipped:[]}]
let caForm = {stock:'', type:'bonus', a:'', b:'', n:'', dps:'', ex:'', to:'', keep:'', px:''}, caPreview = null, caBusy = false, caMsg = '', caDel = null;
const CA_LABEL = {bonus:'Bonus', split:'Split', consol:'Consolidation (reverse split)', div:'Dividend (interim, final or special)', demerger:'Demerger', merger:'Merger / amalgamation', rights:'Rights issue', buyback:'Buyback'};
const CA_SHORT = {bonus:'Bonus', split:'Split', consol:'Consolidation', div:'Dividend', demerger:'Demerger', merger:'Merger', rights:'Rights', buyback:'Buyback'};
const CA_TWO = t => t==='demerger' || t==='merger';   // actions that also give shares of another company
/* Which history entry type each action becomes, to spot one already in an MProfit history */
const CA_EVTYPE = {bonus:'bonus', split:'split', consol:'split', div:'div', demerger:'demerger', merger:'mergeout'};
const caId = (stock, type, ex) => `${tradeDocId('ca', stock).replace(/^ca__/,'')}-${type}-${ex}`.slice(0, 180);
const dayDiff = (a, b) => Math.round((new Date(a+'T00:00:00') - new Date(b+'T00:00:00'))/864e5);
/* One short line for lists: the full wording stays in the tooltip */
function caBrief(r){
  const px = v => `₹${(+v).toLocaleString('en-IN', {maximumFractionDigits:2})}`;
  switch(r.type){
    case 'bonus': return `Bonus ${r.a}:${r.b}`;
    case 'split': return `Split 1:${+(+r.n).toFixed(4)}`;
    case 'consol': return `Consolidation ${r.a}:${r.b}`;
    case 'demerger': return `Demerger → ${r.to} ${r.a}:${r.b} · ${+(100 - r.keep*100).toFixed(2)}% cost`;
    case 'merger': return `Merger → ${r.to} ${r.a}:${r.b}`;
    case 'rights': return `Rights ${r.a}:${r.b} @ ${px(r.px)}`;
    case 'buyback': return `Buyback @ ${px(r.px)} · ${r.a}:${r.b}`;
    default: return `Dividend ${px(r.dps)}/sh`;
  }
}
function caDesc(r){
  const px = v => `₹${(+v).toLocaleString('en-IN', {maximumFractionDigits:2})}`;
  switch(r.type){
    case 'bonus': return `Bonus ${r.a}:${r.b} (${r.a} new for every ${r.b} held)`;
    case 'split': return `Split 1:${+(+r.n).toFixed(4)} (each share becomes ${+(+r.n).toFixed(4)})`;
    case 'consol': return `Consolidation ${r.a}:${r.b} (${r.a} new share for every ${r.b} held)`;
    case 'demerger': return `Demerger into ${r.to} ${r.a}:${r.b} (${r.a} ${r.to} for every ${r.b} held; ${+(100 - r.keep*100).toFixed(2)}% of the cost moves to it)`;
    case 'merger': return `Merger into ${r.to} ${r.a}:${r.b} (${r.a} ${r.to} for every ${r.b} held)`;
    case 'rights': return `Rights ${r.a}:${r.b} at ${px(r.px)} a share`;
    case 'buyback': return `Buyback at ${px(r.px)} (${r.a} accepted for every ${r.b} held)`;
    default: return `Dividend ₹${(+r.dps).toFixed(2)} a share`;
  }
}
/* The open lots (quantity, cost, buy date) of a holding at the end of the day before the ex-date */
function lotsBefore(pid, stock, ex){
  const list = TRADES.get(pid+'|'+stock) || [], st = tradeStart(pid, stock, list), c = tradeCutoff(P(pid));
  const evs = list.filter(e=>e.date < ex && (st.fromReport ? afterCutoff(c, e.date) : true)).sort(evOrder);
  const h = {lots: st.q > 0 ? [{q:st.q, c:st.cost}] : [], f:1};
  evs.forEach(e=>lotStep(h, e, false));
  return h.lots.filter(l=>l.q > 1e-9).map(l=>({...l}));
}
/* New-company shares from the parent's lots: each keeps its buy date, so the holding period carries over */
function caNewLots(lots, total, costShare){
  const q0 = lots.reduce((a,l)=>a+l.q, 0); if(!(q0 > 0) || !(total > 0)) return [];
  return lots.map(l=>({q:total*l.q/q0, c:l.c*costShare, d:l.d})).filter(l=>l.q > 1e-9);
}
function caStockNames(){
  const s = new Set();
  PORTFOLIOS.forEach(p=>{ (p.stocks||[]).forEach(r=>s.add(r[0])); rawPositions(p).filter(r=>r.type==='stocks').forEach(r=>s.add(r.key)); });
  for(const [k, evs] of TRADES){ if(evs.some(e=>!e.asset)) s.add(k.slice(k.indexOf('|')+1)); }
  return [...s].sort((a,b)=>a.localeCompare(b));
}
/* Shares held at the end of the day before the ex-date */
function heldBefore(pid, stock, ex){
  const list = TRADES.get(pid+'|'+stock) || [], st = tradeStart(pid, stock, list), c = tradeCutoff(P(pid));
  const evs = list.filter(e=>e.date < ex && (st.fromReport ? afterCutoff(c, e.date) : true));
  return tradePosition(evs, st.q, st.cost).qty;
}
function caCheck(){
  const f = caForm, stock = caStockNames().find(n=>normH(n)===normH(f.stock)) || '';
  if(!stock) return {err:'Choose a stock from the list.'};
  if(!/^\d{4}-\d{2}-\d{2}$/.test(f.ex)) return {err:'Enter the ex-date.'};
  if(f.ex > todayISO()) return {err:`The ex-date (${fmtDate(f.ex)}) hasn’t come yet. A corporate action can be added on or after its ex-date.`};
  const r = {stock, type:f.type, exDate:f.ex};
  if(f.type==='bonus'){ const a = numv(f.a), b = numv(f.b); if(!(a>0) || !(b>0)) return {err:'Enter the bonus ratio, e.g. 1 new share for every 1 held.'}; Object.assign(r, {a, b}); }
  else if(f.type==='split'){ const n = numv(f.n); if(!(n>0) || n===1) return {err:'Enter how many shares each share becomes, e.g. 5 for a split from ₹10 to ₹2 face value.'}; r.n = n; }
  else if(f.type==='div'){ const d = numv(f.dps); if(!(d>0)) return {err:'Enter the dividend per share in ₹.'}; r.dps = d; }
  else {
    const a = numv(f.a), b = numv(f.b);
    if(!(a>0) || !(b>0)) return {err:'Enter the ratio, e.g. 1 for every 10 held.'};
    Object.assign(r, {a, b});
    if(f.type==='consol' && !(a < b)) return {err:'In a consolidation you get fewer shares: e.g. 1 new share for every 10 held.'};
    if(f.type==='buyback' && a > b) return {err:'Shares accepted can’t be more than the shares held.'};
    if(f.type==='rights' || f.type==='buyback'){ const px = numv(f.px); if(!(px>0)) return {err:`Enter the ${f.type==='rights' ? 'issue' : 'buyback'} price per share in ₹.`}; r.px = px; }
    if(CA_TWO(f.type)){
      const typed = String(f.to||'').trim(); if(!typed) return {err:`Enter the ${f.type==='demerger' ? 'new (demerged) company' : 'company it merges into'}.`};
      const all = [...new Set([...caStockNames(), ...Object.keys(STOCKS)])];
      r.to = all.find(n=>normH(n)===normH(typed)) || titleCase(typed);
      if(normH(r.to)===normH(stock)) return {err:'The other company must be different from the stock itself.'};
    }
    if(f.type==='demerger'){ const pct = numv(f.keep); if(!(pct>0 && pct<100)) return {err:'Enter the share of the cost that moves to the new company, in %, as announced by the company (e.g. 25.6).'}; r.keep = +(1 - pct/100).toFixed(6); }
  }
  return caEval(r);
}
/* "Find for my shares": pick only the action, and Claude searches the internet (Parallel Search connector) for that kind
   of corporate action in every stock the family holds or held. Each find can fill the form with one click. */
const CA_PLURAL = {bonus:'bonus issues', split:'splits', consol:'consolidations', div:'dividends', demerger:'demergers', merger:'mergers', rights:'rights issues', buyback:'buybacks'};
var CAF = {busy:false, ctl:null, type:'', months:12, items:null, msg:'', err:false, row:{}, adding:null};
const CAF_SPEC = {
  bonus:'"a": new shares, "b": for every b held',
  split:'"n": how many shares one share becomes (e.g. 5 for face value 10 to 2)',
  consol:'"a": new shares, "b": for every b old shares (a < b)',
  div:'"dps": rupees per share (one entry per dividend: interim, final or special)',
  demerger:'"to": the new (resulting) company, "a": its shares, "b": for every b held, "costPct": % of the cost of acquisition that goes to the new company if announced, else null',
  merger:'"to": the company it merges into, "a": its shares, "b": for every b held',
  rights:'"a": rights shares, "b": for every b held, "px": issue price per share',
  buyback:'"a": shares accepted, "b": for every b tendered/held (use the acceptance ratio for small shareholders if given, else null), "px": buyback price per share'};
async function caFind(){
  if(CAF.busy) return;
  const type = caForm.type, months = CAF.months;
  const set = (m, err) => { CAF.msg = m; CAF.err = !!err; renderCA(); };
  if(!(await aiInit())) return set('Claude isn’t available in this view. Open the page signed in to Claude (claude.ai or the Claude app).', true);
  if(!AI.tools) return set('Tools aren’t available for Claude here.', true);
  const probe = await aiWebSearch({objective:'NSE corporate actions', queries:['NSE corporate actions ' + (CA_SHORT[type]||'').toLowerCase()]});
  if(probe.error) return set(probe.error, true);
  const today = todayISO(), from = iso(new Date(parseDay(today).getTime() - months*30.5*864e5)), until = iso(new Date(parseDay(today).getTime() + 60*864e5));
  const names = [...new Set(positions('all').filter(r=>r.type==='stocks' && !r.closed && r.qty > 0).map(r=>r.key))].sort((a,b)=>a.localeCompare(b));   // only the shares held now
  if(!names.length) return set('There are no shares in the portfolios right now.', true);
  const list = names.map(n=>`${n}${SYMS[n] ? ' (' + SYMS[n] + ')' : ''}`).join('\n');
  CAF = {...CAF, busy:true, type, items:null, row:{}, adding:null, err:false, msg:`Searching the internet for ${CA_PLURAL[type]} in the ${names.length} shares you hold now… this can take a minute or two.`, ctl:new AbortController()};
  renderCA();
  const prompt = `Today is ${today}. Find every ${CA_LABEL[type]} for the Indian listed companies below with an ex-date or record date from ${from} to ${until}.
Method: use web_search (several searches) for lists of ${CA_SHORT[type].toLowerCase()} announcements on NSE / BSE for that period (moneycontrol, tapetide, goodreturns, trendlyne, bseindia, nseindia, economic times, business standard), read_web_page on the best list pages, and search company by company where useful. Match against the list below.
Only include an action if a source you actually read states it, and use the exact company name as written in the list.
Companies:
${list}

Reply with ONLY this JSON and nothing else:
{"actions":[{"stock":"<exact name from the list>","exDate":"YYYY-MM-DD", ${CAF_SPEC[type]}, "source":"<url>"}]}`;
  let text = '';
  try{ const r = await AI.fn([{role:'user', content:prompt}], {cache:false, modelTier:'complex', signal:CAF.ctl.signal, tools:AI_WEB_TOOLS, onText:()=>{}}); text = r.text || ''; }
  catch(e){ CAF.busy = false; CAF.ctl = null; return set(e && e.code==='cancelled' ? 'Stopped.' : e && e.code==='rate_limited' ? 'Claude usage limit reached for now. Try again later.' : 'The search didn’t finish. Try again.', e && e.code!=='cancelled'); }
  let acts = [];
  try{ const m = text.match(/\{[\s\S]*\}/); acts = (JSON.parse(m ? m[0] : text).actions) || []; }catch(e){ acts = []; }
  const byKey = new Map(names.map(n=>[normH(n), n])), num = v => v==null || v==='' ? null : +v;
  const seen = new Set();
  const items = acts.map(x=>{
    const stock = byKey.get(normH(x && x.stock || '')), ex = String(x && x.exDate || '');
    if(!stock || !/^\d{4}-\d{2}-\d{2}$/.test(ex) || ex < from || ex > until) return null;
    const it = {type, stock, exDate:ex, source:/^https?:\/\//.test(String(x.source||'')) ? String(x.source).slice(0, 500) : ''};
    const a = num(x.a), b = num(x.b);
    if(['bonus','consol','demerger','merger','rights','buyback'].includes(type)){ if(a>0 && b>0){ it.a = a; it.b = b; } else if(type!=='buyback') return null; }
    if(type==='split'){ const n = num(x.n); if(!(n>0) || n===1) return null; it.n = n; }
    if(type==='div'){ const d = num(x.dps); if(!(d>0 && d<100000)) return null; it.dps = d; }
    if(type==='rights' || type==='buyback'){ const px = num(x.px); if(px>0) it.px = px; else if(type==='rights') return null; }
    if(CA_TWO(type)){ const to = String(x.to||'').trim(); if(!to) return null; it.to = to.slice(0, 120); }
    if(type==='demerger'){ const c = num(x.costPct); if(c>0 && c<100) it.costPct = c; }
    const k = `${normH(stock)}|${it.dps||''}|${it.a||''}|${it.b||''}|${it.n||''}`;
    if([...seen].some(s=>s.k===k && Math.abs(dayDiff(s.ex, ex)) <= 7)) return null; seen.add({k, ex});
    return it;
  }).filter(Boolean).sort((p,q)=>q.exDate.localeCompare(p.exDate));
  CAF = {...CAF, busy:false, ctl:null, items, err:false, msg: items.length ? '' : `No ${CA_PLURAL[type]} found for your stocks from ${fmtDate(from)} to ${fmtDate(until)}.`};
  renderCA();
}
function cafRec(it){
  const r = {stock:it.stock, type:it.type, exDate:it.exDate};
  ['a','b','n','dps','px','to'].forEach(k=>{ if(it[k]!=null) r[k] = it[k]; });
  if(it.type==='demerger') r.keep = it.costPct!=null ? +(1 - it.costPct/100).toFixed(6) : 0.5;
  if(it.type==='buyback' && !(r.a>0)){ r.a = 1; r.b = 1; }
  return r;
}
function cafStatus(it){
  if(it.exDate > todayISO()) return {t:`Upcoming · can be added on ${fmtDate(it.exDate)}`, cls:'flat'};
  const ev = caEval(cafRec(it));
  if(ev.dup) return {t:'✓ Already added', cls:'up'};
  if(ev.err) return {t:ev.err, cls:'flat'};
  if(!ev.applied.length) return ev.skipped.length ? {t:'✓ Already in the trade history of every portfolio holding it', cls:'up'} : {t:'Not held the day before the ex-date', cls:'flat'};
  const n = ev.applied.length, k = ev.skipped.length;
  return {t:`Not added yet in ${n} portfolio${n===1?'':'s'}${k ? ` · ${k} already ha${k===1?'s':'ve'} it, left alone` : ''}`, cls:'warnc', can:true};
}
function cafUse(i){
  const it = CAF.items && CAF.items[i]; if(!it) return;
  caForm = {stock:it.stock, type:it.type, a:it.a!=null ? String(it.a) : '', b:it.b!=null ? String(it.b) : '', n:it.n!=null ? String(it.n) : '', dps:it.dps!=null ? String(it.dps) : '',
    ex:it.exDate, to:it.to || '', keep:it.costPct!=null ? String(it.costPct) : '', px:it.px!=null ? String(it.px) : ''};
  caMsg = ''; caPreview = caCheck(); renderCA();
  document.getElementById('ca-type')?.scrollIntoView({block:'center', behavior:'smooth'});
}
/* Add straight into the portfolios with one press; if a detail is missing, the form is filled so it can be completed */
async function cafAdd(i){
  const it = CAF.items && CAF.items[i]; if(!it || CAF.adding!=null || caBusy) return;
  caForm = {stock:it.stock, type:it.type, a:it.a!=null ? String(it.a) : '', b:it.b!=null ? String(it.b) : '', n:it.n!=null ? String(it.n) : '', dps:it.dps!=null ? String(it.dps) : '',
    ex:it.exDate, to:it.to || '', keep:it.costPct!=null ? String(it.costPct) : '', px:it.px!=null ? String(it.px) : ''};
  const ev = caCheck();
  if(ev.err || !ev.applied || !ev.applied.length){
    if(ev.dup){ CAF.row[i] = {ok:true, t:'✓ Already added'}; renderCA(); return; }
    caMsg = ''; caPreview = ev; renderCA();
    CAF.row[i] = {ok:false, t: ev.err ? 'A detail is missing: fill it in the form below' : 'Nothing to add'}; renderCA();
    document.getElementById('ca-type')?.scrollIntoView({block:'center', behavior:'smooth'}); return;
  }
  CAF.adding = i; caBusy = true; renderCA();
  let done = [];
  try{ done = await applyOne(ev); CAF.row[i] = {ok:true, t:`✓ Added to ${done.length} portfolio${done.length===1?'':'s'}`}; caPreview = null; caForm = {...caForm, a:'', b:'', n:'', dps:'', ex:'', to:'', keep:'', px:''}; }
  catch(e){ CAF.row[i] = {ok:false, t: done.length ? `Stopped after ${done.length} portfolio${done.length===1?'':'s'}. Press Add again: ones already added are skipped.` : 'It couldn’t be saved. Try again.'}; }
  CAF.adding = null; caBusy = false; resetCaches(); renderTabs(); renderSummary(); renderCA();
}
function cafHtml(){
  const t = caForm.type, busy = CAF.busy;
  const items = CAF.items && CAF.type===t ? CAF.items : null;
  return `<div class="caf">
    <div class="caf-bar">
      <button type="button" class="btn sm" id="caf-go" ${busy ? 'disabled' : ''}>🔎 Find ${esc(CA_PLURAL[t])} in my stocks</button>
      <label class="caf-per"><span class="flat">in the last</span> <select id="caf-months" ${busy ? 'disabled' : ''}>${[[3,'3 months'],[12,'12 months'],[36,'3 years'],[60,'5 years']].map(([v,l])=>`<option value="${v}" ${CAF.months===v?'selected':''}>${l}</option>`).join('')}</select> <span class="flat">and next 60 days</span></label>
      ${busy ? `<span class="ai-think"><span></span><span></span><span></span></span><button type="button" class="btn sm" id="caf-stop">Stop</button>` : ''}
    </div>
    ${CAF.msg ? `<p class="msg ${CAF.err ? 'err' : ''}" role="status">${esc(CAF.msg)}</p>` : ''}
    ${items && items.length ? `<p class="msg">Found ${items.length} ${esc(items.length===1 ? CA_SHORT[t].toLowerCase() : CA_PLURAL[t])} for your stocks. Press <b>Add</b> to add it straight into every portfolio that held the share before the ex-date. Ones already added are marked and skipped. <b>Check first</b> fills the form below to see the effect before adding.</p>
      <div class="tbl-box"><table class="caf-table"><thead><tr><th>Stock</th><th>Details</th><th>Ex / record date</th><th>Status</th><th></th></tr></thead><tbody>
      ${items.map((it, i)=>{ const st0 = cafStatus(it), rm = CAF.row[i], st = rm && !st0.can ? st0 : rm ? {t:rm.t, cls:rm.ok ? 'up' : 'down', can:!rm.ok} : st0, d = {...it, keep: it.costPct!=null ? 1 - it.costPct/100 : null};
        const det = t==='demerger' && it.costPct==null ? `Into ${it.to} ${it.a}:${it.b} · cost split not found` : t==='buyback' && !(it.a>0) ? `At ₹${it.px} · acceptance ratio not found` : caDesc(d);
        return `<tr><td><b>${esc(it.stock)}</b></td><td class="caf-det">${esc(det)}</td><td>${fmtDate(it.exDate)}</td><td class="${st.cls}">${esc(st.t)}</td>
          <td>${st.can ? `<span class="btnrow" style="flex-wrap:nowrap"><button type="button" class="btn sm primary" data-caf-add="${i}" ${CAF.adding!=null || caBusy ? 'disabled' : ''}>${CAF.adding===i ? 'Adding…' : '+ Add'}</button><button type="button" class="btn sm" data-caf-use="${i}" ${CAF.adding!=null ? 'disabled' : ''}>Check first</button></span>` : ''}</td></tr>`; }).join('')}
      </tbody></table></div>` : ''}
  </div>`;
}
const caWin = type => type==='div' ? 45 : 10;
/* Is event e (already in a history) the same action as one with this type and ex-date? A dividend is booked by MProfit
   on its payment day, from the ex-date up to about six weeks later; a bonus or split within 10 days either way. */
const caSame = (e, type, ex) => !!CA_EVTYPE[type] && e.type===CA_EVTYPE[type] && (type==='div' ? (e.src==='ca' ? Math.abs(dayDiff(e.date, ex)) <= 7 : dayDiff(e.date, ex) >= -2 && dayDiff(e.date, ex) <= caWin(type)) : Math.abs(dayDiff(e.date, ex)) <= caWin(type));
function caEval(r){
  const f = {type:r.type, ex:r.exDate}, stock = r.stock;
  r.id = caId(stock, f.type, f.ex);
  const dup = CORPS.find(x=>x.id===r.id);
  if(dup) return {err:`This ${CA_SHORT[f.type].toLowerCase()} for ${stock} with ex-date ${fmtDate(f.ex)} was already added on ${caStamp(dup.addedAt)}. It won’t be added again.`, dup};
  const near = CORPS.find(x=>x.stock===stock && x.type===f.type && Math.abs(dayDiff(x.exDate, f.ex)) <= 15);
  const sameTerms = x => ['dps','a','b','n','px','to'].every(k=>r[k]==null || x[k]==null || String(x[k]).toLowerCase()===String(r[k]).toLowerCase());
  if(near && Math.abs(dayDiff(near.exDate, f.ex)) <= 7 && sameTerms(near))
    return {err:`This looks like the same ${CA_SHORT[f.type].toLowerCase()} for ${stock} that was added on ${caStamp(near.addedAt)} with ex-date ${fmtDate(near.exDate)}. It won’t be added again.`, dup:near};
  if(dup==null && CA_TWO(r.type) && !r.to) return {err:'Enter the other company.'};
  const applied = [], skipped = [];
  PORTFOLIOS.forEach(p=>{
    const list = TRADES.get(p.id+'|'+stock) || [], inReport = (p.stocks||[]).some(x=>x[0]===stock);
    if(!list.length && !inReport) return;
    const q = heldBefore(p.id, stock, f.ex);
    if(!(q > 1e-9)) return;
    const same = list.find(e=>caSame(e, f.type, f.ex));
    if(same){ skipped.push({pid:p.id, qty:q, reason:`already in its trade history on ${fmtDate(same.date)}${same.src==='mp'?' (MProfit)':same.src==='ca'?' (corporate action)':''}`}); return; }
    const t = f.type, fq = x => Number.isInteger(+(+x).toFixed(6)) ? qf.format(Math.round(x)) : uf.format(x);
    let effect, effText, after, lots;
    if(t==='bonus'){ effect = Math.floor(q*r.a/r.b); effText = '+' + fq(effect); after = q + effect; }
    else if(t==='split'){ effect = q*r.n - q; effText = '+' + fq(effect); after = q*r.n; }
    else if(t==='consol'){ after = Math.floor(q*r.a/r.b + 1e-9); effect = after - q; effText = '−' + fq(q - after); }
    else if(t==='rights'){ effect = Math.floor(q*r.a/r.b); effText = `+${fq(effect)} for ${money(effect*r.px)}`; after = q + effect; }
    else if(t==='buyback'){ effect = Math.min(q, Math.floor(q*r.a/r.b)); effText = `−${fq(effect)} for ${money(effect*r.px)}`; after = q - effect; }
    else if(t==='demerger' || t==='merger'){
      effect = Math.floor(q*r.a/r.b + 1e-9);
      lots = caNewLots(lotsBefore(p.id, stock, f.ex), effect, t==='merger' ? 1 : 1 - r.keep).map(l=>({q:+l.q.toFixed(6), c:+l.c.toFixed(2), ...(l.d ? {d:l.d} : {})}));
      effText = `+${fq(effect)} ${r.to}`; after = t==='merger' ? 0 : q;
    }
    else { effect = q*r.dps; effText = money(effect); after = null; }
    if(t!=='div' && t!=='split' && !(effect !== 0)) return;   // nothing changes for this portfolio
    applied.push({pid:p.id, qty:q, effect, effText, after, ...(lots ? {lots} : {})});
  });
  return {r, applied, skipped, near};
}
function renderCA(){
  const box = document.getElementById('ca-body'); if(!box) return;
  const can = tradeWritable(), f = caForm, names = caStockNames();
  const pv = caPreview, fq = q => Number.isInteger(+q.toFixed(6)) ? qf.format(Math.round(q)) : uf.format(q);
  const today = todayISO(), due = CA_SUG.filter(x=>x.exDate <= today), upcoming = CA_SUG.filter(x=>x.exDate > today).sort((a,b)=>a.exDate.localeCompare(b.exDate));
  const lastFound = CA_SUG.reduce((m,x)=>x.foundAt > m ? x.foundAt : m, '');
  box.innerHTML = `
    <div class="ca-auto">
      <div><b>Update all holdings</b><span class="msg">${CA_SUG.length ? `${CA_SUG.length} announcement${CA_SUG.length===1?'':'s'} for your stocks on file${lastFound ? `, last looked up ${caStamp(lastFound)}` : ''}. Ones already added, or already in a portfolio’s history, are skipped.` : 'No announcements on file yet. Ask Claude in the chat to look up corporate actions for your holdings.'}</span></div>
      ${can ? `<button type="button" class="btn primary" id="ca-run" ${caBusy || !due.length ? 'disabled' : ''}>${caBusy ? 'Updating…' : 'Check and update all holdings'}</button>` : ''}
    </div>
    ${caRun ? `<div class="ca-run">${caRun.added.length ? `<p class="msg ok">Added ${caRun.added.length} corporate action${caRun.added.length===1?'':'s'}: ${caRun.added.map(x=>`${esc(x.stock)} (${esc(caDesc(x))}, ex-date ${fmtDate(x.exDate)}, ${x.n} portfolio${x.n===1?'':'s'})`).join('; ')}.</p>` : `<p class="msg">Nothing new to add: every announcement on file is already in your holdings.</p>`}
      ${caRun.skipped.length ? `<details><summary class="msg">${caRun.skipped.length} skipped</summary><p class="msg">${caRun.skipped.map(x=>`${esc(x.stock)} · ${esc(caDesc(x))} · ${fmtDate(x.exDate)}: ${esc(x.why)}`).join('<br>')}</p></details>` : ''}
      ${caRun.err ? `<p class="msg err">${esc(caRun.err)}</p>` : ''}</div>` : ''}
    ${upcoming.length ? `<p class="msg">Coming up (added on or after the ex-date): ${upcoming.map(x=>`${esc(x.stock)} · ${esc(caDesc(x))} · ${fmtDate(x.exDate)}`).join('; ')}.</p>` : ''}
    <h4 class="mp-h">Add one by hand</h4>
    ${can ? `<p class="msg">Choose the action and press <b>Find</b> to search the internet for it in the shares you hold now, or fill in the stock yourself.</p>` : ''}
    ${can ? `<div class="ca-form">
      <label class="fld" for="ca-stock"><span>Stock</span><input id="ca-stock" data-ca="stock" list="ca-names" value="${esc(f.stock)}" placeholder="Start typing a stock name" autocomplete="off"></label>
      <datalist id="ca-names">${names.map(n=>`<option value="${esc(n)}"></option>`).join('')}</datalist>
      <label class="fld" for="ca-type"><span>Action</span><select id="ca-type" data-ca="type">${Object.entries(CA_LABEL).map(([k,l])=>`<option value="${k}" ${f.type===k?'selected':''}>${l}</option>`).join('')}</select></label>
      ${CA_TWO(f.type) ? `<label class="fld" for="ca-to"><span>${f.type==='demerger' ? 'New (demerged) company' : 'Merged into (company)'}</span><input id="ca-to" data-ca="to" list="ca-allnames" value="${esc(f.to||'')}" placeholder="Type or choose" autocomplete="off"></label>
        <datalist id="ca-allnames">${[...new Set([...names, ...Object.keys(STOCKS)])].sort((a,b)=>a.localeCompare(b)).map(n=>`<option value="${esc(n)}"></option>`).join('')}</datalist>` : ''}
      ${['bonus','consol','rights','buyback','demerger','merger'].includes(f.type) ? `<label class="fld" for="ca-a"><span>${{bonus:'New shares', consol:'New shares', rights:'Rights shares', buyback:'Shares accepted', demerger:'New company shares', merger:'New company shares'}[f.type]}</span><input id="ca-a" data-ca="a" inputmode="decimal" value="${esc(f.a)}" placeholder="1"></label>
        <label class="fld" for="ca-b"><span>For every … held</span><input id="ca-b" data-ca="b" inputmode="decimal" value="${esc(f.b)}" placeholder="${f.type==='consol' ? '10' : f.type==='buyback' ? '100' : '1'}"></label>
        ${f.type==='rights' || f.type==='buyback' ? `<label class="fld" for="ca-px"><span>${f.type==='rights' ? 'Issue price (₹ a share)' : 'Buyback price (₹ a share)'}</span><input id="ca-px" data-ca="px" inputmode="decimal" value="${esc(f.px||'')}" placeholder="e.g. 450"></label>` : ''}
        ${f.type==='demerger' ? `<label class="fld" for="ca-keep"><span>Cost moving to new company (%)</span><input id="ca-keep" data-ca="keep" inputmode="decimal" value="${esc(f.keep||'')}" placeholder="e.g. 25.6"></label>` : ''}`
      : f.type==='split' ? `<label class="fld" for="ca-n"><span>Each share becomes</span><input id="ca-n" data-ca="n" inputmode="decimal" value="${esc(f.n)}" placeholder="e.g. 5 for ₹10 → ₹2 face value"></label>`
      : `<label class="fld" for="ca-dps"><span>Dividend per share (₹)</span><input id="ca-dps" data-ca="dps" inputmode="decimal" value="${esc(f.dps)}" placeholder="e.g. 7.50"></label>`}
      <label class="fld" for="ca-ex"><span>${f.type==='buyback' ? 'Record date' : f.type==='merger' || f.type==='demerger' ? 'Record / ex-date' : 'Ex-date'}</span><input id="ca-ex" type="date" data-ca="ex" value="${esc(f.ex)}"></label>
      <div class="btnrow"><button type="button" class="btn" id="ca-check">Check</button></div>
    </div>
    ${cafHtml()}
    ${{demerger:'The new company’s shares keep the buy dates of the parent’s shares, so long-term status carries over. The cost split is in the company’s announcement (“cost of acquisition apportionment”).',
       merger:'All shares of this stock are replaced by the new company’s shares at the same cost and buy dates. No gain or loss is booked.',
       rights:'Add this only if the rights were applied for and allotted. For a partial application, add the shares as a Buy trade instead.',
       buyback:'Booked as a sale at the buyback price. Since 1 Oct 2024 buyback money is taxed as dividend and its cost becomes a capital loss; the gains report shows it as a sale, so check with your CA.',
       consol:'Fractions of a share left over are usually paid in cash and are dropped here.'}[f.type] ? `<p class="msg">${{demerger:'The new company’s shares keep the buy dates of the parent’s shares, so long-term status carries over. The cost split is in the company’s announcement (“cost of acquisition apportionment”).',
       merger:'All shares of this stock are replaced by the new company’s shares at the same cost and buy dates. No gain or loss is booked.',
       rights:'Add this only if the rights were applied for and allotted. For a partial application, add the shares as a Buy trade instead.',
       buyback:'Booked as a sale at the buyback price. Since 1 Oct 2024 buyback money is taxed as dividend and its cost becomes a capital loss; the gains report shows it as a sale, so check with your CA.',
       consol:'Fractions of a share left over are usually paid in cash and are dropped here.'}[f.type]}</p>` : ''}` : `<p class="msg">${esc(writeBlocked() || 'Only people who can edit this page can add corporate actions.')}</p>`}
    ${pv ? (pv.err ? `<p class="msg ${pv.dup ? 'warnc' : 'err'}" role="status">${esc(pv.err)}</p>` : `
      <div class="ca-prev">
        <p class="msg"><b>${esc(pv.r.stock)}</b> · ${esc(caDesc(pv.r))} · ex-date ${fmtDate(pv.r.exDate)}</p>
        ${pv.near ? `<p class="msg warnc">A ${(CA_SHORT[pv.near.type]||'').toLowerCase()} for this stock with ex-date ${fmtDate(pv.near.exDate)} was added on ${caStamp(pv.near.addedAt)}. Make sure this is a different one.</p>` : ''}
        ${pv.applied.length ? `<div class="tr-scroll"><div class="tru-grid ca-grid">
          <div class="tr-r tr-h"><span>Portfolio</span><span>Held before ex-date</span><span>${{div:'Dividend', consol:'Shares less', rights:'Rights shares bought', buyback:'Shares bought back', demerger:'New company shares', merger:'Shares received'}[pv.r.type] || 'Shares added'}</span><span>${pv.r.type==='div' ? '' : `Holding after${CA_TWO(pv.r.type) ? ` in ${esc(pv.r.stock)}` : ''}`}</span></div>
          ${pv.applied.map(a=>`<div class="tr-r"><span><span class="dot" style="background:${col(a.pid)}"></span>${esc(P(a.pid).name)}</span><span>${fq(a.qty)}</span><span class="${a.effect < 0 || pv.r.type==='buyback' ? 'down' : 'up'}">${esc(a.effText || (pv.r.type==='div' ? money(a.effect) : '+'+fq(a.effect)))}</span><span>${a.after==null ? '' : fq(a.after)}</span></div>`).join('')}
        </div></div>` : pv.skipped.length ? `<p class="msg">Every portfolio that held ${esc(pv.r.stock)} already has this in its trade history, so there is nothing to add.</p>` : `<p class="msg">No portfolio held ${esc(pv.r.stock)} the day before ${fmtDate(pv.r.exDate)}, so there is nothing to add.</p>`}
        ${pv.skipped.length ? `<p class="msg">Left alone: ${pv.skipped.map(s=>`${esc(P(s.pid).name)} (${esc(s.reason)})`).join('; ')}.</p>` : ''}
        ${pv.applied.length ? `<div class="btnrow"><button type="button" class="btn primary" id="ca-apply" ${caBusy?'disabled':''}>Add to ${pv.applied.length} portfolio${pv.applied.length===1?'':'s'}</button><button type="button" class="btn" id="ca-cancel">Cancel</button></div>` : ''}
      </div>`) : ''}
    <p class="msg" id="ca-msg" role="status">${esc(caMsg)}</p>
    <h4 class="mp-h">Added corporate actions <span class="flat">· ${CORPS.length}</span></h4>
    ${CORPS.length ? `<div class="tr-scroll"><div class="tru-grid ca-log">
      <div class="tr-r tr-h"><span>Added on</span><span>Stock</span><span>Action</span><span>Ex-date</span><span>Portfolios</span><span></span></div>
      ${CORPS.slice().sort((a,b)=>b.addedAt.localeCompare(a.addedAt)).map(c=>`<div class="tr-r">
        <span>${caStamp(c.addedAt)}</span><span>${esc(c.stock)}</span><span class="ca-act"><b>${esc(caBrief(c))}</b><small>${esc(caDesc(c))}</small></span><span>${fmtDate(c.exDate)}</span>
        <span>${(c.applied||[]).length}${(c.skipped||[]).length ? ` <small class="flat">(${c.skipped.length} already had it)</small>` : ''}</span>
        <span>${!can ? '' : caDel===c.id ? `<span class="tr-ask">Remove from all portfolios?</span><button type="button" class="btn danger sm" data-ca-del-yes="${esc(c.id)}">Remove</button><button type="button" class="btn sm" data-ca-del-no>Keep</button>`
          : `<button type="button" class="btn sm del" data-ca-del="${esc(c.id)}">Remove</button>`}</span></div>`).join('')}
    </div></div>` : `<p class="msg">None yet.</p>`}`;
}
async function applyOne(again){
  const r = again.r, done = [];
  for(const a of again.applied){
    const id = `ca-${r.id}-${a.pid}`.slice(0,200), base = {id, date:r.exDate, src:'ca', ca:r.id};
    let ev, kids = [];
    if(r.type==='bonus') ev = {...base, type:'bonus', a:r.a, b:r.b};
    else if(r.type==='split') ev = {...base, type:'split', n:r.n};
    else if(r.type==='consol') ev = {...base, type:'split', n:+(r.a/r.b).toFixed(10), fl:true, cons:true, ca_a:r.a, ca_b:r.b};
    else if(r.type==='rights') ev = {...base, type:'buy', qty:a.effect, price:r.px, rt:true, seq:Date.now()};
    else if(r.type==='buyback') ev = {...base, type:'sell', qty:a.effect, price:r.px, bb:true, seq:Date.now()};
    else if(r.type==='demerger'){ ev = {...base, type:'demerger', keep:r.keep};
      kids = (a.lots||[]).map((l,i)=>({id:`${id}-n${i}`.slice(0,210), date:r.exDate, src:'ca', ca:r.id, type:'buy', dm:true, qty:l.q, price:l.q ? +(l.c/l.q).toFixed(6) : 0, ...(l.d ? {ld:l.d} : {}), seq:Date.now()+i})); }
    else if(r.type==='merger'){ ev = {...base, type:'mergeout', qty:a.qty};
      kids = (a.lots||[]).map((l,i)=>({id:`${id}-n${i}`.slice(0,210), date:r.exDate, src:'ca', ca:r.id, type:'buy', mg:true, qty:l.q, price:l.q ? +(l.c/l.q).toFixed(6) : 0, ...(l.d ? {ld:l.d} : {}), seq:Date.now()+i})); }
    else ev = {...base, type:'div', amount:+(a.qty*r.dps).toFixed(2), dps:r.dps};
    await writeKey(a.pid, r.stock, [...(TRADES.get(a.pid+'|'+r.stock)||[]), ev]);
    if(kids.length && r.to) await writeKey(a.pid, r.to, [...(TRADES.get(a.pid+'|'+r.to)||[]).filter(e=>e.ca!==r.id), ...kids]);
    done.push({pid:a.pid, qty:a.qty, effect:a.effect});
  }
  const rec = {stock:r.stock, type:r.type, exDate:r.exDate, ...(r.a!=null?{a:r.a,b:r.b}:{}), ...(r.n!=null?{n:r.n}:{}), ...(r.dps!=null?{dps:r.dps}:{}), ...(r.source?{source:r.source}:{}),
    ...(r.to?{to:r.to}:{}), ...(r.keep!=null?{keep:r.keep}:{}), ...(r.px!=null?{px:r.px}:{}),
    addedAt:new Date().toISOString(), applied:done, skipped:again.skipped};
  await DB.collection('corpactions').doc(r.id).set(rec);
  if(!CORPS.some(c=>c.id===r.id)) CORPS.push({id:r.id, ...rec});
  return done;
}
async function applyCA(){
  const pv = caPreview; if(!pv || pv.err || caBusy) return;
  const again = caCheck(); if(again.err){ caPreview = again; renderCA(); return; }   // re-check: someone may have added it meanwhile
  caBusy = true; caMsg = 'Saving…'; renderCA();
  const r = again.r; let done = [];
  try{
    done = await applyOne(again);
    caMsg = `Added: ${caDesc(r)} for ${r.stock} in ${done.length} portfolio${done.length===1?'':'s'}. Holdings and gains are updated.`;
    caPreview = null; caForm = {...caForm, a:'', b:'', n:'', dps:'', ex:''};
  }catch(e){ caMsg = done.length ? `Saving stopped after ${done.length} portfolio${done.length===1?'':'s'}. Click Check again: portfolios that already have it are left alone.` : 'The corporate action could not be saved. Try again.'; }
  caBusy = false; resetCaches(); renderTabs(); renderSummary(); renderCA();
}
/* One press: every announcement whose ex-date has come is checked against every portfolio and added where it is missing. */
async function runCA(){
  if(caBusy) return;
  caBusy = true; caMsg = ''; caPreview = null; renderCA();
  const today = todayISO(), added = [], skipped = []; let err = '';
  for(const x of CA_SUG.filter(x=>x.exDate <= today).sort((a,b)=>a.exDate.localeCompare(b.exDate))){
    const r = {stock:x.stock, type:x.type, exDate:x.exDate, source:x.source||''};
    if(x.type==='bonus'){ r.a = +x.a; r.b = +x.b; } else if(x.type==='split') r.n = +x.n; else r.dps = +x.dps;
    const held = caStockNames().find(n=>normH(n)===normH(r.stock)); if(!held){ skipped.push({...r, why:'not in any portfolio'}); continue; }
    r.stock = held;
    const ev = caEval(r);
    if(ev.dup){ skipped.push({...r, why:`already added on ${caStamp(ev.dup.addedAt)}`}); continue; }
    if(!ev.applied.length){ skipped.push({...r, why: ev.skipped.length ? 'already in the trade history of every portfolio that held it' : 'no portfolio held it the day before the ex-date'}); continue; }
    try{ const done = await applyOne(ev); added.push({...r, n:done.length}); }
    catch(e){ err = `Stopped at ${r.stock}. Press the button again: what was added is skipped next time.`; break; }
  }
  caRun = {added, skipped, err};
  caBusy = false; resetCaches(); renderTabs(); renderSummary(); renderCA();
}
async function removeCA(id){
  caDel = null; const c = CORPS.find(x=>x.id===id); if(!c) return;
  try{
    for(const a of (c.applied||[])) for(const st of [c.stock, c.to].filter(Boolean)){ const list = TRADES.get(a.pid+'|'+st) || []; if(list.some(e=>e.ca===id)) await writeKey(a.pid, st, list.filter(e=>e.ca!==id)); }
    await DB.collection('corpactions').doc(id).delete();
    CORPS = CORPS.filter(x=>x.id!==id); caMsg = `Removed ${caDesc(c)} for ${c.stock}.`;
  }catch(e){ caMsg = 'It could not be removed. Try again.'; }
  resetCaches(); renderTabs(); renderSummary(); renderCA();
}
function subscribeCA(){
  if(!DB) return;
  DB.collection('corpactions').onSnapshot(snap=>{ CORPS = snap.docs.filter(d=>d.exists).map(d=>({id:d.id, ...thaw(d.data())})); try{ syncCaBtn(); if(document.getElementById('caup-dlg')?.open && !CAP.busy && !CAALL.busy) renderCaUp(); }catch(e){} if(view==='import' && !caBusy) renderCA(); }, ()=>{});
  DB.collection('corpsuggest').onSnapshot(snap=>{ CA_SUG = snap.docs.filter(d=>d.exists).map(d=>({id:d.id, ...thaw(d.data())})).filter(x=>x.stock && x.type && x.exDate); try{ syncCaBtn(); if(document.getElementById('caup-dlg')?.open) renderCaUp(); }catch(e){} if(view==='import' && !caBusy) renderCA(); }, ()=>{});
}
document.addEventListener('change', e=>{ if(e.target.id==='caf-months'){ CAF.months = +e.target.value; } });
document.addEventListener('input', e=>{ const k = e.target.dataset && e.target.dataset.ca; if(!k || k==='type') return; caForm[k] = e.target.value; caPreview = null; });
document.addEventListener('change', e=>{ const k = e.target.dataset && e.target.dataset.ca; if(!k) return; caForm[k] = e.target.value; caPreview = null; if(k==='type'){ renderCA(); document.getElementById('ca-type')?.focus(); } });
document.addEventListener('click', e=>{
  const t = e.target;
  if(t.closest('#ca-run')){ runCA(); return; }
  if(t.closest('#ca-check')){ caMsg = ''; caPreview = caCheck(); renderCA(); return; }
  if(t.closest('#caf-go')){ caFind(); return; }
  if(t.closest('#caf-stop')){ CAF.ctl?.abort(); return; }
  const ca2 = t.closest('[data-caf-add]'); if(ca2){ cafAdd(+ca2.dataset.cafAdd); return; }
  const cu = t.closest('[data-caf-use]'); if(cu){ cafUse(+cu.dataset.cafUse); return; }
  if(t.closest('#ca-cancel')){ caPreview = null; renderCA(); return; }
  if(t.closest('#ca-apply')){ applyCA(); return; }
  const d = t.closest('[data-ca-del]'); if(d){ caDel = d.dataset.caDel; renderCA(); return; }
  if(t.closest('[data-ca-del-no]')){ caDel = null; renderCA(); return; }
  const y = t.closest('[data-ca-del-yes]'); if(y){ removeCA(y.dataset.caDelYes); return; }
});

/* ================================================================
   LIVE PRICES (Zerodha Kite connector)
   One owner/editor tab runs the "price feed": it asks Kite for the latest
   price and previous close of every stock and saves them to this page's
   database (live/prices). Every viewer reads that document, so people
   without a Kite account see the same prices. Stock names are matched to
   exchange symbols once (live/symbols) and can be corrected on the Tools page.
   ================================================================ */
const KITE = 'Kite';
let LIVE = null, SYMS = {}, MCP = null;
const KDESC = {};
const relay = {on:false, busy:false, timer:null, msg:'', kind:'', last:null, priced:0, total:0, login:null};
function istNow(){ return new Date(new Date().toLocaleString('en-US', {timeZone:'Asia/Kolkata'})); }
/* ================================================================
   LIVE PRICE CHART for one share: candles from Kite (historical) and, while the market is open,
   the last price every 5 seconds. Uses the viewer's own Kite connection; without it, the panel
   says so and links to TradingView.
   ================================================================ */
const CH = {name:null, id:null, token:null, range:'1D', busy:false, err:'', q:null, timer:null, seq:0, at:null, src:'kite', saved:null};
let chLib = null, chChart = null, chCandle = null, chVol = null, chBars = [];
const CH_RANGES = {'1D':{kind:'m5', sec:300, days:1, intraday:true}, '5D':{kind:'m5', sec:900, days:5, intraday:true}, '1M':{kind:'h1', sec:3600, days:32, intraday:true},
  '6M':{kind:'d', days:184}, '1Y':{kind:'d', days:366}, '5Y':{kind:'d', days:1830}};
const CH_KINDS = {m5:{iv:'5minute', days:9}, h1:{iv:'60minute', days:32}, d:{iv:'day', days:1830}};
/* Saved candles, so people without Kite can see the charts too: chartcache/<EXCHANGE_SYMBOL> holds, per kind,
   a flat list [t, open, high, low, close, volume, …] (t in minutes for intraday, in days for daily; IST). */
const chcKey = id => String(id).replace(/[^A-Za-z0-9_-]/g, '_');
const chcPack = (kind, rows) => rows.flatMap(r=>[kind==='d' ? Math.round(r.ts/86400) : Math.round(r.ts/60), +r.o.toFixed(2), +r.h.toFixed(2), +r.l.toFixed(2), +r.c.toFixed(2), Math.round(r.v||0)]);
function chcUnpack(kind, v){ const out = []; for(let i = 0; i + 5 < (v||[]).length; i += 6) out.push({ts: kind==='d' ? v[i]*86400 : v[i]*60, o:v[i+1], h:v[i+2], l:v[i+3], c:v[i+4], v:v[i+5]}); return out; }
let chcQueue = Promise.resolve();   // one save at a time, so two ranges saved together don't overwrite each other
function chcSave(id, name, kind, rows){
  if(canSave!==true || !DB || !rows.length) return Promise.resolve();
  return chcQueue = chcQueue.then(async ()=>{
    const ref = DB.doc('chartcache/' + chcKey(id));
    let cur = {}; try{ const sn = await ref.get(); if(sn.exists) cur = sn.data() || {}; }catch(e){}
    await ref.set({...cur, id, name, [kind]:{at:new Date().toISOString(), v:chcPack(kind, rows)}});
  }).catch(()=>{});
}
async function chcLoad(id){ try{ const sn = await DB.doc('chartcache/' + chcKey(id)).get(); return sn.exists ? sn.data() : null; }catch(e){ return null; } }
async function chFetch(token, kind){
  const K = CH_KINDS[kind], now = istNow(), from = new Date(now.getTime() - K.days*864e5);
  if(kind==='d') from.setHours(0,0,0,0);
  const d = await chKite({mode:'historical', instrument_token:token, interval:K.iv, from_date:chDT(from), to_date:chDT(now)});
  return (Array.isArray(d.data) ? d.data : []).map(r=>({ts: kind==='d' ? Date.parse(String(r.date).slice(0,10)+'T00:00:00Z')/1000 : Math.floor(Date.parse(r.date)/1000) + 19800,
    o:+r.open, h:+r.high, l:+r.low, c:+r.close, v:+r.volume || 0})).filter(r=>r.o > 0 && r.c > 0);
}
/* rows of one kind -> the bars one range shows */
function chSlice(range, rows){
  const R = CH_RANGES[range], dayOf = r => Math.floor(r.ts/86400);
  let out = rows;
  if(R.kind==='m5'){ const days = [...new Set(rows.map(dayOf))].slice(-R.days); out = rows.filter(r=>days.includes(dayOf(r))); }
  if(range==='5D'){ const m = new Map(); out.forEach(r=>{ const b = r.ts - r.ts % 900, x = m.get(b); if(!x) m.set(b, {...r, ts:b}); else { x.h = Math.max(x.h, r.h); x.l = Math.min(x.l, r.l); x.c = r.c; x.v += r.v; } }); out = [...m.values()]; }
  if(R.kind==='d'){ const cut = Date.now()/1000 + 19800 - R.days*86400; out = rows.filter(r=>r.ts >= cut); }
  return out.map(r=>({time: R.intraday ? r.ts : new Date(r.ts*1000).toISOString().slice(0,10), open:r.o, high:r.h, low:r.l, close:r.c, volume:r.v}));
}
function chLoadLib(){
  if(window.LightweightCharts) return Promise.resolve(window.LightweightCharts);
  if(chLib) return chLib;
  chLib = new Promise((res, rej)=>{ const sc = document.createElement('script'); sc.src = '/vendor/lightweight-charts.standalone.production.js';
    sc.onload = ()=>res(window.LightweightCharts); sc.onerror = ()=>{ chLib = null; rej({code:'lib'}); }; document.head.appendChild(sc); });
  return chLib;
}
const kPayload = res => { let d = res && (res.payload ?? (res.content && res.content[0] && res.content[0].text)); if(typeof d==='string'){ try{ d = JSON.parse(d); }catch(e){ d = {}; } } return d || {}; };
async function chMcp(){ if(!MCP){ try{ MCP = await window.claude.use('mcp'); }catch(e){ MCP = null; } } if(!MCP) throw {code:'no_mcp'}; return MCP; }
async function chKite(input){ const m = await chMcp(); return kPayload(await m.callTool(KITE, 'market', input, {cache:false})); }
const chDT = d => { const p = n=>String(n).padStart(2,'0'); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:00`; };
const chTvUrl = () => tvUrl(CH.name, CH.id);
function chErrText(e){
  const c = e && e.code, m = String(e && e.message || '');
  if(c==='no_mcp' || c==='server_not_connected' || c==='unavailable' || c==='selection_required') return 'The live chart uses the Kite (Zerodha) connector in your own Claude account. Connect Kite in claude.ai → Settings → Connectors and log in to see it here.';
  if(/login|session|token|auth|expired/i.test(m) || c==='needs_reauth') return 'Your Kite login has expired. Reconnect Kite in claude.ai → Settings → Connectors (Kite logs out every morning), then open the chart again.';
  if(/permission/i.test(m)) return 'Kite didn’t allow chart data for this account.';
  if(c==='no_symbol' || c==='no_quote') return `Couldn’t find ${CH.name} on NSE/BSE. Its exchange symbol can be set on the Tools page.`;
  if(c==='lib') return 'The chart couldn’t load. Check the internet connection and try again.';
  if(c==='not_granted' || c==='consent_required' || c==='approval_required') return 'Kite wasn’t allowed for this page. Allow it when Claude asks, or in this page’s Permissions menu.';
  return 'Chart data isn’t available right now. Try again in a moment.';
}
async function chResolve(){
  await chMcp();
  let id = SYMS[CH.name] || null;
  if(!id){ const r = await kiteSearch(CH.name); const top = r && r.ranked && r.ranked[0]; if(top) id = `${top.ex}:${top.ts}`; }
  if(!id) throw {code:'no_symbol'};
  const d = await chKite({mode:'quote', instruments:[id]}), q = (d.data || d)[id];
  if(!q || !q.instrument_token) throw {code:'no_quote'};
  CH.id = id; CH.token = q.instrument_token; CH.q = q; CH.at = Date.now();
}
async function chCandles(){
  const kind = CH_RANGES[CH.range].kind;
  if(CH.src==='kite'){
    const rows = await chFetch(CH.token, kind);
    chcSave(CH.id, CH.name, kind, rows).then(()=>{ CH.saved = new Date().toISOString(); }).catch(()=>{});
    return chSlice(CH.range, rows);
  }
  const doc = CH.cache, part = doc && doc[kind];
  CH.saved = part && part.at || null;
  return part ? chSlice(CH.range, chcUnpack(kind, part.v)) : [];
}
function chMarkers(bars){   // the family's buys and sells of this share, one marker per day and side
  if(!bars.length) return [];
  const intraday = typeof bars[0].time === 'number', first = {}, dayOf = b => intraday ? new Date((b.time - 19800)*1000 + 19800*1000).toISOString().slice(0,10) : b.time;
  bars.forEach(b=>{ const d = dayOf(b); if(!(d in first)) first[d] = b.time; });
  const agg = {};
  PORTFOLIOS.forEach(p=>(TRADES.get(p.id+'|'+CH.name) || []).forEach(e=>{
    if((e.type!=='buy' && e.type!=='sell') || !(e.date in first)) return;
    const k = e.date + '|' + e.type; agg[k] = (agg[k] || 0) + (+e.qty || 0);
  }));
  const gain = cssVar('--gain'), loss = cssVar('--loss');
  return Object.entries(agg).map(([k, q])=>{ const [d, side] = k.split('|');
    return {time:first[d], position: side==='buy' ? 'belowBar' : 'aboveBar', color: side==='buy' ? gain : loss, shape: side==='buy' ? 'arrowUp' : 'arrowDown', text:`${side==='buy' ? 'B' : 'S'} ${qf.format(Math.round(q))}`}; })
    .sort((a,b)=>a.time < b.time ? -1 : a.time > b.time ? 1 : 0);
}
function chHead(){
  if(CH.src==='saved'){ const st = STOCKS[CH.name] || {}, last = +st.ltp || null, prev = +st.prev || null, ch = last && prev ? last - prev : null, fresh = liveAge() < 120;
    return `<div class="ch-price">${last ? `<b class="ch-ltp">₹${last.toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2})}</b>
      ${ch!=null ? `<span class="chip ${ch>0?'up':ch<0?'down':'flat'}">${ch>0?'+':''}${ch.toFixed(2)} (${ch>0?'+':''}${(ch/prev*100).toFixed(2)}%)</span>` : ''}` : '<span class="flat">—</span>'}
      <span class="ch-live ${fresh && marketOpen() ? 'on' : ''}">${fresh && marketOpen() ? '<span class="live-dot"></span> Live' : LIVE && LIVE.at ? `Price as of ${fmtStamp(LIVE.at)}` : 'Latest price on file'}</span></div>
      <div class="ch-ohlc flat">Chart saved from Kite${CH.saved ? ` at ${fmtStamp(CH.saved)}` : ''}. ${marketOpen() ? 'The last candle follows the page’s live price feed when it is on.' : ''}</div>`; }
  const q = CH.q, last = q ? +q.last_price : null, prev = q && q.ohlc ? +q.ohlc.close : null, ch = last && prev ? last - prev : null;
  const open = marketOpen();
  return `<div class="ch-price">${last ? `<b class="ch-ltp">₹${last.toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2})}</b>
      ${ch!=null ? `<span class="chip ${ch>0?'up':ch<0?'down':'flat'}">${ch>0?'+':''}${ch.toFixed(2)} (${ch>0?'+':''}${(ch/prev*100).toFixed(2)}%)</span>` : ''}` : '<span class="flat">—</span>'}
    <span class="ch-live ${open?'on':''}">${open ? '<span class="live-dot"></span> Live' : 'Market closed'}${CH.at ? ` · ${new Date(CH.at).toLocaleTimeString('en-IN', {hour:'numeric', minute:'2-digit', second: open ? '2-digit' : undefined})}` : ''}</span></div>
    ${q && q.ohlc ? `<div class="ch-ohlc flat">Open ₹${(+q.ohlc.open).toFixed(2)} · High ₹${(+q.ohlc.high).toFixed(2)} · Low ₹${(+q.ohlc.low).toFixed(2)} · Prev close ₹${(+q.ohlc.close).toFixed(2)}${q.volume ? ` · Volume ${qf.format(q.volume)}` : ''}</div>` : ''}`;
}
function renderChartPanel(){
  const dl = document.getElementById('ch-dlg'); if(!dl) return;
  dl.innerHTML = `<div class="ch-in">
    <div class="sup-head"><div style="min-width:0"><h3 id="ch-title">${esc(CH.name)}</h3><p class="msg">${CH.id ? esc(CH.id) : 'Live price chart'}</p></div>
      <button type="button" class="x" data-ch-close aria-label="Close chart"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
    <div id="ch-head">${chHead()}</div>
    <div class="seg ch-ranges" role="group" aria-label="Chart period">${Object.keys(CH_RANGES).map(k=>`<button type="button" data-ch-range="${k}" aria-pressed="${CH.range===k}">${k}</button>`).join('')}</div>
    <div class="ch-wrap"><div id="ch-box" class="ch-box"></div><div id="ch-state" class="ch-state" ${CH.busy || CH.err ? '' : 'hidden'}>${CH.err ? `<p class="msg err">${esc(CH.err)}</p>` : '<p class="msg"><span class="ai-think"><span></span><span></span><span></span></span> Loading chart…</p>'}</div></div>
    <p class="msg ch-note">${CH_RANGES[CH.range].intraday ? `${CH.range==='1D' ? '5-minute' : CH.range==='5D' ? '15-minute' : '1-hour'} candles` : 'Daily candles'}${marketOpen() ? '; the last candle moves with the live price' : ''}. <span class="up">▲ B</span> and <span class="down">▼ S</span> mark the family’s buys and sells.</p>
    <div class="btnrow ch-foot"><a class="btn sm primary ch-tv" href="${esc(chTvUrl())}" target="_blank" rel="noopener noreferrer">Live chart on TradingView ↗</a>
      ${canSave===true ? `<button type="button" class="btn sm" id="ch-saveall" ${CHJ.busy ? 'disabled' : ''}>${CHJ.busy ? esc(CHJ.msg || 'Saving charts…') : 'Save charts of all shares for everyone'}</button>` : ''}</div>
    ${canSave===true ? `<p class="msg ch-note">Charts you open here are saved, so family members without a Kite login see them too. ${CHJ.at ? `All shares last saved ${fmtStamp(CHJ.at)}.` : ''} While live prices run (Tools page) they are refreshed every 30 minutes.</p>` : ''}
  </div>`;
}
function chState(){ const el = document.getElementById('ch-state'); if(!el) return;
  el.hidden = !(CH.busy || CH.err); el.innerHTML = CH.err ? `<p class="msg err">${esc(CH.err)}</p>` : '<p class="msg"><span class="ai-think"><span></span><span></span><span></span></span> Loading chart…</p>'; }
async function chDraw(){
  const seq = ++CH.seq; CH.busy = true; CH.err = ''; chState();
  try{
    const LW = await chLoadLib();
    if(!CH.token && CH.src==='kite'){
      try{ await chResolve(); }
      catch(e){
        const sym = SYMS[CH.name];
        const doc = sym ? await chcLoad(sym) : null;
        if(!doc){ CH.noCache = true; throw e; }
        CH.src = 'saved'; CH.cache = doc; CH.id = sym; CH.kiteErr = chErrText(e);
      }
    }
    if(seq!==CH.seq) return;
    const el = document.getElementById('ch-head'); if(el) el.innerHTML = chHead();
    const t = document.querySelector('#ch-dlg .sup-head .msg'); if(t) t.textContent = CH.id;
    const tv = document.querySelector('#ch-dlg .ch-tv'); if(tv) tv.href = chTvUrl();
    const bars = await chCandles(); if(seq!==CH.seq) return;
    const box = document.getElementById('ch-box'); if(!box) return;
    if(!chChart){
      chChart = LW.createChart(box, {autoSize:true, layout:{background:{type:'solid', color:'transparent'}, textColor:cssVar('--muted'), fontFamily:'IBM Plex Sans, system-ui, sans-serif'},
        grid:{vertLines:{color:cssVar('--line')}, horzLines:{color:cssVar('--line')}}, rightPriceScale:{borderColor:cssVar('--line')},
        timeScale:{borderColor:cssVar('--line'), timeVisible:true, secondsVisible:false}, crosshair:{mode:0}, localization:{priceFormatter:v=>'₹' + v.toLocaleString('en-IN', {maximumFractionDigits:2})}});
      chCandle = chChart.addCandlestickSeries({upColor:cssVar('--gain'), downColor:cssVar('--loss'), borderVisible:false, wickUpColor:cssVar('--gain'), wickDownColor:cssVar('--loss')});
      chVol = chChart.addHistogramSeries({priceFormat:{type:'volume'}, priceScaleId:'vol', color:cssVar('--line'), lastValueVisible:false, priceLineVisible:false});
      chChart.priceScale('vol').applyOptions({scaleMargins:{top:0.8, bottom:0}});
      chCandle.priceScale().applyOptions({scaleMargins:{top:0.08, bottom:0.24}});
    }
    chChart.applyOptions({timeScale:{timeVisible:CH_RANGES[CH.range].intraday}});
    chBars = bars;
    chCandle.setData(bars.map(({volume, ...b})=>b));
    chVol.setData(bars.map(b=>({time:b.time, value:b.volume, color: b.close >= b.open ? 'rgba(11,128,72,.35)' : 'rgba(194,49,42,.35)'})));
    const mk = chMarkers(bars);
    chCandle.setMarkers(mk.length > 12 ? mk.map(m=>({...m, text:''})) : mk);   // many trades: arrows only, so the candles stay readable
    chChart.timeScale().fitContent();
    if(!bars.length) CH.err = 'No candles for this period.';
    if(!bars.length && CH.src==='saved') CH.err = `No saved ${CH.range} chart for this share yet. It is saved when the owner’s page has Kite (live prices on, or a chart opened there).`;
  }catch(e){ if(seq===CH.seq) CH.err = CH.noCache ? `No chart has been saved for this share yet, and ${chErrText(e).charAt(0).toLowerCase() + chErrText(e).slice(1)}` : chErrText(e); }
  if(seq===CH.seq){ CH.busy = false; chState(); chLive(); }
}
function chLive(){
  clearTimeout(CH.timer); CH.timer = null;
  if(!CH.name || (!CH.token && CH.src!=='saved') || !document.getElementById('ch-dlg')?.open) return;
  const tick = async ()=>{
    if(!CH.name || !document.getElementById('ch-dlg')?.open) return;
    if(marketOpen() && document.visibilityState!=='hidden'){
      try{
        let q = null;
        if(CH.src==='saved'){ const st = STOCKS[CH.name]; if(st && +st.ltp > 0 && liveAge() < 120) q = {last_price:+st.ltp, ohlc:{close:+st.prev}}; }
        else { const d = await chKite({mode:'quote', instruments:[CH.id]}); q = (d.data || d)[CH.id]; }
        if(q && +q.last_price > 0){
          if(CH.src!=='saved'){ CH.q = q; CH.at = Date.now(); }
          const el = document.getElementById('ch-head'); if(el) el.innerHTML = chHead();
          const R = CH_RANGES[CH.range], p = +q.last_price, last = chBars[chBars.length-1];
          if(chCandle && last){
            let bar;
            if(R.intraday){ const ts = Math.floor(Date.now()/1000) + 19800, b = ts - ts % R.sec;
              bar = b > last.time ? {time:b, open:p, high:p, low:p, close:p} : b===last.time ? {...last, high:Math.max(last.high, p), low:Math.min(last.low, p), close:p} : null; }
            else { const today = iso(istNow());
              bar = today===last.time ? {...last, high:Math.max(last.high, p), low:Math.min(last.low, p), close:p} : today > last.time && q.ohlc ? {time:today, open:+q.ohlc.open || p, high:Math.max(+q.ohlc.high || p, p), low:Math.min(+q.ohlc.low || p, p), close:p} : null; }
            if(bar){ const {volume, ...b} = bar; chCandle.update(b); if(bar.time===last.time) chBars[chBars.length-1] = {...last, ...b}; else chBars.push({...b, volume:0}); }
          }
        }
      }catch(e){}
    }
    CH.timer = setTimeout(tick, marketOpen() ? 5000 : 60000);
  };
  CH.timer = setTimeout(tick, marketOpen() ? 5000 : 60000);
}
var CHJ = {busy:false, msg:'', at:null, lastRun:0};
async function chCacheAll(force){
  if(CHJ.busy || canSave!==true || !DB) return;
  const now = Date.now(); if(!force && now - CHJ.lastRun < 30*60e3) return;
  CHJ.busy = true; CHJ.lastRun = now; CHJ.msg = 'Saving charts…'; chFootSync();
  try{
    await chMcp();
    const names = [...new Set(positions('all').filter(r=>r.type==='stocks' && !r.closed && r.qty > 0).map(r=>r.key))].filter(n=>SYMS[n]);
    const ids = [...new Set(names.map(n=>SYMS[n]))], tok = {};
    for(let i = 0; i < ids.length; i += 400){ const d = await chKite({mode:'quote', instruments:ids.slice(i, i+400)}), data = d.data || d; Object.entries(data).forEach(([k, v])=>{ if(v && v.instrument_token) tok[k.toUpperCase()] = v.instrument_token; }); }
    const today = iso(istNow()), afterClose = !marketOpen();
    let n = 0;
    for(const name of names){
      const id = SYMS[name], t = tok[id.toUpperCase()]; if(!t) continue;
      const cur = await chcLoad(id) || {}, kinds = [];
      if(force || !cur.d || String(cur.d.at).slice(0,10) < today) kinds.push('d');
      kinds.push('m5');
      if(force || !cur.h1 || Date.now() - Date.parse(cur.h1.at) > 2*3600e3) kinds.push('h1');
      const upd = {...cur, id, name};
      for(const k of kinds){ try{ const rows = await chFetch(t, k); if(rows.length) upd[k] = {at:new Date().toISOString(), v:chcPack(k, rows)}; }catch(e){ if(/login|session|token|auth|expired/i.test(String(e && e.message))) throw e; } await new Promise(r=>setTimeout(r, 350)); }
      try{ await DB.doc('chartcache/' + chcKey(id)).set(upd); }catch(e){ if(e && e.code==='quota_exceeded'){ CHJ.msg = 'The page’s storage is full; not all charts could be saved.'; break; } }
      if(upd.d && kinds.includes('d')){ const rows = chcUnpack('d', upd.d.v); if(rows.length){ const v = {t:rows.map(r=>Math.round(r.ts/86400)), c:rows.map(r=>r.c)}; PX.set(id, v); pxSave(id, name, v); } }
      n++; CHJ.msg = `Saving charts… ${n} of ${names.length}`; chFootSync();
    }
    CHJ.at = new Date().toISOString(); try{ await DB.doc('meta/chartcache').set({at:CHJ.at, n}); }catch(e){}
    CHJ.msg = '';
  }catch(e){ CHJ.msg = ''; }
  CHJ.busy = false; chFootSync();
}
function chFootSync(){ const b = document.getElementById('ch-saveall'); if(b){ b.disabled = CHJ.busy; b.textContent = CHJ.busy ? (CHJ.msg || 'Saving charts…') : 'Save charts of all shares for everyone'; } }
function openChart(name){
  const dl = document.getElementById('ch-dlg'); if(!dl) return;
  if(dl.open && CH.name===name){ closeChart(); return; }
  if(CH.name!==name){ CH.name = name; CH.id = null; CH.token = null; CH.q = null; CH.at = null; CH.err = ''; CH.src = 'kite'; CH.cache = null; CH.saved = null; CH.noCache = false; CH.kiteErr = ''; }
  if(chChart){ try{ chChart.remove(); }catch(e){} chChart = chCandle = chVol = null; }
  document.documentElement.classList.add('panel-wide');
  renderChartPanel();
  panelShow(dl);
  chDraw();
  dl.querySelector('[data-ch-close]')?.focus();
}
function closeChart(){ const dl = document.getElementById('ch-dlg'); if(!dl || !dl.open) return; panelHide(dl, null); }
document.addEventListener('close', e=>{ if(e.target && e.target.id==='ch-dlg'){
  clearTimeout(CH.timer); CH.timer = null; CH.seq++; document.documentElement.classList.remove('panel-wide');
  if(chChart){ try{ chChart.remove(); }catch(err){} chChart = chCandle = chVol = null; } } }, true);
document.addEventListener('click', e=>{
  if(e.target.closest && e.target.closest('[data-tv]')){ e.stopPropagation(); return; }   // let the link open; don't expand the row
  const b = e.target.closest && e.target.closest('[data-chart]');
  if(b){ e.stopPropagation(); e.preventDefault(); openChart(b.dataset.chart); return; }
}, true);
document.addEventListener('click', e=>{
  if(!e.target.closest) return;
  if(e.target.closest('[data-ch-close]')){ closeChart(); return; }
  if(e.target.closest('#ch-saveall')){ chCacheAll(true); return; }
  const r = e.target.closest('[data-ch-range]');
  if(r){ CH.range = r.dataset.chRange; document.querySelectorAll('#ch-dlg [data-ch-range]').forEach(x=>x.setAttribute('aria-pressed', x===r));
    const n = document.querySelector('#ch-dlg .ch-note'); if(n) n.innerHTML = `${CH_RANGES[CH.range].intraday ? `${CH.range==='1D' ? '5-minute' : CH.range==='5D' ? '15-minute' : '1-hour'} candles` : 'Daily candles'}${marketOpen() ? '; the last candle moves with the live price' : ''}. <span class="up">▲ B</span> and <span class="down">▼ S</span> mark the family’s buys and sells.`;
    chDraw(); }
});
function marketOpen(){ const d = istNow(), w = d.getDay(), m = d.getHours()*60 + d.getMinutes(); return w>0 && w<6 && m>=9*60+15 && m<=15*60+30; }
const liveAge = () => LIVE && LIVE.at ? (Date.now() - Date.parse(LIVE.at))/1000 : Infinity;
const ago = s => s < 60 ? `${Math.max(1, Math.round(s))} sec ago` : s < 3600 ? `${Math.round(s/60)} min ago` : `${Math.round(s/3600)} hr ago`;
const fmtStamp = t => new Date(t).toLocaleString('en-IN', {day:'numeric', month:'short', hour:'numeric', minute:'2-digit'});
function overlayLive(){
  if(!LIVE || !LIVE.p) return;
  const t = new Date(LIVE.at), day = isNaN(t) ? null : `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
  for(const [n, v] of Object.entries(LIVE.p)){ const l = +(v && v[0]), p = +(v && v[1]); if(l>0) STOCKS[n] = {ltp:l, prev: p>0 ? p : l, day}; }
}
function stockNames(){ return [...new Set(PORTFOLIOS.flatMap(rawPositions).filter(r=>r.type==='stocks').map(r=>r.key))].sort((a,b)=>a.localeCompare(b)); }
/* ================= MARKET INDICES =================
   Nifty 50, Sensex, Bank Nifty and others, from the live price feed (live/prices.f). Someone viewing without the
   feed running but with Kite connected gets them from Kite directly, once a minute. */
/* every index Kite gives a price for, grouped for the picker: [label, Kite symbol] */
const IDX_ALL = {
  'Broad market':[['Nifty 50','NSE:NIFTY 50'],['Sensex','BSE:SENSEX'],['Nifty Next 50','NSE:NIFTY NEXT 50'],['Nifty 100','NSE:NIFTY 100'],['Nifty 200','NSE:NIFTY 200'],['Nifty 500','NSE:NIFTY 500'],
    ['Nifty Total Market','NSE:NIFTY TOTAL MKT'],['Nifty LargeMidcap 250','NSE:NIFTY LARGEMID250'],['Midcap 50','NSE:NIFTY MIDCAP 50'],['Midcap 100','NSE:NIFTY MIDCAP 100'],['Midcap 150','NSE:NIFTY MIDCAP 150'],
    ['Midcap Select','NSE:NIFTY MID SELECT'],['Smallcap 50','NSE:NIFTY SMLCAP 50'],['Smallcap 100','NSE:NIFTY SMLCAP 100'],['Smallcap 250','NSE:NIFTY SMLCAP 250'],['MidSmallcap 400','NSE:NIFTY MIDSML 400'],
    ['Microcap 250','NSE:NIFTY MICROCAP250'],['India VIX','NSE:INDIA VIX']],
  'Sectors':[['Bank Nifty','NSE:NIFTY BANK'],['Fin Nifty','NSE:NIFTY FIN SERVICE'],['Fin Services 25/50','NSE:NIFTY FINSRV25 50'],['Private Bank','NSE:NIFTY PVT BANK'],['PSU Bank','NSE:NIFTY PSU BANK'],
    ['Nifty IT','NSE:NIFTY IT'],['Nifty Auto','NSE:NIFTY AUTO'],['Nifty Pharma','NSE:NIFTY PHARMA'],['Nifty Healthcare','NSE:NIFTY HEALTHCARE'],['Nifty FMCG','NSE:NIFTY FMCG'],['Nifty Metal','NSE:NIFTY METAL'],
    ['Nifty Realty','NSE:NIFTY REALTY'],['Nifty Energy','NSE:NIFTY ENERGY'],['Oil & Gas','NSE:NIFTY OIL AND GAS'],['Nifty Media','NSE:NIFTY MEDIA'],['Consumer Durables','NSE:NIFTY CONSR DURBL'],
    ['Nifty Chemicals','NSE:NIFTY CHEMICALS'],['Capital Markets','NSE:NIFTY CAPITAL MKT']],
  'Themes & strategies':[['Nifty Infra','NSE:NIFTY INFRA'],['Commodities','NSE:NIFTY COMMODITIES'],['Consumption','NSE:NIFTY CONSUMPTION'],['CPSE','NSE:NIFTY CPSE'],['PSE','NSE:NIFTY PSE'],['MNC','NSE:NIFTY MNC'],
    ['Services Sector','NSE:NIFTY SERV SECTOR'],['India Defence','NSE:NIFTY IND DEFENCE'],['India Digital','NSE:NIFTY IND DIGITAL'],['India Manufacturing','NSE:NIFTY INDIA MFG'],['EV & New Age Auto','NSE:NIFTY EV'],
    ['Housing','NSE:NIFTY HOUSING'],['Core Housing','NSE:NIFTY CORE HOUSING'],['Transport & Logistics','NSE:NIFTY TRANS LOGIS'],['Rural','NSE:NIFTY RURAL'],['Alpha 50','NSE:NIFTY ALPHA 50'],
    ['Dividend Opportunities 50','NSE:NIFTY DIV OPPS 50'],['Nifty50 Value 20','NSE:NIFTY50 VALUE 20'],['Growth Sectors 15','NSE:NIFTY GROWSECT 15'],['Nifty100 Quality 30','NSE:NIFTY100 QUALTY30'],
    ['Nifty100 Low Vol 30','NSE:NIFTY100 LOWVOL30'],['Nifty50 Equal Weight','NSE:NIFTY50 EQL WGT'],['Nifty100 Equal Weight','NSE:NIFTY100 EQL WGT'],['Midcap Liquid 15','NSE:NIFTY MID LIQ 15'],
    ['Nifty100 Liquid 15','NSE:NIFTY100 LIQ 15'],['G-Sec 10 year','NSE:NIFTY GS 10YR']],
  'Currency':[['USD / INR','FX:USDINR'],['EUR / INR','FX:EURINR'],['GBP / INR','FX:GBPINR'],['JPY / INR','FX:JPYINR']],
  'BSE':[['Bankex','BSE:BANKEX'],['BSE 100','BSE:BSE100'],['BSE 200','BSE:BSE200'],['BSE 500','BSE:BSE500'],['BSE AllCap','BSE:ALLCAP'],['BSE LargeCap','BSE:LRGCAP'],['BSE MidCap Select','BSE:MIDSEL'],
    ['BSE SmallCap','BSE:SMLCAP'],['BSE SmallCap Select','BSE:SMLSEL'],['BSE Auto','BSE:AUTO'],['BSE Oil & Gas','BSE:OILGAS'],['BSE Power','BSE:POWER'],['BSE Realty','BSE:REALTY'],['BSE CPSE','BSE:CPSE']],
};
const IDX_LABEL = {}; Object.values(IDX_ALL).flat().forEach(([l, s])=>{ IDX_LABEL[s] = l; });
const IDX_DEFAULT = ['NSE:NIFTY 50','BSE:SENSEX','NSE:NIFTY BANK','NSE:NIFTY FIN SERVICE','NSE:NIFTY MIDCAP 100','NSE:NIFTY SMLCAP 100','NSE:NIFTY IT','NSE:INDIA VIX','FX:USDINR'];
/* Currency rates: Kite has no spot rate, so "FX:USDINR" reads the near-month NSE currency future (CDS:USDINR26NOVFUT),
   which trades within a few paise of spot. It rolls to the next month on expiry day: two working days before the
   month's last working day. */
function fxFut(pair, d = new Date()){
  const ist = new Date(d.getTime() + 5.5*3600e3), y = ist.getUTCFullYear(), m = ist.getUTCMonth(), today = ist.getUTCDate();
  const wd = (yy, mm, dd) => new Date(Date.UTC(yy, mm, dd)).getUTCDay();
  let last = new Date(Date.UTC(y, m+1, 0)).getUTCDate(); while([0,6].includes(wd(y, m, last))) last--;
  let exp = last, k = 2; while(k){ exp--; if(![0,6].includes(wd(y, m, exp))) k--; }
  const use = today >= exp ? new Date(Date.UTC(y, m+1, 1)) : new Date(Date.UTC(y, m, 1));
  return `CDS:${pair}${String(use.getUTCFullYear()).slice(2)}${MON3[use.getUTCMonth()]}FUT`;
}
const idxKite = sym => sym.startsWith('FX:') ? fxFut(sym.slice(3)) : sym;
let IDXSEL_DB = null, IDXSEL_MINE = null, idxPick = null, idxMsg = '', idxQ = '', idxFocus = false, idxDrag = null;
/* Drag and drop to reorder: a mouse drags the whole card; on a phone, hold the ⠿ grip and drag (so the strip still scrolls).
   Works on the strip (saved at once) and on the chips in the picker (saved with Save). */
document.addEventListener('pointerdown', e=>{
  const it = e.target.closest && e.target.closest('#idx-strip [data-idx-sym], #idx-pick .idx-chip[data-idx-sym]');
  if(!it || e.button > 0 || e.target.closest('button')) return;
  if(!e.target.closest('.idx-grip')) return;   // only the ⠿ handle starts a drag
  e.preventDefault();
  idxDrag = {it, box:it.parentElement, x:e.clientX, y:e.clientY, on:false, id:e.pointerId, picker:!!it.closest('#idx-pick')};
});
const idxCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function idxFollow(d, e){   // the dragged card sits under the finger / mouse
  const r = d.it.getBoundingClientRect(), slotL = r.left - d.tx, slotT = r.top - d.ty;
  d.tx = e.clientX - d.gx - slotL; d.ty = d.picker ? e.clientY - d.gy - slotT : 0;
  d.it.style.transform = `translate(${d.tx}px, ${d.ty}px) scale(1.04)`;
}
document.addEventListener('pointermove', e=>{
  const d = idxDrag; if(!d || e.pointerId!==d.id) return;
  if(!d.on){ if(Math.hypot(e.clientX-d.x, e.clientY-d.y) < 6) return;
    d.on = true; const r = d.it.getBoundingClientRect(); d.gx = d.x - r.left; d.gy = d.y - r.top; d.tx = 0; d.ty = 0;
    d.it.classList.add('idx-dragging'); d.it.style.transition = 'none'; try{ d.it.setPointerCapture(e.pointerId); }catch(err){} document.body.classList.add('idx-noselect'); }
  e.preventDefault();
  // where the pointer is, in the row's own layout (not moved by the animations)
  const br = d.box.getBoundingClientRect(), px = e.clientX - br.left + d.box.scrollLeft, py = e.clientY - br.top + d.box.scrollTop;
  const sibs = [...d.box.querySelectorAll(':scope > [data-idx-sym]')];
  const over = sibs.find(x=> x!==d.it && px >= x.offsetLeft && px <= x.offsetLeft + x.offsetWidth && py >= x.offsetTop && py <= x.offsetTop + x.offsetHeight);
  if(over){
    const before = px < over.offsetLeft + over.offsetWidth/2, ref = before ? over : over.nextSibling;
    if(ref !== d.it && ref !== d.it.nextSibling){
      // slide the other cards into their new places (first-last-invert-play)
      const first = new Map(sibs.filter(x=>x!==d.it).map(x=>[x, x.getBoundingClientRect()]));
      d.box.insertBefore(d.it, ref);
      if(!idxCalm()) first.forEach((r0, x)=>{ const r1 = x.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top - r1.top; if(!dx && !dy) return;
        x.style.transition = 'none'; x.style.transform = `translate(${dx}px, ${dy}px)`; x.getBoundingClientRect();
        x.style.transition = 'transform .2s cubic-bezier(.2,.8,.2,1)'; x.style.transform = ''; });
    }
  }
  if(!d.picker){ if(e.clientX < br.left + 40) d.box.scrollLeft -= 14; else if(e.clientX > br.right - 40) d.box.scrollLeft += 14; }
  idxFollow(d, e);
}, {passive:false});
function idxDragEnd(e){
  const d = idxDrag; if(!d || (e && e.pointerId!==d.id)) return;
  document.body.classList.remove('idx-noselect');
  if(!d.on){ idxDrag = null; return; }
  // settle the card into its slot, then save
  d.it.style.transition = idxCalm() ? 'none' : 'transform .18s cubic-bezier(.2,.8,.2,1)'; d.it.style.transform = '';
  d.it.addEventListener('click', ev=>{ ev.stopPropagation(); ev.preventDefault(); }, {capture:true, once:true});
  setTimeout(()=>{
    d.it.classList.remove('idx-dragging'); d.it.style.transition = '';
    d.box.querySelectorAll(':scope > [data-idx-sym]').forEach(x=>{ x.style.transition = ''; x.style.transform = ''; });
    idxDrag = null;
    const order = [...d.box.querySelectorAll(':scope > [data-idx-sym]')].map(x=>x.dataset.idxSym);
    if(d.picker){ idxPick = order; renderIdxPick(); }
    else if(order.join()!==idxSel().join()){ idxSave(order); }
    else renderIdx();
  }, idxCalm() ? 0 : 190);
}
document.addEventListener('pointerup', idxDragEnd);
/* Mouse: click anywhere on the strip (not the ⠿ handle or a button) and drag sideways to scroll it.
   Touch screens already swipe it natively. */
let idxPan = null;
document.addEventListener('pointerdown', e=>{
  const strip = e.target.closest && e.target.closest('#idx-strip');
  if(!strip || e.pointerType!=='mouse' || e.button!==0 || e.target.closest('.idx-grip, button')) return;
  idxPan = {strip, x:e.clientX, left:strip.scrollLeft, moved:false, id:e.pointerId};
});
document.addEventListener('pointermove', e=>{
  const p = idxPan; if(!p || e.pointerId!==p.id) return;
  const dx = e.clientX - p.x;
  if(!p.moved){ if(Math.abs(dx) < 5) return; p.moved = true; p.strip.classList.add('idx-panning'); try{ p.strip.setPointerCapture(e.pointerId); }catch(err){} }
  p.strip.scrollLeft = p.left - dx; e.preventDefault();
});
function idxPanEnd(e){ const p = idxPan; if(!p || (e && e.pointerId!==p.id)) return; idxPan = null; p.strip.classList.remove('idx-panning');
  if(p.moved) p.strip.addEventListener('click', ev=>{ ev.stopPropagation(); ev.preventDefault(); }, {capture:true, once:true}); }
document.addEventListener('pointerup', idxPanEnd);
document.addEventListener('pointercancel', idxPanEnd);
document.addEventListener('pointercancel', idxDragEnd);
try{ const v = JSON.parse(localStorage.getItem('rdv-idx')||'null'); if(Array.isArray(v) && v.length) IDXSEL_MINE = v; }catch(e){}
const idxSel = () => (IDXSEL_MINE || IDXSEL_DB || IDX_DEFAULT).filter(s=>IDX_LABEL[s]);
/* the feed fetches the indices chosen for everyone (plus the defaults) */
const idxFeedSyms = () => [...new Set([...(IDXSEL_DB || IDX_DEFAULT), ...IDX_DEFAULT])].filter(s=>IDX_LABEL[s]);
let INDICES = [];   // kept for older calls: [label, symbol] of what is shown
let IDXQ = null, idxTimer = null, idxOff = false;
const idxNum = new Intl.NumberFormat('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
function idxVal(sym){
  const a = LIVE && LIVE.f && LIVE.f[sym], la = LIVE && LIVE.at ? Date.parse(LIVE.at) : 0;
  const b = IDXQ && IDXQ.q[sym], lb = IDXQ ? IDXQ.at : 0;
  const v = b && (!a || lb > la) ? b : a; return v && +v[0] > 0 ? {ltp:+v[0], prev:+v[1] > 0 ? +v[1] : null} : null;
}
function renderIdx(){
  const el = document.getElementById('idx-strip'); if(!el || idxDrag) return;
  INDICES = idxSel().map(s=>[IDX_LABEL[s], s]);
  const items = INDICES.map(([n, sym])=>[n, sym, idxVal(sym)]);
  if(!items.some(([,,v])=>v) && !idxPick){ el.hidden = true; idxPoll(); renderIdxPick(); return; }
  el.hidden = false;
  el.innerHTML = items.map(([n, sym, v])=>{
    const grip = `<span class="idx-grip" aria-hidden="true" title="Hold here and drag to move">⠿</span>`;
    if(!v) return `<div class="idx" role="listitem" data-idx-sym="${esc(sym)}">${grip}<span class="idx-n">${n}</span><b class="idx-v">—</b></div>`;
    const fx = sym.startsWith('FX:'), fmt = fx ? (x=>(+x).toFixed(4)) : (x=>idxNum.format(x));
    const ch = v.prev ? v.ltp - v.prev : 0, pc = v.prev ? ch/v.prev*100 : 0, t = tone(ch);
    const what = fx ? `₹ for 1 ${sym.slice(3,6)}${sym==='FX:JPYINR' ? ' (per 100 yen)' : ''} · NSE currency future ${idxKite(sym).split(':')[1]}, close to the spot rate` : sym.split(':')[1];
    return `<div class="idx idx-${t}" role="listitem" data-idx-sym="${esc(sym)}" title="${esc(what)} · previous close ${v.prev ? fmt(v.prev) : '—'}">${grip}<span class="idx-n">${n}</span><b class="idx-v">${fx ? '₹' : ''}${fmt(v.ltp)}</b>
      <span class="idx-c ${t}">${ch>0?'▲':ch<0?'▼':''} ${ch>0?'+':''}${fmt(ch)} (${pc>0?'+':''}${pc.toFixed(2)}%)</span></div>`; }).join('')
    + `<button type="button" class="idx idx-edit" data-idx-pick aria-expanded="${!!idxPick}" title="Choose which indices to show"><span class="idx-n">Indices</span><b class="idx-v">⚙ Choose</b><span class="idx-c flat">${INDICES.length} shown</span></button>`;
  idxPoll();
  const tp = document.getElementById('idx-tape'); if(tp && tp.classList.contains('show')) renderTape();
  const box = document.getElementById('idx-pick');
  if(!(box && box.contains(document.activeElement) && idxPick)) renderIdxPick();   // don't redraw the picker under the cursor
}
function renderIdxPick(){
  const box = document.getElementById('idx-pick'); if(!box) return;
  if(!idxPick){ box.hidden = true; box.innerHTML = ''; return; }
  box.hidden = false;
  const chosen = idxPick;
  box.innerHTML = `<div class="idx-pick-in">
    <div class="idx-pick-head"><b>Indices at the top</b><span class="msg">Tick the ones to show; drag a chip by its ⠿ handle (or use the arrows) to set their order. ${canSave ? 'Saved for everyone who opens this page.' : 'Saved for you on this device.'}</span></div>
    <div class="idx-order">${chosen.map((s,i)=>`<span class="idx-chip" data-idx-sym="${esc(s)}"><span class="idx-grip" aria-hidden="true" title="Hold here and drag to move">⠿</span>${esc(IDX_LABEL[s]||s)}<button type="button" data-idx-mv="${i}|-1" aria-label="Move ${esc(IDX_LABEL[s])} left" ${i===0?'disabled':''}>‹</button><button type="button" data-idx-mv="${i}|1" aria-label="Move ${esc(IDX_LABEL[s])} right" ${i===chosen.length-1?'disabled':''}>›</button><button type="button" data-idx-rm="${esc(s)}" aria-label="Remove ${esc(IDX_LABEL[s])}">×</button></span>`).join('') || '<span class="msg">Nothing chosen yet.</span>'}</div>
    <input type="search" id="idx-q" class="idx-q" placeholder="Search indices" value="${esc(idxQ)}">
    <div class="idx-groups">${Object.entries(IDX_ALL).map(([g, list])=>{ const l = list.filter(([n])=>!idxQ || n.toLowerCase().includes(idxQ.toLowerCase())); if(!l.length) return '';
      return `<fieldset><legend>${g}</legend>${l.map(([n, s])=>`<label class="idx-opt"><input type="checkbox" data-idx-tick="${esc(s)}" ${chosen.includes(s)?'checked':''}> ${esc(n)}</label>`).join('')}</fieldset>`; }).join('')}</div>
    <div class="btnrow"><button type="button" class="btn primary sm" data-idx-save>Save</button><button type="button" class="btn sm" data-idx-reset>Default list</button><button type="button" class="btn sm" data-idx-close>Cancel</button>
      ${idxMsg ? `<span class="msg ${/Could not/.test(idxMsg)?'err':'ok'}">${esc(idxMsg)}</span>` : ''}</div></div>`;
  if(idxFocus){ const q = document.getElementById('idx-q'); if(q){ q.focus(); q.setSelectionRange(q.value.length, q.value.length); } idxFocus = false; }
}
async function idxSave(order){
  const list = (order || idxPick).slice(), fromPicker = !order;
  if(canSave){
    try{ await DB.doc('meta/indices').set({list, updatedAt:new Date().toISOString()}); IDXSEL_DB = list; IDXSEL_MINE = null; try{ localStorage.removeItem('rdv-idx'); }catch(e){} if(fromPicker) idxPick = null; idxMsg = ''; }
    catch(err){ idxMsg = 'Could not save for everyone; saved for you on this device instead.'; IDXSEL_MINE = list; try{ localStorage.setItem('rdv-idx', JSON.stringify(list)); }catch(e){} }
  } else { IDXSEL_MINE = list; try{ localStorage.setItem('rdv-idx', JSON.stringify(list)); }catch(e){} if(fromPicker) idxPick = null; }
  IDXQ = null; idxOff = false; renderIdx();
}
document.addEventListener('click', e=>{
  if(e.target.closest('[data-idx-pick]')){ idxPick = idxPick ? null : idxSel().slice(); idxMsg = ''; idxQ = ''; renderIdx(); return; }
  if(!idxPick) return;
  const mv = e.target.closest('[data-idx-mv]'); if(mv){ const [i, d] = mv.dataset.idxMv.split('|').map(Number), j = i + d; if(j >= 0 && j < idxPick.length){ [idxPick[i], idxPick[j]] = [idxPick[j], idxPick[i]]; } renderIdxPick(); return; }
  const rm = e.target.closest('[data-idx-rm]'); if(rm){ idxPick = idxPick.filter(s=>s!==rm.dataset.idxRm); renderIdxPick(); return; }
  if(e.target.closest('[data-idx-save]')){ if(idxPick.length) idxSave(); else { idxMsg = 'Could not save: choose at least one index.'; renderIdxPick(); } return; }
  if(e.target.closest('[data-idx-reset]')){ idxPick = IDX_DEFAULT.slice(); renderIdxPick(); return; }
  if(e.target.closest('[data-idx-close]')){ idxPick = null; renderIdx(); return; }
});
document.addEventListener('change', e=>{ const t = e.target.closest && e.target.closest('[data-idx-tick]'); if(!t || !idxPick) return;
  const s = t.dataset.idxTick; idxPick = t.checked ? [...idxPick.filter(x=>x!==s), s] : idxPick.filter(x=>x!==s); renderIdxPick(); });
document.addEventListener('input', e=>{ if(e.target.id==='idx-q'){ idxQ = e.target.value; idxFocus = true; renderIdxPick(); } });
function idxPoll(){
  // only when the shared feed has no fresh index prices (feed off, or saved before indices were added)
  const fresh = LIVE && LIVE.f && LIVE.at && Date.now() - Date.parse(LIVE.at) < 5*60e3 && idxSel().every(s=>LIVE.f[s]);
  if(fresh || idxOff || idxTimer || document.hidden) return;
  idxTimer = setTimeout(async ()=>{
    try{ const m = await chMcp(); const res = await m.callTool(KITE, 'market', {mode:'ohlc', instruments:idxSel().map(idxKite)}, {cache:false});
      const raw = parseOhlc(res.payload ?? (res.content && res.content[0] && res.content[0].text)), q = {};
      idxSel().forEach(sy=>{ const v = raw[idxKite(sy).toUpperCase()]; if(v) q[sy] = v; });
      if(Object.keys(q).length){ IDXQ = {at:Date.now(), q}; } }
    catch(e){ idxOff = true; }   // no Kite here: show what the feed saved, stop asking
    idxTimer = null; renderIdx();
  }, IDXQ ? 60e3 : 1500);
}
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) renderIdx(); });
/* ================= PHONE LAYOUT =================
   Below 640px: a bottom navigation bar (Holdings · Analytics · Reports · Audit · More), the top bar and floating buttons
   move into "More", and the holdings tables turn into cards: each row's cells get their column name as a small label. */
let mnavHome = 'all';
function syncMnav(){
  const nav = document.getElementById('mnav'); if(!nav) return;
  if(!TOP_VIEWS.includes(view)) mnavHome = view;
  nav.querySelectorAll('[data-mnav]').forEach(b=>{ const k = b.dataset.mnav;
    const on = k==='home' ? !TOP_VIEWS.includes(view) : k==='more' ? ['import','tools','daytrades','dayreport','performance','slbm','help'].includes(view) : view===k;
    if(on) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current'); });
  let n = 0; try{ n = caUpcoming().length + caReady().length; }catch(e){}
  const bd = document.getElementById('mnav-badge'); if(bd){ bd.textContent = n; bd.hidden = !n; }
  const mc = document.getElementById('mmore-ca'); if(mc) mc.textContent = n ? `· ${n}` : '';
  const th = document.getElementById('mmore-theme'); if(th) th.textContent = document.documentElement.dataset.theme==='dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches) ? 'Light mode' : 'Dark mode';
}
function closeMmore(){ mmore(false); }
function mmore(open){ const m = document.getElementById('mmore'), b = document.querySelector('[data-mnav="more"]'); if(!m) return;
  m.hidden = !open; if(b) b.setAttribute('aria-expanded', String(open));
  if(window.ATCNav){ if(open) ATCNav.open(closeMmore); else ATCNav.close(closeMmore); } if(open){ syncMnav(); m.querySelector('button')?.focus(); } }
document.addEventListener('click', e=>{
  const nb = e.target.closest('[data-mnav]');
  if(nb){ const k = nb.dataset.mnav;
    if(k==='more'){ mmore(document.getElementById('mmore').hidden); return; }
    mmore(false); setView(k==='home' ? (VIEWS.includes(mnavHome) && !TOP_VIEWS.includes(mnavHome) ? mnavHome : 'all') : k); window.scrollTo(0,0); return; }
  const mg = e.target.closest('[data-mgo]');
  if(mg){ const k = mg.dataset.mgo; mmore(false);
    if(['import','tools','daytrades','dayreport','performance','slbm','help'].includes(k)){ setView(k); window.scrollTo(0,0); }
    else { const id = {ai:'ai-btn', ca:'caup-btn', support:'sup-btn', theme:'theme-btn'}[k]; document.getElementById(id)?.click(); setTimeout(syncMnav, 50); }
    return; }
  if(e.target.id==='mmore') mmore(false);
});
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && !document.getElementById('mmore')?.hidden) mmore(false); });
/* column names on each cell, for the card layout on phones */
function labelCells(tbl){
  if(!tbl) return; const head = tbl.querySelector('thead tr:first-child'); if(!head) return;
  const names = [...head.children].map(th=>th.textContent.replace(/[↑↓↕%]+\s*$/,'').replace(/\s+/g,' ').trim());
  tbl.querySelectorAll('tbody tr:not(.xrow):not(.sep), thead tr.tot-row').forEach(tr=>{ [...tr.children].forEach((td,i)=>{ if(names[i] && !td.hasAttribute('colspan')) td.dataset.l = names[i]; }); });
}
(()=>{ const t = document.getElementById('tbl'); if(t && window.MutationObserver) new MutationObserver(()=>labelCells(t)).observe(t, {childList:true}); })();
function renderAsof(){
  const el = document.getElementById('asof'); if(!el) return;
  const age = liveAge();
  if(LIVE && age < 120) el.innerHTML = `<span class="live-dot" aria-hidden="true"></span><b>Live</b><span>Kite · updated ${ago(age)}</span>`;
  else if(LIVE) el.innerHTML = `<span class="sample">Kite</span><span>Prices as of <b>${fmtStamp(LIVE.at)}</b></span>`;
  else el.innerHTML = `<span>Prices as of <b>${fmtD(DATES[DATES.length-1])}</b></span>`;
}
setInterval(()=>{ renderAsof(); if(view==='tools') renderRelayStatus(); }, 5000);

/* ---- viewer side: follow the saved prices and symbols ---- */
function subscribeLive(){
  if(!DB) return;
  DB.doc('live/prices').onSnapshot(s=>{
    LIVE = s.exists ? thaw(s.data()) : null;
    mergePortfolios();
    const typing = document.activeElement && document.activeElement.closest && document.activeElement.closest('input, select, textarea');
    if(!typing) renderAll(); else { renderIdx(); if(document.activeElement.id==='q'){ renderSummary(); renderTable(); } }   // keep the order current while searching
    renderAsof();
  }, ()=>{});
  DB.collection('slblend').onSnapshot(snap=>{
    SLBL.lend = snap.docs.map(d=>({id:d.id, ...thaw(d.data())}));
    if(view==='slbm') renderSlbm(); else renderTable();
  }, ()=>{});
  DB.doc('live/slbm').onSnapshot(s=>{
    SLB.saved = s.exists ? thaw(s.data()) : null;
    if(view==='slbm') renderSlbm();
  }, ()=>{});
  DB.doc('live/symbols').onSnapshot(s=>{
    SYMS = s.exists ? (thaw(s.data().map) || {}) : {};
    if(view==='tools' && !(document.activeElement && document.activeElement.closest && document.activeElement.closest('#sym-table'))) renderTools();
    if(view==='slbm') renderSlbm();
  }, ()=>{});
}

/* ---- Kite calls: argument names read from the tool's own schema when available ---- */
function argName(tool, prefer, wantArray){
  const props = (KDESC[tool] && KDESC[tool].inputSchema && KDESC[tool].inputSchema.properties) || null;
  if(!props) return {name: prefer[0], array: wantArray};
  const hit = prefer.find(p=>p in props) || Object.keys(props).find(k=>props[k] && props[k].type===(wantArray?'array':'string')) || Object.keys(props)[0] || prefer[0];
  return {name: hit, array: !!(props[hit] && props[hit].type==='array')};
}
async function describe(tool){ if(KDESC[tool]) return; try{ KDESC[tool] = await MCP.describeTool(KITE, tool); }catch(e){} }
function asData(payload){
  let d = payload;
  if(typeof d==='string'){ try{ d = JSON.parse(d); }catch(e){ return d; } }
  if(d && typeof d==='object' && !Array.isArray(d)){ for(const k of ['data','result','results','quotes','instruments']) if(d[k] && typeof d[k]==='object') return d[k]; }
  return d;
}
/* Kite replies are read tolerantly: field names in any case/format, instruments as a list, a map keyed
   "NSE:SYMBOL", nested under data/result, or plain text mentioning NSE:SYMBOL. */
const lcKeys = o => { const m = {}; for(const [k,v] of Object.entries(o||{})) m[k.toLowerCase().replace(/[^a-z]/g,'')] = v; return m; };
function normInst(o, keyHint){
  if(!o || typeof o!=='object' || Array.isArray(o)) return null;
  const m = lcKeys(o);
  let ex = m.exchange, ts = m.tradingsymbol ?? m.tradingsym ?? m.symbol;
  const id = m.id ?? m.instrument ?? m.instrumentkey ?? keyHint;
  if((!ex || !ts) && typeof id==='string' && /^[A-Z]+:/i.test(id)){ [ex, ts] = id.split(':'); }
  if(!ex || !ts || typeof ts!=='string') return null;
  return {ex:String(ex).toUpperCase(), ts:String(ts).toUpperCase(), name:String(m.name ?? m.companyname ?? ''), type:String(m.instrumenttype ?? m.type ?? ''), m};
}
function kiteItems(payload){
  let d = payload;
  if(typeof d==='string'){ try{ d = JSON.parse(d); }catch(e){
    const out = []; (d.match(/\b(NSE|BSE):[A-Z0-9&\-_.]+/g)||[]).forEach(id=>{ const [ex, ts] = id.split(':'); out.push({ex, ts, name:'', type:'', m:{}}); }); return out; } }
  const out = [];
  const walk = (x, depth, keyHint) => {
    if(depth>5 || x==null) return;
    if(Array.isArray(x)){ x.forEach(y=>walk(y, depth+1)); return; }
    if(typeof x!=='object') return;
    const n = normInst(x, keyHint); if(n){ out.push(n); return; }
    for(const [k,v] of Object.entries(x)) walk(v, depth+1, /^(NSE|BSE|NFO|MCX|BFO|CDS):/i.test(k) ? k : undefined);
  };
  walk(d, 0); return out;
}
const isEquity = i => /^(NSE|BSE)$/.test(i.ex) && (!i.type || /^EQ$/i.test(i.type)) && !/-(BE|BZ|SM|ST|RE)$/.test(i.ts);
function parseQuotes(payload){
  const out = {};
  kiteItems(payload).forEach(i=>{
    const m = i.m, ohlc = m.ohlc && typeof m.ohlc==='object' ? lcKeys(m.ohlc) : {};
    const l = +(m.lastprice ?? m.ltp ?? m.price ?? m.last);
    const c = +(ohlc.close ?? m.close ?? m.prevclose ?? m.previousclose);
    if(l>0) out[`${i.ex}:${i.ts}`] = [l, c>0 ? c : null];
  });
  return out;
}
function rankInstruments(name, items){
  const k = nameKey(name);
  const score = i => { const nk = nameKey(i.name||''); return (nk && nk===k ? 4 : nk && (nk.startsWith(k) || k.startsWith(nk)) ? 2 : 0) + (i.ex==='NSE' ? 1 : 0); };
  const seen = new Set();
  return items.filter(isEquity).filter(i=>{ const id = `${i.ex}:${i.ts}`; if(seen.has(id)) return false; seen.add(id); return true; })
    .map(i=>({...i, score:score(i)})).sort((a,b)=>b.score-a.score);
}
let searchShape = null, debugSaved = {};
async function saveDebug(tool, input, res){
  if(debugSaved[tool] || !DB || canSave!==true) return; debugSaved[tool] = true;
  let raw = ''; try{ raw = JSON.stringify(res && (res.payload ?? res.content ?? res)); }catch(e){ raw = String(res); }
  try{ await DB.doc('live/debug-'+tool).set({at:new Date().toISOString(), tool, input, schema: KDESC[tool] ? JSON.stringify(KDESC[tool].inputSchema||null).slice(0,3000) : null, raw: (raw||'').slice(0,6000)}); }catch(e){}
}
/* Kite's search_instruments takes {query, filter_on: id|name|isin|tradingsymbol|underlying, limit}.
   With filter_on "name" it matches Kite's short instrument names (e.g. "BSE", "LAURUS LABS"),
   so the MProfit name is shortened step by step until something matches. */
function nameQueries(name){
  const clean = String(name).toUpperCase().replace(/\(.*?\)/g,' ').replace(/[.,']/g,' ')
    .replace(/\b(LTD|LIMITED|PVT|PRIVATE|COMPANY|CO|CORPORATION|CORP|INC|THE)\b/g,' ').replace(/&/g,' AND ').replace(/\s+/g,' ').trim();
  const w = clean.split(' ');
  return [...new Set([clean, w.slice(0,3).join(' '), w.slice(0,2).join(' '), w[0].length>=4 ? w[0] : ''].filter(Boolean))];
}
async function kiteSearchOnce(input){
  // Kite's MCP server answers searches through its "market" tool (mode=search)
  const res = await MCP.callTool(KITE, 'market', {mode:'search', ...input}, {cache:false});
  return {res, items: kiteItems(res.payload ?? (res.content && res.content[0] && res.content[0].text))};
}
async function kiteSearch(name){
  let lastRes = null, lastInput = null, pool = [];
  for(const q of nameQueries(name)){
    const input = {query:q, filter_on:'name', limit:30}; lastInput = input;
    try{
      const {res, items} = await kiteSearchOnce(input); lastRes = res;
      const ranked = rankInstruments(name, items);
      if(ranked.length && ranked[0].score >= 2) return {ranked};
      pool = pool.concat(items);
    }catch(e){
      if(!['tool_error','bad_request'].includes(e && e.code) || /login|session|token|auth/i.test(String(e.message||''))) throw e;
    }
  }
  // Fall back to the suggested symbol, confirmed by an exact id lookup.
  if(SYM_SUGGEST[name]){
    try{ const {items} = await kiteSearchOnce({query:SYM_SUGGEST[name], filter_on:'id'});
      const hit = items.filter(isEquity).find(i=>`${i.ex}:${i.ts}`===SYM_SUGGEST[name]);
      if(hit) return {ranked:[{...hit, score:3}]}; }catch(e){}
  }
  const ranked = rankInstruments(name, pool);
  if(lastRes && !(ranked.length && ranked[0].score >= 2)) await saveDebug('market-search', lastInput, lastRes);
  return {ranked};
}
async function saveSymbols(){ try{ await DB.doc('live/symbols').set({map:SYMS, updatedAt:new Date().toISOString()}); }catch(e){} }

/* ---- the feed (owner / editor only) ---- */
function relayFail(kind, msg){ relay.kind = kind; relay.msg = msg; relay.busy = false; renderRelayStatus(); }
function explain(e){
  const code = e && e.code;
  if(code==='needs_reauth') return ['stop', 'Kite needs to be reconnected. Open claude.ai Settings → Connectors, reconnect Kite, then start the feed again.'];
  if(code==='server_not_connected' || code==='selection_required') return ['stop', 'Kite isn’t connected for you. Add or reconnect it in claude.ai Settings → Connectors, then start the feed again.'];
  if(code==='not_in_manifest' || code==='approval_required' || code==='consent_required') return ['stop', 'This page isn’t allowed to use Kite yet. Click Start live prices and choose Allow when Claude asks.'];
  if(code==='blocked_by_policy') return ['stop', 'Your organisation’s settings block this Kite tool.'];
  if(code==='tool_error'){ const m = String(e.message||''); return /login|session|token|auth|expired/i.test(m) ? ['login', 'Your Kite login has expired (Kite logs everyone out every morning at 6 AM). Reconnect Kite in claude.ai Settings → Connectors, then start the feed again.'] : ['error', m.slice(0,300) || 'Kite reported an error.']; }
  if(e && e.retryable) return ['retry', 'Kite didn’t answer just now. Trying again shortly.'];
  return ['error', (e && e.message) || 'Kite couldn’t be reached.'];
}
async function startRelay(){
  if(relay.busy) return;
  relay.on = true; relay.busy = true; relay.kind = ''; relay.msg = 'Connecting to Kite…'; relay.login = null;
  try{ localStorage.setItem('rdv-live-feed', 'on'); }catch(e){}
  renderRelayStatus();
  try{ MCP = MCP || await window.claude.use('mcp'); }catch(e){ MCP = null; }
  if(!MCP) return relayFail('stop', 'Kite can’t be used in this view. Open the page in Claude while signed in.');
  await describe('market');
  let filled = false;
  stockNames().forEach(n=>{ if(!SYMS[n] && SYM_SUGGEST[n]){ SYMS[n] = SYM_SUGGEST[n]; filled = true; } });
  if(filled) await saveSymbols();
  const ok = await matchSymbols(true);
  relay.busy = false;
  if(ok) tick();
}
function stopRelay(){
  relay.on = false; clearTimeout(relay.timer); relay.kind = ''; relay.msg = 'Live prices stopped.';
  try{ localStorage.setItem('rdv-live-feed', 'off'); }catch(e){}
  renderRelayStatus();
}
async function matchSymbols(all){
  const names = stockNames().filter(n=>all ? !SYMS[n] : !(n in SYMS));
  if(!names.length) return true;
  let done = 0, changed = false, empties = 0, found = 0;
  for(const n of names){
    if(!relay.on) return false;
    relay.msg = `Matching stocks to exchange symbols… ${++done} of ${names.length}`; renderRelayStatus();
    try{
      const {ranked} = await kiteSearch(n);
      const best = ranked[0], nse = ranked.filter(x=>x.ex==='NSE');
      const sure = best && (best.score >= 2 || (!best.name && nse.length===1));   // a reply without names: accept a single NSE share
      if(sure){ const pick = best.score >= 2 ? best : nse[0]; SYMS[n] = `${pick.ex}:${pick.ts}`; changed = true; found++; empties = 0; }
      else if(++empties >= 8 && !found && !stockNames().some(x=>SYMS[x])){
        if(changed) await saveSymbols();
        relayFail('error', 'Kite didn’t return a matching share for the first stocks searched. A sample reply has been saved for Claude. Pick symbols in the table (Find or the suggestions), then start the feed.');
        return false;
      }
    }catch(e){
      const [kind, msg] = explain(e);
      if(changed) await saveSymbols();
      if(kind==='retry'){ await new Promise(r=>setTimeout(r, 1500)); continue; }
      relayFail(kind, `Couldn’t search Kite for “${n}”: ${msg}`); return false;
    }
    if(done % 10 === 0 && changed){ await saveSymbols(); changed = false; }
    await new Promise(r=>setTimeout(r, 250));
  }
  if(changed) await saveSymbols();
  return true;
}
/* Prices through Kite's "market" tool: mode=ohlc gives the last price and the previous close, up to 500 symbols a call. */
function parseOhlc(payload){
  let d = payload; if(typeof d==='string'){ try{ d = JSON.parse(d); }catch(e){ return parseQuotes(payload); } }
  const data = d && d.data && typeof d.data==='object' && !Array.isArray(d.data) ? d.data : null;
  if(!data) return parseQuotes(payload);
  const out = {};
  for(const [id, v] of Object.entries(data)){ const l = +(v && (v.last_price ?? v.ltp)), c = +(v && v.ohlc && v.ohlc.close); if(l > 0) out[id.toUpperCase()] = [l, c > 0 ? c : null]; }
  return out;
}
async function fetchQuotes(syms){
  const out = {};
  for(let i = 0; i < syms.length; i += 500){
    const input = {mode:'ohlc', instruments:syms.slice(i, i+500)};
    const res = await MCP.callTool(KITE, 'market', input, {cache:false});
    const q = parseOhlc(res.payload ?? (res.content && res.content[0] && res.content[0].text));
    if(!Object.keys(q).length) await saveDebug('market-ohlc', input, res);
    Object.assign(out, q);
  }
  return out;
}
async function tick(){
  clearTimeout(relay.timer);
  if(!relay.on) return;
  const names = stockNames(), pairs = names.map(n=>[n, SYMS[n]]).filter(([,s])=>s);
  relay.total = names.length;
  if(!pairs.length){ relayFail('error', 'No stock has an exchange symbol yet. Add symbols in the table below.'); return; }
  const fsyms = (()=>{ try{ return fnoSymsOpen(); }catch(e){ return []; } })();
  let q, qsyms = [...new Set([...pairs.map(([,s])=>s), ...fsyms, ...idxFeedSyms().map(idxKite)])];
  try{ q = await fetchQuotes(qsyms); }
  catch(e){
    const [kind, msg] = explain(e);
    if(kind==='retry'){ relay.kind = 'retry'; relay.msg = msg; renderRelayStatus(); relay.timer = setTimeout(tick, 30000); return; }
    if(kind==='login') await offerLogin();
    return relayFail(kind, msg);
  }
  const p = {}; let priced = 0;
  pairs.forEach(([n, s])=>{ const v = q[s.toUpperCase()]; if(v){ p[n] = [v[0], v[1] ?? (STOCKS[n] && STOCKS[n].prev) ?? null]; priced++; } });
  relay.priced = priced;
  if(!priced){ relayFail('error', 'Kite answered, but no prices could be read from its reply. A sample reply has been saved; tell Claude in the chat so the reader can be fixed.'); return; }
  const f = {}; [...fsyms, ...idxFeedSyms()].forEach(sy=>{ const v = q[idxKite(sy).toUpperCase()]; if(v) f[sy.toUpperCase()] = [v[0], v[1] ?? null]; });
  const same = LIVE && LIVE.p && JSON.stringify(LIVE.p) === JSON.stringify(p) && JSON.stringify(LIVE.f||{}) === JSON.stringify(f) && liveAge() < 60;
  if(!same){ try{ await DB.doc('live/prices').set({at:new Date().toISOString(), src:'kite', p, f}); }catch(e){ return relayFail('error', 'Prices were fetched but could not be saved to the page.'); } }
  relay.last = Date.now(); relay.kind = 'ok';
  chCacheAll(false);   // keeps the saved charts fresh for people without Kite (at most every 30 minutes)
  relay.msg = marketOpen() ? 'Running. Prices refresh every 15 seconds while the market is open.' : 'Market is closed. Showing the latest prices; the feed checks again every 10 minutes.';
  renderRelayStatus();
  relay.timer = setTimeout(tick, marketOpen() ? 15000 : 600000);
}
async function offerLogin(){ relay.login = null; }   // Kite's login now happens when the connector is reconnected

/* ---- Tools page: feed controls and symbol table ---- */
function renderRelayStatus(){
  const el = document.getElementById('relay-status'); if(!el) return;
  const age = liveAge();
  const shared = LIVE ? `Prices last saved ${ago(age)} (${fmtStamp(LIVE.at)})${LIVE.p ? ` for ${Object.keys(LIVE.p).length} stocks` : ''}.` : 'No live prices saved yet; the site shows MProfit report prices.';
  const cls = relay.kind==='ok' ? 'ok' : relay.kind==='retry' ? 'warnc' : relay.kind ? 'err' : '';
  el.innerHTML = `
    <p class="msg ${cls}" role="status">${esc(relay.msg || (relay.on ? 'Starting…' : 'The feed is not running in this tab.'))}</p>
    ${relay.login ? `<p class="msg"><a href="${esc(relay.login)}" target="_blank" rel="noopener">Log in to Kite</a>, then click Start live prices again.</p>` : ''}
    <p class="msg">${esc(shared)}</p>`;
  const b = document.getElementById('relay-btn');
  if(b){ b.textContent = relay.on ? 'Stop live prices' : 'Start live prices'; b.classList.toggle('primary', !relay.on); }
}
/* Suggested NSE symbols for the current holdings (a built-in starting point; check each one). Stocks not
   listed here (recent renames, new listings, BSE-only or unlisted) are found with Kite search or typed in. */
const SYM_SUGGEST = {"360 One Wam": "NSE:360ONE","Aether Industries": "NSE:AETHER","Avalon Technologies": "NSE:AVALON","Acutaas Chemicals": "NSE:ACUTAAS","Ennature Bio Pharma": "BSE:ENNATURE","ICICI Prudential Asset Management Company": "NSE:ICICIAMC","IGL Spirits": "BSE:IGLSPIRITS","Indo-MIM": "NSE:INDOMIM","Jeena Sikho Lifecare": "NSE:JSLL","John Cockerill India": "NSE:COCKERILL","Kama Holdings": "BSE:KAMAHOLD","Meesho": "NSE:MEESHO","Nile Limited": "NSE:NILE","Onesource Specialty Pharma": "NSE:ONESOURCE","Paul Merchants": "NSE:PML","Piramal Finance": "NSE:PIRAMALFIN","Sedemac Mechatronics": "NSE:SEDEMAC","SG Mart": "NSE:SGMART","Shadowfax Technologies": "NSE:SHADOWFAX","Siemens Energy India": "NSE:ENRIN","SPR Auto Technologies": "BSE:SHRIPISTON","Sukhjit Starch": "NSE:SUKHJITS","Tata Motors": "NSE:TMCV","Tata Motors Passenger Vehicles": "NSE:TMPV","Motilal Oswal Financial": "NSE:MOTILALOFS","Eternal": "NSE:ETERNAL","Alkyl Amines Chemicals": "NSE:ALKYLAMINE","Amber Enterprises India": "NSE:AMBER","APL Apollo Tubes": "NSE:APLAPOLLO","Ather Energy": "NSE:ATHERENERG","Azad Engineering": "NSE:AZAD","Billionbrains Garage Ventures": "NSE:GROWW","Bodal Chemicals": "BSE:BODALCHEM","BSE Ltd": "NSE:BSE","Central Depository Services (India)": "NSE:CDSL","Computer Age Management Services": "NSE:CAMS","Cyient DLM": "NSE:CYIENTDLM","Deepak Nitrite": "NSE:DEEPAKNTR","Divi's Laboratories": "NSE:DIVISLAB","Dixon Technologies (India)": "NSE:DIXON","Ethos": "NSE:ETHOSLTD","Garware Hi-Tech Films": "NSE:GRWRHITECH","GOCL Corporation": "NSE:GOCLCORP","Goldiam International": "NSE:GOLDIAM","Gravita India": "NSE:GRAVITA","Grindwell Norton": "NSE:GRINDWELL","Gujarat Fluorochemicals": "NSE:FLUOROCHEM","HDFC Asset Management Company": "NSE:HDFCAMC","India Glycols": "NSE:INDIAGLYCO","Inventurus Knowledge Solutions": "NSE:IKS","IOL Chemicals": "NSE:IOLCP","Jai Corp": "NSE:JAICORPLTD","Jio Financial Services": "NSE:JIOFIN","Kaynes Technology India": "NSE:KAYNES","KFin Technologies": "NSE:KFINTECH","Larsen & Toubro": "NSE:LT","Laurus Labs": "NSE:LAURUSLABS","Lenskart Solutions": "NSE:LENSKART","Lloyds Metals and Energy": "NSE:LLOYDSME","Natco Pharma": "NSE:NATCOPHARM","Navin Fluorine International": "NSE:NAVINFLUOR","Nazara Technologies": "NSE:NAZARA","Neogen Chemicals": "NSE:NEOGEN","Netweb Technologies": "NSE:NETWEB","Neuland Laboratories": "NSE:NEULANDLAB","Nippon Life India Asset Management": "NSE:NAM-INDIA","One 97 Communications": "NSE:PAYTM","Orchid Pharma": "NSE:ORCHPHARMA","PC Jeweller": "NSE:PCJEWELLER","Praj Industries": "NSE:PRAJIND","Protean eGov Technologies": "NSE:PROTEAN","Prudent Corporate Advisory Services": "NSE:PRUDENT","PTC Industries": "NSE:PTCIL","R R Kabel": "NSE:RRKABEL","Radico Khaitan": "NSE:RADICO","Reliance Ind. Infrastructure": "NSE:RIIL","S J S Enterprises": "NSE:SJS","Sai Life Sciences": "NSE:SAILIFE","Samhi Hotels": "NSE:SAMHI","Sansera Engineering": "NSE:SANSERA","Schneider Electric Infrastructure": "NSE:SCHNEIDER","Shakti Pumps": "NSE:SHAKTIPUMP","Shilpa Medicare": "NSE:SHILPAMED","Shriram Finance": "NSE:SHRIRAMFIN","Solar Industries India": "NSE:SOLARINDS","Sona BLW Precision Forgings": "NSE:SONACOMS","SRF Limited": "NSE:SRF","Star Paper Mills": "NSE:STARPAPER","Sterlite Technologies": "NSE:STLTECH","Styrenix Performance Materials": "NSE:STYRENIX","Syrma SGS Technology": "NSE:SYRMA","Tatva Chintan Pharma Chem": "NSE:TATVA","TBO Tek": "NSE:TBOTEK","Technocraft Industries": "NSE:TIIL","Tilaknagar Industries": "NSE:TI","Unimech Aerospace and Manufacturing": "NSE:UNIMECH","Uniparts India": "NSE:UNIPARTS","Urban Company": "NSE:URBANCO","VA Tech Wabag": "NSE:WABAG","Vardhman Holdings": "NSE:VHL","Vardhman Textiles": "NSE:VTL","Wockhardt": "NSE:WOCKPHARMA","Xpro India": "NSE:XPROINDIA"};
const FIND = {};   // per-stock open finder: {loading, error, options:[{sym, label, src}]}
function renderTools(){
  const el = document.getElementById('misc'); if(!el) return;
  const can = canSave===true && !!DB;
  const names = stockNames();
  const mapped = names.filter(n=>SYMS[n]).length;
  el.innerHTML = `
    <div><h2>Tools</h2><p class="lead">Live stock prices from your Zerodha Kite account, and the values of unlisted shares and AIFs, shared with everyone who opens this page.</p></div>
    <section class="panel">
      <div class="panel-head"><div><h3>Live prices · Kite</h3>
        <p class="hint">${can ? 'Start the feed in one tab during market hours and keep that tab open and visible. It asks Kite for the latest prices every 15 seconds and saves them here, so everyone sees them, even without Kite. Kite asks you to log in once a day.' : 'Prices are supplied by the page owner’s Kite feed. You don’t need a Kite account.'}</p></div>
        ${can ? `<div class="btnrow"><button type="button" class="btn ${relay.on?'':'primary'}" id="relay-btn">${relay.on?'Stop live prices':'Start live prices'}</button><button type="button" class="btn" id="relay-match">Match missing symbols</button></div>` : ''}
      </div>
      <div id="relay-status"></div>
    </section>
    
    ${supSection()}
    ${valSection(can)}
    <section class="panel">
      <div class="sec-head"><div><h3>Exchange symbols</h3><div class="note">${mapped} of ${names.length} stocks have a symbol. Unlisted holdings have no Kite price and keep the MProfit price.${can ? ' Click <b>Find</b> to search Kite and pick from a list, or type in the box and choose from the suggestions.' : ''}</div></div>
        ${can ? `<div class="btnrow"><button type="button" class="btn" id="sym-fill">Use suggested symbols for ${names.filter(n=>!SYMS[n] && SYM_SUGGEST[n]).length} unmatched</button></div>` : ''}</div>
      <datalist id="sym-sugg">${Object.entries(SYM_SUGGEST).map(([n,v])=>`<option value="${esc(v)}">${esc(n)}</option>`).join('')}</datalist>
      <div class="tbl-box"><table id="sym-table"><thead><tr><th scope="col">Stock</th><th scope="col">Exchange symbol</th><th scope="col">Live price</th><th scope="col">Previous close</th><th scope="col">MProfit price</th><th scope="col">Check</th></tr></thead><tbody>
        ${names.map(n=>{ const lv = LIVE && LIVE.p && LIVE.p[n], base = BASE_STOCKS[n], f = FIND[n];
          const off = lv && base && base.ltp ? Math.abs(lv[0]/base.ltp - 1) : null;
          const check = !SYMS[n] ? (n in SYMS ? '<span class="ttag split">Not listed</span>' : '<span class="flat">No symbol</span>')
            : off==null ? '<span class="flat">Waiting for price</span>' : off > 0.2 ? `<span class="ttag sell" title="Live price is ${(off*100).toFixed(0)}% away from the MProfit price">Check symbol</span>` : '<span class="ttag buy">Looks right</span>';
          return `<tr><td>${esc(n)}</td>
            <td>${can ? `<div class="sym-cell"><input type="text" class="sym-in" id="sym-${hashStr(n)}" data-sym="${esc(n)}" value="${esc(SYMS[n]||'')}" list="sym-sugg" placeholder="${n in SYMS ? 'Not listed' : (SYM_SUGGEST[n] ? 'Suggested: '+SYM_SUGGEST[n] : 'Not matched yet')}" autocomplete="off" spellcheck="false" aria-label="Exchange symbol for ${esc(n)}"><button type="button" class="btn sm" data-find="${esc(n)}" aria-expanded="${!!f}">${f ? 'Close' : 'Find'}</button></div>
              ${f ? `<div class="sym-drop" role="listbox" aria-label="Symbols for ${esc(n)}">
                ${f.loading ? '<span class="msg">Searching Kite…</span>' : ''}${f.error ? `<span class="msg warnc">${esc(f.error)}</span>` : ''}
                ${(f.options||[]).map(o=>`<button type="button" class="sym-opt" role="option" data-pick="${esc(o.sym)}" data-name="${esc(n)}"><b>${esc(o.sym)}</b><span>${esc(o.label)}</span><em>${esc(o.src)}</em></button>`).join('')}
                <button type="button" class="sym-opt" role="option" data-pick="" data-name="${esc(n)}"><b>Not listed</b><span>No exchange price; keep the MProfit price</span></button>
              </div>` : ''}` : esc(SYMS[n]||'—')}</td>
            <td>${lv ? price(lv[0]) : '—'}</td><td>${lv && lv[1] ? price(lv[1]) : '—'}</td><td>${base ? price(base.ltp) : '—'}</td><td>${check}</td></tr>`; }).join('')}
      </tbody></table></div>
    </section>`;
  renderRelayStatus();
}

/* ================================================================
   REPORTS: trade history, capital gains and profit & loss — on screen and as Excel
   ================================================================ */
function fyStart(d){ const y = +d.slice(0,4), m = +d.slice(5,7); return m >= 4 ? y : y-1; }
const fyName = y => `FY ${y}-${String((y+1)%100).padStart(2,'0')}`;
let REP = {pid:'all', period:'fy:'+fyStart(todayIso()), from:'', to:'', asset:'all', tab:'trades', all:false};
try{ const r = JSON.parse(localStorage.getItem('rdv-rep')||'null'); if(r && typeof r==='object') Object.assign(REP, r, {all:false}); }catch(e){}
let repBusy = '', repMsg = '', repErr = false, REP_FB = null;
function repFbClear(){ if(REP_FB){ try{ URL.revokeObjectURL(REP_FB.url); }catch(e){} REP_FB = null; } }
/* Copy a report as tab-separated text: pastes straight into Excel or Google Sheets as rows and columns */
async function repCopy(){
  const which = REP.tab; let cols = REP_COLS[which];
  const cf = which==='cash' ? repCash() : null, dv = which==='div' ? repDiv() : null;
  if(cf) cols = CASH_FLOW_COLS(cf.by);
  if(dv) cols = divCoCols();
  const data = dv ? dv.byCo : which==='trades' ? repTrades().rows : which==='gains' ? repGains().rows : cf ? cf.periods : repPL(repGains()).rows;
  const cell = (v, kind) => v==null || v==='' ? '' : typeof v==='number' ? String(kind==='money' ? Math.round(v*100)/100 : Math.round(v*1e4)/1e4) : String(v).replace(/[\t\r\n]+/g, ' ');
  const tsv = [cols.map(c=>c[0]).join('\t'), ...data.map(r=>cols.map(c=>cell(r[c[1]], c[2])).join('\t'))].join('\n');
  let ok = false;
  try{ const ta = document.createElement('textarea'); ta.value = tsv; ta.setAttribute('readonly',''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); }catch(e){ ok = false; }
  if(!ok){ try{ await navigator.clipboard.writeText(tsv); ok = true; }catch(e){ ok = false; } }
  repErr = !ok; repMsg = ok ? `Copied ${qf.format(data.length)} rows of ${REP_TITLE[which].toLowerCase()}. Paste them into Excel or Google Sheets.` : 'This browser blocked copying here. Try the save link, or open the page in the Claude app.';
  renderReports();
}
const REP_LIMIT = 100;
function repSave(){ try{ localStorage.setItem('rdv-rep', JSON.stringify({pid:REP.pid, period:REP.period, from:REP.from, to:REP.to, asset:REP.asset, tab:REP.tab, cashBy:REP.cashBy, divBy:REP.divBy, divTds:REP.divTds, divAcct:REP.divAcct})); }catch(e){} }
function repRange(){
  if(REP.period.startsWith('fy:')){ const y = +REP.period.slice(3); return [`${y}-04-01`, `${y+1}-03-31`]; }
  if(REP.period==='custom') return [REP.from || '0000-01-01', REP.to || '9999-12-31'];
  return ['0000-01-01', '9999-12-31'];
}
function repPeriodText(){
  if(REP.period.startsWith('fy:')){ const y = +REP.period.slice(3); return `${fyName(y)} (1 Apr ${y} to 31 Mar ${y+1})`; }
  if(REP.period==='custom') return REP.from || REP.to ? `${REP.from ? fmtDate(REP.from) : 'Start'} to ${REP.to ? fmtDate(REP.to) : 'today'}` : 'All dates';
  return 'All dates';
}
/* The dates shown in the From / To boxes: the chosen financial year's, the custom range, or blank for all dates */
function repShown(){
  if(REP.period.startsWith('fy:')){ const y = +REP.period.slice(3); return [`${y}-04-01`, `${y+1}-03-31`]; }
  if(REP.period==='custom') return [REP.from || '', REP.to || ''];
  return ['', ''];
}
const REP_QUICK = [['month','This month'], ['lastmonth','Last month'], ['3m','Last 3 months'], ['12m','Last 12 months']];
function repQuick(k){
  const d = new Date(), t = todayIso();
  if(k==='month') return [iso(new Date(d.getFullYear(), d.getMonth(), 1)), t];
  if(k==='lastmonth') return [iso(new Date(d.getFullYear(), d.getMonth()-1, 1)), iso(new Date(d.getFullYear(), d.getMonth(), 0))];
  const x = new Date(d); x.setMonth(x.getMonth() - (k==='3m' ? 3 : 12)); x.setDate(x.getDate()+1);
  return [iso(x), t];
}
const repPeriodShort = () => REP.period.startsWith('fy:') ? fyName(+REP.period.slice(3)) : REP.period==='custom' ? `${REP.from||'start'} to ${REP.to||'today'}` : 'All dates';
/* Portfolio filter: all, one portfolio, or every account of one person ("person:rajesh kumar") */
const pfPerson = p => p.name.split(' · ')[0].trim();
const repPersons = () => [...new Map(PORTFOLIOS.filter(p=>PORTFOLIOS.filter(q=>pfPerson(q)===pfPerson(p)).length > 1).map(p=>[pfPerson(p).toLowerCase(), pfPerson(p)])).entries()];
const repPids = () => REP.pid==='all' ? PORTFOLIOS.map(p=>p.id) : REP.pid.startsWith('person:') ? PORTFOLIOS.filter(p=>pfPerson(p).toLowerCase()===REP.pid.slice(7)).map(p=>p.id) : (P(REP.pid) ? [REP.pid] : []);
const repPidOk = pid => REP.pid==='all' || pid===REP.pid || (REP.pid.startsWith('person:') && P(pid) && pfPerson(P(pid)).toLowerCase()===REP.pid.slice(7));
const repMulti = () => REP.pid==='all' || REP.pid.startsWith('person:');
const repPfName = () => REP.pid==='all' ? 'All portfolios' : REP.pid.startsWith('person:') ? `${(repPersons().find(([k])=>k===REP.pid.slice(7))||[,'Person'])[1]} — all accounts` : (P(REP.pid)||{name:'Portfolio'}).name;
const repAssetName = a => a==='fno' ? 'F&O' : (T(a)||{label:a}).label;
/* Every trade list (one per portfolio and holding), oldest first, for the chosen portfolio and asset type */
function repLists(){
  const out = [];
  for(const [k, list] of TRADES){
    const i = k.indexOf('|'), pid = k.slice(0, i), name = k.slice(i+1);
    if(!P(pid) || !repPidOk(pid) || !list.length) continue;
    const asset = (list.find(e=>e.asset)||{}).asset || 'stocks';
    if(REP.asset!=='all' && asset!==REP.asset) continue;
    out.push({pid, name, asset, list:sortEv(list)});
  }
  /* F&O contracts from the contract notes: one list per portfolio and contract, buys and sells in date order */
  if(REP.asset==='all' || REP.asset==='fno'){
    const G = new Map();
    fnoTrades().forEach(t=>{ if(!P(t.pid) || !repPidOk(t.pid)) return; const k = t.pid+'|'+t.cid; (G.get(k) || G.set(k, []).get(k)).push(t); });
    G.forEach(ts=>{ const c = ts[0];
      out.push({pid:c.pid, name:fnoRepName(c), asset:'fno', fno:c, list:ts.map(t=>{ const qty = +t.qty, price = +t.price || +t.wap || 0;
        return {date:t.date, type:t.side==='sell' ? 'sell' : 'buy', qty, price, amount:qty*price, src:'contract', broker:t.broker, brokerage:t.brokerage, charges:t.charges, seq:t.seq, cn:t.cnNo}; })}); });
  }
  return out;
}
const fnoRepName = c => `${c.kind==='FUT' ? `${c.under} FUT` : `${c.under} ${c.strike} ${c.opt}`} · ${fmtDate(c.expiry)}`;
/* F&O positions closed, first in, first out (long or short), plus contracts left open past expiry, settled at the
   underlying's price as on the F&O page. Returns one piece per closing: open date, close date, quantity, money
   paid (cost) and received (value). Charges are left out, as on the F&O page. */
function fnoClosings(L){
  const c = L.fno, lots = [], out = [];
  L.list.forEach(e=>{
    let rem = e.type==='buy' ? e.qty : -e.qty; const px = e.price;
    while(Math.abs(rem) > 1e-9 && lots.length && Math.sign(lots[0].q) !== Math.sign(rem)){
      const lo = lots[0], m = Math.min(Math.abs(rem), Math.abs(lo.q)), long = lo.q > 0;
      out.push({kind:'Square off', buy:lo.d, sell:e.date, qty:m, cost: long ? lo.px*m : px*m, value: long ? px*m : lo.px*m, side: long ? 'Long' : 'Short'});
      lo.q -= Math.sign(lo.q)*m; rem -= Math.sign(rem)*m; if(Math.abs(lo.q) < 1e-9) lots.shift(); }
    if(Math.abs(rem) > 1e-9) lots.push({q:rem, px, d:e.date});
  });
  if(lots.length && c && todayIso() > c.expiry){
    const spot = fnoSpot(c.under), settle = c.kind==='FUT' ? spot : spot==null ? null : Math.max(0, c.opt==='CE' ? spot - c.strike : c.strike - spot);
    if(settle!=null) lots.forEach(lo=>{ const m = Math.abs(lo.q), long = lo.q > 0;
      out.push({kind:'Expiry', buy:lo.d, sell:c.expiry, qty:m, cost: long ? lo.px*m : settle*m, value: long ? settle*m : lo.px*m, side: long ? 'Long' : 'Short'}); });
  }
  return out.map(x=>({...x, gain:x.value - x.cost}));
}
function evLabel(e, asset){
  if(e.type==='bonus') return 'Bonus' + (e.a ? ` ${e.a}:${e.b}` : '');
  if(e.type==='split' && e.cons) return 'Consolidation' + (e.ca_a ? ` ${e.ca_a}:${e.ca_b}` : '');
  if(e.type==='split') return 'Split' + (e.n ? ` 1:${+(+e.n).toFixed(4)}` : '');
  if(e.rt) return 'Rights issue';
  if(e.bb) return 'Buyback';
  if(e.type==='demerger') return 'Demerger';
  if(e.type==='writeoff') return 'Write-off';
  if(e.type==='div') return asset==='aif' ? 'Income' : 'Dividend';
  if(e.type==='ppf') return 'Contribution';
  if(e.dm) return 'Demerger · new shares';
  if(e.mg) return 'Merger · new shares';
  if(e.xin) return 'Transfer in';
  if(e.type==='mergeout') return 'Merged';
  if(e.type==='xout') return 'Transfer out';
  if(e.type==='buy') return asset==='aif' ? 'Investment' : 'Buy';
  if(e.type==='sell') return asset==='aif' ? 'Withdrawal' : 'Sell';
  return e.type;
}
const evSrc = e => e.src==='mp' ? 'MProfit' : e.src==='contract' ? `${e.broker||'Broker'} contract note` : e.src==='ca' ? 'Corporate action' : 'Added here';
function repTrades(){
  const [a, b] = repRange(), rows = [];
  repLists().forEach(L=>{
    const st = ['stocks','mf'].includes(L.asset) ? tradeStart(L.pid, L.name, L.list) : {q:0};
    const ran = L.asset==='retire' || L.asset==='aif' || L.asset==='fno' ? L.list.map(e=>({...e, after:null})) : runTrades(L.list, st.q||0);
    ran.forEach(e=>{
      if(e.date < a || e.date > b) return;
      const trade = e.type==='buy' || e.type==='sell';
      const qty = ['buy','sell','writeoff','mergeout','xout'].includes(e.type) ? (+e.qty || null) : (e.type==='bonus' || e.type==='split' || e.type==='demerger') && e.add ? e.add : null;
      const amount = trade ? (+e.amount || (+e.qty||0)*(+e.price||0)) : ['div','ppf','writeoff','mergeout','xout'].includes(e.type) ? (+e.amount||0) : e.type==='demerger' && e.cost!=null ? +e.cost : null;
      rows.push({date:e.date, seq:e.seq||0, pid:L.pid, pf:P(L.pid).name, asset:L.asset, assetL:repAssetName(L.asset), name:L.name, type:evLabel(e, L.asset), kind:e.type,
        qty, price: trade && +e.qty ? (+e.price || amount/(+e.qty)) : null, amount, after:e.after, src:evSrc(e), folio:e.folio||''});
    });
  });
  rows.sort((x,y)=> x.date<y.date ? 1 : x.date>y.date ? -1 : y.seq-x.seq);
  const sum = k => rows.filter(r=>r.kind===k).reduce((s,r)=>s+(r.amount||0), 0);
  return {rows, n:rows.length, bought:sum('buy'), sold:sum('sell'), income:sum('div'), ppf:sum('ppf')};
}
/* Capital gains, first in, first out on cost including charges (as in MProfit). One row per lot used up by a sale. */
function repGains(){
  const [a, b] = repRange(), rows = [];
  repLists().forEach(L=>{
    const base = {pid:L.pid, pf:P(L.pid).name, asset:L.asset, assetL:repAssetName(L.asset), name:L.name};
    if(L.asset==='retire') return;
    if(L.asset==='fno'){
      fnoClosings(L).forEach(x=>{ if(x.sell < a || x.sell > b) return;
        rows.push({...base, kind:`${x.kind} · ${x.side.toLowerCase()}`, buy:x.buy, sell:x.sell, days:x.buy ? Math.round((parseDay(x.sell) - parseDay(x.buy))/864e5) : null, qty:x.qty, cost:x.cost, value:x.value, gain:x.gain, term:'F&O (business income)'}); });
      return;
    }
    if(L.asset==='aif'){
      let cost = 0, units = 0;
      L.list.forEach(e=>{ const amt = +e.amount || 0, q = +e.qty || 0;
        if(e.type==='buy'){ cost += amt; units += q; }
        else if(e.type==='sell'){ const c = q > 0 && units > 0 ? cost*Math.min(1, q/units) : Math.min(cost, amt); if(q > 0) units = Math.max(0, units - q); cost -= c;
          if(e.date >= a && e.date <= b) rows.push({...base, kind:'Withdrawal', buy:null, sell:e.date, days:null, qty:q || null, cost:c, value:amt, gain:amt - c, term:'As per fund statement'}); } });
      return;
    }
    const st = ['stocks','mf'].includes(L.asset) ? tradeStart(L.pid, L.name, L.list) : {q:0, cost:0};
    const h = {lots: st.q > 0 ? [{q:st.q, c:st.cost, d:null}] : [], f:1, cg:[]};
    L.list.forEach(e=>lotStep(h, e, false));
    const debt = L.asset==='mf' && isDebtFund(L.name), months = L.asset==='pe' || debt || (L.asset==='stocks' && capOf(L.name)==='Unlisted') ? 24 : 12;
    h.cg.forEach(s=>{
      const e = s.e; if(e.date < a || e.date > b) return;
      const px = e.type==='sell' && s.take > 0 ? s.got/s.take : 0;
      s.pieces.forEach(pc=>{
        const value = pc.q*px, days = pc.d ? Math.round((parseDay(e.date) - parseDay(pc.d))/864e5) : null;
        const term = !pc.d ? 'Not known' : L.asset==='stocks' && e.type==='sell' && pc.d===e.date ? 'Intraday'
          : debt && pc.d >= '2023-04-01' ? 'Slab rate (debt fund)' : e.date >= ltDate(pc.d, months) ? 'Long term' : 'Short term';
        rows.push({...base, kind:e.type==='sell' ? 'Sale' : 'Write-off', buy:pc.d, sell:e.date, days, qty:pc.q, cost:pc.c, value, gain:value - pc.c, term});
      });
    });
  });
  rows.sort((x,y)=> x.sell<y.sell ? 1 : x.sell>y.sell ? -1 : x.name.localeCompare(y.name));
  const terms = {};
  rows.forEach(r=>{ const t = terms[r.term] ||= {gain:0, loss:0, net:0, n:0, value:0, cost:0}; if(r.gain >= 0) t.gain += r.gain; else t.loss += r.gain; t.net += r.gain; t.n++; t.value += r.value; t.cost += r.cost; });
  return {rows, terms, net:rows.reduce((s,r)=>s+r.gain, 0), value:rows.reduce((s,r)=>s+r.value, 0), cost:rows.reduce((s,r)=>s+r.cost, 0)};
}
const TERM_ORDER = ['Short term', 'Long term', 'Intraday', 'F&O (business income)', 'Slab rate (debt fund)', 'As per fund statement', 'Not known'];
/* Profit & loss per holding: gains booked and income received in the period, plus today's unrealised gain on what is still held */
function repPL(g){
  const [a, b] = repRange(), map = new Map();
  const get = (pid, asset, name) => { const k = pid+'|'+asset+'|'+normH(name);
    if(!map.has(k)) map.set(k, {pid, pf:P(pid).name, asset, assetL:repAssetName(asset), name, inv:0, cur:0, real:0, income:0}); return map.get(k); };
  repPids().map(P).filter(Boolean).forEach(p=>rawPositions(p).forEach(r=>{
    if(r.closed || (REP.asset!=='all' && r.type!==REP.asset)) return;
    const x = get(r.pid, r.type, r.key); x.inv += r.invested||0; x.cur += r.cur||0; }));
  if(REP.asset==='all' || REP.asset==='fno') repPids().filter(pid=>P(pid)).forEach(pid=>{ try{ fnoData(pid).open.forEach(r=>{
    const x = get(r.pid, 'fno', fnoRepName(r)); x.inv += r.invested||0; x.cur += (r.invested||0) + (r.pl||0); }); }catch(e){} });   // unrealised = gain on the open position
  g.rows.forEach(r=>{ get(r.pid, r.asset, r.name).real += r.gain; });
  repLists().forEach(L=>L.list.forEach(e=>{ if(e.type==='div' && e.date >= a && e.date <= b) get(L.pid, L.asset, L.name).income += +e.amount||0; }));
  const rows = [...map.values()].map(x=>({...x, unreal:x.cur - x.inv, total:x.cur - x.inv + x.real + x.income}))
    .filter(x=>Math.abs(x.inv) + Math.abs(x.cur) + Math.abs(x.real) + Math.abs(x.income) > 0.5)
    .sort((x,y)=>y.total - x.total);
  const tot = {inv:0, cur:0, unreal:0, real:0, income:0, total:0}, byAsset = {};
  rows.forEach(r=>{ const t = byAsset[r.asset] ||= {assetL:r.assetL, inv:0, cur:0, unreal:0, real:0, income:0, total:0, n:0}; t.n++;
    Object.keys(tot).forEach(k=>{ tot[k] += r[k]; t[k] += r[k]; }); });
  return {rows, tot, byAsset:[...TYPES.map(t=>t.id), 'fno'].map(id=>byAsset[id]).filter(Boolean)};
}
/* Cash flow: money that actually moved. Buys, AIF capital calls and PPF / EPF contributions are money out;
   sales and AIF withdrawals are money in; dividends and fund income are money in. Bonus, split, demerger,
   merger, transfers and write-offs move no cash, so they are left out. */
/* Brokerage and charges (STT, GST, stamp duty, exchange and SEBI fees) on a share buy or sell. A contract note
   records them; for MProfit trades they are the gap between the trade rate and the amount paid or received. */
function evExp(e, asset){
  if(e.type!=='buy' && e.type!=='sell') return 0;
  if(e.src==='contract') return Math.max(0, (+e.brokerage||0) + (+e.charges||0));
  if(asset!=='stocks' || !(+e.wap > 0) || !(+e.qty > 0)) return 0;
  const amt = +e.amount || (+e.qty)*(+e.price||0), x = e.type==='buy' ? amt - e.qty*e.wap : e.qty*e.wap - amt;
  return x > 0.005 ? x : 0;
}
function repCash(){
  const [a, b] = repRange(), rows = [];
  /* futures: no premium changes hands, only the profit or loss when the position is closed (or settled at expiry) */
  repLists().filter(L=>L.asset==='fno' && L.fno && L.fno.kind==='FUT').forEach(L=>fnoClosings(L).forEach(x=>{
    if(x.sell < a || x.sell > b || Math.abs(x.gain) < 0.005) return;
    const inn = x.gain > 0 ? x.gain : 0, out = x.gain < 0 ? -x.gain : 0;
    rows.push({date:x.sell, seq:0, pid:L.pid, pf:P(L.pid).name, asset:'fno', assetL:'F&O', name:L.name, type: x.kind==='Expiry' ? 'Futures settled at expiry' : 'Futures closed',
      val:null, exp:null, out, inn, inc:0, net:inn - out, buy:0, bexp:0, sell:0, sexp:0}); }));
  repLists().filter(L=>!(L.asset==='fno' && L.fno && L.fno.kind==='FUT')).forEach(L=>L.list.forEach(e=>{
    if(e.date < a || e.date > b) return;
    const amt = +e.amount || (+e.qty||0)*(+e.price||0);
    let out = 0, inn = 0, inc = 0;
    if(e.type==='buy' && !e.dm && !e.mg && !e.xin) out = amt;
    else if(e.type==='ppf') out = +e.amount || 0;
    else if(e.type==='sell') inn = amt;
    else if(e.type==='div') inc = +e.amount || 0;
    else return;
    if(!(out || inn || inc)) return;
    const exp = evExp(e, L.asset), buy = out ? out - exp : 0, sell = inn ? inn + exp : 0;
    rows.push({date:e.date, seq:e.seq||0, pid:L.pid, pf:P(L.pid).name, asset:L.asset, assetL:repAssetName(L.asset), name:L.name, type:evLabel(e, L.asset),
      val: out ? buy : inn ? sell : null, exp: out || inn ? exp : null, out, inn, inc, net:inn + inc - out,
      buy, bexp: out ? exp : 0, sell, sexp: inn ? exp : 0});
  }));
  rows.sort((x,y)=> x.date<y.date ? 1 : x.date>y.date ? -1 : y.seq-x.seq);
  // monthly when the activity spans two years or less, otherwise by financial year (unless chosen)
  const span = rows.length ? (parseDay(rows[0].date) - parseDay(rows[rows.length-1].date))/864e5 : 0;
  const by = REP.cashBy==='month' || REP.cashBy==='year' ? REP.cashBy : span > 731 ? 'year' : 'month';
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const bucket = d => by==='month' ? [d.slice(0,7), `${MON[+d.slice(5,7)-1]} ${d.slice(0,4)}`] : [String(fyStart(d)), fyName(fyStart(d))];
  const group = keyFn => { const m = new Map(); rows.forEach(r=>{ const [k, label] = keyFn(r);
    const g = m.get(k) || m.set(k, {k, label, out:0, inn:0, inc:0, net:0, n:0, buy:0, bexp:0, sell:0, sexp:0}).get(k);
    ['out','inn','inc','net','buy','bexp','sell','sexp'].forEach(f=>{ g[f] += r[f]; }); g.n++; }); return [...m.values()]; };
  const periods = group(r=>bucket(r.date)).sort((x,y)=> x.k < y.k ? -1 : 1);
  let cum = 0; periods.forEach(p=>{ cum += p.net; p.cum = cum; }); periods.reverse();   // newest first, running total from the start
  const byPf = group(r=>[r.pid, r.pf]).map(x=>({...x, pf:x.label})).sort((x,y)=>y.out + y.inn - x.out - x.inn);
  const byAsset = group(r=>[r.asset, r.assetL]).map(x=>({...x, assetL:x.label})).sort((x,y)=>TYPES.findIndex(t=>t.id===x.k) - TYPES.findIndex(t=>t.id===y.k));
  const tot = {out:0, inn:0, inc:0, net:0, n:rows.length, buy:0, bexp:0, sell:0, sexp:0};
  rows.forEach(r=>['out','inn','inc','net','buy','bexp','sell','sexp'].forEach(f=>{ tot[f] += r[f]; }));
  tot.exp = tot.bexp + tot.sexp; tot.val = null;
  return {rows, periods, byPf, byAsset, tot, by};
}
/* Dividends: every dividend (and fund / AIF income) received in the period, with totals by month or year,
   by company and by portfolio. MProfit books a dividend on its payment date with the amount only; the per-share
   figure is then the amount over the shares held on that date. */
/* TDS on dividends is not in the imported data, so it is estimated from the tax rules:
   - none on dividends paid before 1 Apr 2020 (companies paid dividend distribution tax then);
   - 10% once one person's dividends from one company (or fund) in a financial year cross ₹5,000
     (₹10,000 from FY 2025-26). A person's accounts (e.g. "Rajesh Kumar" and "Rajesh Kumar · Emkay") count together;
   - MProfit and hand entries hold the amount credited. When the same dividend reached several accounts and
     some got 90% of the rate others got, those had TDS taken and the higher rate is the declared one;
   - corporate actions added here hold the full declared amount (rate × shares), so TDS is taken off them.
   AIF and retirement income are left as booked (their tax is not a flat 10%). */
function divRowsAll(){
  const keep = {pid:REP.pid, asset:REP.asset}, rows = [];
  REP.pid = 'all'; REP.asset = 'all';
  let lists; try{ lists = repLists(); } finally { REP.pid = keep.pid; REP.asset = keep.asset; }
  lists.forEach(L=>{
    if(!L.list.some(e=>e.type==='div')) return;
    const st = ['stocks','mf'].includes(L.asset) ? tradeStart(L.pid, L.name, L.list) : {q:0};
    const ran = L.asset==='retire' || L.asset==='aif' || L.asset==='fno' ? L.list.map(e=>({...e, after:null})) : runTrades(L.list, st.q||0);
    ran.forEach(e=>{
      if(e.type!=='div') return;
      const booked = +e.amount || 0; if(!booked) return;
      const held = e.after > 0 ? e.after : null;
      rows.push({date:e.date, seq:e.seq||0, pid:L.pid, pf:P(L.pid).name, asset:L.asset, assetL:repAssetName(L.asset), name:L.name, type:evLabel(e, L.asset),
        held, dpsBooked: +e.dps > 0 ? +e.dps : null, booked, srcRaw:e.src||'', src:evSrc(e)});
    });
  });
  // the same dividend in several accounts: a 90% rate next to a full rate shows where TDS was taken
  const ev = new Map();
  rows.forEach(r=>{ if(r.held && r.srcRaw!=='ca'){ const k = r.asset+'|'+normH(r.name)+'|'+r.date; (ev.get(k) || ev.set(k, []).get(k)).push(r); } });
  ev.forEach(list=>{ if(list.length < 2) return; const top = Math.max(...list.map(r=>r.booked/r.held));
    if(!list.some(r=>Math.abs(r.booked/r.held/top - 0.9) < 0.004)) return;
    list.forEach(r=>{ const q = r.booked/r.held/top; r.hint = Math.abs(q-0.9) < 0.004 ? 'tds' : Math.abs(q-1) < 0.004 ? 'none' : ''; }); });
  // threshold rule, in date order, per person + company + financial year
  rows.sort((x,y)=> x.date<y.date ? -1 : x.date>y.date ? 1 : x.seq-y.seq);
  const run = new Map();
  rows.forEach(r=>{
    const person = r.pf.split(' · ')[0].trim().toLowerCase(), fy = fyStart(r.date), lim = fy >= 2025 ? 10000 : 5000;
    const key = person+'|'+r.asset+'|'+normH(r.name)+'|'+fy, before = run.get(key) || 0;
    const limTxt = `₹${qf.format(lim)}`;
    if(!['stocks','mf'].includes(r.asset)){ r.gross = r.booked; r.tds = 0; r.why = 'Not estimated'; }
    else if(r.date < '2020-04-01'){ r.gross = r.booked; r.tds = 0; r.why = 'None: before Apr 2020'; }
    else if(r.srcRaw==='ca'){ r.gross = r.booked; const on = before + r.gross > lim; r.tds = on ? r.gross*0.1 : 0; r.why = on ? `10%: over ${limTxt} this FY` : `None: under ${limTxt} this FY`; }
    else if(r.hint==='tds'){ r.gross = r.booked/0.9; r.tds = r.gross - r.booked; r.why = '10%: other accounts got the full rate'; }
    else if(r.hint==='none'){ r.gross = r.booked; r.tds = 0; r.why = 'None: matches the full rate'; }
    else { const g = r.booked/0.9, on = before + g > lim; r.gross = on ? g : r.booked; r.tds = r.gross - r.booked; r.why = on ? `10%: over ${limTxt} this FY` : `None: under ${limTxt} this FY`; }
    r.net = r.recv = r.gross - r.tds; run.set(key, before + r.gross);
    r.dps = r.dpsBooked || (r.held ? r.gross/r.held : null);
  });
  return rows;
}
function repDiv(){
  const [a, b] = repRange(), gross = REP.divTds==='gross';
  const rows = divRowsAll().filter(r=> r.date >= a && r.date <= b && repPidOk(r.pid) && (REP.asset==='all' || r.asset===REP.asset))
    .map(r=>({...r, amount: gross ? r.gross : r.net}));
  rows.sort((x,y)=> x.date<y.date ? 1 : x.date>y.date ? -1 : y.amount-x.amount);
  const total = rows.reduce((s,r)=>s+r.amount, 0);
  const span = rows.length ? (parseDay(rows[0].date) - parseDay(rows[rows.length-1].date))/864e5 : 0;
  const by = REP.divBy==='month' || REP.divBy==='year' ? REP.divBy : span > 731 ? 'year' : 'month';
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const bucket = d => by==='month' ? [d.slice(0,7), `${MON[+d.slice(5,7)-1]} ${d.slice(0,4)}`] : [String(fyStart(d)), fyName(fyStart(d))];
  const group = keyFn => { const m = new Map(); rows.forEach(r=>{ const [k, label] = keyFn(r);
    const g = m.get(k) || m.set(k, {k, label, amount:0, n:0, co:new Set(), pf:new Set(), pfAmt:new Map(), last:''}).get(k);
    g.amount += r.amount; g.tds = (g.tds||0) + r.tds; g.gross = (g.gross||0) + r.gross; g.net = (g.net||0) + r.net; g.coAmt = g.coAmt || new Map(); g.coAmt.set(r.name, (g.coAmt.get(r.name)||0) + r.amount); g.n++; g.co.add(r.asset+'|'+normH(r.name)); g.pf.add(r.pid); g.pfAmt.set(r.pf, (g.pfAmt.get(r.pf)||0) + r.amount); if(r.date > g.last) g.last = r.date; });
    return [...m.values()].map(g=>({...g, cos:g.co.size, pfs:g.pf.size, share: total ? g.amount/total*100 : 0,
      pfNames:[...g.pfAmt].sort((x,y)=>y[1]-x[1]).map(([n,v])=>`${n}: ${money(v)}`).join('; ')})); };
  const periods = group(r=>bucket(r.date)).sort((x,y)=> x.k < y.k ? 1 : -1);
  const byCo = group(r=>[r.asset+'|'+normH(r.name), r.name]).map(x=>{ const r0 = rows.find(r=>r.asset+'|'+normH(r.name)===x.k); return {...x, name:r0.name, assetL:r0.assetL}; }).sort((x,y)=>y.amount - x.amount);
  const topCo = x => { const t = [...x.coAmt].sort((p,q)=>q[1]-p[1])[0]; return t ? `${t[0]}: ${money(t[1])}` : ''; };
  const byPf = group(r=>[r.pid, r.pf]).map(x=>({...x, pf:x.label, recv:x.net, topCo:topCo(x)})).sort((x,y)=>y.amount - x.amount);
  // a person's accounts together ("Rajesh Kumar" + "Rajesh Kumar · Emkay"), as TDS is worked out per person
  const byPerson = group(r=>{ const n = r.pf.split(' · ')[0].trim(); return [n.toLowerCase(), n]; })
    .map(x=>{ const accts = [...new Set(rows.filter(r=>r.pf.split(' · ')[0].trim().toLowerCase()===x.k).map(r=>r.pf))];
      return {...x, pf:x.label, recv:x.net, topCo:topCo(x), accts:accts.length, acctNames:accts.join('; ')}; }).sort((x,y)=>y.amount - x.amount);
  const byAsset = group(r=>[r.asset, r.assetL]).map(x=>({...x, assetL:x.label})).sort((x,y)=>y.amount - x.amount);
  const cos = new Set(rows.map(r=>r.asset+'|'+normH(r.name))).size;
  const tdsT = rows.reduce((s,r)=>s+r.tds, 0), grossT = rows.reduce((s,r)=>s+r.gross, 0), netT = rows.reduce((s,r)=>s+r.net, 0);
  const tot = {amount:total, n:rows.length, cos, pfs:new Set(rows.map(r=>r.pid)).size, share:rows.length ? 100 : null, tds:tdsT, gross:grossT, net:netT, recv:netT};
  // each person, then each of their accounts on its own line underneath
  const byPersonAcct = [];
  byPerson.forEach(x=>{ const accts = byPf.filter(a=>a.pf.split(' · ')[0].trim().toLowerCase()===x.k);
    byPersonAcct.push({...x, acctNames: accts.length > 1 ? `All ${accts.length} accounts` : (accts[0] ? accts[0].pf : ''), _cls:'rep-person'});
    if(accts.length > 1) accts.forEach(a=>byPersonAcct.push({...a, pf:'\u00a0', acctNames:a.pf, _cls:'rep-acct'})); });
  return {rows, periods, byCo, byPf, byPerson, byPersonAcct, byAsset, tot, by};
}
/* Columns shared by the screen tables and the Excel sheets: [heading, field, kind, Excel width] */
const REP_COLS = {
  trades:[['Date','date','date',12],['Portfolio','pf','text',26],['Asset type','assetL','text',14],['Name','name','text',38],['Transaction','type','text',20],
    ['Quantity','qty','qty',13],['Price','price','px',12],['Amount','amount','money',16],['Holding after','after','qty',14],['Source','src','text',20],['Folio','folio','text',14]],
  gains:[['Sold on','sell','date',12],['Portfolio','pf','text',26],['Asset type','assetL','text',14],['Name','name','text',38],['Type','kind','text',11],['Bought on','buy','date',12],
    ['Days held','days','int',10],['Quantity','qty','qty',13],['Cost','cost','money',16],['Sale value','value','money',16],['Gain / loss','gain','money',16],['Term','term','text',20]],
  pl:[['Portfolio','pf','text',26],['Asset type','assetL','text',14],['Name','name','text',38],['Invested now','inv','money',16],['Current value','cur','money',16],
    ['Unrealised gain (today)','unreal','money',18],['Realised gain','real','money',16],['Dividends & income','income','money',18],['Total profit / loss','total','money',18]],
  div:[['Date','date','date',12],['Portfolio','pf','text',26],['Asset type','assetL','text',14],['Name','name','text',38],['Type','type','text',11],
    ['Shares held','held','qty',13],['Per share','dps','px',12],['Before TDS','gross','money',15],['TDS (est.)','tds','money',13],['Received','recv','money',15],['TDS basis','why','text',30],['Source','src','text',18]],
  cash:[['Date','date','date',12],['Portfolio','pf','text',26],['Asset type','assetL','text',14],['Name','name','text',38],['Transaction','type','text',16],
    ['Trade value','val','money',16],['Expenses','exp','money',13],['Money out','out','money',16],['Money in','inn','money',16],['Dividends & income','inc','money',18],['Net cash flow','net','money',16]],
};
const DIV_PERIOD_COLS = by => [[by==='month' ? 'Month' : 'Financial year','label','text',16], ['Dividends received','amount','money',18], ['TDS (est.)','tds','money',14], ['Share of total','share','pct',13], ['Payments','n','int',11], ['Companies','cos','int',11]];
const DIV_CO_COLS_ALL = [['Company / fund','name','text',38], ['Asset type','assetL','text',14], ['Dividends received','amount','money',18], ['TDS (est.)','tds','money',14], ['Share of total','share','pct',13], ['Payments','n','int',11], ['Last received','last','date',13], ['Received in (portfolio: amount)','pfNames','lines',70]];
const DIV_CO_COLS_ONE = DIV_CO_COLS_ALL.filter(c=>c[1]!=='pfNames');
const divAmtL = () => REP.divTds==='gross' ? 'Dividends before TDS' : 'Received after TDS';
const divCols = cols => cols.map(c=> c[1]==='amount' ? [divAmtL(), ...c.slice(1)] : c);
const divCoCols = () => divCols(repMulti() ? DIV_CO_COLS_ALL : DIV_CO_COLS_ONE);
const DIV_ACCT_COLS = [['Account','pf','text',30], ['Before TDS','gross','money',16], ['TDS (est.)','tds','money',14], ['After TDS (received)','recv','money',18], ['Share of total','share','pct',13], ['Payments','n','int',11], ['Companies','cos','int',11], ['Biggest payer','topCo','text',36]];
const DIV_PERSON_COLS = [['Person','pf','text',26], ['Account','acctNames','text',34], ['Before TDS','gross','money',16], ['TDS (est.)','tds','money',14], ['After TDS (received)','recv','money',18], ['Share of total','share','pct',13], ['Payments','n','int',11], ['Companies','cos','int',11], ['Biggest payer','topCo','text',36]];
const DIV_PF_COLS = [['Portfolio','pf','text',28], ['Dividends received','amount','money',18], ['TDS (est.)','tds','money',14], ['Share of total','share','pct',13], ['Payments','n','int',11], ['Companies','cos','int',11]];
const DIV_ASSET_COLS = [['Asset type','assetL','text',18], ['Dividends received','amount','money',18], ['TDS (est.)','tds','money',14], ['Share of total','share','pct',13], ['Payments','n','int',11], ['Companies','cos','int',11]];
const CASH_MID = [['Purchases & investments','buy','money',20],['Purchase expenses','bexp','money',17],['Sales & withdrawals','sell','money',19],['Sale expenses','sexp','money',14],
  ['Dividends & income','inc','money',18],['Net cash flow','net','money',16]];
const CASH_FLOW_COLS = by => [[by==='month' ? 'Month' : 'Financial year','label','text',16], ...CASH_MID, ['Running net','cum','money',16], ['Transactions','n','int',13]];
const CASH_PF_COLS = [['Portfolio','pf','text',28], ...CASH_MID, ['Transactions','n','int',13]];
const CASH_ASSET_COLS = [['Asset type','assetL','text',18], ...CASH_MID, ['Transactions','n','int',13]];
/* A small summary table (no row limit), with its total on top */
function repMini(cols, rows, tot, cls){
  return `<div class="tbl-box"><table class="rep-table rep-sum ${cls||''}"${/\bnosort\b/.test(cls||'') ? ' data-nosort' : ''}><thead><tr>${cols.map(c=>`<th scope="col"${['text','lines'].includes(c[2])?' class="tl"':''}>${c[0]}</th>`).join('')}</tr>
    ${tot ? `<tr class="tot-row">${cols.map((c,i)=> i===0 ? '<td>Total</td>' : tot[c[1]]!=null ? repCell(tot[c[1]], c[2], REP_SIGNED.has(c[1])) : '<td></td>').join('')}</tr>` : ''}</thead>
    <tbody>${rows.map(r=>`<tr${r._cls ? ` class="${r._cls}"` : ''}>${cols.map(c=>repCell(r[c[1]], c[2], REP_SIGNED.has(c[1]))).join('')}</tr>`).join('')}</tbody></table></div>`;
}
const REP_TITLE = {trades:'Trade history', gains:'Capital gains', pl:'Profit & loss statement', div:'Dividends', cash:'Cash flow'};
const repQty = v => Number.isInteger(+(+v).toFixed(6)) ? qf.format(Math.round(v)) : uf.format(v);
function repCell(v, kind, signedMoney){
  if(v==null || v==='') return '<td class="flat">—</td>';
  if(kind==='date') return `<td>${fmtDate(v)}</td>`;
  if(kind==='money') return signedMoney ? `<td class="${tone(v)}">${signed(v)}</td>` : `<td>${money(v)}</td>`;
  if(kind==='px') return `<td>${price(v)}</td>`;
  if(kind==='qty') return `<td>${(v<0?MINUS:'') + repQty(Math.abs(v))}</td>`;
  if(kind==='int') return `<td>${qf.format(v)}</td>`;
  if(kind==='pct') return `<td>${(+v).toFixed(1)}%</td>`;
  if(kind==='lines') return `<td class="tl lines">${String(v).split('; ').map(x=>`<span>${esc(x)}</span>`).join('')}</td>`;
  return `<td class="tl">${esc(String(v))}</td>`;
}
const REP_SIGNED = new Set(['gain','unreal','real','total','net','cum']);
function repTable(which, rows, foot){
  const cols = REP_COLS[which], shown = REP.all ? rows : rows.slice(0, REP_LIMIT);
  if(!rows.length) return `<p class="msg">Nothing in ${esc(repPfName())} for ${esc(repPeriodText())}${REP.asset==='all' ? '' : ` (${esc(repAssetName(REP.asset))})`}.</p>`;
  return `<div class="tbl-box"><table class="rep-table rep-${which}" id="rep-table"><thead><tr>${cols.map(c=>`<th scope="col"${['text','lines'].includes(c[2])?' class="tl"':''}>${c[0]}</th>`).join('')}</tr>
      ${foot ? `<tr class="tot-row">${cols.map((c,i)=> i===0 ? `<td>Total · ${qf.format(rows.length)} ${which==='pl' ? 'items' : which==='gains' ? 'lots sold' : which==='cash' ? 'cash entries' : which==='div' ? 'payments' : 'transactions'}</td>` : foot[c[1]]!=null ? repCell(foot[c[1]], c[2], REP_SIGNED.has(c[1])) : '<td></td>').join('')}</tr>` : ''}</thead>
    <tbody>${shown.map(r=>`<tr>${cols.map(c=>repCell(r[c[1]], c[2], REP_SIGNED.has(c[1]))).join('')}</tr>`).join('')}</tbody></table></div>
    ${rows.length > REP_LIMIT ? `<div class="btnrow rep-more"><span class="msg">${REP.all ? `Showing all ${qf.format(rows.length)} rows.` : `Showing the latest ${REP_LIMIT} of ${qf.format(rows.length)} rows. The Excel file has all of them.`}</span>
      <button type="button" class="btn sm" data-rep-all>${REP.all ? 'Show fewer' : `Show all ${qf.format(rows.length)}`}</button></div>` : ''}`;
}
const repStat = (label, v, sub, signedV) => `<div><span>${label}</span><b class="${signedV ? tone(v) : ''}">${signedV ? signed(v) : money(v)}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
function repYears(){
  let first = todayIso();
  for(const list of TRADES.values()) for(const e of list) if(e.date && e.date < first) first = e.date;
  const ys = []; for(let y = fyStart(todayIso()); y >= fyStart(first); y--) ys.push(y);
  return ys;
}
/* ================= HOLDINGS AUDIT =================
   Upload a holdings statement from a broker or depository (Excel / CSV, or rows pasted from a sheet), pick the portfolio
   (or all accounts of a person) and compare it line by line with the holdings in this tracker: matched by ISIN, then the
   NSE / BSE symbol, then the name. Shares (and mutual fund units) are compared; the differences are listed. */
const AUD = {scope:'auto', pid:'', file:'', aoa:null, sheets:null, sheet:'', head:-1, map:{}, show:'diff', paste:false, msg:'', saving:false, openId:''};
let AUDITS = [];
const AUD_COLS = [
  ['name','Name / security', /^(company|security|scrip|stock|instrument|fund|scheme)?\s*(name|description)$|^(security|scrip|company|stock|instrument|scheme|fund)$/i],
  ['sym','Symbol', /symbol|ticker|scrip\s*code|nse\s*code|tradingsymbol/i],
  ['isin','ISIN', /isin/i],
  ['qty','Quantity', /total\s*(qty|quantity|units|balance)|^(qty|quantity|units|balance|holding|holdings|net\s*qty|current\s*bal(ance)?|free\s*bal(ance)?|quantity\s*available|qty\s*available|no\.?\s*of\s*shares)$/i],
  ['avg','Average price', /avg|average|buy\s*(price|rate)|cost\s*price|purchase\s*(price|rate)/i],
];
const audNum = v => { if(typeof v==='number') return v; const t = String(v??'').replace(/[₹,\s]/g,'').replace(/^\((.*)\)$/,'-$1'); const n = parseFloat(t); return isFinite(n) ? n : null; };
function audGuess(aoa){
  let best = -1, bestScore = 0;
  for(let i=0; i<Math.min(aoa.length, 40); i++){
    const row = aoa[i]||[]; let sc = 0;
    AUD_COLS.forEach(([, , re])=>{ if(row.some(c=>re.test(String(c||'').trim()))) sc++; });
    if(sc > bestScore){ bestScore = sc; best = i; }
  }
  const map = {};
  if(best >= 0){ const row = aoa[best].map(c=>String(c||'').trim());
    AUD_COLS.forEach(([k, , re])=>{ const order = row.map((c,j)=>[c,j]).filter(([c])=>re.test(c));
      if(!order.length) return;
      // quantity: prefer a "total" column, then "quantity", over "available / free / pledged"
      if(k==='qty'){ const pick = order.find(([c])=>/total/i.test(c)) || order.find(([c])=>/^(qty|quantity|units|balance|current\s*bal)/i.test(c)) || order[0]; map[k] = pick[1]; }
      else if(k==='name'){ const pick = order.find(([c])=>/name|description/i.test(c)) || order[0]; map[k] = pick[1]; }
      else map[k] = order[0][1]; });
    if(map.name!=null && map.sym===map.name) delete map.sym;
  }
  return {head:best, map};
}
function audRows(){
  if(!AUD.aoa || AUD.head < 0 || AUD.map.qty==null) return [];
  const out = [];
  for(let i=AUD.head+1; i<AUD.aoa.length; i++){
    const r = AUD.aoa[i]||[], g = k => AUD.map[k]!=null ? String(r[AUD.map[k]] ?? '').trim() : '';
    const name = g('name'), sym = g('sym').replace(/^(NSE|BSE)\s*:\s*/i,'').replace(/-(EQ|BE|BZ|SM|ST)$/i,'').toUpperCase(), isin = g('isin').toUpperCase(), qty = audNum(r[AUD.map.qty]);
    if(!(name || sym || isin) || qty==null) continue;
    if(/^(grand\s*)?total\b/i.test(name || sym)) continue;
    out.push({name: name || sym, sym, isin: /^IN[A-Z0-9]{10}$/.test(isin) ? isin : '', qty, avg: AUD.map.avg!=null ? audNum(r[AUD.map.avg]) : null});
  }
  return out;
}
/* the tracker side: one portfolio, or every account of a person */
function audPids(){ const v = AUD.pid; if(!v) return [];
  if(v.startsWith('person:')){ const who = v.slice(7); return PORTFOLIOS.filter(p=>p.name.split(' · ')[0].trim().toLowerCase()===who).map(p=>p.id); }
  return P(v) ? [v] : []; }
function audHoldings(){
  const by = new Map();
  audPids().forEach(pid=>positions(pid).forEach(r=>{ if(!['stocks','mf'].includes(r.type) || !(r.qty > 0)) return;
    const k = r.type+'|'+r.key, x = by.get(k) || by.set(k, {type:r.type, name:r.key, sub:r.sub||'', qty:0, invested:0, price:r.price, pids:new Set()}).get(k);
    x.qty += r.qty; x.invested += r.invested||0; x.pids.add(pid); }));
  return [...by.values()].map(x=>({...x, avg: x.qty ? x.invested/x.qty : null}));
}
function audScope(up){ if(AUD.scope!=='auto') return AUD.scope;
  return up.some(u=>/^INF/.test(u.isin) || /\b(fund|scheme|growth|idcw|direct plan|regular plan)\b/i.test(u.name)) ? 'all' : 'stocks'; }
function audCompare(){
  const up = audRows(), scope = audScope(up), tr = audHoldings().filter(t=>scope==='all' || t.type==='stocks');
  const isinOf = {}; Object.entries(ISINMAP||{}).forEach(([isin, n])=>{ (isinOf[n] ||= []).push(isin); });
  const symOf = n => String((SYMS||{})[n]||'').toUpperCase().replace(/^(NSE|BSE):/,'');
  const used = new Set(), rows = [], pids = audPids();
  let EM = null;   // which other portfolios hold a stock, built once when first needed
  const elseMap = () => EM || (EM = (()=>{ const m = new Map(); PORTFOLIOS.forEach(p=>{ if(pids.includes(p.id)) return; positions(p.id).forEach(r=>{ if(r.type==='stocks' && r.qty > 0){ const k = nameKey(r.key); (m.get(k) || m.set(k, []).get(k)).push(p.name); } }); }); return m; })());
  const find = u => {
    let h = u.isin && tr.find(t=>!used.has(t) && ((isinOf[t.name]||[]).includes(u.isin) || ISINMAP[u.isin]===t.name));
    if(!h && u.sym) h = tr.find(t=>!used.has(t) && t.type==='stocks' && symOf(t.name)===u.sym);
    if(!h){ const k = nameKey(u.name); if(k) h = tr.find(t=>{ if(used.has(t)) return false; const hk = nameKey(t.name); return hk && (hk===k || (hk.length>=6 && k.startsWith(hk)) || (k.length>=6 && hk.startsWith(k))); }); }
    if(!h && u.sym){ const k = u.sym.toLowerCase().replace(/[^a-z0-9]/g,''); if(k.length>=3) h = tr.find(t=>!used.has(t) && t.type==='stocks' && nameKey(t.name).startsWith(k)); }
    return h || null; };
  // the same security on two lines of the file (e.g. free + pledged) is added up
  const merged = []; up.forEach(u=>{ const k = u.isin || u.sym || nameKey(u.name); const m = merged.find(x=>(x.isin || x.sym || nameKey(x.name))===k);
    if(m){ m.qty += u.qty; m.lines++; } else merged.push({...u, lines:1}); });
  merged.forEach(u=>{ const h = find(u); if(h) used.add(h);
    const trQty = h ? h.qty : 0, diff = u.qty - trQty, tol = h && h.type==='mf' ? 0.01 : 0.0001;
    const px = h ? h.price : null;
    rows.push({status: !h ? 'file' : Math.abs(diff) <= tol ? 'ok' : 'diff', name: h ? h.name : u.name, fileName:u.name, sym:u.sym, isin:u.isin, type: h ? h.type : '',
      trQty, upQty:u.qty, diff, trAvg: h ? h.avg : null, upAvg:u.avg, value: px!=null ? diff*px : null, lines:u.lines,
      elsewhere: !h ? (elseMap().get(nameKey(u.name)) || []) : []});
  });
  tr.filter(t=>!used.has(t)).forEach(t=>rows.push({status:'tracker', name:t.name, fileName:'', sym:symOf(t.name), isin:(isinOf[t.name]||[])[0]||'', type:t.type, trQty:t.qty, upQty:0, diff:-t.qty, trAvg:t.avg, upAvg:null, value: t.price!=null ? -t.qty*t.price : null}));
  const order = {diff:0, file:1, tracker:2, ok:3};
  rows.sort((a,b)=> order[a.status]-order[b.status] || Math.abs(b.value||0) - Math.abs(a.value||0) || a.name.localeCompare(b.name));
  const n = k => rows.filter(r=>r.status===k).length;
  return {rows, counts:{ok:n('ok'), diff:n('diff'), file:n('file'), tracker:n('tracker')}, fileLines:up.length, scope};
}
const AUD_ST = {ok:['Matches','up'], diff:['Quantity differs','down'], file:['Only in the file','warnc'], tracker:['Only in the tracker','warnc']};
async function audLoadFile(file){
  AUD.msg = ''; AUD.file = file.name; AUD.aoa = null; AUD.sheets = null; renderAudit();
  try{
    const X = await loadXLSX(), buf = await file.arrayBuffer();
    const wb = /\.(csv|txt)$/i.test(file.name) ? X.read(new TextDecoder().decode(buf), {type:'string', raw:false}) : X.read(buf, {type:'array'});
    AUD.sheets = {}; wb.SheetNames.forEach(n=>{ AUD.sheets[n] = X.utils.sheet_to_json(wb.Sheets[n], {header:1, raw:true, defval:''}); });
    // the sheet whose header looks most like a holdings list
    let pick = wb.SheetNames[0], sc = -1; wb.SheetNames.forEach(n=>{ const g = audGuess(AUD.sheets[n]); const v = Object.keys(g.map).length*1000 + AUD.sheets[n].length; if(g.map.qty!=null && v > sc){ sc = v; pick = n; } });
    audUseSheet(pick);
  }catch(err){ AUD.msg = 'Could not read this file: ' + (err && err.message || err) + '. Save it as .xlsx or .csv, or copy the rows and use Paste.'; }
  renderAudit();
}
function audUseSheet(n){ AUD.sheet = n; AUD.aoa = AUD.sheets[n]; const g = audGuess(AUD.aoa); AUD.head = g.head; AUD.map = g.map;
  if(AUD.head < 0) AUD.msg = 'No header row with a quantity column was found. Pick the columns below.'; }
function audPaste(text){
  const lines = String(text||'').split(/\r?\n/).filter(l=>l.trim());
  AUD.aoa = lines.map(l=> l.includes('\t') ? l.split('\t') : l.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(x=>x.replace(/^"|"$/g,'')));
  AUD.sheets = null; AUD.sheet = ''; AUD.file = 'Pasted rows'; AUD.paste = false;
  const g = audGuess(AUD.aoa); AUD.head = g.head; AUD.map = g.map;
  AUD.msg = AUD.head < 0 ? 'No header row was found: paste the rows together with the column headings.' : '';
  renderAudit();
}
async function audSave(res){
  if(AUD.saving) return; AUD.saving = true;
  const id = `aud-${Date.now().toString(36)}`;
  const doc = {pid:AUD.pid, label:audPidLabel(AUD.pid), file:AUD.file, at:new Date().toISOString(), counts:res.counts,
    rows:res.rows.map(r=>({s:r.status, n:r.name, f:r.fileName, sym:r.sym, isin:r.isin, t:+(r.trQty||0).toFixed(4), u:+(r.upQty||0).toFixed(4), v:r.value!=null ? Math.round(r.value) : null}))};
  try{ await DB.doc('audits/'+id).set(doc); AUD.msg = 'Audit saved. It is listed under Past audits.'; }
  catch(err){ AUD.msg = 'Could not save: only the owner and editors can save audits. You can still copy or download the result.'; }
  AUD.saving = false; renderAudit();
}
function audPidLabel(v){ return v.startsWith('person:') ? `${PORTFOLIOS.find(p=>p.name.split(' · ')[0].trim().toLowerCase()===v.slice(7))?.name.split(' · ')[0] || v.slice(7)} — all accounts` : (P(v)?.name || ''); }
function audTable(rows, live){
  const cell = r => r.status==='ok' ? '' : r.status==='file' ? 'Only in the file' : r.status==='tracker' ? 'Only in the tracker' : 'Quantity differs';
  return `<div class="tbl-box"><table class="rep-table aud-table" data-nosort><thead><tr><th>Status</th><th class="tl">Security</th><th>In tracker</th><th>In file</th><th>Difference</th>${live ? '<th>Avg price<br>tracker / file</th>' : ''}<th>Value of difference</th></tr></thead><tbody>
    ${rows.map(r=>{ const st = AUD_ST[r.status];
      return `<tr class="aud-${r.status}"><td><span class="aud-st ${st[1]}">${r.status==='ok' ? '✓ ' : ''}${st[0]}</span></td>
      <td class="tl"><span class="nm">${esc(r.name)}</span><span class="sname">${[r.fileName && nameKey(r.fileName)!==nameKey(r.name) && r.fileName.toUpperCase()!==String(r.sym||'').toUpperCase() ? 'file: '+r.fileName : '', r.sym && r.sym.toUpperCase()!==String(r.name).toUpperCase() ? r.sym : '', r.isin, r.lines>1 ? `${r.lines} lines in the file added up` : '', (r.elsewhere||[]).length ? 'held in '+r.elsewhere.slice(0,3).join(', ') : ''].filter(Boolean).map(esc).join(' · ')}</span></td>
      <td>${r.status==='file' ? DASH : qf.format(r.trQty)}</td><td>${r.status==='tracker' ? DASH : qf.format(r.upQty)}</td>
      <td class="${r.diff>0?'up':r.diff<0?'down':''}">${r.status==='ok' ? '0' : (r.diff>0?'+':'') + qf.format(r.diff)}</td>
      ${live ? `<td>${r.trAvg!=null ? price(r.trAvg) : DASH} / ${r.upAvg!=null ? price(r.upAvg) : DASH}${r.trAvg && r.upAvg && Math.abs(r.upAvg/r.trAvg-1) > 0.005 ? ` <small class="warnc">${pct((r.upAvg/r.trAvg-1)*100)}</small>` : ''}</td>` : ''}
      <td>${r.value==null || r.status==='ok' ? DASH : signed(r.value)}</td></tr>`; }).join('') || `<tr><td colspan="7" class="empty" style="position:static">${AUD.show==='diff' ? 'No differences — everything in the file matches the tracker.' : 'Nothing to show.'}</td></tr>`}
    </tbody></table></div>`;
}
function renderAudit(){
  const el = document.getElementById('misc');
  const persons = [...new Map(PORTFOLIOS.filter(p=>PORTFOLIOS.filter(q=>q.name.split(' · ')[0].trim()===p.name.split(' · ')[0].trim()).length > 1).map(p=>{ const n = p.name.split(' · ')[0].trim(); return [n.toLowerCase(), n]; })).entries()];
  const res = AUD.pid && AUD.aoa && AUD.head >= 0 && AUD.map.qty!=null ? audCompare() : null;
  const header = AUD.aoa && AUD.head >= 0 ? (AUD.aoa[AUD.head]||[]).map((c,j)=>[j, String(c||'').trim() || `Column ${j+1}`]) : [];
  const shown = res ? (AUD.show==='diff' ? res.rows.filter(r=>r.status!=='ok') : res.rows) : [];
  const past = AUDITS.slice().sort((a,b)=> a.at<b.at ? 1 : -1);
  const open = past.find(a=>a.id===AUD.openId);
  el.innerHTML = `
    <div><h2>Holdings audit</h2><p class="lead">Upload the holdings statement from your broker or depository and check it against the holdings in this tracker. Every security is matched by ISIN, symbol or name, and the differences in quantity are listed.</p></div>
    <div class="panel aud-in">
      <div class="aud-grid">
        <label class="fld">Compare with<select id="aud-pid"><option value="">Choose a portfolio…</option>
          ${PORTFOLIOS.map(p=>`<option value="${p.id}" ${AUD.pid===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}
          ${persons.length ? `<optgroup label="All accounts of a person">${persons.map(([k,n])=>`<option value="person:${esc(k)}" ${AUD.pid==='person:'+k?'selected':''}>${esc(n)} — all accounts</option>`).join('')}</optgroup>` : ''}
        </select></label>
        <div class="fld">Holdings file<div class="btnrow"><label class="btn primary sm aud-file">Choose Excel / CSV<input type="file" id="aud-file" accept=".xlsx,.xls,.csv,.txt" hidden></label>
          <button type="button" class="btn sm" data-aud-paste>${AUD.paste ? 'Close paste' : 'Paste rows instead'}</button></div>
          <small class="msg">${AUD.file ? `${esc(AUD.file)}${AUD.sheet && AUD.sheets && Object.keys(AUD.sheets).length > 1 ? ` · sheet ${esc(AUD.sheet)}` : ''}${res ? ` · ${res.fileLines} holdings read` : ''}` : 'From Zerodha Console, HDFC, Emkay or any broker: the holdings report as Excel or CSV.'}</small></div>
      </div>
      ${AUD.paste ? `<div class="aud-paste"><textarea id="aud-text" rows="6" placeholder="Copy the holdings rows from Excel or Google Sheets, with the heading row, and paste them here."></textarea>
        <div class="btnrow"><button type="button" class="btn sm primary" data-aud-read>Read rows</button></div></div>` : ''}
      ${AUD.msg ? `<p class="msg ${/Could not|No header/.test(AUD.msg) ? 'err' : 'ok'}" role="status">${esc(AUD.msg)}</p>` : ''}
      ${AUD.sheets && Object.keys(AUD.sheets).length > 1 ? `<label class="fld aud-sheet">Sheet<select id="aud-sheet">${Object.keys(AUD.sheets).map(n=>`<option ${n===AUD.sheet?'selected':''}>${esc(n)}</option>`).join('')}</select></label>` : ''}
      ${AUD.aoa ? `<details class="aud-map" ${AUD.head < 0 || AUD.map.qty==null ? 'open' : ''}><summary>Columns used from the file${AUD.head >= 0 ? ` (headings on row ${AUD.head+1})` : ''}</summary>
        <div class="aud-grid">
          <label class="fld">Headings on row<input type="number" id="aud-head" min="1" max="${AUD.aoa.length}" value="${AUD.head >= 0 ? AUD.head+1 : ''}"></label>
          ${AUD_COLS.map(([k,l])=>`<label class="fld">${l}<select data-aud-col="${k}"><option value="">—</option>${header.map(([j,h])=>`<option value="${j}" ${AUD.map[k]===j?'selected':''}>${esc(h)}</option>`).join('')}</select></label>`).join('')}
        </div><small class="msg">If the file has several quantity columns (for example free and pledged), pick the total. Lines for the same security are added up.</small></details>` : ''}
    </div>
    ${res ? `<div class="panel">
      <div class="cn-tot aud-sum">
        <div><span>Match</span><b class="up">${res.counts.ok}</b><small>same quantity</small></div>
        <div><span>Quantity differs</span><b class="${res.counts.diff?'down':''}">${res.counts.diff}</b><small>in both, different quantity</small></div>
        <div><span>Only in the file</span><b class="${res.counts.file?'warnc':''}">${res.counts.file}</b><small>missing in the tracker</small></div>
        <div><span>Only in the tracker</span><b class="${res.counts.tracker?'warnc':''}">${res.counts.tracker}</b><small>missing in the file</small></div>
      </div>
      <div class="rep-subhead"><h4 class="bd-h">${esc(audPidLabel(AUD.pid))} vs ${esc(AUD.file)}</h4>
        <div class="btnrow"><div class="seg" role="group" aria-label="Compare">${[['stocks','Shares only'],['all','Shares + mutual funds']].map(([k,l])=>`<button type="button" data-aud-scope="${k}" aria-pressed="${res.scope===k}">${l}</button>`).join('')}</div>
          <div class="seg" role="group" aria-label="Show">${[['diff','Differences'],['all','All']].map(([k,l])=>`<button type="button" data-aud-show="${k}" aria-pressed="${AUD.show===k}">${l}</button>`).join('')}</div>
          <button type="button" class="btn sm" data-aud-copy>Copy for Excel</button>${canSave ? `<button type="button" class="btn sm primary" data-aud-save ${AUD.saving?'disabled':''}>Save audit</button>` : ''}</div></div>
      ${audTable(shown, true)}
      <p class="msg">${res.scope==='stocks' ? 'Shares are compared (the file has no mutual funds, so the tracker’s funds are left out).' : 'Shares and mutual fund units are compared.'} PE, AIF, PPF/EPF and FDs are left out. The value of a difference uses the latest price in the tracker.</p>
    </div>` : AUD.aoa && !AUD.pid ? '<div class="panel"><p class="msg">Choose the portfolio to compare with.</p></div>' : ''}
    ${past.length ? `<div class="panel"><h3 class="aud-h">Past audits</h3><div class="tbl-box"><table class="rep-table aud-table" data-nosort><thead><tr><th>Date</th><th class="tl">Compared with</th><th class="tl">File</th><th>Match</th><th>Differs</th><th>Only in file</th><th>Only in tracker</th><th></th></tr></thead><tbody>
      ${past.map(a=>`<tr><td>${fmtDate(a.at.slice(0,10))}</td><td class="tl">${esc(a.label||'')}</td><td class="tl">${esc(a.file||'')}</td><td>${a.counts.ok}</td><td>${a.counts.diff}</td><td>${a.counts.file}</td><td>${a.counts.tracker}</td>
        <td><button type="button" class="linkbtn" data-aud-open="${esc(a.id)}">${AUD.openId===a.id ? 'Hide' : 'View'}</button>${canSave ? ` <button type="button" class="linkbtn" data-aud-del="${esc(a.id)}">Remove</button>` : ''}</td></tr>`).join('')}
      </tbody></table></div>
      ${open ? `<h4 class="bd-h">${esc(open.label)} vs ${esc(open.file)} · ${fmtDate(open.at.slice(0,10))} · differences</h4>${audTable(open.rows.filter(r=>r.s!=='ok').map(r=>({status:r.s, name:r.n, fileName:r.f, sym:r.sym, isin:r.isin, trQty:r.t, upQty:r.u, diff:r.u-r.t, value:r.v})), false)}` : ''}
    </div>` : ''}`;
}
document.addEventListener('change', e=>{
  if(view!=='audit') return;
  if(e.target.id==='aud-pid'){ AUD.pid = e.target.value; AUD.msg = ''; renderAudit(); }
  else if(e.target.id==='aud-file'){ const f = e.target.files && e.target.files[0]; if(f) audLoadFile(f); }
  else if(e.target.id==='aud-sheet'){ audUseSheet(e.target.value); renderAudit(); }
  else if(e.target.id==='aud-head'){ const n = +e.target.value - 1; if(AUD.aoa && n >= 0 && n < AUD.aoa.length){ AUD.head = n; const g = audGuess([AUD.aoa[n]]); AUD.map = g.head===0 ? g.map : {}; } renderAudit(); }
  else if(e.target.dataset.audCol){ const v = e.target.value; if(v==='') delete AUD.map[e.target.dataset.audCol]; else AUD.map[e.target.dataset.audCol] = +v; renderAudit(); }
});
document.addEventListener('click', e=>{
  if(view!=='audit') return;
  if(e.target.closest('[data-aud-paste]')){ AUD.paste = !AUD.paste; renderAudit(); if(AUD.paste) document.getElementById('aud-text')?.focus(); return; }
  if(e.target.closest('[data-aud-read]')){ audPaste(document.getElementById('aud-text')?.value); return; }
  const sc = e.target.closest('[data-aud-scope]'); if(sc){ AUD.scope = sc.dataset.audScope; renderAudit(); return; }
  const sh = e.target.closest('[data-aud-show]'); if(sh){ AUD.show = sh.dataset.audShow; renderAudit(); return; }
  if(e.target.closest('[data-aud-save]')){ audSave(audCompare()); return; }
  const op = e.target.closest('[data-aud-open]'); if(op){ AUD.openId = AUD.openId===op.dataset.audOpen ? '' : op.dataset.audOpen; renderAudit(); return; }
  const dl = e.target.closest('[data-aud-del]'); if(dl){ DB.doc('audits/'+dl.dataset.audDel).delete().catch(()=>{ AUD.msg = 'Could not remove: only the owner and editors can.'; renderAudit(); }); return; }
  if(e.target.closest('[data-aud-copy]')){
    const res = audCompare(), rows = AUD.show==='diff' ? res.rows.filter(r=>r.status!=='ok') : res.rows;
    const tsv = [['Status','Security','Name in file','Symbol','ISIN','Qty in tracker','Qty in file','Difference','Value of difference'].join('\t'),
      ...rows.map(r=>[AUD_ST[r.status][0], r.name, r.fileName, r.sym, r.isin, r.status==='file' ? '' : r.trQty, r.status==='tracker' ? '' : r.upQty, r.diff, r.value!=null ? Math.round(r.value) : ''].join('\t'))].join('\n');
    let ok = false; try{ const ta = document.createElement('textarea'); ta.value = tsv; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); }catch(err){}
    if(!ok){ try{ navigator.clipboard.writeText(tsv); ok = true; }catch(err){} }
    AUD.msg = ok ? `Copied ${rows.length} rows. Paste them into a blank Excel or Google Sheet.` : 'This browser blocked copying.'; renderAudit(); return; }
});
function renderReports(){
  if(DL_OK===false && !window.XLSX) loadXLSX().catch(()=>{});
  const el = document.getElementById('misc'), focusId = document.activeElement && document.activeElement.id;
  const ys = repYears();
  if(REP.period.startsWith('fy:') && !ys.includes(+REP.period.slice(3))) REP.period = 'fy:'+ys[0];
  if(REP.pid!=='all' && !repPids().length) REP.pid = 'all';
  const g = repGains(), t = REP.tab==='trades' ? repTrades() : null, pl = REP.tab==='pl' ? repPL(g) : null, cf = REP.tab==='cash' ? repCash() : null, dv = REP.tab==='div' ? repDiv() : null;
  let body = '';
  if(dv){
    const top = dv.byCo[0], yrs = dv.periods.length;
    const gr = REP.divTds==='gross';
    body = `<div class="rep-subhead rep-tdsbar"><span class="msg">Show dividend amounts</span>
        <div class="seg" role="group" aria-label="Dividend amounts">${[['net','After TDS (received)'],['gross','Before TDS (gross)']].map(([k,l])=>`<button type="button" data-rep-divtds="${k}" aria-pressed="${(gr?'gross':'net')===k}">${l}</button>`).join('')}</div></div>
      <div class="cn-tot">${repStat(gr ? 'Total dividends before TDS' : 'Total received after TDS', dv.tot.amount, `${qf.format(dv.tot.n)} payment${dv.tot.n===1?'':'s'} · ${gr ? `${money(dv.tot.net)} after TDS` : `${money(dv.tot.gross)} before TDS`}`)}
      ${repStat('TDS deducted (estimated)', dv.tot.tds, dv.tot.gross ? `${(dv.tot.tds/dv.tot.gross*100).toFixed(1)}% of the gross dividends` : '')}<div><span>Companies that paid</span><b>${qf.format(dv.tot.cos)}</b><small>${repMulti() ? `across ${qf.format(dv.tot.pfs)} portfolio${dv.tot.pfs===1?'':'s'}` : esc(repPfName())}</small></div>${top ? repStat('Biggest payer', top.amount, `${esc(top.name)} · ${top.share.toFixed(1)}% of the total`) : ''}</div>
      ${!dv.rows.length ? repTable('div', [], null) : `
      ${repMulti() ? `<div class="rep-subhead"><h4 class="bd-h">Account-wise summary</h4>
        <div class="seg" role="group" aria-label="Account-wise summary by">${[['acct','By account'],['person','By person']].map(([k,l])=>`<button type="button" data-rep-divacct="${k}" aria-pressed="${(REP.divAcct==='person'?'person':'acct')===k}">${l}</button>`).join('')}</div></div>
      ${REP.divAcct==='person' ? repMini(DIV_PERSON_COLS, dv.byPersonAcct, dv.tot, 'rep-div-acct rep-div-person nosort') : repMini(DIV_ACCT_COLS, dv.byPf, dv.tot, 'rep-div-acct')}
      <p class="msg rep-acctnote">${REP.divAcct==='person' ? 'Each person’s total, with every account on its own line underneath. TDS is counted per person.' : 'One row per account (portfolio). Switch to “By person” to put a person’s accounts together.'}</p>` : ''}
      <div class="rep-subhead"><h4 class="bd-h">${dv.by==='month' ? 'Month by month' : 'Year by year'}</h4>
        <div class="seg" role="group" aria-label="Group dividends by">${[['month','Monthly'],['year','Yearly (FY)']].map(([k,l])=>`<button type="button" data-rep-divby="${k}" aria-pressed="${dv.by===k}">${l}</button>`).join('')}</div></div>
      ${repMini(divCols(DIV_PERIOD_COLS(dv.by)), dv.periods, dv.tot, 'rep-div-p')}
      <h4 class="bd-h">By company</h4>
      ${repMini(divCoCols(), dv.byCo, dv.tot, 'rep-div-co')}
      ${REP.asset==='all' && dv.byAsset.length > 1 ? `<h4 class="bd-h">By asset type</h4>${repMini(divCols(DIV_ASSET_COLS), dv.byAsset, dv.tot)}` : ''}
      <h4 class="bd-h">Every dividend</h4>
      ${repTable('div', dv.rows, {gross:dv.tot.gross, tds:dv.tot.tds, recv:dv.tot.net})}`}
      <p class="msg">Dividends as booked in the trade history: from MProfit (on the payment date), from corporate actions added here (on the ex-date) and any added by hand. Income from mutual funds and AIFs is included under their asset type; pick "Stocks" in Asset type for share dividends only.</p>
      <p class="msg"><b>How TDS is worked out.</b> The imported data has no TDS figures, so it is estimated from the tax rules: no TDS on dividends paid before 1 Apr 2020; after that 10% once one person's dividends from one company in a financial year cross ₹5,000 (₹10,000 from FY 2025-26), with a person's accounts counted together. MProfit amounts are what was credited, so where TDS applies the gross is the amount ÷ 0.9; when the same dividend reached several accounts and some got 90% of the others' rate, those are taken as TDS cases. The "TDS basis" column says which rule was used for each one. It can differ for anyone who filed Form 15G/15H, had no PAN linked (20%) or is a company with a lower rate, so match it with Form 26AS / AIS before filing. AIF and retirement income are shown as booked.</p>`;
  } else
  if(REP.tab==='trades'){
    body = `<div class="cn-tot">${[`<div><span>Transactions</span><b>${qf.format(t.n)}</b></div>`, repStat('Bought / invested', t.bought), repStat('Sold / withdrawn', t.sold), repStat('Dividends & income', t.income), t.ppf ? repStat('PPF / EPF contributions', t.ppf) : ''].join('')}</div>
      ${repTable('trades', t.rows, null)}
      <p class="msg">Newest first. Amounts for buys and sells include brokerage and charges, as recorded in MProfit or the contract note.</p>`;
  } else if(REP.tab==='gains'){
    const terms = TERM_ORDER.filter(k=>g.terms[k]);
    body = `<div class="cn-tot">${terms.map(k=>repStat(k, g.terms[k].net, `Gains ${money(g.terms[k].gain)} · losses ${money(Math.abs(g.terms[k].loss))}`, true)).join('')}${repStat('Total', g.net, `Sold for ${money(g.value)} · cost ${money(g.cost)}`, true)}</div>
      ${repTable('gains', g.rows, {cost:g.cost, value:g.value, gain:g.net})}
      <p class="msg">Worked out first in, first out, on cost including brokerage and charges, as MProfit does. Long term means held more than 12 months (24 for unlisted shares, private equity and debt funds); debt fund units bought from 1 Apr 2023 are taxed at your slab rate. Bonus shares count from their allotment date at zero cost. Grandfathering for shares bought before 1 Feb 2018 and indexation are not applied, and AIF withdrawals are shown against their cost only, so check the figures with your CA before filing.</p>`;
  } else if(REP.tab==='cash'){
    const none = !cf.rows.length;
    body = `<div class="cn-tot">${repStat('Purchases & investments', cf.tot.buy, 'Before expenses · buys, capital calls, PPF / EPF')}${repStat('Purchase expenses', cf.tot.bexp, `Brokerage &amp; charges on buys${cf.tot.buy > 0 ? ` · ${(cf.tot.bexp/cf.tot.buy*100).toFixed(2)}%` : ''}`)}${repStat('Sales & withdrawals', cf.tot.sell, 'Before expenses')}${repStat('Sale expenses', cf.tot.sexp, 'Brokerage &amp; charges on sales')}${repStat('Dividends & income', cf.tot.inc)}${repStat('Net cash flow', cf.tot.net, `Out ${money(cf.tot.out)} · in ${money(cf.tot.inn + cf.tot.inc)}`, true)}</div>
      ${none ? repTable('cash', [], null) : `
      <div class="rep-subhead"><h4 class="bd-h">${cf.by==='month' ? 'Month by month' : 'Year by year'}</h4>
        <div class="seg" role="group" aria-label="Group cash flow by">${[['month','Monthly'],['year','Yearly (FY)']].map(([k,l])=>`<button type="button" data-rep-cashby="${k}" aria-pressed="${cf.by===k}">${l}</button>`).join('')}</div></div>
      ${repMini(CASH_FLOW_COLS(cf.by), cf.periods, cf.tot, 'rep-cash-p')}
      ${repMulti() && cf.byPf.length > 1 ? `<h4 class="bd-h">By portfolio</h4>${repMini(CASH_PF_COLS, cf.byPf, cf.tot)}` : ''}
      ${REP.asset==='all' && cf.byAsset.length > 1 ? `<h4 class="bd-h">By asset type</h4>${repMini(CASH_ASSET_COLS, cf.byAsset, cf.tot)}` : ''}
      <h4 class="bd-h">Every cash entry</h4>
      ${repTable('cash', cf.rows, cf.tot)}`}
      <p class="msg">Net cash flow is money in (sales, withdrawals, dividends and income) minus money out (buys, AIF capital calls, PPF / EPF contributions); a minus means more money was put in than taken out. Purchase expenses (brokerage, STT, GST, stamp duty, exchange and SEBI fees on share buys) are shown apart from the purchase value: they come from the contract note, or for MProfit trades from the gap between the trade rate and the amount paid; sale expenses the same way. Mutual fund, private equity and AIF amounts aren’t split. Bonus, split, demerger, merger, transfers and write-offs move no money, so they are left out. Running net adds up the net cash flow from the start of the period.</p>`;
  } else {
    body = `<div class="cn-tot">${repStat('Realised gain', pl.tot.real, repPeriodShort(), true)}${repStat('Dividends & income', pl.tot.income, repPeriodShort())}${repStat('Unrealised gain', pl.tot.unreal, 'On holdings, as on today', true)}${repStat('Total profit / loss', pl.tot.total, '', true)}</div>
      ${pl.byAsset.length > 1 ? `<div class="tbl-box"><table class="rep-table rep-sum"><thead><tr><th scope="col">Asset type</th><th scope="col">Items</th><th scope="col">Invested now</th><th scope="col">Current value</th><th scope="col">Unrealised gain</th><th scope="col">Realised gain</th><th scope="col">Dividends &amp; income</th><th scope="col">Total</th></tr></thead>
        <tbody>${pl.byAsset.map(x=>`<tr><td>${esc(x.assetL)}</td><td>${x.n}</td>${repCell(x.inv,'money')}${repCell(x.cur,'money')}${repCell(x.unreal,'money',true)}${repCell(x.real,'money',true)}${repCell(x.income,'money')}${repCell(x.total,'money',true)}</tr>`).join('')}</tbody></table></div>` : ''}
      ${repTable('pl', pl.rows, pl.tot)}
      <p class="msg">Realised gain and income are for ${esc(repPeriodText())}. Unrealised gain is on what is still held, valued as on today. Realised gain is the capital gain on sales (see Capital gains).</p>`;
  }
  const opt = (v, l, cur) => `<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(l)}</option>`;
  el.innerHTML = `
    <div><h2>Reports</h2><p class="lead">Check your trade history, capital gains, profit &amp; loss, dividends and cash flow for any portfolio and period, and ${DL_OK===false ? 'copy them into Excel' : 'download them as Excel'}.</p></div>
    <section class="panel">
      <div class="rep-filters">
        <label class="fld" for="rep-pid"><span>Portfolio</span><select id="rep-pid" data-rep="pid">${opt('all','All portfolios',REP.pid)}${repPersons().length ? `<optgroup label="All accounts of a person">${repPersons().map(([k,n])=>opt('person:'+k, `${n} — all accounts`, REP.pid)).join('')}</optgroup>` : ''}<optgroup label="One portfolio">${PORTFOLIOS.map(p=>opt(p.id, p.name, REP.pid)).join('')}</optgroup></select></label>
        <label class="fld" for="rep-period"><span>Period</span><select id="rep-period" data-rep="period">${ys.map(y=>opt('fy:'+y, fyName(y) + (y===ys[0] ? ' (this year)' : ''), REP.period)).join('')}${opt('all','All dates',REP.period)}${opt('custom','Custom dates',REP.period)}</select></label>
        <label class="fld" for="rep-from"><span>From date</span><input type="date" id="rep-from" data-rep="from" value="${esc(repShown()[0])}"></label>
        <label class="fld" for="rep-to"><span>To date</span><input type="date" id="rep-to" data-rep="to" value="${esc(repShown()[1])}"></label>
        <label class="fld" for="rep-asset"><span>Asset type</span><select id="rep-asset" data-rep="asset">${opt('all','All asset types',REP.asset)}${TYPES.filter(x=>x.id!=='fd').map(x=>opt(x.id, x.label, REP.asset)).join('')}${opt('fno','F&O',REP.asset)}</select></label>
        <div class="rep-dl"><div class="rep-quick" role="group" aria-label="Quick dates"><span>Quick dates:</span>${REP_QUICK.map(([k,l])=>`<button type="button" class="btn sm" data-rep-quick="${k}">${l}</button>`).join('')}</div>
          <span class="rep-dlb">${DL_OK===false ? `<button type="button" class="btn primary" data-rep-cp="all">Copy all reports for Excel</button>` : `<button type="button" class="btn primary" data-rep-dl="all" ${repBusy?'disabled':''}>${repBusy==='all' ? 'Preparing…' : 'Download all as Excel'}</button><button type="button" class="btn" data-rep-each ${repBusy?'disabled':''} title="One Excel file for every portfolio, all in one zip">${repBusy==='each' ? `Preparing ${REP_EACH.n ? `${REP_EACH.i} of ${REP_EACH.n}` : '…'}` : 'Download each portfolio separately'}</button>`}</span></div>
      </div>
      ${DL_OK===false ? `<p class="msg rep-copynote">Claude doesn’t allow saving files in this view, so here the reports are copied instead: click <b>Copy</b>, open a blank Excel or Google Sheet, click cell A1 and paste (Ctrl+V). Every table arrives in rows and columns, just like the Excel file.${DL_EDITOR ? ' You can edit this page, so Excel download should work when you open it signed in to Claude (claude.ai or the Claude app) as a member of the owner’s organization.' : ''}
        <button type="button" class="btn sm" data-rep-dl="${REP.tab}" ${repBusy?'disabled':''}>${repBusy ? 'Trying…' : 'Try Excel download'}</button> <small class="rep-why">Code: ${esc(DL_WHY || 'unavailable')}</small></p>` : ''}
      ${repMsg ? `<p class="msg ${repErr?'err':'ok'}" role="status">${esc(repMsg)}</p>` : ''}
      ${REP_FB && DL_OK!==false ? `<div class="rep-fb" role="status"><b>${REP_FB.denied ? 'Downloads are switched off for you on this page' : 'Excel files can’t be downloaded in this view'}</b>
        <span class="msg">Copy the report instead and paste it into a blank Excel or Google Sheet: it arrives as rows and columns.${REP_FB.denied ? '' : ' To download the Excel file itself, open this page signed in to Claude (claude.ai or the Claude app).'}</span>
        <div class="btnrow"><button type="button" class="btn primary" data-rep-copy>Copy ${esc(REP_TITLE[REP.tab].toLowerCase())}</button>
          ${REP_FB.denied ? '<button type="button" class="btn" data-rep-perm>Allow downloads</button>' : ''}
          <button type="button" class="btn sm" data-rep-fb-close>Close</button></div></div>` : ''}
    </section>
    <section class="panel">
      <div class="sec-head"><div class="seg" role="group" aria-label="Report">${[['trades','Trade history'],['gains','Capital gains'],['pl','Profit & loss'],['div','Dividends'],['cash','Cash flow']].map(([k,l])=>`<button type="button" data-rep-tab="${k}" aria-pressed="${REP.tab===k}">${l}</button>`).join('')}</div>
        ${DL_OK===false ? `<button type="button" class="btn sm" data-rep-cp="${REP.tab}">Copy ${REP_TITLE[REP.tab].toLowerCase()} for Excel</button>` : `<button type="button" class="btn sm" data-rep-dl="${REP.tab}" ${repBusy?'disabled':''}>${repBusy===REP.tab ? 'Preparing…' : `Download ${REP_TITLE[REP.tab].toLowerCase()} (Excel)`}</button>`}</div>
      <p class="note rep-scope">${esc(repPfName())} · ${esc(repPeriodText())}${REP.asset==='all' ? '' : ` · ${esc(repAssetName(REP.asset))}`}</p>
      ${body}
    </section>`;
  if(focusId){ const f = document.getElementById(focusId); if(f) f.focus(); }
}
/* ---------- Excel ---------- */
const XL_FMT = {money:'#,##0.00;[Red]-#,##0.00', px:'#,##0.00', int:'0', date:'dd-mmm-yyyy', pct:'0.0%'};
const xlDate = d => { const [y,m,dd] = d.split('-').map(Number); return (Date.UTC(y, m-1, dd) - Date.UTC(1899, 11, 30))/864e5; };
function xlVal(v, kind){
  if(v==null || v==='') return '';
  if(kind==='date') return xlDate(v);
  if(kind==='money') return Math.round(+v*100)/100;
  if(['px','qty','int'].includes(kind)) return Math.round(+v*1e6)/1e6;
  if(kind==='pct') return Math.round(+v*100)/10000;
  return String(v);
}
function xlSheet(X, title, cols, rows, totals, label){
  const aoa = [[title], [`${repPfName()} · ${repPeriodText()}${REP.asset==='all' ? '' : ' · ' + repAssetName(REP.asset)}`], [`Made on ${fmtDate(todayIso())} from the ATC Portfolio Tracker`], [], cols.map(c=>c[0])];
  rows.forEach(r=>aoa.push(cols.map(c=>xlVal(r[c[1]], c[2]))));
  if(totals) aoa.push(cols.map((c,i)=> i===0 ? (label || 'Total') : totals[c[1]]!=null ? xlVal(totals[c[1]], c[2]) : ''));
  const ws = X.utils.aoa_to_sheet(aoa);
  ws['!cols'] = cols.map(c=>({wch:c[3]}));
  if(rows.length) ws['!autofilter'] = {ref: X.utils.encode_range({s:{r:4, c:0}, e:{r:4+rows.length, c:cols.length-1}})};
  for(let R = 5; R < aoa.length; R++) cols.forEach((c, C)=>{
    const cell = ws[X.utils.encode_cell({r:R, c:C})]; if(!cell || cell.t!=='n') return;
    cell.z = c[2]==='qty' ? (Number.isInteger(cell.v) ? '#,##0' : '#,##0.000') : XL_FMT[c[2]] || 'General'; });
  return ws;
}
function xlSummary(X, g, pl, cf){
  const terms = TERM_ORDER.filter(k=>g.terms[k]);
  const aoa = [['Summary'], [`${repPfName()} · ${repPeriodText()}${REP.asset==='all' ? '' : ' · ' + repAssetName(REP.asset)}`], [`Made on ${fmtDate(todayIso())} from the ATC Portfolio Tracker`], [],
    ['Capital gains', 'Gains', 'Losses', 'Net', 'Lots sold'], ...terms.map(k=>[k, g.terms[k].gain, g.terms[k].loss, g.terms[k].net, g.terms[k].n]), ['Total', terms.reduce((s,k)=>s+g.terms[k].gain,0), terms.reduce((s,k)=>s+g.terms[k].loss,0), g.net, g.rows.length], [],
    ['Profit & loss', 'Invested now', 'Current value', 'Unrealised gain (today)', 'Realised gain', 'Dividends & income', 'Total profit / loss'],
    ...pl.byAsset.map(x=>[x.assetL, x.inv, x.cur, x.unreal, x.real, x.income, x.total]), ['Total', pl.tot.inv, pl.tot.cur, pl.tot.unreal, pl.tot.real, pl.tot.income, pl.tot.total],
    ...(cf ? [[], ['Cash flow', 'Purchases & investments', 'Purchase expenses', 'Sales & withdrawals', 'Sale expenses', 'Dividends & income', 'Net cash flow'], ...cf.byAsset.map(x=>[x.assetL, x.buy, x.bexp, x.sell, x.sexp, x.inc, x.net]), ['Total', cf.tot.buy, cf.tot.bexp, cf.tot.sell, cf.tot.sexp, cf.tot.inc, cf.tot.net]] : [])]
    .map(r=>r.map(v=>typeof v==='number' ? Math.round(v*100)/100 : v));
  const ws = X.utils.aoa_to_sheet(aoa);
  ws['!cols'] = [{wch:24}, ...Array(6).fill({wch:20})];
  Object.keys(ws).forEach(k=>{ if(k[0]==='!') return; const c = ws[k]; if(c.t!=='n') return; const a = X.utils.decode_cell(k);
    c.z = a.c===4 && a.r <= 5 + terms.length ? '0' : XL_FMT.money; });   // the "Lots sold" column is a count
  return ws;
}
/* Can this viewer save files? Claude offers file saving only in some views (for example not to everyone who
   opens a shared link). Where it can't, the report buttons copy the whole report for pasting into Excel instead. */
let DL_OK = null, DL_WHY = '', DL_EDITOR = false;
(async()=>{ let d = null; try{ d = await window.claude.use('downloads'); }catch(e){ d = null; }
  try{ const u = await window.claude.use('user'); DL_EDITOR = !!(u && await u.canEdit()); }catch(e){}
  if(!d){ DL_WHY = 'no_downloads_in_view'; try{ const pm = await window.claude.use('permissions'); if(pm) DL_WHY += ' · ' + await pm.state('downloads'); }catch(e){} }
  DL_OK = !!d; if(!DL_OK && view==='reports'){ loadXLSX().catch(()=>{}); renderReports(); } })();
/* Copy a whole report (every sheet of its workbook, one after another) as tab-separated text */
async function repCopyBook(which){
  let X = window.XLSX;
  if(!X){ try{ X = await loadXLSX(); }catch(err){ repErr = true; repMsg = err.message; renderReports(); return; } }
  const {wb} = repBook(X, which);
  const parts = wb.SheetNames.map(n=>{ const ws = wb.Sheets[n];
    // dates and percentages as Excel reads them when pasted; amounts as plain numbers (no commas)
    Object.keys(ws).forEach(k=>{ const c = ws[k]; if(k[0]==='!' || c.t!=='n') return;
      try{ c.w = c.z===XL_FMT.date || c.z===XL_FMT.pct ? X.SSF.format(c.z, c.v) : String(c.v); }catch(e){ c.w = String(c.v); } });
    return X.utils.sheet_to_csv(ws, {FS:'\t', RS:'\n'}).replace(/\t+$/gm, ''); });
  const tsv = parts.join('\n\n'), rows = tsv.split('\n').length;
  let ok = false;
  try{ const ta = document.createElement('textarea'); ta.value = tsv; ta.setAttribute('readonly',''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); }catch(e){ ok = false; }
  if(!ok){ try{ await navigator.clipboard.writeText(tsv); ok = true; }catch(e){ ok = false; } }
  repErr = !ok;
  repMsg = ok ? `Copied ${which==='all' ? 'all reports' : REP_TITLE[which].toLowerCase()} (${wb.SheetNames.length} table${wb.SheetNames.length===1?'':'s'}, ${qf.format(rows)} rows). Now open a blank Excel or Google Sheet, click cell A1 and paste (Ctrl+V).`
    : 'This browser blocked copying. Click the Copy button once more.';
  renderReports();
}
/* The workbook for one report (or all of them), used both for the Excel download and for copying */
function repBook(X, which){
  const wb = X.utils.book_new(), g = repGains();
  const add = (name, ws) => X.utils.book_append_sheet(wb, ws, name);
  if(which==='all' || which==='trades'){ const t = repTrades(); add('Trade history', xlSheet(X, 'Trade history', REP_COLS.trades, t.rows, null)); }
  if(which==='all' || which==='gains') add('Capital gains', xlSheet(X, 'Capital gains', REP_COLS.gains, g.rows, {cost:g.cost, value:g.value, gain:g.net}));
  const cf = which==='all' || which==='cash' ? repCash() : null;
  if(which==='all' || which==='pl'){ const pl = repPL(g); if(which==='all') wb.SheetNames.unshift('Summary'), wb.Sheets['Summary'] = xlSummary(X, g, pl, cf); add('Profit & loss', xlSheet(X, 'Profit & loss statement', REP_COLS.pl, pl.rows, pl.tot)); }
  if(which==='all' || which==='div'){ const dv = repDiv();
    if(which==='div') add(dv.by==='month' ? 'Dividends by month' : 'Dividends by year', xlSheet(X, `Dividends · ${dv.by==='month' ? 'month by month' : 'year by year'}`, divCols(DIV_PERIOD_COLS(dv.by)), dv.periods, dv.tot));
    if(repMulti()){ add(which==='div' ? 'Account-wise summary' : 'Dividends by account', xlSheet(X, 'Dividends · account-wise summary', DIV_ACCT_COLS, dv.byPf, dv.tot));
      if(which==='div') add('Person-wise summary', xlSheet(X, 'Dividends · person-wise summary (accounts together)', DIV_PERSON_COLS, dv.byPersonAcct, dv.tot)); }
    add('Dividends by company', xlSheet(X, 'Dividends by company', divCoCols(), dv.byCo, dv.tot));
    if(which==='div'){ add('Every dividend', xlSheet(X, 'Every dividend', REP_COLS.div, dv.rows, {gross:dv.tot.gross, tds:dv.tot.tds, recv:dv.tot.net})); }
    else add('Dividends', xlSheet(X, 'Every dividend', REP_COLS.div, dv.rows, {gross:dv.tot.gross, tds:dv.tot.tds, recv:dv.tot.net}));
  }
  if(cf){
    add('Cash flow', xlSheet(X, `Cash flow · ${cf.by==='month' ? 'month by month' : 'year by year'}`, CASH_FLOW_COLS(cf.by), cf.periods, cf.tot));
    add('Cash flow by portfolio', xlSheet(X, 'Cash flow by portfolio', CASH_PF_COLS, cf.byPf, cf.tot));
    if(which==='cash'){ add('Cash flow by asset type', xlSheet(X, 'Cash flow by asset type', CASH_ASSET_COLS, cf.byAsset, cf.tot)); add('Cash entries', xlSheet(X, 'Every cash entry', REP_COLS.cash, cf.rows, cf.tot)); }
  }
  const fname = `ATC ${which==='all' ? 'Reports' : REP_TITLE[which]} - ${repPfName()} - ${repPeriodShort()}.xlsx`.replace(/[\\/:*?"<>|]/g, '-');
  return {wb, fname};
}
/* Every portfolio's full report (all tabs) as its own Excel file, together in one zip: one download prompt.
   Uses the period and asset type picked above. */
let jszipP = null;
function loadJSZip(){
  if(window.JSZip) return Promise.resolve(window.JSZip);
  return jszipP ||= new Promise((res, rej)=>{ const s = document.createElement('script');
    s.src = '/vendor/jszip.min.js';   // served by this site (no outside CDN)
    s.onload = ()=> window.JSZip ? res(window.JSZip) : (jszipP = null, rej(new Error('The zip maker could not load. Try again.')));
    s.onerror = ()=>{ jszipP = null; rej(new Error('The zip maker could not load. Check your internet connection and try again.')); };
    document.head.appendChild(s); });
}
const REP_EACH = {i:0, n:0};
const repEachPids = () => PORTFOLIOS.filter(p=>rawPositions(p).length || [...TRADES.keys()].some(k=>k.startsWith(p.id+'|'))).map(p=>p.id);
async function repDownloadEach(){
  if(repBusy) return;
  const keep = REP.pid;
  repBusy = 'each'; repMsg = ''; repErr = false; REP_EACH.i = 0; REP_EACH.n = 0; renderReports();
  try{
    const [X, JSZip] = await Promise.all([loadXLSX(), loadJSZip()]);
    const pids = repEachPids(), zip = new JSZip(), used = new Set();
    if(!pids.length) throw new Error('No portfolio has anything to report yet.');
    REP_EACH.n = pids.length;
    for(const pid of pids){
      REP.pid = pid; const {wb, fname} = repBook(X, 'all');
      const base = fname.replace(/\s*·\s*/g, ' - '); let n = base, k = 2; while(used.has(n)) n = base.replace(/\.xlsx$/, ` (${k++}).xlsx`); used.add(n);
      zip.file(n, X.write(wb, {bookType:'xlsx', type:'array'}));
      REP.pid = keep; REP_EACH.i++; renderReports(); await new Promise(r=>setTimeout(r, 0));
    }
    const blob = await zip.generateAsync({type:'blob', mimeType:'application/zip', compression:'DEFLATE'});
    const zname = `ATC Reports - each portfolio - ${repPeriodShort()}.zip`.replace(/[\\/:*?"<>|]/g, '-');
    let dl = null; try{ dl = await window.claude.use('downloads'); }catch(e){ dl = null; }
    if(!dl){ repErr = true; repMsg = 'Files can’t be downloaded in this view. Open this page signed in to Claude (claude.ai or the Claude app) and try again.'; }
    else {
      try{ const r = await dl.save({filename:zname, data:blob}); DL_OK = true; repMsg = `${r && r.status==='delivered' ? 'Sent' : 'Downloaded'} ${zname}: ${pids.length} Excel files, one for each portfolio.`; }
      catch(err){ const c = err && err.code;
        if(c==='declined') repMsg = 'Download cancelled.';
        else if(c==='rate_limited'){ repErr = true; repMsg = 'A download is already waiting for your OK. Try again in a moment.'; }
        else if(c==='not_granted'){ repErr = true; repMsg = 'Downloads are switched off for you on this page. Turn them on in the page’s Permissions menu, then try again.'; }
        else { repErr = true; repMsg = 'The download didn’t go through. Try again.'; } }
    }
  }catch(err){ repErr = true; repMsg = (err && err.message) || 'The files could not be made. Try again.'; }
  REP.pid = keep; repBusy = ''; REP_EACH.n = 0; if(view==='reports') renderReports();
}
async function repDownload(which){
  if(repBusy) return;
  repBusy = which; repMsg = ''; repErr = false; renderReports();
  try{
    const X = await loadXLSX(), {wb, fname} = repBook(X, which);
    const buf = X.write(wb, {bookType:'xlsx', type:'array'});
    const blob = new Blob([buf], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    /* The Claude download prompt works for people signed in to Claude. Anyone it isn't offered to (someone the
       page was shared with by link, or a page opened on its own) gets a direct save link and a copy option instead. */
    let dl = null; try{ dl = await window.claude.use('downloads'); }catch(e){ dl = null; }
    let fallback = !dl, denied = false;
    if(dl){
      try{ const r = await dl.save({filename:fname, data:blob}); DL_OK = true; repFbClear(); repMsg = r && r.status==='delivered' ? `Sent ${fname}.` : `Downloaded ${fname}.`; }
      catch(err){ const c = err && err.code;
        if(c==='declined') repMsg = 'Download cancelled.';
        else if(c==='rate_limited'){ repErr = true; repMsg = 'A download is already waiting for your OK. Try again in a moment.'; }
        else { fallback = true; denied = c==='not_granted'; DL_WHY = c || 'unknown'; if(!denied) DL_OK = false; } }
    }
    if(fallback){ repFbClear(); REP_FB = {name:fname, url:URL.createObjectURL(blob), which, denied}; repMsg = ''; if(!denied && !dl){ DL_OK = false; DL_WHY = 'no_downloads_in_view'; } }
  }catch(err){ repErr = true; repMsg = (err && err.message) || 'The Excel file could not be made. Try again.'; }
  repBusy = ''; if(view==='reports') renderReports();
}
document.addEventListener('change', e=>{ const k = e.target.dataset && e.target.dataset.rep; if(!k) return;
  REP[k] = e.target.value; REP.all = false; repMsg = ''; repFbClear();
  if(k==='from' || k==='to'){   // typing a date switches to a custom range, keeping the other end of the range on screen
    const v = e.target.value, [f, t] = repShown();
    REP.period = 'custom'; REP.from = k==='from' ? v : f; REP.to = k==='to' ? v : t;
    if(REP.from && REP.to && REP.from > REP.to){ const x = REP.from; REP.from = REP.to; REP.to = x; }
  }
  if(k==='period' && REP.period==='custom' && !REP.from && !REP.to){ const y = fyStart(todayIso()); REP.from = `${y}-04-01`; REP.to = todayIso(); }
  repSave(); renderReports(); });
document.addEventListener('click', e=>{
  const tb = e.target.closest('[data-rep-tab]'); if(tb){ REP.tab = tb.dataset.repTab; REP.all = false; repMsg = ''; repSave(); renderReports(); return; }
  const da2 = e.target.closest('[data-rep-divacct]'); if(da2){ REP.divAcct = da2.dataset.repDivacct; repSave(); renderReports(); return; }
  const dt2 = e.target.closest('[data-rep-divtds]'); if(dt2){ REP.divTds = dt2.dataset.repDivtds; repSave(); renderReports(); return; }
  const db2 = e.target.closest('[data-rep-divby]'); if(db2){ REP.divBy = db2.dataset.repDivby; repSave(); renderReports(); return; }
  const cb = e.target.closest('[data-rep-cashby]'); if(cb){ REP.cashBy = cb.dataset.repCashby; repSave(); renderReports(); return; }
  if(e.target.closest('[data-rep-copy]')){ repCopyBook(REP_FB && REP_FB.which || REP.tab); return; }
  const cpb = e.target.closest('[data-rep-cp]'); if(cpb){ repCopyBook(cpb.dataset.repCp); return; }
  if(e.target.closest('[data-rep-fb-close]')){ repFbClear(); renderReports(); return; }
  if(e.target.closest('[data-rep-perm]')){ (async()=>{ let pm = null; try{ pm = await window.claude.use('permissions'); }catch(err){}
    try{ if(!pm) throw 0; await pm.manage(); repFbClear(); repErr = false; repMsg = 'If you allowed downloads, press Download again.'; }
    catch(err){ repErr = true; repMsg = 'Open this page’s Permissions menu (top of the page) and switch Downloads on, then press Download again.'; }
    renderReports(); })(); return; }
  const qk = e.target.closest('[data-rep-quick]'); if(qk){ const [f, t] = repQuick(qk.dataset.repQuick); REP.period = 'custom'; REP.from = f; REP.to = t; REP.all = false; repMsg = ''; repSave(); renderReports(); return; }
  if(e.target.closest('[data-rep-all]')){ REP.all = !REP.all; renderReports(); return; }
  const d = e.target.closest('[data-rep-dl]'); if(d){ repDownload(d.dataset.repDl); return; }
  if(e.target.closest('[data-rep-each]')){ repDownloadEach(); return; }
});
/* ================================================================
   CUSTOMER SUPPORT: a form anyone can fill. Pressing Submit opens the
   visitor's email app with the request addressed to the support inbox, and
   (for people allowed to write here) also keeps a copy in the page's
   "support" collection, which editors see on the Tools page.
   ================================================================ */
const SUPPORT_EMAIL = 'dme@abhaytrading.in';
const SUP_TOPICS = ['Data looks wrong', 'Reports or Excel download', 'Prices or Kite', 'Access or sharing', 'Something else'];
let SUP = {name:'', email:'', phone:'', topic:SUP_TOPICS[0], pid:'', message:'', err:'', done:null, copied:false, busy:false, needMail:null, saved:false};
let SUP_LIST = [], supSub = false, supDel = null;
function supText(f){
  const pf = f.pid ? (P(f.pid)||{}).name || '' : '';
  const page = (document.querySelector('.tn-mi[aria-current="page"] b') || document.querySelector('.tn-item[aria-current="page"]')||{}).textContent || (P(view)||{}).name || 'Overview';
  return [`Name: ${f.name}`, `Email: ${f.email || '—'}`, `Phone: ${f.phone || '—'}`, `Topic: ${f.topic}`, pf ? `Portfolio: ${pf}` : '', `Page: ${page.trim()}`,
    `Sent: ${new Date().toLocaleString('en-IN', {dateStyle:'medium', timeStyle:'short'})}`].filter(Boolean).join('\n') + '\n\n' + f.message;
}
function supMailto(f){
  const subject = `Support request: ${f.topic} · ${f.name}`;
  let body = supText(f); if(body.length > 1600) body = body.slice(0, 1600) + '…';
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function supValid(f){
  if(!f.name.trim()) return 'Please enter your name.';
  if(!f.email.trim() && !f.phone.trim()) return 'Please give an email or a phone number so we can reach you.';
  if(f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) return 'That email address doesn’t look right.';
  if(f.phone && !/^[6-9]\d{9}$/.test(f.phone)) return f.phone.length!==10 ? `Mobile number must be exactly 10 digits (you entered ${f.phone.length}).` : 'Enter a valid 10-digit mobile number (it starts with 6, 7, 8 or 9).';
  if(f.message.trim().length < 5) return 'Please tell us what you need help with.';
  return '';
}
function renderSupport(){
  const dl = document.getElementById('sup-dlg'); if(!dl) return;
  const f = SUP, isEd = canSave===true, nNew = SUP_LIST.filter(x=>x.status!=='done').length;
  const inbox = isEd ? `<button type="button" class="linkbtn" data-sup-inbox>${nNew ? `${nNew} new request${nNew===1?'':'s'} · ` : ''}See support requests →</button>` : '';
  if(f.done){
    dl.innerHTML = `<div class="sup-in sup-ok" role="status">
      <div class="sup-tick" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      ${f.saved ? `<h3>Your request has been submitted</h3>
      <p>We will connect with you within the next 24 working hours.</p>` : `<h3>Thank you</h3>
      <p>Once your email reaches us at <b>${SUPPORT_EMAIL}</b>, we will connect with you within the next 24 working hours.</p>`}
      <div class="btnrow"><button type="button" class="btn primary" data-sup-close>Done</button></div>
      ${inbox}
    </div>`;
    return;
  }
  if(f.needMail){   // the request couldn't be kept on this page for this visitor, so it goes by their email app
    dl.innerHTML = `<div class="sup-in sup-ok" role="status">
      <h3>One last step: email your request</h3>
      <p>Your request can’t be saved on this page from your account, so please email it to us. Copy the details and send them to:</p>
      <p class="sup-addr"><span class="sym">${SUPPORT_EMAIL}</span></p>
      <div class="btnrow"><button type="button" class="btn primary" data-sup-copy>${f.copied ? 'Details copied ✓' : 'Copy details'}</button><a class="btn" href="${esc(supMailto(f.needMail))}" target="_blank" rel="noopener">Open my email app</a><button type="button" class="btn" data-sup-sent>I’ve sent it</button></div>
      <p class="msg">“Open my email app” fills in the email for you where your device allows it; if nothing opens, paste the copied details into a new email.</p>
      <button type="button" class="linkbtn" data-sup-back>← Back to the form</button>
    </div>`;
    return;
  }
  const opt = (v, l, cur) => `<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(l)}</option>`;
  dl.innerHTML = `<form class="sup-in" id="sup-form" novalidate>
    <div class="sup-head"><div><h3 id="sup-title">Customer support</h3><p class="msg">Tell us what you need. We reply within 24 working hours.</p></div>
      <button type="button" class="x" data-sup-close aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
    <div class="sup-grid">
      <label class="fld" for="sup-name"><span>Your name *</span><input id="sup-name" data-sup="name" autocomplete="name" value="${esc(f.name)}" required></label>
      <label class="fld" for="sup-email"><span>Email</span><input id="sup-email" data-sup="email" type="email" autocomplete="email" inputmode="email" value="${esc(f.email)}"></label>
      <label class="fld" for="sup-phone"><span>Mobile number</span><input id="sup-phone" data-sup="phone" type="tel" autocomplete="tel-national" inputmode="numeric" pattern="[0-9]{10}" placeholder="10-digit mobile" aria-describedby="sup-phone-hint" value="${esc(f.phone)}"><small class="sup-hint" id="sup-phone-hint">${esc(supPhoneHint(f.phone))}</small></label>
      <label class="fld" for="sup-topic"><span>Topic</span><select id="sup-topic" data-sup="topic">${SUP_TOPICS.map(t=>opt(t, t, f.topic)).join('')}</select></label>
      <label class="fld sup-wide" for="sup-pid"><span>Portfolio (optional)</span><select id="sup-pid" data-sup="pid">${opt('', 'Not about one portfolio', f.pid)}${PORTFOLIOS.map(p=>opt(p.id, p.name, f.pid)).join('')}</select></label>
      <label class="fld sup-wide" for="sup-msg"><span>How can we help? *</span><textarea id="sup-msg" data-sup="message" rows="5" placeholder="Describe the problem or question. Mention the stock, report or date if it helps.">${esc(f.message)}</textarea></label>
    </div>
    <p class="msg err" id="sup-err" role="alert">${esc(f.err)}</p>
    <div class="btnrow sup-actions"><button type="button" class="btn" data-sup-close>Cancel</button><button type="submit" class="btn primary" id="sup-send" ${f.busy ? 'disabled' : ''}>${f.busy ? 'Submitting…' : 'Submit request'}</button></div>
    ${inbox ? `<p class="msg sup-foot">${inbox}</p>` : ''}
  </form>`;
}
/* Side panels (Support, Corporate actions, Ask AI): one at a time, docked on the right, not modal.
   While one is open the page is padded so nothing sits under it, and on laptop screens the sidebar folds to icons. */
const PANEL = {autoSide:false};
const PANEL_IDS = ['sup-dlg','caup-dlg','ai-dlg','ch-dlg'];
function panelIsOpen(){ return PANEL_IDS.some(id=>document.getElementById(id)?.open); }
function closePanels(){   // Back while a side panel is open
  for(const id of PANEL_IDS){ if(!document.getElementById(id)?.open) continue;
    ({'sup-dlg':closeSupport, 'caup-dlg':closeCaUp, 'ai-dlg':closeAI, 'ch-dlg':closeChart})[id](); }
}
function panelShow(dl){
  try{ dl.show(); }catch(e){ dl.setAttribute('open',''); }
  window.ATCNav && ATCNav.open(closePanels);
  for(const id of PANEL_IDS){ const o = document.getElementById(id); if(o && o!==dl && o.open){ try{ o.close(); }catch(e){ o.removeAttribute('open'); } } }
  document.documentElement.classList.add('panel-open');
  if(window.innerWidth >= 1100 && window.innerWidth < 1800 && !collapsed){ collapsed = true; PANEL.autoSide = true; applySide(); }
  panelRelayout();
}
function panelHide(dl, focusId){
  try{ dl.close(); }catch(e){ dl.removeAttribute('open'); }
  if(!panelIsOpen()){
    window.ATCNav && ATCNav.close(closePanels);
    document.documentElement.classList.remove('panel-open');
    if(PANEL.autoSide){ PANEL.autoSide = false; collapsed = false; applySide(); }
    panelRelayout();
  }
  if(focusId){ let f = document.getElementById(focusId); if(f && !f.offsetParent) f = document.getElementById(PF_FROM) || document.getElementById('pf-btn'); f?.focus(); }
}
function panelRelayout(){ requestAnimationFrame(()=>{ try{ floatDirty = true; stickHead(); checkMini(); }catch(e){} }); }
document.addEventListener('keydown', e=>{
  if(e.key!=='Escape' || !e.target.closest) return;
  const dl = e.target.closest('.side-panel'); if(!dl || !dl.open) return;
  e.preventDefault();
  if(dl.id==='ai-dlg') closeAI(); else if(dl.id==='caup-dlg') closeCaUp(); else if(dl.id==='ch-dlg') closeChart(); else closeSupport();
});
function openSupport(){
  const dl = document.getElementById('sup-dlg'); if(!dl) return;
  if(dl.open){ closeSupport(); return; }
  if(SUP.done) SUP = {...SUP, message:'', err:'', done:null, copied:false, saved:false};
  SUP.needMail = null; SUP.busy = false;
  renderSupport();
  panelShow(dl);
  setTimeout(()=>document.getElementById(SUP.name ? 'sup-msg' : 'sup-name')?.focus(), 30);
}
function closeSupport(){ const dl = document.getElementById('sup-dlg'); if(!dl || !dl.open) return; panelHide(dl, 'sup-btn'); }
/* Submit: keep the request on the page (the owner is emailed about it). If this visitor can't save here,
   they send it from their own email app instead. */
async function submitSupport(){
  if(SUP.busy) return;
  const err = supValid(SUP);
  if(err){ SUP.err = err; const el = document.getElementById('sup-err'); if(el) el.textContent = err; (document.getElementById(/Mobile/.test(err) ? 'sup-phone' : /email/i.test(err) ? 'sup-email' : /name/.test(err) ? 'sup-name' : 'sup-msg'))?.focus(); return; }
  const f = {name:SUP.name.trim(), email:SUP.email.trim(), phone:SUP.phone, topic:SUP.topic, pid:SUP.pid, message:SUP.message.trim()};
  SUP.busy = true; SUP.err = ''; renderSupport();
  const ok = await supSave(f);
  SUP.busy = false; SUP.copied = false;
  if(ok){ SUP.done = f; SUP.saved = true; } else SUP.needMail = f;
  renderSupport(); document.querySelector('#sup-dlg .btn.primary')?.focus();
}
/* +91 98765-43210, 098765 43210 and 9876543210 all become 9876543210 */
function normPhone(v){ const t = String(v||'').trim(); let d = t.replace(/\D/g, '');
  if(d.length > 10 && (/^\+\s*91/.test(t) || d.startsWith('91'))) d = d.slice(2); if(d.length > 10 && d.startsWith('0')) d = d.slice(1); return d; }
function supPhoneHint(v){ return !v ? 'Optional if you give an email' : v.length !== 10 ? `${v.length} of 10 digits` : /^[6-9]/.test(v) ? '' : 'A mobile number starts with 6, 7, 8 or 9'; }
/* Each person's requests are kept in their own document, support/<their id>: only they and the page's editors can read it */
async function supSave(f){
  if(!DB) return false;
  try{
    const u = await window.claude.use('user'), uid = u && await u.id(); if(!uid) return false;
    const ref = DB.collection('support').doc(uid), snap = await ref.get();
    const items = snap && snap.exists ? (thaw(snap.data()).items || []) : [];
    items.push({id:Date.now().toString(36) + Math.random().toString(36).slice(2,6), ...f, portfolio:f.pid ? (P(f.pid)||{}).name || '' : '', at:Date.now(), status:'new'});
    await ref.set({items:items.slice(-50), updatedAt:Date.now()});
    return true;
  }catch(e){ return false; }
}
async function supCopy(){
  const f = SUP.done || SUP.needMail; if(!f) return;
  const t = `To: ${SUPPORT_EMAIL}\nSubject: Support request: ${f.topic} · ${f.name}\n\n${supText(f)}`;
  let ok = false;
  try{ const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0'; document.getElementById('sup-dlg').appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); }catch(e){}
  if(!ok){ try{ await navigator.clipboard.writeText(t); ok = true; }catch(e){} }
  SUP.copied = ok; renderSupport();
}
/* Editors: requests saved on the page, on the Tools page */
function subscribeSupport(){
  if(supSub || !DB || canSave!==true) return; supSub = true;
  DB.collection('support').onSnapshot(snap=>{
    SUP_LIST = snap.docs.filter(d=>d.exists).flatMap(d=>(thaw(d.data()).items || []).map(x=>({...x, doc:d.id}))).sort((a,b)=>(b.at||0)-(a.at||0));
    syncSupBtn();
    const typing = document.activeElement && document.activeElement.closest && document.activeElement.closest('input, select, textarea');
    if(view==='tools' && !typing) renderTools();
  }, ()=>{});
}
function supEdit(docId, fn){
  if(!DB) return;
  const ref = DB.collection('support').doc(docId);
  ref.get().then(snap=>{ const items = fn(snap && snap.exists ? (thaw(snap.data()).items || []) : []);
    return items.length ? ref.set({items, updatedAt:Date.now()}) : ref.delete(); }).catch(()=>{ renderTools(); });
}
function syncSupBtn(){
  const b = document.getElementById('sup-badge'), n = canSave===true ? SUP_LIST.filter(x=>x.status!=='done').length : 0;
  if(b){ b.textContent = n; b.hidden = !n; }
}
/* Full backup: every saved record + contract-note PDFs as one JSON file, for the standalone (Vite + React) copy of this tracker */
let BK = {busy:false, msg:''};
function bkSection(){
  if(canSave!==true || !DB) return '';
  return `<section class="panel" id="bk-sec">
      <div class="panel-head"><div><h3>Full backup</h3>
        <p class="hint">Download all saved data (portfolios, MProfit transactions, trades, contract notes with their PDFs, corporate actions, prices and settings) as one .json file. Import it in the React version of this tracker (Data button → Import backup). Contract-note PDF passwords are not included.</p></div>
        <div class="btnrow"><button type="button" class="btn primary" id="bk-btn" ${BK.busy?'disabled':''}>${BK.busy?'Preparing…':'Download full backup'}</button></div>
      </div>
      <p class="msg" id="bk-msg" role="status">${esc(BK.msg)}</p>
    </section>`;
}
function bkSet(m){ BK.msg = m; const el = document.getElementById('bk-msg'); if(el) el.textContent = m; }
function bkReadColl(c){
  return new Promise(res=>{
    let off = null, done = false, cached = null;
    const finish = snap=>{ if(done) return; done = true; clearTimeout(t); const out = {};
      (snap ? snap.docs : []).forEach(d=>{ if(d.exists) out[d.id] = thaw(d.data()); });
      setTimeout(()=>{ try{ off && off(); }catch(e){} }, 0); res(out); };
    const t = setTimeout(()=>finish(cached), 20000);
    try{ off = DB.collection(c).onSnapshot(s=>{ if(s.metadata && s.metadata.fromCache){ cached = s; return; } finish(s); }, ()=>finish(cached)); }
    catch(e){ finish(null); }
  });
}
async function bkBlobB64(blob){
  const buf = new Uint8Array(await blob.arrayBuffer()); let s = '';
  for(let i=0;i<buf.length;i+=0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i+0x8000));
  return btoa(s);
}
async function runBackup(){
  if(BK.busy) return; BK.busy = true;
  const btn = document.getElementById('bk-btn'); if(btn){ btn.disabled = true; btn.textContent = 'Preparing…'; }
  try{
    const COLLS = ['portfolios','mptx','trades','contracts','corpactions','corpsuggest','meta','audits','live','valuations','support','pxclose','chartcache','slblend'];
    const docs = {};
    for(const c of COLLS){ bkSet(`Reading ${c}…`); const m = await bkReadColl(c); for(const id in m) docs[c+'/'+id] = m[id]; }
    const ids = [...new Set(Object.entries(docs).filter(([p])=>p.startsWith('contracts/')).map(([,v])=>v && v.pdf && v.pdf.id).filter(Boolean))];
    const blobs = {}; let miss = 0, i = 0;
    for(const id of ids){ bkSet(`Reading contract-note PDFs… ${++i}/${ids.length}`);
      try{ const r = await fetch('/_blob/' + id); if(!r.ok) throw 0; const b = await r.blob(); blobs[id] = {type:b.type || 'application/pdf', b64: await bkBlobB64(b)}; }catch(e){ miss++; } }
    const out = {format:'atc-portfolio-backup', version:1, exportedAt:new Date().toISOString(), source:'claude-artifact', docs, blobs};
    const blob = new Blob([JSON.stringify(out)], {type:'application/json'});
    const fname = `atc-portfolio-backup-${new Date().toISOString().slice(0,10)}.json`;
    let dl = null; try{ dl = await window.claude.use('downloads'); }catch(e){ dl = null; }
    if(!dl) throw new Error('Downloads aren’t available in this view.');
    bkSet('Saving…');
    await dl.save({filename:fname, data:blob});
    bkSet(`Saved ${fname}: ${Object.keys(docs).length} records, ${Object.keys(blobs).length} PDFs${miss ? `, ${miss} PDF(s) could not be read` : ''} (${(blob.size/1048576).toFixed(1)} MB).`);
  }catch(e){ bkSet((e && e.message) ? 'Backup failed: ' + e.message : 'The backup was not saved.'); }
  BK.busy = false;
  const b2 = document.getElementById('bk-btn'); if(b2){ b2.disabled = false; b2.textContent = 'Download full backup'; }
}
document.addEventListener('click', e=>{ if(e.target.closest && e.target.closest('#bk-btn')) runBackup(); });
function supSection(){
  if(canSave!==true) return '';
  const nNew = SUP_LIST.filter(x=>x.status!=='done').length;
  return `<section class="panel" id="sup-sec">
    <div class="sec-head"><div><h3>Support requests</h3><div class="note">Requests sent from the Support button. An email about each new one goes to ${SUPPORT_EMAIL} within the hour. People who can only view the page send theirs from their own email app instead, so those arrive straight in your inbox and aren’t listed here. Only editors see this list.</div></div>
      <span class="ocnt">${nNew} new · ${SUP_LIST.length} in all</span></div>
    ${SUP_LIST.length ? `<div class="tbl-box"><table class="rep-table sup-table"><thead><tr><th scope="col">Received</th><th scope="col" class="tl">Name</th><th scope="col" class="tl">Contact</th><th scope="col" class="tl">Topic</th><th scope="col" class="tl">Message</th><th scope="col">Status</th><th scope="col"><span class="vh">Action</span></th></tr></thead><tbody>
      ${SUP_LIST.map(r=>`<tr class="${r.status==='done'?'sup-done':''}"><td>${r.at ? esc(new Date(r.at).toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})) : '—'}</td>
        <td class="tl">${esc(r.name||'')}</td><td class="tl">${r.email ? `<a href="mailto:${esc(r.email)}" target="_blank" rel="noopener">${esc(r.email)}</a>` : ''}${r.email && r.phone ? '<br>' : ''}${r.phone ? `<a href="tel:${esc(r.phone.replace(/[^\d+]/g,''))}">${esc(r.phone)}</a>` : ''}</td>
        <td class="tl">${esc(r.topic||'')}${r.portfolio ? `<br><small class="flat">${esc(r.portfolio)}</small>` : ''}</td><td class="tl sup-msg">${esc(r.message||'')}</td>
        <td><span class="stag ${r.status==='done'?'':'upd'}">${r.status==='done' ? 'Done' : 'New'}</span></td>
        <td>${supDel===r.id ? `<span class="tr-ask">Delete?</span> <button type="button" class="btn danger sm" data-sup-del-yes="${esc(r.id)}">Delete</button> <button type="button" class="btn sm" data-sup-del-no>Keep</button>`
          : `<button type="button" class="btn sm" data-sup-status="${esc(r.id)}">${r.status==='done' ? 'Reopen' : 'Mark done'}</button> <button type="button" class="btn sm del" data-sup-del="${esc(r.id)}">Delete</button>`}</td></tr>`).join('')}
    </tbody></table></div>` : `<p class="msg">No requests yet.</p>`}
  </section>`;
}
document.addEventListener('input', e=>{ const k = e.target.dataset && e.target.dataset.sup; if(!k) return;
  if(k==='phone'){   // digits only and never more than 10; a pasted +91 or leading 0 is dropped first
    const d = normPhone(e.target.value).slice(0, 10); if(d!==e.target.value) e.target.value = d;
    SUP.phone = d; const h = document.getElementById('sup-phone-hint'); if(h) h.textContent = supPhoneHint(SUP.phone);
    if(SUP.err){ SUP.err = ''; const el = document.getElementById('sup-err'); if(el) el.textContent = ''; } return; }
  SUP[k] = e.target.value; if(SUP.err){ SUP.err = ''; const el = document.getElementById('sup-err'); if(el) el.textContent = ''; } });
document.addEventListener('change', e=>{ const k = e.target.dataset && e.target.dataset.sup; if(!k) return;
  if(k==='phone'){ SUP.phone = normPhone(e.target.value).slice(0, 10); e.target.value = SUP.phone; return; }
  SUP[k] = e.target.value; });
document.addEventListener('submit', e=>{ if(e.target.id==='sup-form'){ e.preventDefault(); submitSupport(); } });
document.addEventListener('click', e=>{
  const t = e.target;
  if(t.closest('#sup-btn')){ openSupport(); return; }
  if(t.closest('[data-sup-sent]')){ SUP.done = SUP.needMail; SUP.saved = false; SUP.needMail = null; renderSupport(); return; }
  if(t.closest('[data-sup-back]')){ SUP.needMail = null; renderSupport(); return; }
  if(t.closest('[data-sup-close]')){ closeSupport(); return; }
  if(t.closest('[data-sup-copy]')){ supCopy(); return; }
  if(t.closest('[data-sup-inbox]')){ closeSupport(); setView('tools'); setTimeout(()=>document.getElementById('sup-sec')?.scrollIntoView({block:'start'}), 30); return; }
  const st = t.closest('[data-sup-status]'); if(st){ const r = SUP_LIST.find(x=>x.id===st.dataset.supStatus); if(r) supEdit(r.doc, items=>items.map(x=>x.id===r.id ? {...x, status:x.status==='done' ? 'new' : 'done'} : x)); return; }
  const d = t.closest('[data-sup-del]'); if(d){ supDel = d.dataset.supDel; renderTools(); return; }
  if(t.closest('[data-sup-del-no]')){ supDel = null; renderTools(); return; }
  const y = t.closest('[data-sup-del-yes]'); if(y){ supDel = null; const r = SUP_LIST.find(x=>x.id===y.dataset.supDelYes); if(r) supEdit(r.doc, items=>items.filter(x=>x.id!==r.id)); else renderTools(); return; }
});
/* ================================================================
   UPCOMING CORPORATE ACTIONS: sidebar button + popup listing announced
   dividends, bonuses and splits for the shares held, and who holds them
   ================================================================ */
function caHolders(stock){
  return PORTFOLIOS.flatMap(p=>rawPositions(p).filter(r=>r.type==='stocks' && !r.closed && r.qty > 0 && normH(r.key)===normH(stock)).map(r=>({pid:p.id, qty:r.qty})));
}
/* Three lists: upcoming (ex-date still ahead: shown only), ready (ex-date reached, not yet added: can be added),
   and added (already in the holdings history). Something is added only on or after its ex-date. */
const caAddedId = x => caId(caSugRec(x).stock, x.type, x.exDate);
const caIsAdded = x => CORPS.some(c=>c.id===caAddedId(x));
function caUpcoming(){
  const today = todayISO();
  return caSugAll().filter(x=>x.exDate > today && !caIsAdded(x)).sort((a,b)=>a.exDate.localeCompare(b.exDate) || a.stock.localeCompare(b.stock))
    .map(x=>({...x, holders:caHolders(x.stock)})).filter(x=>x.holders.length);
}
const caInHistory = x => { const ev = caEval(caSugRec(x)); return !ev.err && !ev.applied.length && ev.skipped.length ? ev : null; };
function caReady(){
  const today = todayISO(), from = iso(new Date(parseDay(today).getTime() - 30*864e5));
  return caSugAll().filter(x=>x.exDate <= today && x.exDate >= from && !caIsAdded(x) && !caInHistory(x)).sort((a,b)=>a.exDate.localeCompare(b.exDate) || a.stock.localeCompare(b.stock))
    .map(x=>{ const st = caSugRec(x).stock; return {...x, holders:PORTFOLIOS.map(p=>({pid:p.id, qty:heldBefore(p.id, st, x.exDate)})).filter(h=>h.qty > 1e-9)}; }).filter(x=>x.holders.length);
}
function caAdded(){
  const from = iso(new Date(parseDay(todayISO()).getTime() - 60*864e5));
  const fromHist = caSugAll().filter(x=>x.exDate >= from && x.exDate <= todayISO() && !caIsAdded(x)).map(x=>{ const ev = caInHistory(x); return ev ? {...x, id:caAddedId(x), hist:true, holders:ev.skipped.map(k=>({pid:k.pid, qty:k.qty}))} : null; }).filter(Boolean);
  return [...CORPS.filter(c=>c.exDate >= from).map(c=>({...c, holders:(c.applied||[]).map(a=>({pid:a.pid, qty:+a.qty||0}))})), ...fromHist]
    .sort((a,b)=>b.exDate.localeCompare(a.exDate) || String(b.addedAt||'').localeCompare(String(a.addedAt||'')));
}
function caRecent(){ return caReady(); }
function syncCaBtn(){
  const u = caUpcoming().length, r = caReady().length, n = u + r, b = document.getElementById('caup-count'), btn = document.getElementById('caup-btn');
  if(b){ b.textContent = n; b.hidden = !n; }
  const pn = document.getElementById('pf-ca-n'); if(pn){ pn.textContent = n; pn.hidden = !n; }
  ['pf-btn','pf-logo'].forEach(id=>{ const el = document.getElementById(id); if(!el) return; let d = el.querySelector('.pf-dot');
    if(n && !d){ d = document.createElement('i'); d.className = 'pf-dot'; d.setAttribute('aria-hidden','true'); el.appendChild(d); } else if(!n && d) d.remove(); });
  if(btn){ btn.title = n ? [u ? `${u} upcoming` : '', r ? `${r} ready to add` : ''].filter(Boolean).join(', ') + ' corporate action' + (n===1?'':'s') : 'Upcoming corporate actions'; btn.setAttribute('aria-label', btn.title); }
}
const caWhen = d => { const n = Math.round((parseDay(d) - parseDay(todayISO()))/864e5); return n===0 ? 'Today' : n===1 ? 'Tomorrow' : n > 0 ? `In ${n} days` : n===-1 ? 'Yesterday' : `${-n} days ago`; };
/* "Add to portfolio" straight from the panel: the same check and save as the Import page (caEval + applyOne) */
var CAP = {open:null, busy:false, msg:{}};
function caSugRec(x){
  const held = caStockNames().find(n=>normH(n)===normH(x.stock)) || x.stock;
  const r = {stock:held, type:x.type, exDate:x.exDate, source:x.source||''};
  if(x.type==='bonus'){ r.a = +x.a; r.b = +x.b; } else if(x.type==='split') r.n = +x.n; else r.dps = +x.dps;
  return r;
}
function caAddUI(x){
  const id = caAddedId(x), rec = CORPS.find(c=>c.id===id), note = CAP.msg[id];
  if(!rec && x.exDate > todayISO()) return `<div class="caup-add"><span class="caup-status wait">Can be added on the ex-date, ${fmtDate(x.exDate)}</span></div>`;
  if(rec) return `<div class="caup-add"><span class="caup-status ok">✓ Added to ${(rec.applied||[]).length} portfolio${(rec.applied||[]).length===1?'':'s'} on ${esc(caStamp(rec.addedAt))}</span>${note ? `<span class="msg">${esc(note)}</span>` : ''}</div>`;
  if(!caCanWrite()) return `<div class="caup-add"><span class="caup-status">Not added to holdings yet</span></div>`;
  if(CAP.open!==id){ const ev0 = caEval(caSugRec(x));
    if(ev0.dup) return `<div class="caup-add"><span class="caup-status ok">✓ Already added on ${esc(caStamp(ev0.dup.addedAt))}</span></div>`;
    if(!ev0.applied.length && ev0.skipped.length) return `<div class="caup-add"><span class="caup-status ok">✓ Already added · in the trade history of every portfolio holding it</span></div>`; }
  const fq = q => Number.isInteger(+q.toFixed(6)) ? qf.format(Math.round(q)) : uf.format(q);
  if(CAP.open===id){
    const ev = caEval(caSugRec(x));
    if(ev.err) return `<div class="caup-add"><span class="msg ${ev.dup?'':'err'}">${esc(ev.err)}</span></div>`;
    return `<div class="caup-confirm">
      ${ev.applied.length ? `<p class="msg"><b>Add ${esc(caDesc(ev.r))}</b> to:</p>
        <ul class="caup-holders">${ev.applied.map(a=>`<li><span class="dot" style="background:${col(a.pid)}"></span><span class="caup-pf">${esc(P(a.pid).name)}</span><span class="flat">${fq(a.qty)} sh → ${x.type==='div' ? money(a.effect) : '+' + fq(a.effect) + ' sh'}</span></li>`).join('')}</ul>`
        : `<p class="msg">${ev.skipped.length ? 'Every portfolio that holds it already has this in its trade history.' : 'No portfolio holds this share the day before the ex-date.'}</p>`}
      ${ev.skipped.length ? `<p class="msg">Left alone: ${ev.skipped.map(k=>`${esc(P(k.pid).name)} (${esc(k.reason)})`).join('; ')}.</p>` : ''}
      <div class="btnrow">${ev.applied.length ? `<button type="button" class="btn primary sm" data-cap-yes="${esc(id)}" ${CAP.busy?'disabled':''}>${CAP.busy ? 'Adding…' : `Confirm: add to ${ev.applied.length} portfolio${ev.applied.length===1?'':'s'}`}</button>` : ''}<button type="button" class="btn sm" data-cap-no ${CAP.busy?'disabled':''}>Cancel</button></div>
    </div>`;
  }
  return `<div class="caup-add"><button type="button" class="btn sm" data-cap-add="${esc(id)}">+ Add to portfolio</button>${note ? `<span class="msg err">${esc(note)}</span>` : ''}</div>`;
}
async function caAddConfirm(id){
  if(CAP.busy) return;
  const x = caSugAll().find(s=>caAddedId(s)===id); if(!x) return;
  if(x.exDate > todayISO()){ CAP.open = null; CAP.msg[id] = `It can be added on the ex-date, ${fmtDate(x.exDate)}.`; renderCaUp(); return; }
  const ev = caEval(caSugRec(x));   // re-check right before saving
  if(ev.err || !ev.applied.length){ CAP.open = null; CAP.msg[id] = ev.err || 'Nothing to add.'; renderCaUp(); return; }
  CAP.busy = true; renderCaUp();
  try{ const done = await applyOne(ev); CAP.msg[id] = `Holdings and gains updated in ${done.length} portfolio${done.length===1?'':'s'}.`; CAP.open = null; }
  catch(e){ CAP.msg[id] = 'It couldn’t be saved. Try again.'; CAP.open = null; }
  CAP.busy = false; resetCaches(); renderAll(); renderCaUp(); syncCaBtn();
}
/* One button for the whole panel: adds every listed action that is missing, skips the ones already added */
var CAALL = {ask:false, busy:false, res:null, prog:''};
function caAllPlan(){
  const todo = [], skip = [], seen = new Set();
  caReady().forEach(x=>{   // only actions whose ex-date has come
    const r = caSugRec(x), id = caId(r.stock, x.type, x.exDate); if(seen.has(id)) return; seen.add(id);
    const ev = caEval(r);
    if(ev.dup) skip.push({x, why:`already added on ${caStamp(ev.dup.addedAt)}`});
    else if(ev.applied.length) todo.push({x, ev});
    else skip.push({x, why: ev.skipped.length ? 'already in the trade history' : 'no portfolio held it before the ex-date'});
  });
  return {todo, skip};
}
async function caAddAll(){
  if(CAALL.busy) return;
  CAALL.busy = true; CAALL.ask = false; CAALL.res = null; renderCaUp();
  const plan = caAllPlan(), added = [], skipped = plan.skip.map(s=>({x:s.x, why:s.why})); let err = '';
  for(let i = 0; i < plan.todo.length; i++){
    const x = plan.todo[i].x, ev = caEval(caSugRec(x));   // re-check right before saving
    if(ev.dup || !ev.applied.length){ skipped.push({x, why: ev.dup ? 'already added' : 'already in the trade history'}); continue; }
    CAALL.prog = `Adding ${i+1} of ${plan.todo.length}: ${x.stock}…`; renderCaUp();
    try{ const done = await applyOne(ev); added.push({x, n:done.length}); }
    catch(e){ err = `Stopped at ${x.stock}. Press the button again: the ones already added are skipped.`; break; }
  }
  CAALL = {ask:false, busy:false, res:{added, skipped, err}, prog:''};
  resetCaches(); renderAll(); renderCaUp(); syncCaBtn();
}
function caAllUI(){
  if(!caCanWrite()) return '';
  const plan = caAllPlan(), n = plan.todo.length, k = plan.skip.length;
  if(!n && !CAALL.res) return '';
  const line = it => `${esc(it.x.stock)} · ${esc(caDesc(it.x))} · ex ${fmtDate(it.x.exDate)}`;
  const res = CAALL.res;
  return `<div class="caup-all" role="region" aria-label="Add all corporate actions">
    ${CAALL.busy ? `<p class="msg"><span class="ai-think"><span></span><span></span><span></span></span> ${esc(CAALL.prog || 'Adding…')}</p>`
    : CAALL.ask ? `<p class="msg"><b>Add ${n} corporate action${n===1?'':'s'} to the portfolios that hold ${n===1?'it':'them'}:</b></p>
        <ul class="msg">${plan.todo.map(t=>`<li>${line(t)} · ${t.ev.applied.length} portfolio${t.ev.applied.length===1?'':'s'}</li>`).join('')}</ul>
        ${k ? `<p class="msg flat">${k} already added, so ${k===1?'it is':'they are'} skipped.</p>` : ''}
        <div class="btnrow"><button type="button" class="btn primary sm" data-caall-yes>Confirm: add ${n}</button><button type="button" class="btn sm" data-caall-no>Cancel</button></div>`
    : `<div class="btnrow"><button type="button" class="btn primary sm" data-caall ${n ? '' : 'disabled'}>${n ? `Add all ${n} to portfolios` : 'All added to portfolios'}</button>
        </div>`}
    ${res && !CAALL.busy && !CAALL.ask ? `${res.added.length ? `<p class="msg ok">Added ${res.added.length}: ${res.added.map(a=>`${esc(a.x.stock)} (${esc(caDesc(a.x))}, ${a.n} portfolio${a.n===1?'':'s'})`).join('; ')}.</p>` : `<p class="msg">Nothing new to add.</p>`}
      ${res.skipped.length ? `<details><summary class="msg">${res.skipped.length} skipped (already added)</summary><p class="msg">${res.skipped.map(s=>`${line(s)}: ${esc(s.why)}`).join('<br>')}</p></details>` : ''}
      ${res.err ? `<p class="msg err">${esc(res.err)}</p>` : ''}` : ''}
  </div>`;
}
function caCard(x, mode){
  const [dd, mon] = fmtDate(x.exDate).split(' '), added = mode==='added';
  const totQ = x.holders.reduce((s,h)=>s+h.qty, 0), div = x.type==='div' && +x.dps > 0;
  const what = x.type==='div' ? `Dividend · ₹${(+x.dps).toFixed(2)} a share` : caDesc(x);
  const fq = q => Number.isInteger(+(+q).toFixed(6)) ? qf.format(Math.round(q)) : uf.format(q);
  const effect = h => x.type==='div' ? ` · ${money(h.qty*x.dps)}` : x.type==='bonus' ? ` · +${fq(Math.floor(h.qty*x.a/x.b))}` : x.type==='split' ? ` · +${fq(h.qty*x.n - h.qty)}` : '';
  const note = CAP.msg[added ? x.id : caAddedId(x)];
  return `<li class="caup-item${added?' past':''}">
    <div class="caup-date" aria-hidden="true"><b>${dd}</b><span>${mon}</span></div>
    <div class="caup-body">
      <div class="caup-top"><b class="caup-stock">${esc(x.stock)}</b><span class="stag ${x.type==='div'?'':'upd'}">${CA_SHORT[x.type] || x.type}</span><span class="caup-when ${x.exDate===todayISO()?'now':''}">Ex-date ${fmtDate(x.exDate)} · ${caWhen(x.exDate)}</span></div>
      <div class="caup-what">${esc(what)}${div ? ` · ${added ? '' : 'about '}<b>${money(totQ*x.dps)}</b> on ${qf.format(totQ)} shares` : ''}</div>
      <ul class="caup-holders">${x.holders.map(h=>`<li><span class="dot" style="background:${col(h.pid)}"></span><span class="caup-pf">${esc(P(h.pid)?.name || h.pid)}</span><span class="flat">${fq(h.qty)} shares${mode==='up' ? (div ? ` · ${money(h.qty*x.dps)}` : '') : effect(h)}</span></li>`).join('')}</ul>
      ${added ? `<div class="caup-add"><span class="caup-status ok">${x.hist ? '✓ Already in the trade history of every portfolio holding it' : `✓ Added to ${x.holders.length} portfolio${x.holders.length===1?'':'s'}${x.addedAt ? ` on ${esc(caStamp(x.addedAt))}` : ''}`}</span>${note ? `<span class="msg">${esc(note)}</span>` : ''}</div>` : caAddUI(x)}
    </div></li>`;
}
function renderCaUp(){
  const dl = document.getElementById('caup-dlg'); if(!dl) return;
  const up = caUpcoming(), ready = caReady(), added = caAdded();
  const lastFound = CA_SUG.reduce((m,x)=>x.foundAt > m ? x.foundAt : m, '');
  const sec = (title, n, sub) => `<h4 class="caup-sec">${title} <span class="flat">· ${n}</span></h4>${sub ? `<p class="msg caup-sub">${sub}</p>` : ''}`;
  dl.innerHTML = `<div class="caup-in">
    <div class="caup-head"><div><h3 id="caup-title">Corporate actions</h3>
      <p class="msg">Dividends, bonuses and splits announced for the shares you hold.${lastFound ? ` List checked on ${esc(caStamp(lastFound))}.` : ''}</p></div>
      <button type="button" class="x" data-caup-close aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
    ${ready.length || CAALL.res ? `${sec('Ex-date reached · ready to add', ready.length, ready.length ? 'Add each one to the portfolios that held the share the day before the ex-date.' : '')}
      ${caAllUI()}
      <ul class="caup-list">${ready.map(x=>caCard(x, 'ready')).join('')}</ul>` : ''}
    ${sec('Upcoming', up.length, up.length ? 'Shown only. Each one can be added on its ex-date.' : '')}
    ${up.length ? `<ul class="caup-list">${up.map(x=>caCard(x, 'up')).join('')}</ul>`
      : `<p class="caup-empty">No dividend, bonus or split is announced for your shares after today.</p>`}
    ${CAW.can!==true && !CAW.busy ? '' : `<div class="caw">${CAW.busy ? `<span class="ai-think"><span></span><span></span><span></span></span><span class="msg">${esc(CAW.msg || 'Searching the internet…')}</span><button type="button" class="btn sm" data-caw-stop>Stop</button>`
      : `<button type="button" class="btn sm" data-caw>Check the internet for new announcements</button>${CAW.msg ? `<span class="msg ${CAW.err ? 'err' : ''}" role="status">${esc(CAW.msg)}</span>` : ''}`}</div>`}
    ${!caCanWrite() && DB ? `<p class="msg">The owner adds these to the portfolios on the ex-date.</p>` : ''}
    <p class="msg">To get a dividend or bonus, the shares must be in the portfolio before the ex-date. Upcoming amounts are estimates on today’s holdings.</p>
    ${added.length ? `<details class="caup-recent" open><summary>Added to portfolio · ${added.length}<span class="flat"> (ex-date in the last 60 days)</span></summary>
      <ul class="caup-list">${added.map(x=>caCard(x, 'added')).join('')}</ul>
      ${canSave===true ? `<button type="button" class="btn sm" data-caup-import>See all added actions on the Import page →</button>` : ''}</details>` : ''}
  </div>`;
}
/* Look for newly announced dividends / bonuses / splits for the shares held: Claude searches the web through
   the viewer's Parallel Search connector and only exact matches to held shares with future ex-dates are saved. */
var CAW = {busy:false, msg:'', err:false, ctl:null};
async function caWebCheck(){
  if(CAW.busy) return;
  const set = m => { CAW.msg = m; if(document.getElementById('caup-dlg')?.open) renderCaUp(); };
  if(!(await aiInit())){ CAW.err = true; set('Claude isn’t available in this view. Open the page signed in to Claude (claude.ai or the Claude app).'); return; }
  if(!AI.tools){ CAW.err = true; set('Tools aren’t available for Claude here.'); return; }
  const probe = await aiWebSearch({objective:'NSE corporate actions this week', queries:['NSE corporate actions dividend ex-date']});
  if(probe.error){ CAW.err = true; set(probe.error); return; }
  CAW.busy = true; CAW.err = false; set('Searching the internet… this can take a minute or two.');
  const ctl = CAW.ctl = new AbortController();
  const today = todayISO(), until = iso(new Date(parseDay(today).getTime() + 60*864e5));
  const names = [...new Set(positions('all').filter(r=>r.type==='stocks' && r.qty > 0).map(r=>r.key))].sort();
  const list = names.map(n=>`${n}${SYMS[n] ? ' (' + SYMS[n] + ')' : ''}`).join('\n');
  const prompt = `Today is ${today}. Find corporate actions ANNOUNCED for any of the Indian listed shares below with an ex-date (or record date, if only that is given) from ${today} to ${until}: dividends (interim/final/special), bonus issues and stock splits.
Method: use web_search for lists of upcoming corporate actions / ex-dividend dates on NSE and BSE for ${fmtDate(today)} to ${fmtDate(until)} (sites like moneycontrol, tapetide, goodreturns, bseindia, nseindia, economic times, business standard), and read_web_page on the best list pages; then match companies against the list below. Also search for any share below whose board meeting results announcement may include a dividend. Use several searches.
Only include an action if a source you actually read states it, and use the exact share name as written in the list.
Shares held:
${list}

Reply with ONLY this JSON and nothing else:
{"actions":[{"stock":"<exact name from the list>","type":"div" | "bonus" | "split","dps":<rupees per share, for div>,"a":<bonus new shares>,"b":<bonus held shares>,"n":<for split: new shares per old share, e.g. 5 for a 10→2 face-value split>,"exDate":"YYYY-MM-DD","source":"<url>"}]}`;
  let text = '';
  try{
    const r = await AI.fn([{role:'user', content:prompt}], {cache:false, modelTier:'complex', signal:ctl.signal, tools:AI_WEB_TOOLS, onText:()=>{}});
    text = r.text || '';
  }catch(e){
    CAW.busy = false; CAW.ctl = null; CAW.err = e && e.code!=='cancelled';
    set(e && e.code==='cancelled' ? 'Stopped.' : e && e.code==='rate_limited' ? 'Claude usage limit reached for now. Try again later.' : 'The search didn’t finish. Try again.'); return;
  }
  let acts = [];
  try{ const m = text.match(/\{[\s\S]*\}/); acts = (JSON.parse(m ? m[0] : text).actions) || []; }catch(e){ acts = []; }
  const byKey = new Map(names.map(n=>[normH(n), n]));
  const valid = acts.map(x=>{
    const stock = byKey.get(normH(x && x.stock || '')); const type = x && x.type; const ex = String(x && x.exDate || '');
    if(!stock || !['div','bonus','split'].includes(type) || !/^\d{4}-\d{2}-\d{2}$/.test(ex) || ex < today || ex > until) return null;
    const doc = {stock, type, exDate:ex, foundAt:new Date().toISOString(), source:/^https?:\/\//.test(String(x.source||'')) ? String(x.source).slice(0, 500) : 'web search'};
    if(type==='div'){ if(!(+x.dps > 0 && +x.dps < 100000)) return null; doc.dps = +x.dps; }
    if(type==='bonus'){ if(!(+x.a > 0 && +x.b > 0)) return null; doc.a = +x.a; doc.b = +x.b; }
    if(type==='split'){ if(!(+x.n > 1 && +x.n <= 100)) return null; doc.n = +x.n; }
    return doc;
  }).filter(Boolean);
  let added = 0, kept = 0;
  for(const d of valid){
    const id = caId(d.stock, d.type, d.exDate);
    if(caSugAll().some(x=>x.id===id)) continue;
    let ok = false;
    if(caCanWrite()){ try{ await DB.doc('corpsuggest/' + id).set(d); ok = true; }catch(e){} }
    if(!ok){ CA_LOCAL.push({id, ...d}); kept++; }
    added++;
  }
  if(kept){ syncCaBtn(); CAW.busy = false; CAW.ctl = null; CAW.err = false; set(`Found ${added} new announcement${added===1?'':'s'}, shown above for you. They’re saved for everyone when the owner or an editor checks too.`); return; }
  CAW.busy = false; CAW.ctl = null; CAW.err = false;
  set(added ? `Found ${added} new announcement${added===1?'':'s'}; the list above is updated.` : valid.length ? 'Nothing new: everything found is already on the list.' : 'No new dividend, bonus or split found for your shares in the next 60 days.');
}
function openCaUp(){
  const dl = document.getElementById('caup-dlg'); if(!dl) return;
  if(dl.open){ closeCaUp(); return; }
  renderCaUp();
  panelShow(dl);
  dl.querySelector('[data-caup-close]')?.focus();
  if(CAW.can==null) caCanSearch().then(ok=>{ CAW.can = ok; if(dl.open) renderCaUp(); });
}
/* The internet check needs Claude and the connectors in this viewer's account; without them the button isn't shown */
async function caCanSearch(){
  try{ if(!(await aiInit()) || !AI.tools) return false; const m = await window.claude.use('mcp'); return !!m; }catch(e){ return false; }
}
function closeCaUp(){ const dl = document.getElementById('caup-dlg'); if(!dl || !dl.open) return; panelHide(dl, 'caup-btn'); }
document.addEventListener('click', e=>{
  if(e.target.closest('#caup-btn')){ openCaUp(); return; }
  if(e.target.closest('[data-caup-close]')){ closeCaUp(); return; }
  if(e.target.closest('[data-caw]')){ caWebCheck(); return; }
  if(e.target.closest('[data-caall]')){ CAALL.ask = true; CAALL.res = null; renderCaUp(); return; }
  if(e.target.closest('[data-caall-yes]')){ caAddAll(); return; }
  if(e.target.closest('[data-caall-no]')){ CAALL.ask = false; renderCaUp(); return; }
  const ca = e.target.closest('[data-cap-add]'); if(ca){ CAP.open = ca.dataset.capAdd; delete CAP.msg[CAP.open]; renderCaUp(); return; }
  const cy = e.target.closest('[data-cap-yes]'); if(cy){ caAddConfirm(cy.dataset.capYes); return; }
  if(e.target.closest('[data-cap-no]')){ CAP.open = null; renderCaUp(); return; }
  if(e.target.closest('[data-caw-stop]')){ CAW.ctl?.abort(); return; }
  if(e.target.closest('[data-caup-import]')){ closeCaUp(); setView('import'); setTimeout(()=>document.getElementById('corp')?.scrollIntoView({block:'start'}), 40); return; }
});
/* ================================================================
   ASK AI: a chat about any share or the portfolio. Uses Claude on the
   viewer's own Claude account (the page can't reach other AI services).
   The page's own data goes along with each question, and two small
   tools let Claude look up one share or one portfolio in detail.
   ================================================================ */
let AI = {turns:[], busy:false, ctl:null, stock:'', err:'', avail:null, tools:false};
const AI_MAX_TURNS = 16;
async function aiInit(){
  if(AI.avail===true) return true;
  if(AI.avail===false && Date.now() - (AI.checkedAt||0) < 4000) return false;   // not offered here: check again on the next open, it can come up late
  let s = null; try{ s = window.claude && await window.claude.use('sample'); }catch(e){ s = null; }
  AI.fn = s; AI.avail = !!s; AI.checkedAt = Date.now();
  AI.where = !window.claude ? 'no-runtime' : window.top===window ? 'top' : 'framed';
  AI.perm = null;
  if(!s){ try{ const pm = window.claude && await window.claude.use('permissions'); AI.pm = pm; if(pm) AI.perm = await pm.state('sample'); }catch(e){} }
  if(s){ try{ const lim = await s.limits(); AI.tools = !!(lim && lim.tools); }catch(e){ AI.tools = false; } }
  return AI.avail;
}
const aiNum = v => v==null || !isFinite(v) ? '—' : Math.round(v).toLocaleString('en-IN');
const aiPx = v => v==null || !isFinite(v) ? '—' : (+v).toLocaleString('en-IN', {maximumFractionDigits:2});
function aiContext(){
  const all = positions('all'), tot = all.reduce((a,r)=>{ a.inv += r.invested||0; a.cur += r.cur||0; return a; }, {inv:0, cur:0});
  const byType = {}; all.forEach(r=>{ const t = byType[r.type] ||= {inv:0, cur:0, n:0}; t.inv += r.invested||0; t.cur += r.cur||0; t.n++; });
  const stocks = all.filter(r=>r.type==='stocks' && r.qty > 0).sort((a,b)=>b.cur - a.cur);
  const lines = stocks.map(r=>[r.key, SYMS[r.key]||'', sectorOf(r.key), capOf(r.key), aiPx(r.qty), aiPx(r.avg), aiPx(r.price), aiNum(r.invested), aiNum(r.cur), (r.plPct||0).toFixed(1)+'%', r.dayChgPct!=null ? r.dayChgPct.toFixed(2)+'%' : '—', (r.owners||[]).length].join(' | '));
  const others = all.filter(r=>r.type!=='stocks' && !r.closed && (r.cur||0) > 0).sort((a,b)=>b.cur - a.cur).slice(0, 60)
    .map(r=>[repAssetName(r.type), r.key, aiNum(r.invested), aiNum(r.cur), (r.plPct||0).toFixed(1)+'%'].join(' | '));
  const pfs = PORTFOLIOS.map(p=>{ const t = positions(p.id).reduce((a,r)=>{ a.inv += r.invested||0; a.cur += r.cur||0; return a; }, {inv:0, cur:0}); return `${p.name}: invested ₹${aiNum(t.inv)}, value ₹${aiNum(t.cur)}`; });
  const ca = CA_SUG.filter(x=>x.exDate >= todayISO()).map(x=>`${x.stock}: ${caDesc(x)}, ex-date ${x.exDate}`);
  return `PORTFOLIO DATA (the family office "ATC"; amounts in ₹; prices as of ${LIVE && LIVE.at ? new Date(LIVE.at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}) + ' IST (live feed)' : 'the MProfit report of 4–5 Nov 2026'})
Total: invested ₹${aiNum(tot.inv)}, current value ₹${aiNum(tot.cur)}, gain ₹${aiNum(tot.cur - tot.inv)}.
By asset type: ${Object.entries(byType).map(([k,v])=>`${repAssetName(k)} ${v.n} holdings, invested ₹${aiNum(v.inv)}, value ₹${aiNum(v.cur)}`).join('; ')}.
Portfolios (${PORTFOLIOS.length}): ${pfs.join('; ')}.

LISTED SHARES held (all portfolios combined), largest first.
Columns: name | exchange symbol | sector | market cap | shares | avg buy price | last price | invested | current value | total gain % | today's change % | number of portfolios holding it
${lines.join('\n')}

OTHER HOLDINGS (type | name | invested | value | gain %):
${others.join('\n')}

UPCOMING CORPORATE ACTIONS on file: ${ca.length ? ca.join('; ') : 'none'}.`;
}
function aiRules(){
  return `You are the investment assistant inside the ATC Portfolio Tracker, a family office's private portfolio website in India. Today is ${fmtDate(todayISO())}.
Answer the user's questions about ANY listed share or company (Indian or foreign), whether or not the family holds it, about market concepts, and about their own portfolio.
- Reply in English by default. If the user writes in Hindi, Hinglish (Hindi in Roman letters) or any other language, reply in that same language and script.
- Match the length to the question. A quick question gets a short answer. When the user asks about a company in general ("tell me about X", "everything about X", "full details"), give a complete profile with these parts, each starting with a bold label on its own line: **Business** (what it does, how it makes money), **Segments & products**, **Promoters & management** (and promoter holding if known), **Financials** (revenue, profit, margins, debt, ROE/ROCE for recent years as you know them), **Valuation** (market cap, P/E, P/B, dividend: approximate, as of your knowledge), **Growth drivers**, **Risks**, **Peers**, **Recent developments** (what you know, with dates), **Live price** (from live_quote) and, if the family holds it, **Our holding**.
- Use ₹ and Indian number formatting (lakh, crore).
- For questions about their holdings, use the PORTFOLIO DATA below${AI.tools ? ' and the tools (stock_details for one share: who holds it, buy dates, trades, dividends; portfolio_details for one portfolio\'s holdings)' : ''}. Quote the actual numbers.${AI.tools ? `
- live_quote gives the current NSE/BSE price, today's open/high/low, previous close, change and volume for ANY listed Indian share, held or not. Use it whenever the price or today's move matters and in every full company profile. If it fails, say live price isn't available right now.` : ''}
- For company facts, financials and news, ${AI.tools ? `search the internet with web_search (and read_web_page when excerpts are not enough) for anything that may have changed: latest results, announcements, corporate actions, shareholding, news. In a full company profile always search for the latest quarterly results and recent news first. Prefer official sources (NSE, BSE, the company) and reputable financial news; give the period each figure refers to (e.g. Q2 FY27). If web_search returns an error, say internet search isn't available and answer from your own knowledge, noting it may be out of date.
- When you used web results, end with a line "Sources:" followed by "- " list items of the form [Site or title](https://full-url). Only cite URLs that the tools returned.` : `use your own knowledge. Say once, briefly, that figures are from your knowledge and may be out of date; give the period they refer to (e.g. FY25).`}
- Never invent prices, results, targets or news. If you don't know, say so.
- You can explain, compare and point out risks, but don't tell them to buy or sell; end advice-like answers with a one-line reminder to check with their adviser.
- Formatting: plain text, **bold** for labels and key figures, "- " for list items. No tables, no # headings.

${aiContext()}`;
}
const AI_WEB_TOOLS = [
  {name:'web_search', description:'Search the internet for current information: latest quarterly results, NSE/BSE announcements and filings, corporate actions (dividend, bonus, split, record/ex-dates), shareholding, management changes, orders, news, analyst views, and anything after your knowledge cutoff. Returns titles, URLs, dates and text excerpts.',
   inputSchema:{type:'object', properties:{objective:{type:'string', description:'What you are trying to find, in one sentence'}, queries:{type:'array', items:{type:'string'}, description:'1–4 short keyword queries (3–6 words each), e.g. "Asian Paints Q2 FY27 results"'}}, required:['objective','queries']},
   execute(inp){ return aiWebSearch(inp); }},
  {name:'read_web_page', description:'Read up to 3 web pages (from web_search results) when the excerpts are not enough. Returns the parts relevant to the objective.',
   inputSchema:{type:'object', properties:{urls:{type:'array', items:{type:'string'}}, objective:{type:'string'}}, required:['urls']},
   execute(inp){ return aiWebFetch(inp); }},
];
const AI_TOOLS = [
  {name:'live_quote', description:'Live market price of ANY share listed on NSE/BSE (held or not): last price, change vs previous close, day open/high/low, volume, circuit limits, time. Give the company name (e.g. "Asian Paints") or the exchange symbol (e.g. "ASIANPAINT" or "NSE:ASIANPAINT").',
   inputSchema:{type:'object', properties:{name:{type:'string', description:'Company name or exchange symbol'}}, required:['name']},
   execute(inp){ return aiQuote(inp); }},
  {name:'stock_details', description:'Full detail of one share the family holds or held: holding in each portfolio (shares, avg price, invested, value), last 40 trades with dates and prices, dividends received, first buy date. Give the share name as it appears in the data.',
   inputSchema:{type:'object', properties:{name:{type:'string', description:'Share name, e.g. "Gravita India"'}}, required:['name']},
   execute(inp){ return aiStock(String(inp && inp.name || '')); }},
  {name:'portfolio_details', description:'All holdings of one portfolio (by its name), with invested amount, value and gain.',
   inputSchema:{type:'object', properties:{portfolio:{type:'string', description:'Portfolio name, e.g. "Rajesh Kumar · Emkay"'}}, required:['portfolio']},
   execute(inp){ const q = normH(String(inp && inp.portfolio || '')); const p = PORTFOLIOS.find(x=>normH(x.name)===q) || PORTFOLIOS.find(x=>normH(x.name).includes(q));
     if(!p) return {error:'No such portfolio', portfolios:PORTFOLIOS.map(x=>x.name)};
     return {portfolio:p.name, holdings:positions(p.id).filter(r=>!r.closed).map(r=>({type:repAssetName(r.type), name:r.key, shares:r.qty??null, avg:r.avg!=null?+r.avg.toFixed(2):null, invested:Math.round(r.invested||0), value:Math.round(r.cur||0), gainPct:+(r.plPct||0).toFixed(1)}))}; }},
];
/* Internet access goes through the viewer's "Parallel Search" connector (the page itself can't reach websites). */
const PSRCH = 'Parallel Search';
const PS_SESSION = (()=>{ try{ return Array.from(crypto.getRandomValues(new Uint8Array(16)), b=>b.toString(16).padStart(2,'0')).join(''); }catch(e){ return 'atc' + Date.now().toString(16) + Math.random().toString(16).slice(2); } })();
function psErr(e){
  const c = e && e.code, m = String(e && e.message || '');
  if(c==='server_not_connected' || c==='selection_required' || c==='needs_reauth' || c==='unavailable') return 'Internet search isn’t available for you here. It needs the free “Parallel Search” connector in your own Claude account (claude.ai → Settings → Connectors), and it works only for people in the page owner’s Claude organization.';
  if(c==='not_in_manifest' || c==='approval_required' || c==='consent_required' || c==='not_granted') return 'Internet search wasn’t allowed. Allow it when Claude asks.';
  if(/rate/i.test(m) || c==='rate_limited') return 'Internet search is busy (rate limit). Try again in a minute.';
  return 'Internet search failed just now.';
}
async function psCall(tool, input){
  if(!MCP){ try{ MCP = await window.claude.use('mcp'); }catch(e){ MCP = null; } }
  if(!MCP) throw {code:'server_not_connected'};
  const res = await MCP.callTool(PSRCH, tool, {...input, session_id:PS_SESSION}, {cache:false});
  let d = res.payload ?? (res.content && res.content[0] && res.content[0].text);
  if(typeof d==='string'){ try{ d = JSON.parse(d); }catch(e){ return {text:d.slice(0, 8000)}; } }
  return d || {};
}
const psTrim = (r, n) => ({title:r.title||'', url:r.url||'', date:r.publish_date||null, text:(Array.isArray(r.excerpts) ? r.excerpts.join('\n…\n') : String(r.full_content||r.text||'')).slice(0, n)});
async function aiWebSearch(inp){
  const objective = String(inp && inp.objective || '').trim().slice(0, 400);
  let queries = Array.isArray(inp && inp.queries) ? inp.queries : [inp && inp.query];
  queries = queries.map(q=>String(q||'').trim()).filter(Boolean).slice(0, 4);
  if(!queries.length) queries = [objective.split(/\s+/).slice(0, 6).join(' ')];
  if(!queries[0]) return {error:'Give a search objective'};
  try{
    const d = await psCall('web_search', {objective: objective || queries.join('; '), search_queries:queries});
    if(d.text) return {results:[], raw:d.text};
    const results = (d.results||[]).slice(0, 7).map(r=>psTrim(r, 1600));
    return results.length ? {results} : {results:[], note:'No results. Try other keywords.'};
  }catch(e){ return {error:psErr(e)}; }
}
async function aiWebFetch(inp){
  const urls = (Array.isArray(inp && inp.urls) ? inp.urls : [inp && inp.url]).map(u=>String(u||'').trim()).filter(u=>/^https?:\/\//i.test(u)).slice(0, 3);
  if(!urls.length) return {error:'Give one to three http(s) URLs'};
  try{
    const d = await psCall('web_fetch', {urls, objective:String(inp && inp.objective || '').slice(0, 200) || null});
    if(d.text) return {pages:[], raw:d.text};
    return {pages:(d.results||[]).map(r=>psTrim(r, 5000)), errors:(d.errors||[]).slice(0, 3)};
  }catch(e){ return {error:psErr(e)}; }
}
/* live_quote: any NSE/BSE share through the viewer's own Kite connection */
function aiQuoteParse(payload){
  let d = payload; if(typeof d==='string'){ try{ d = JSON.parse(d); }catch(e){ return {}; } }
  const data = d && d.data && typeof d.data==='object' && !Array.isArray(d.data) ? d.data : d;
  return data && typeof data==='object' ? data : {};
}
async function aiQuote(inp){
  const raw = String(inp && (inp.symbol || inp.name) || '').trim();
  if(!raw) return {error:'Give a share name or symbol'};
  if(!MCP){ try{ MCP = await window.claude.use('mcp'); }catch(e){ MCP = null; } }
  if(!MCP) return {error:'Live prices are not available here (Kite is not connected for this viewer).'};
  try{
    let id = null, name = raw;
    const held = positions('all').find(r=>r.type==='stocks' && normH(r.key)===normH(raw));
    if(held && SYMS[held.key]) id = SYMS[held.key];
    if(!id && /^(NSE|BSE):[A-Z0-9&\-_.]+$/i.test(raw)) id = raw.toUpperCase();
    if(!id && /^[A-Z0-9&\-_.]{2,20}$/.test(raw)){
      try{ const {items} = await kiteSearchOnce({query:raw.toUpperCase(), filter_on:'tradingsymbol', limit:10}); const hit = items.filter(isEquity).sort((a,b)=>(b.ex==='NSE')-(a.ex==='NSE'))[0]; if(hit){ id = `${hit.ex}:${hit.ts}`; name = hit.name || raw; } }catch(e){}
    }
    if(!id){ const {ranked} = await kiteSearch(raw); if(ranked && ranked.length){ id = `${ranked[0].ex}:${ranked[0].ts}`; name = ranked[0].name || raw; } }
    if(!id) return {error:'No NSE/BSE share found for "'+raw+'". Try the exchange symbol, e.g. ASIANPAINT.'};
    const res = await MCP.callTool(KITE, 'market', {mode:'quote', instruments:[id]}, {cache:false});
    const q = aiQuoteParse(res.payload ?? (res.content && res.content[0] && res.content[0].text))[id];
    if(!q || !(+q.last_price > 0)) return {error:'Kite returned no price for '+id};
    const prev = q.ohlc && +q.ohlc.close, last = +q.last_price;
    return {symbol:id, name, lastPrice:last, previousClose:prev||null, change:prev ? +(last-prev).toFixed(2) : null, changePct:prev ? +((last-prev)/prev*100).toFixed(2) : null,
      open:q.ohlc && q.ohlc.open, dayHigh:q.ohlc && q.ohlc.high, dayLow:q.ohlc && q.ohlc.low, volume:q.volume ?? null, avgTradedPrice:q.average_price ?? null,
      upperCircuit:q.upper_circuit_limit ?? null, lowerCircuit:q.lower_circuit_limit ?? null, asOf:q.last_trade_time || q.timestamp || null, heldByFamily:!!held};
  }catch(e){
    const m = String(e && e.message || '');
    return {error: /login|session|token|auth|expired/i.test(m) ? 'Kite login has expired; reconnect Kite in claude.ai Settings → Connectors.' : 'Live price not available right now.'};
  }
}
function aiStock(name){
  const q = normH(name); const all = positions('all');
  const row = all.find(r=>normH(r.key)===q) || all.find(r=>normH(r.key).includes(q) || q.includes(normH(r.key)));
  if(!row) return {error:'Not found in the holdings', closest:all.filter(r=>r.type==='stocks').map(r=>r.key).filter(n=>normH(n)[0]===q[0]).slice(0,10)};
  const holders = PORTFOLIOS.flatMap(p=>rawPositions(p).filter(r=>r.type===row.type && normH(r.key)===normH(row.key) && !r.closed).map(r=>({portfolio:p.name, shares:r.qty??null, avg:r.qty?+(r.invested/r.qty).toFixed(2):null, invested:Math.round(r.invested), value:Math.round(r.cur)})));
  const trades = [], divs = []; let first = null;
  for(const [k, list] of TRADES){ const i = k.indexOf('|'); if(normH(k.slice(i+1))!==normH(row.key) || !P(k.slice(0,i))) continue;
    list.forEach(e=>{ if(e.type==='div'){ divs.push({date:e.date, portfolio:P(k.slice(0,i)).name, amount:Math.round(+e.amount||0)}); return; }
      if(e.type==='buy' && (!first || e.date < first)) first = e.date;
      trades.push({date:e.date, portfolio:P(k.slice(0,i)).name, type:evLabel(e, row.type), qty:+e.qty||null, price:+e.wap || +e.price || null}); }); }
  trades.sort((a,b)=>b.date.localeCompare(a.date));
  return {name:row.key, symbol:SYMS[row.key]||null, sector:sectorOf(row.key), cap:capOf(row.key), totalShares:row.qty, avgPrice:row.avg!=null?+row.avg.toFixed(2):null, lastPrice:row.price??null,
    invested:Math.round(row.invested), value:Math.round(row.cur), gainPct:+(row.plPct||0).toFixed(1), firstBuy:first, holders, recentTrades:trades.slice(0,40), tradesTotal:trades.length,
    dividendsReceived:{total:Math.round(divs.reduce((s,d)=>s+d.amount,0)), recent:divs.sort((a,b)=>b.date.localeCompare(a.date)).slice(0,10)}};
}
function aiHeld(n){ const k = normH(n); return positions('all').some(r=>r.type==='stocks' && r.qty > 0 && normH(r.key)===k); }
function aiSuggestions(){
  const s = AI.stock;
  if(s && aiHeld(s)) return [`Tell me everything about ${s}`, `How much have we invested in ${s}, and in which portfolios?`, `What is my average price and current gain on ${s}?`, `Live price and today's move of ${s}`, `Latest news, results and announcements for ${s}`, `When did we buy and sell ${s}?`];
  if(s) return [`Tell me everything about ${s}`, `What does ${s} do and how does it make money?`, `Revenue, profit and margins of ${s} in recent years`, `Live price and today's move of ${s}`, `Competitors of ${s} and how it compares`, `Latest news and announcements for ${s}`];
  return ['Give me a short summary of my portfolio', 'Tell me everything about Reliance Industries', 'Latest news and results for my top 5 holdings', 'Which 5 shares have the biggest gains and losses?', 'Which shares are up and down the most today?', 'What do P/E ratio and market cap mean? Explain simply'];
}
function aiLinks(h){   // h is already escaped; only http(s) links become anchors
  return h.replace(/\[([^\]\n]{1,200})\]\((https?:\/\/[^\s)]+)\)/g, (m, l, u)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${l}</a>`)
    .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, (m, pre, u)=>`${pre}<a href="${u}" target="_blank" rel="noopener noreferrer">${u.length > 60 ? u.slice(0, 57) + '…' : u}</a>`);
}
function aiFormat(t){   // safe: escape, then a little Markdown (bold, links, "- " lists)
  const isLi = l => /^\s*([-•*]|\d+[.)])\s+/.test(l);
  return aiLinks(esc(t)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').split(/\n{2,}/).map(par=>{
    const out = []; let li = [], tx = [];
    const flushT = () => { if(tx.length){ out.push(`<p>${tx.join('<br>')}</p>`); tx = []; } };
    const flushL = () => { if(li.length){ out.push(`<ul>${li.map(l=>`<li>${l}</li>`).join('')}</ul>`); li = []; } };
    par.split('\n').forEach(l=>{ if(isLi(l)){ flushT(); li.push(l.replace(/^\s*([-•*]|\d+[.)])\s+/, '')); } else if(l.trim()){ flushL(); tx.push(l.replace(/^#{1,4}\s+/, '')); } });
    flushT(); flushL(); return out.join('');
  }).join('');
}
function renderAI(){
  const dl = document.getElementById('ai-dlg'); if(!dl) return;
  const held = [...new Set(positions('all').filter(r=>r.type==='stocks' && r.qty > 0).map(r=>r.key))].sort();
  const opt = v => `<option value="${esc(v)}"></option>`;
  const msgs = AI.turns.map((t,i)=>`<div class="ai-msg ${t.role}">${t.role==='user' ? `<div class="ai-bub">${esc(t.content)}</div>` : `<div class="ai-bub" ${i===AI.turns.length-1 && AI.busy ? 'id="ai-live"' : ''}>${t.content ? aiFormat(t.content) : '<span class="ai-think"><span></span><span></span><span></span> Thinking…</span>'}</div>`}</div>`).join('');
  dl.innerHTML = `<div class="ai-in">
    <div class="caup-head"><div><h3 id="ai-title">Ask AI</h3><p class="msg">Ask anything about a share, the market or your portfolio.</p></div>
      <button type="button" class="x" data-ai-close aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
    ${AI.avail===false && (AI.perm==='denied' || AI.perm==='prompt') ? `<div class="caup-empty ai-na"><p><b>${AI.perm==='denied' ? 'Claude is turned off for this page.' : 'This page needs your OK to use Claude.'}</b></p>
      <p class="msg">${AI.perm==='denied' ? 'Press the button and switch <b>Claude</b> on in the panel that opens. It’s needed only once.' : 'Press the button and choose Allow. It’s needed only once.'}</p>
      <button type="button" class="btn primary" data-ai-perm>${AI.perm==='denied' ? 'Turn on Claude' : 'Allow Claude'}</button>
      <p class="msg">Answers use your own Claude account and plan.</p></div>`
    : AI.avail===false ? `<div class="caup-empty ai-na"><p><b>Claude isn’t switched on for this page in this view.</b></p>
      <ol>
        <li>Open the page from its <b>claude.ai link</b> in Chrome, Safari or Edge, or in the Claude app, signed in to your Claude account. Not inside WhatsApp’s own browser, and not with “Open in new tab” from the page.</li>
        <li>If the Claude app is old, update it, then open the link again.</li>
        <li>On the page, open the <b>Permissions</b> menu (top right) and make sure <b>Claude</b> is allowed.</li>
      </ol>
      <button type="button" class="btn sm" data-ai-retry>Try again</button>
      <p class="msg">Answers use the viewer’s own Claude account and plan. ${AI.where==='top' ? '(This page is open on its own, outside the Claude viewer.)' : AI.where==='no-runtime' ? '(This copy of the page isn’t running inside Claude.)' : ''}</p></div>` : `
    <div class="ai-bar"><label class="fld" for="ai-stock"><span>About a share (optional): any company, held or not</span><span class="ai-pick"><input id="ai-stock" data-ai-stock list="ai-stock-list" autocomplete="off" placeholder="e.g. Tata Motors, Asian Paints, or one of yours" value="${esc(AI.stock)}">${AI.stock ? `<button type="button" class="ai-pick-x" data-ai-stock-clear aria-label="Clear share">×</button>` : ''}</span><datalist id="ai-stock-list">${held.map(opt).join('')}</datalist></label>
      ${AI.turns.length ? `<button type="button" class="btn sm" data-ai-clear ${AI.busy?'disabled':''}>New chat</button>` : ''}</div>
    <div class="ai-log" id="ai-log" aria-live="polite">${msgs || `<div class="ai-hello"><b>${AI.stock ? `Ask anything about ${esc(AI.stock)}` : 'Ask about any share or your portfolio'}</b><span>Pick a question to start, or type your own below.</span>
      <div class="ai-sugs wrap" role="group" aria-label="Suggested questions">${aiSuggestions().map(q=>`<button type="button" class="ai-sug" data-ai-q="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>`}</div>
    ${!AI.busy && AI.turns.length ? `<div class="ai-sugs" role="group" aria-label="Suggested questions">${aiSuggestions().map(q=>`<button type="button" class="ai-sug" data-ai-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>` : ''}
    ${AI.err ? `<p class="msg err" role="alert">${esc(AI.err)}</p>` : ''}
    <form class="ai-form" id="ai-form"><label class="vh" for="ai-input">Your question</label>
      <textarea id="ai-input" rows="2" placeholder="${AI.stock ? `Ask about ${esc(AI.stock)}…` : 'Type your question… e.g. How is Gravita India doing for us?'}" ${AI.busy?'disabled':''}></textarea>
      ${AI.busy ? `<button type="button" class="btn" data-ai-stop>Stop</button>` : `<button type="submit" class="btn primary">Ask</button>`}</form>
    <p class="msg ai-foot">Answers come from Claude on your own Claude account (the first question asks your permission). Live prices come from your Kite connection and latest results and news from an internet search (your “Parallel Search” connector), with sources listed. Not investment advice.</p>`}
  </div>`;
  const log = document.getElementById('ai-log'); if(log) log.scrollTop = log.scrollHeight;
}
async function aiAsk(q){
  q = String(q||'').trim(); if(!q || AI.busy) return;
  if(!(await aiInit())){ renderAI(); return; }
  AI.err = ''; AI.turns.push({role:'user', content:q}, {role:'assistant', content:''}); AI.busy = true; renderAI();
  const ctl = AI.ctl = new AbortController();
  const hist = AI.turns.slice(0, -1).filter(t=>t.content).slice(-AI_MAX_TURNS);
  while(hist.length && hist[0].role!=='user') hist.shift();
  if(AI.stock && hist.length){ const l = hist[hist.length-1]; if(!normH(l.content).includes(normH(AI.stock))) hist[hist.length-1] = {...l, content:`[About: ${AI.stock}] ${l.content}`}; }
  const live = text => { const last = AI.turns[AI.turns.length-1]; last.content = text; const el = document.getElementById('ai-live'); if(el){ el.innerHTML = aiFormat(text); const log = document.getElementById('ai-log'); if(log) log.scrollTop = log.scrollHeight; } };
  const call = () => AI.fn([{role:'user', content:aiRules()}, ...hist], {cache:false, modelTier:'complex', signal:ctl.signal, onText:({text})=>live(text), ...(AI.tools ? {tools:[...AI_WEB_TOOLS, ...AI_TOOLS]} : {})});
  try{
    let res;
    try{ res = await call(); }
    catch(e){   // if this view can't run the page's tools, answer once more without them (no live price / internet search)
      if(AI.tools && e && ['tools_unavailable','invalid_request','transform_error'].includes(e.code) && !e.text){ AI.tools = false; res = await call(); }
      else throw e;
    }
    const {text, truncated} = res;
    live(text + (truncated ? '\n\n(Answer cut short. Ask for less at a time.)' : ''));
  }catch(e){
    const last = AI.turns[AI.turns.length-1]; last.content = (e && e.text) || '';
    if(!last.content) AI.turns.splice(-2, 2);
    const c = e && e.code;
    AI.err = c==='cancelled' ? '' : c==='not_granted' ? 'Claude wasn’t allowed to answer here. Press Allow when Claude asks, or turn Claude on in this page’s Permissions menu (top right of the page). If your Claude organization blocks this, its admin has to allow it.'
      : c==='sampling_disabled' ? 'Claude isn’t available on your Claude account or organization, so it can’t answer here.'
      : c==='session_expired' ? 'Your Claude sign-in has expired. Sign in to Claude again, then reopen this page.'
      : c==='rate_limited' ? 'Too many questions too quickly, or your Claude usage limit is reached. Wait a little and ask again.'
      : c==='prompt_too_large' ? 'This chat got too long. Press “New chat” and ask again.'
      : c==='capability_disabled' || c==='capability_removed' || c==='not_declared' ? 'Claude can’t run in this view. Open the page in claude.ai or the Claude app, or update the app.'
      : 'Claude couldn’t answer right now. Try again in a moment.';
    if(c && !['cancelled','not_granted','rate_limited','prompt_too_large'].includes(c)) AI.err += ` (${c})`;
    if(c==='not_granted') AI.avail = AI.avail;   // keep the chat; viewer can allow later
  }
  AI.busy = false; AI.ctl = null; renderAI();
  document.getElementById('ai-input')?.focus();
}
async function openAI(){
  const dl = document.getElementById('ai-dlg'); if(!dl) return;
  if(dl.open){ closeAI(); return; }   // the button toggles the side panel
  renderAI();
  panelShow(dl);
  document.getElementById('ai-input')?.focus();
  if(AI.avail!==true){ await aiInit(); renderAI(); document.getElementById('ai-input')?.focus(); }
}
function closeAI(){ const dl = document.getElementById('ai-dlg'); if(!dl || !dl.open) return; panelHide(dl, 'ai-btn'); }
document.addEventListener('click', e=>{
  const t = e.target;
  if(t.closest('#ai-btn')){ openAI(); return; }
  if(t.closest('[data-ai-close]')){ closeAI(); return; }
  if(t.closest('[data-ai-perm]')){ (async()=>{ const b = t.closest('[data-ai-perm]'); b.disabled = true;
      try{ if(AI.perm==='denied') await AI.pm.manage(); else await AI.pm.request(['sample']); }catch(e){}
      AI.checkedAt = 0; await aiInit(); renderAI(); })(); return; }
  if(t.closest('[data-ai-retry]')){ AI.checkedAt = 0; (async()=>{ const b = t.closest('[data-ai-retry]'); b.disabled = true; b.textContent = 'Checking…'; await aiInit(); renderAI(); })(); return; }
  const sg = t.closest('[data-ai-q]'); if(sg){ aiAsk(sg.dataset.aiQ); return; }
  if(t.closest('[data-ai-stop]')){ AI.ctl?.abort(); return; }
  if(t.closest('[data-ai-clear]')){ AI.turns = []; AI.err = ''; renderAI(); document.getElementById('ai-input')?.focus(); return; }
});
document.addEventListener('change', e=>{ if(e.target.matches && e.target.matches('[data-ai-stock]')){ const v = e.target.value.trim(); if(v===AI.stock) return; AI.stock = v; renderAI(); document.getElementById('ai-input')?.focus(); } });
document.addEventListener('keydown', e=>{ if(e.target.id==='ai-stock' && e.key==='Enter'){ e.preventDefault(); e.target.blur(); } });
document.addEventListener('click', e=>{ if(e.target.closest('[data-ai-stock-clear]')){ AI.stock = ''; renderAI(); document.getElementById('ai-stock')?.focus(); } });
document.addEventListener('submit', e=>{ if(e.target.id==='ai-form'){ e.preventDefault(); const v = document.getElementById('ai-input').value; aiAsk(v); } });
document.addEventListener('keydown', e=>{ if(e.target.id==='ai-input' && e.key==='Enter' && !e.shiftKey && !e.isComposing){ e.preventDefault(); aiAsk(e.target.value); } });
/* ================================================================
   UNLISTED VALUES: price / value history for private equity and AIFs
   ================================================================ */
let VAL_OPEN = null, VF = null, valDel = null, valMsg = '';
const VAL_TYPE = {pe:'Unlisted share', aif:'AIF'};
function subscribeVals(){
  if(!DB) return;
  DB.collection('valuations').onSnapshot(snap=>{
    const next = {}; snap.docs.filter(d=>d.exists).forEach(d=>{ const x = thaw(d.data()); if(x && x.type && x.name) next[x.type+'|'+normH(x.name)] = {id:d.id, ...x, hist:Array.isArray(x.hist) ? x.hist : []}; });
    VALS = next; resetCaches();
    const typing = document.activeElement && document.activeElement.closest && document.activeElement.closest('input, select, textarea');
    if(!typing) renderAll();
  }, ()=>{});
}
function unlistedGroups(){
  const m = new Map();
  PORTFOLIOS.forEach(p=>rawPositions(p).forEach(r=>{
    if((r.type!=='pe' && r.type!=='aif') || r.closed) return;
    const k = r.type+'|'+normH(r.key);
    if(!m.has(k)) m.set(k, {k, type:r.type, name:r.key, held:[], units:0, inv:0, cur:0});
    const g = m.get(k); g.held.push(r); g.units += r.type==='pe' ? (r.qty||0) : (r.units||0); g.inv += r.invested||0; g.cur += r.cur||0;
  }));
  return [...m.values()].sort((a,b)=> a.type===b.type ? b.cur-a.cur : a.type==='aif' ? -1 : 1);
}
const valUnit = t => t==='pe' ? 'share' : 'unit';
function valLatest(g){
  const h = valHist(g.type, g.name).slice().sort((a,b)=> a.date===b.date ? (a.addedAt||0)-(b.addedAt||0) : a.date<b.date?-1:1);
  return h[h.length-1] || null;
}
function valHow(g){
  const hows = [...new Set(g.held.map(r=>(r.val||{}).src || 'cost'))];
  if(hows.length > 1) return 'Differs by portfolio';
  const v = g.held[0].val || {};
  return v.src==='manual' ? (v.px ? `${price(v.px)} / ${valUnit(g.type)} · ${fmtDate(v.date)}` : `Value entered · ${fmtDate(v.date)}`)
    : v.src==='report' ? `MProfit report · ${REPORT_VAL.asOf}` : 'At cost';
}
function valSpark(pts){
  if(pts.length < 2) return '';
  const W = 240, H = 48, xs = pts.map(p=>parseDay(p[0]).getTime()), ys = pts.map(p=>p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const X = x => x1===x0 ? W/2 : 4 + (x-x0)/(x1-x0)*(W-8), Y = y => y1===y0 ? H/2 : H-5 - (y-y0)/(y1-y0)*(H-10);
  const d = pts.map((p,i)=>`${i?'L':'M'}${X(xs[i]).toFixed(1)},${Y(ys[i]).toFixed(1)}`).join(' ');
  const up = ys[ys.length-1] >= ys[0];
  return `<svg class="val-spark" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Price history from ${fmtDate(pts[0][0])} to ${fmtDate(pts[pts.length-1][0])}"><path d="${d}" fill="none" stroke="var(${up?'--gain':'--loss'})" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${pts.map((p,i)=>`<circle cx="${X(xs[i]).toFixed(1)}" cy="${Y(ys[i]).toFixed(1)}" r="2.5" fill="var(${up?'--gain':'--loss'})"/>`).join('')}</svg>`;
}
function valHistRows(g){
  const vk = valKey(REPORT_VAL[g.type], g.name), rows = valHist(g.type, g.name).map(e=>({...e}));
  if(vk) rows.push(g.type==='pe' ? {id:'report', date:REPORT_DAY, px:REPORT_VAL.pe[vk].px, note:'MProfit holdings report', report:true}
    : {id:'report', date:REPORT_DAY, ratio:REPORT_VAL.aif[vk].ratio, note:'MProfit holdings report', report:true});
  rows.sort((a,b)=> a.date===b.date ? (a.addedAt||0)-(b.addedAt||0) : a.date<b.date?-1:1);
  const prev = {};   // previous entry of the same kind (per-unit price, or the same portfolio's value)
  rows.forEach(e=>{ const s = e.px ? 'px' : e.ratio ? 'ratio' : 'v:'+e.pid, p = prev[s];
    const a = e.px || e.ratio || e.value, b = p && (p.px || p.ratio || p.value);
    e.chg = p && b > 0 ? a/b - 1 : null; prev[s] = e; });
  return rows.reverse();
}
function valSection(can){
  const gs = unlistedGroups();
  if(!gs.length) return `<section class="panel" id="val-sec"><div class="sec-head"><div><h3>Unlisted shares &amp; AIF values</h3><div class="note">No private equity or AIF holdings yet. They appear here once their transactions are imported.</div></div></div></section>`;
  const g = VAL_OPEN && gs.find(x=>x.k===VAL_OPEN);
  return `<section class="panel" id="val-sec">
    <div class="sec-head"><div><h3>Unlisted shares &amp; AIF values</h3>
      <div class="note">These have no market price, so their value is what you enter here: a price per share or unit, or a fund statement’s value for one portfolio. Every value is kept with its date, so you can see how the price moved. The latest one dated on or before today is used everywhere on this page.${can ? '' : ' Only editors can change values.'}</div></div></div>
    ${valMsg ? `<p class="msg" role="status">${esc(valMsg)}</p>` : ''}
    ${g ? valDetail(g, can) : ''}
    <div class="tbl-box"><table id="val-table"><thead><tr><th scope="col">Holding</th><th scope="col">Held in</th><th scope="col">Units</th><th scope="col">Invested</th><th scope="col">Current value</th><th scope="col">Gain</th><th scope="col">Valued by</th><th scope="col"><span class="vh">Action</span></th></tr></thead><tbody>
      ${gs.map(x=>{ const n = valHist(x.type, x.name).length, gain = x.cur - x.inv;
        return `<tr${x.k===VAL_OPEN?' class="val-on"':''}><td><span class="val-name"><span class="ttag ${x.type==='pe'?'bonus':'cn'}">${VAL_TYPE[x.type]}</span>${esc(x.name)}</span></td>
          <td>${x.held.length===1 ? esc(P(x.held[0].pid).name) : `${x.held.length} portfolios`}</td>
          <td>${x.units > 0 ? qf.format(+x.units.toFixed(4)) : '—'}</td><td>${money(x.inv)}</td><td>${money(x.cur)}</td>
          <td class="${tone(gain)}">${signed(gain)}${x.inv > 0 ? ` <small>(${pct(gain/x.inv*100)})</small>` : ''}</td>
          <td>${esc(valHow(x))}${n ? `<br><small class="flat">${n} value${n===1?'':'s'} in history</small>` : ''}</td>
          <td><button type="button" class="btn sm${x.k===VAL_OPEN?'':' primary'}" data-val-open="${esc(x.k)}" aria-expanded="${x.k===VAL_OPEN}">${x.k===VAL_OPEN ? 'Close' : can ? 'Update value' : 'See history'}</button></td></tr>`; }).join('')}
    </tbody></table></div>
  </section>`;
}
function valFormFor(g){
  if(VF && VF.k===g.k) return VF;
  const unitsOk = g.units > 0 && g.inv/g.units <= 1e5;   // a fund recorded as 1 unit per capital call has no real NAV per unit
  return VF = {k:g.k, date:todayIso(), mode: g.type==='pe' || unitsOk ? 'px' : 'value', px:'', value:'', pid: g.held.length===1 ? g.held[0].pid : '', note:'', editId:null, msg:'', err:false};
}
function valPreview(g, f){
  if(f.mode==='px'){ const px = numv(f.px); return px > 0 ? `${qf.format(+g.units.toFixed(4))} ${valUnit(g.type)}s × ${price(px)} = ${money(g.units*px)} in total (now ${money(g.cur)})` : ''; }
  const v = numv(f.value), r = g.held.find(h=>h.pid===f.pid); return v >= 0 && v!==null && r ? `${P(r.pid).name}: ${money(v)} (now ${money(r.cur)})` : '';
}
function valDetail(g, can){
  const f = valFormFor(g), rows = valHistRows(g), unit = valUnit(g.type);
  const pxPts = rows.filter(e=>e.px).map(e=>[e.date, e.px]).reverse();
  const onePid = g.held.length===1 ? g.held[0].pid : null;
  const pts = pxPts.length >= 2 ? pxPts : onePid ? rows.filter(e=>e.value>=0 && e.pid===onePid).map(e=>[e.date, e.value]).reverse() : [];
  return `<div class="val-detail" id="val-detail">
    <div class="val-top"><div><span class="ttag ${g.type==='pe'?'bonus':'cn'}">${VAL_TYPE[g.type]}</span> <b>${esc(g.name)}</b>
      <div class="note">Now ${money(g.cur)} · invested ${money(g.inv)}${g.units > 0 ? ` · ${qf.format(+g.units.toFixed(4))} ${unit}s` : ''}</div></div>${valSpark(pts)}</div>
    <div class="tbl-box"><table class="val-mini"><thead><tr><th scope="col">Portfolio</th><th scope="col">Units</th><th scope="col">Invested</th><th scope="col">Value</th><th scope="col">Valued by</th></tr></thead><tbody>
      ${g.held.map(r=>`<tr><td>${esc(P(r.pid).name)}</td><td>${(g.type==='pe' ? r.qty : r.units) > 0 ? qf.format(+(g.type==='pe' ? r.qty : r.units).toFixed(4)) : '—'}</td><td>${money(r.invested)}</td><td>${money(r.cur)}</td><td>${esc((r.val||{}).how || 'at cost')}</td></tr>`).join('')}
    </tbody></table></div>
    ${can ? `<h4 class="val-h">${f.editId ? 'Edit this value' : 'Add a value'}</h4>
    <div class="ca-form val-form">
      <label class="fld" for="vf-date"><span>As on date</span><input id="vf-date" type="date" data-vf="date" max="${todayIso()}" value="${esc(f.date)}"></label>
      <label class="fld" for="vf-mode"><span>Enter</span><select id="vf-mode" data-vf="mode">
        <option value="px" ${f.mode==='px'?'selected':''} ${g.units > 0 ? '' : 'disabled'}>Price per ${unit} (all portfolios)</option>
        <option value="value" ${f.mode==='value'?'selected':''}>Total value for one portfolio</option></select></label>
      ${f.mode==='px' ? `<label class="fld" for="vf-px"><span>Price per ${unit} (₹)</span><input id="vf-px" data-vf="px" inputmode="decimal" value="${esc(f.px)}" placeholder="e.g. 125.50"></label>`
        : `<label class="fld" for="vf-pid"><span>Portfolio</span><select id="vf-pid" data-vf="pid"><option value="">Choose…</option>${g.held.map(r=>`<option value="${r.pid}" ${f.pid===r.pid?'selected':''}>${esc(P(r.pid).name)}</option>`).join('')}</select></label>
          <label class="fld" for="vf-value"><span>Total value (₹)</span><input id="vf-value" data-vf="value" inputmode="decimal" value="${esc(f.value)}" placeholder="from the fund statement"></label>`}
      <label class="fld" for="vf-note"><span>Note (optional)</span><input id="vf-note" data-vf="note" value="${esc(f.note)}" placeholder="e.g. Q2 NAV statement, new funding round"></label>
      <div class="btnrow"><button type="button" class="btn primary" id="vf-save">${f.editId ? 'Save change' : 'Save value'}</button>${f.editId ? '<button type="button" class="btn" id="vf-cancel">Cancel edit</button>' : ''}</div>
    </div>
    <p class="msg" id="vf-prev">${esc(valPreview(g, f))}</p>
    ${f.msg ? `<p class="msg ${f.err?'warnc':''}" role="status">${esc(f.msg)}</p>` : ''}` : ''}
    <h4 class="val-h">Price history</h4>
    ${rows.length ? `<div class="tbl-box"><table class="val-mini"><thead><tr><th scope="col">Date</th><th scope="col">Price / value</th><th scope="col">Applies to</th><th scope="col">Change</th><th scope="col">Note</th><th scope="col">Added</th><th scope="col"><span class="vh">Action</span></th></tr></thead><tbody>
      ${rows.map(e=>`<tr${e.date > todayIso() ? ' class="flat"' : ''}><td>${fmtDate(e.date)}</td>
        <td>${e.px ? `${price(e.px)} / ${unit}` : e.ratio ? `${(e.ratio*100).toFixed(1)}% of cost` : money(e.value)}</td>
        <td>${e.px || e.ratio ? 'All portfolios' : esc((P(e.pid)||{name:'—'}).name)}</td>
        <td class="${e.chg==null?'flat':tone(e.chg)}">${e.chg==null ? '—' : pct(e.chg*100)}</td>
        <td class="val-note">${esc(e.note||'')}</td><td>${e.report ? 'Imported' : e.addedAt ? fmtDate(iso(new Date(e.addedAt))) : '—'}</td>
        <td>${e.report || !can ? '' : valDel===e.id ? `<span class="tr-ask">Delete?</span> <button type="button" class="btn danger sm" data-val-del-yes="${esc(e.id)}">Delete</button> <button type="button" class="btn sm" data-val-del-no>Keep</button>`
          : `<button type="button" class="btn sm" data-val-edit="${esc(e.id)}">Edit</button> <button type="button" class="btn sm del" data-val-del="${esc(e.id)}" aria-label="Delete the value of ${fmtDate(e.date)}">Delete</button>`}</td></tr>`).join('')}
    </tbody></table></div>` : `<p class="msg">No values entered yet, so it is ${g.held.every(r=>(r.val||{}).src==='cost') ? 'valued at cost' : 'valued as shown above'}.</p>`}
  </div>`;
}
async function saveVal(){
  const g = unlistedGroups().find(x=>x.k===VAL_OPEN), f = VF; if(!g || !f) return;
  const fail = m => { f.msg = m; f.err = true; renderTools(); };
  if(!f.date) return fail('Choose the date this value is for.');
  if(f.date > todayIso()) return fail('The date can’t be in the future.');
  const e = {id: f.editId || Date.now().toString(36) + Math.random().toString(36).slice(2,6), date:f.date};
  if(f.mode==='px'){ const px = numv(f.px); if(!(px > 0)) return fail(`Enter the price per ${valUnit(g.type)}.`); e.px = px; }
  else { const v = numv(f.value); if(!f.pid) return fail('Choose the portfolio this value is for.'); if(v===null || !(v >= 0)) return fail('Enter the total value.'); e.value = v; e.pid = f.pid; }
  if(f.note.trim()) e.note = f.note.trim().slice(0, 200);
  const cur = valHist(g.type, g.name), old = f.editId && cur.find(x=>x.id===f.editId);
  e.addedAt = old ? (old.addedAt || Date.now()) : Date.now(); if(old) e.editedAt = Date.now();
  // one value per date for the same scope: a new entry for that date replaces the old one
  const same = x => x.id!==e.id && x.date===e.date && (e.px ? x.px > 0 : x.pid===e.pid && !(x.px > 0));
  const replaced = cur.filter(same).length;
  const next = (old ? cur.map(x=>x.id===e.id ? e : x) : [...cur, e]).filter(x=>!same(x));
  f.msg = 'Saving…'; f.err = false; renderTools();
  try{
    await DB.collection('valuations').doc(valDocId(g.type, g.name)).set({type:g.type, name:g.name, hist:next, updatedAt:Date.now()});
    VALS[g.type+'|'+normH(g.name)] = {id:valDocId(g.type, g.name), type:g.type, name:g.name, hist:next};
    VF = null; valMsg = `${old ? 'Changed' : 'Saved'} ${g.name}: ${e.px ? `${price(e.px)} per ${valUnit(g.type)}` : `${money(e.value)} for ${P(e.pid).name}`} as on ${fmtDate(e.date)}.${replaced ? ' It replaced the value already entered for that date.' : ''}${e.date < (valLatest(g)||e).date ? ' A later value exists, so the current value still uses that one; this one is kept in the history.' : valKey(REPORT_VAL[g.type], g.name) && e.date < REPORT_DAY ? ` The MProfit report value of ${REPORT_VAL.asOf} is newer, so the current value still uses that; this one is kept in the history.` : ''}`;
    resetCaches(); renderAll();
  }catch(err){ fail(err && err.code==='invalid_argument' ? 'You don’t have permission to change values here.' : 'The value could not be saved. Try again.'); }
}
async function removeVal(id){
  const g = unlistedGroups().find(x=>x.k===VAL_OPEN); valDel = null; if(!g) return;
  const next = valHist(g.type, g.name).filter(x=>x.id!==id), ref = DB.collection('valuations').doc(valDocId(g.type, g.name));
  try{
    if(next.length) await ref.set({type:g.type, name:g.name, hist:next, updatedAt:Date.now()}); else await ref.delete();
    VALS[g.type+'|'+normH(g.name)] = {type:g.type, name:g.name, hist:next}; valMsg = 'Value deleted.';
  }catch(err){ valMsg = 'The value could not be deleted. Try again.'; }
  resetCaches(); renderAll();
}
document.addEventListener('input', e=>{ const k = e.target.dataset && e.target.dataset.vf; if(!k || !VF || k==='mode' || k==='pid') return; VF[k] = e.target.value;
  const g = unlistedGroups().find(x=>x.k===VAL_OPEN), pv = document.getElementById('vf-prev'); if(g && pv) pv.textContent = valPreview(g, VF); });
document.addEventListener('change', e=>{ const k = e.target.dataset && e.target.dataset.vf; if(!k || !VF) return; VF[k] = e.target.value;
  if(k==='mode' || k==='pid'){ renderTools(); document.getElementById(k==='mode' ? 'vf-mode' : 'vf-pid')?.focus(); } });
document.addEventListener('click', e=>{
  const t = e.target;
  const go = t.closest('[data-val-go]'); if(go){ VAL_OPEN = go.dataset.valGo.replace(/\|.*/, m=>'|'+normH(m.slice(1))); VF = null; valMsg = ''; setView('tools'); setTimeout(()=>document.getElementById('val-sec')?.scrollIntoView({block:'start'}), 30); return; }
  const op = t.closest('[data-val-open]'); if(op){ const k = op.dataset.valOpen; VAL_OPEN = VAL_OPEN===k ? null : k; VF = null; valDel = null; valMsg = ''; renderTools(); if(VAL_OPEN) document.getElementById('val-detail')?.scrollIntoView({block:'nearest'}); return; }
  if(t.closest('#vf-save')){ saveVal(); return; }
  if(t.closest('#vf-cancel')){ VF = null; renderTools(); return; }
  const ed = t.closest('[data-val-edit]'); if(ed){ const g = unlistedGroups().find(x=>x.k===VAL_OPEN), x = g && valHist(g.type, g.name).find(y=>y.id===ed.dataset.valEdit); if(!x) return;
    VF = {k:g.k, date:x.date, mode:x.px > 0 ? 'px' : 'value', px:x.px > 0 ? String(x.px) : '', value:x.px > 0 ? '' : String(x.value), pid:x.pid||'', note:x.note||'', editId:x.id, msg:'', err:false};
    renderTools(); document.getElementById('vf-date')?.focus(); return; }
  const d = t.closest('[data-val-del]'); if(d){ valDel = d.dataset.valDel; renderTools(); return; }
  if(t.closest('[data-val-del-no]')){ valDel = null; renderTools(); return; }
  const y = t.closest('[data-val-del-yes]'); if(y){ removeVal(y.dataset.valDelYes); return; }
});
document.addEventListener('click', e=>{
  if(e.target.closest('#relay-btn')){ relay.on ? stopRelay() : startRelay(); return; }
  if(e.target.closest('#relay-match')){ (async()=>{ if(!MCP){ try{ MCP = await window.claude.use('mcp'); }catch(err){} } if(!MCP) return relayFail('stop','Kite can’t be used in this view.'); const was = relay.on; relay.on = true; await describe('market'); await matchSymbols(true); relay.on = was; if(!relay.kind || relay.kind==='ok') relay.msg = 'Symbol matching finished.'; renderTools(); })(); }
});
async function findSymbol(n){
  const sug = SYM_SUGGEST[n] ? [{sym:SYM_SUGGEST[n], label:n, src:'Suggested'}] : [];
  FIND[n] = {loading:true, options:sug}; renderTools();
  try{ MCP = MCP || await window.claude.use('mcp'); }catch(e){ MCP = null; }
  if(!MCP){ FIND[n] = {error:'Kite search isn’t available in this view. Pick a suggestion or type the symbol.', options:sug}; renderTools(); return; }
  await describe('market');
  try{
    const {ranked} = await kiteSearch(n);
    const opts = ranked.slice(0,12).map(i=>({sym:`${i.ex}:${i.ts}`, label:i.name||'', src:'Kite'}));
    sug.forEach(o=>{ if(!opts.some(x=>x.sym===o.sym)) opts.push(o); });
    FIND[n] = {options:opts, error: ranked.length ? '' : 'Kite didn’t return a listed share for this name. A sample reply was saved so Claude can check it. Pick a suggestion or type the symbol.'};
  }catch(e){ const [, msg] = explain(e); FIND[n] = {error:`Kite search didn’t work: ${msg}`, options:sug}; }
  renderTools();
}
document.addEventListener('click', e=>{
  const fb = e.target.closest('[data-find]'); if(fb){ const n = fb.dataset.find; if(FIND[n]){ delete FIND[n]; renderTools(); } else findSymbol(n); return; }
  const pk = e.target.closest('[data-pick]'); if(pk){ const n = pk.dataset.name; SYMS[n] = pk.dataset.pick; delete FIND[n]; saveSymbols(); renderTools(); return; }
  if(e.target.closest('#sym-fill')){ stockNames().forEach(n=>{ if(!SYMS[n] && SYM_SUGGEST[n]) SYMS[n] = SYM_SUGGEST[n]; }); saveSymbols(); renderTools(); }
});
document.addEventListener('change', e=>{
  const t = e.target; if(!(t.classList && t.classList.contains('sym-in'))) return;
  const v = t.value.trim().toUpperCase().replace(/\s+/g,'');
  if(v && !/^(NSE|BSE):[A-Z0-9&\-_.]+$/.test(v)){ t.setCustomValidity('Use NSE:SYMBOL or BSE:SYMBOL'); t.reportValidity && t.reportValidity(); return; }
  t.setCustomValidity(''); t.value = v; SYMS[t.dataset.sym] = v; saveSymbols();
});

/* ================================================================
   CONTRACT NOTE (PDF) PARSER: Emkay Global, HDFC Securities and similar
   SEBI-format notes. Reads the per-security summary table (ISIN, name,
   buy/sell quantity, WAP, brokerage per share, value after brokerage),
   the header (broker, client, UCC, trade date, contract note no.) and the
   charges block (pay-in obligation, STT, GST, stamp duty, exchange and
   SEBI fees, net amount). All brokerage and charges are spread across the
   securities so that the trades add up exactly to the note's net amount.
   ================================================================ */
function pdfTextLines(items){
  // Group text pieces into lines by their vertical position, then left to right.
  const rows = [];
  items.filter(it=>it.str && it.str.trim()).forEach(it=>{
    const x = it.transform[4], y = it.transform[5];
    let row = rows.find(r=>Math.abs(r.y - y) < 2.5);
    if(!row){ row = {y, parts:[]}; rows.push(row); }
    if(row.parts.some(p=>p.s===it.str && Math.abs(p.x - x) < 2)) return;   // text drawn twice (fake bold)
    row.parts.push({x, w: it.width || 0, s: it.str});
  });
  rows.sort((a,b)=>b.y - a.y);
  return rows.map(r=>{
    r.parts.sort((a,b)=>a.x - b.x);
    let out = '', end = null;
    r.parts.forEach(p=>{ if(end!=null && p.x - end > 1.5) out += '  '; else if(end!=null && p.x - end > 0.3) out += ' '; out += p.s; end = p.x + p.w; });
    return out.replace(/\s+$/,'');
  });
}
const CN_NUM = /^\(?-?[\d,]*\.?\d+\)?$/;
const cnNum = s => { if(s==null) return null; const t = String(s).trim(); const neg = /^\(.*\)$/.test(t) || t.startsWith('-'); const v = parseFloat(t.replace(/[(),\s-]/g,'')); return isFinite(v) ? (neg ? -v : v) : null; };
const lastNum = line => { const m = String(line).match(/\(?-?[\d,]*\.\d+\)?|\(?-?\d[\d,]*\)?/g); return m ? cnNum(m[m.length-1]) : null; };
const MONTHS = {JAN:1,FEB:2,MAR:3,APR:4,MAY:5,JUN:6,JUL:7,AUG:8,SEP:9,OCT:10,NOV:11,DEC:12};
function cnDate(s){
  let m = String(s).match(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/); if(m) return `${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;
  m = String(s).match(/(\d{1,2})[\/\s-]([A-Za-z]{3})[A-Za-z]*[\/\s-](\d{4})/); if(m && MONTHS[m[2].toUpperCase()]) return `${m[3]}-${String(MONTHS[m[2].toUpperCase()]).padStart(2,'0')}-${m[1].padStart(2,'0')}`;
  return null;
}
function detectBroker(text){
  const t = text.toUpperCase();
  const known = [['EMKAY GLOBAL','Emkay Global'],['HDFC SECURITIES','HDFC Securities'],['ZERODHA','Zerodha'],['ICICI SECURITIES','ICICI Securities'],['KOTAK SECURITIES','Kotak Securities'],['MOTILAL OSWAL FINANCIAL SERVICES','Motilal Oswal'],['AXIS SECURITIES','Axis Securities'],['ANGEL ONE','Angel One'],['SHAREKHAN','Sharekhan'],['IIFL','IIFL Securities'],['NUVAMA','Nuvama'],['UPSTOX','Upstox'],['GROWW','Groww']];
  const hit = known.find(([k])=>t.includes(k)); if(hit) return hit[1];
  const m = text.match(/For\s+([A-Z][A-Za-z&.\s]+?(?:LTD|LIMITED|Ltd|Limited))\.?/); return m ? m[1].trim() : 'Unknown broker';
}
/* "OPTSTK-LAURUSLABS-29DEC2026-CE-2600.0000-0" → the contract, with its Kite trading symbol
   (monthly options: LAURUSLABS26DEC2600CE; weekly index options: NIFTY26N1724000CE; futures: BSE26DECFUT) */
const MON3 = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
function fnoContract(d){
  const m = String(d||'').toUpperCase().match(/^(OPT|FUT)(STK|IDX|CUR|IVX)-([A-Z0-9&_-]+?)-(\d{1,2})([A-Z]{3})(\d{4})(?:-(CE|PE)-([\d.]+))?/);
  if(!m) return null;
  const [, kind, seg, under, dd, mon, yyyy, opt, strikeTxt] = m, mi = MON3.indexOf(mon); if(mi < 0) return null;
  const expiry = `${yyyy}-${String(mi+1).padStart(2,'0')}-${String(+dd).padStart(2,'0')}`;
  const strike = strikeTxt ? +strikeTxt : null, sTxt = strike!=null ? String(+strike.toFixed(2)) : '';
  const yy = yyyy.slice(2), next = new Date(Date.UTC(+yyyy, mi, +dd + 7)), monthly = next.getUTCMonth() !== mi;
  const exch = /^(SENSEX|BANKEX|SENSEX50)$/.test(under) ? 'BFO' : seg==='CUR' ? 'CDS' : 'NFO';
  const kite = kind==='FUT' ? `${exch}:${under}${yy}${mon}FUT`
    : monthly ? `${exch}:${under}${yy}${mon}${sTxt}${opt}` : `${exch}:${under}${yy}${'123456789OND'[mi]}${String(+dd).padStart(2,'0')}${sTxt}${opt}`;
  const label = kind==='FUT' ? `${under} ${+dd} ${mon[0]+mon.slice(1).toLowerCase()} FUT` : `${under} ${sTxt} ${opt} · ${+dd} ${mon[0]+mon.slice(1).toLowerCase()}`;
  return {id:`${kind}${seg}-${under}-${expiry}${opt ? '-'+opt+'-'+sTxt : ''}`, kind:kind==='FUT' ? 'FUT' : 'OPT', seg, under, expiry, opt:opt||'', strike, kite, label};
}
/* HDFC Securities marks margin-funded trades only in the trade-by-trade annexure: the security text ends
   "-MTF-<ISIN>" (normal trades "-Cash-<ISIN>"), wrapped over a few short lines, e.g.
   "…  15:10:48  BSE LIMITED-M  B  10  3998.9000" / "TF-INE118H010" / "25". Quantities are added up per ISIN and side. */
function annexMtf(lines){
  const out = {}, TR = /\d{1,2}:\d{2}:\d{2}\s+(\S.*?)\s+(B|S)\s+([\d,]+(?:\.\d+)?)\s+[\d,]*\.?\d+\s*$/;
  for(let i=0; i<lines.length; i++){
    const m = lines[i].match(TR); if(!m) continue;
    let desc = m[1].replace(/^.*\d{1,2}:\d{2}:\d{2}\s+/, '');
    for(let j=i+1; j<lines.length && j<=i+3; j++){
      const n = lines[j].trim();
      if(!n || n.length > 30 || /\d{1,2}:\d{2}:\d{2}/.test(n)) break;
      desc += n;
    }
    const im = desc.replace(/\s+/g,'').toUpperCase().match(/-(MTF|CASH)-(IN[A-Z0-9]{10})/); if(!im) continue;
    const isin = im[2], side = m[2]==='B' ? 'buy' : 'sell', q = +m[3].replace(/,/g,'');
    const o = out[isin] ||= {buy:{mtf:0, all:0}, sell:{mtf:0, all:0}};
    o[side].all += q; if(im[1]==='MTF') o[side].mtf += q;
  }
  return out;
}
function parseContractNote(lines){
  const text = lines.join('\n');
  const grab = re => { const m = text.match(re); return m ? m[1].trim() : ''; };
  const broker = detectBroker(text);
  const client = grab(/Name of the Client\s*:\s*([^\n]+?)(?:\s{2,}|\n|$)/i) || grab(/Client Name\s*:\s*([^\n]+?)(?:\s{2,}|Page|\n|$)/i) || grab(/\n\s*Name\s{2,}([A-Z][A-Z .]+?)(?:\s{2,}|\n)/);
  const ucc = grab(/UCC of Client\s*:\s*(\S+)/i) || grab(/Client ID\s*:\s*(\S+)/i) || grab(/Trading & UCC\s+(\S+)/i);
  const pan = grab(/PAN(?: of Client| No)\s*:?\s*([A-Z]{5}\d{4}[A-Z])/i);
  const date = cnDate(grab(/Trade Date\s*:?\s*([0-9A-Za-z\/-]+)/i)) || cnDate(grab(/Date\s*:\s*([0-9A-Za-z\/-]+)/i));
  const cnNo = grab(/Contract Note No\.?\s*:\s*(\d{4,})/i) || grab(/\bCN\s+(\d{6,})/) || grab(/Contract Note No[^\n]*\n\s*(\d{6,})/i) || grab(/Contract Note No\.?\s*(\d{4,})/i);
  // Summary table rows
  const rows = [], warnings = [];
  const ROW = /^\s*(IN[A-Z0-9]{4,10})\s+(.*?)\s+((?:\(?-?[\d,]*\.?\d+\)?\s+)*\(?-?[\d,]*\.?\d+\)?)\s*$/;
  const DROW = /^\s*((?:OPT|FUT)(?:STK|IDX|CUR|IVX)\S*(?:\s+\S+)??)\s+(B|S|BF|CF)\s+([\d,]+(?:\.\d+)?)\s+(-?[\d,.]+)\s+(-?[\d,.]+)\s+(-?[\d,.]+)\s+(-?[\d,.]+)\s+(-?[\d,.]+)\s+(-?[\d,.]+)/;
  const stop = l => /Obligation Details|Net Total|Exchange-wise details|Exchange wise details|Annexure/i.test(l);
  const skip = l => /^\s*Client ID\s*:|Page \d+ of \d+|^\s*\*/i.test(l);
  let inTable = false, secMtf = false;
  const MTF_TAG = /\[\s*MTF\s*\]/i;
  for(let i=0; i<lines.length; i++){
    const raw = lines[i], tagged = MTF_TAG.test(raw), l = raw.replace(/\[\s*MTF\s*\]/gi, ' ').replace(/\s+$/,'');
    if(/Equity|Capital Market|Security Description|Derivative|Contract Description/i.test(l)) inTable = true;
    if(!inTable) continue;
    if(/Obligation Details/i.test(l)) break;
    // F&O (derivatives) rows: "OPTSTK-BSE  -29  S  6000  0.00  36.5000  0.0033  36.4967  3755.70  218980", the contract name wrapping onto the next lines
    const dm = l.match(DROW);
    if(dm){
      let desc = dm[1];
      for(let j=i+1; j<lines.length && j<i+5; j++){
        const n = lines[j].trim();
        if(!n || DROW.test(lines[j]) || /^\*|WAP|Exchange|Obligation|Annexure|Page \d/i.test(n) || n.length > 40 || /\s{2,}\S+\s{2,}\S+\s{2,}/.test(n)) break;
        desc += n; i = j;
      }
      if(dm[2]==='BF' || dm[2]==='CF') continue;   // positions brought / carried forward, not trades
      const c = fnoContract(desc.replace(/\s+/g,''));
      if(!c){ warnings.push(`Couldn’t read the F&O contract “${desc.replace(/\s+/g,' ')}”.`); continue; }
      const q = cnNum(dm[3]), wap = cnNum(dm[5]), wapNet = cnNum(dm[7]), tot = Math.abs(cnNum(dm[9]));
      rows.push({fno:true, isin:'', name:c.label, symbol:c.kite, side:dm[2]==='B' ? 'buy' : 'sell', qty:q, wap, brokPerShare:Math.abs(wap - wapNet), valueAfterBrok: tot || q*wapNet, contract:c});
      continue;
    }
    // a section for margin-trading-funded trades, e.g. "Capital Market [...] [NSE MTF]"
    if(/Capital Market|Clearing House|Segment\b/i.test(raw) && !/^\s*IN[A-Z0-9]{4,}/.test(raw)) secMtf = /\bMTF\b|Margin Trading/i.test(raw);
    const m = l.match(ROW); if(!m) continue;
    let mtf = secMtf || tagged;
    const nums = m[3].trim().split(/\s+/).map(cnNum);
    let isin = m[1], name = m[2].trim();
    // Wrapped ISIN / name on the following lines (HDFC style)
    for(let j=i+1; j<lines.length && j<i+8; j++){
      const n = lines[j]; if(!n.trim() || skip(n)) { if(!n.trim()) break; continue; }
      if(ROW.test(n) || stop(n) || /\d{3,}\.\d/.test(n) || /Segment\s*:/i.test(n)) break;
      if(MTF_TAG.test(n)) mtf = true;
      const parts = n.trim().split(/\s{2,}|\s(?=[A-Z])/);
      let rest = n.trim();
      if(isin.length < 12){ const t = rest.match(/^([A-Z0-9]{1,8})\s+(.*)$/); if(t && (isin + t[1]).length <= 12){ isin += t[1]; rest = t[2]; } else if(/^[A-Z0-9]+$/.test(rest) && (isin+rest).length<=12){ isin += rest; rest=''; } }
      name += rest;
    }
    let buy = null, sell = null;
    if(nums.length >= 12){ const v = nums.slice(-12);
      buy = {qty:v[0], wap:v[1], brok:v[2], wapNet:v[3], total:v[4]}; sell = {qty:v[5], wap:v[6], brok:v[7], wapNet:v[8], total:v[9]}; }
    else if(nums.length === 7){ const [q,w,b,wn,t,nq] = nums; if(nq >= 0) buy = {qty:q, wap:w, brok:b, wapNet:wn, total:t}; else sell = {qty:q, wap:w, brok:b, wapNet:wn, total:t}; }
    else { warnings.push(`Couldn’t read the numbers for ${isin} ${name}.`); continue; }
    // Symbol: HDFC appends -SYMBOLSERIES to the name, e.g. "...LIMITED-AMIORGEQ"
    if(/\bMTF\b/.test(name)){ mtf = true; name = name.replace(/\bMTF\b/g, ' '); }
    name = name.replace(/\[\s*MTF\s*\]/gi, ' ');
    let symbol = '', clean = name.replace(/\s+/g,' ').trim();
    const sm = clean.match(/-([A-Z0-9&]+?)(EQ|BE|BZ|SM|ST|BL|IL)$/);
    if(sm){ symbol = sm[1]; clean = clean.slice(0, clean.length - sm[0].length).trim(); }
    [['buy',buy],['sell',sell]].forEach(([side, s])=>{ if(s && s.qty > 0) rows.push({isin, name:clean, symbol, side, qty:s.qty, wap:s.wap, brokPerShare:s.brok, valueAfterBrok:Math.abs(s.total), mtf}); });
  }
  // MTF marks from the annexure: the whole trade, or the MTF part split off as its own row
  if(lines.annex){
    const ann = annexMtf(lines.annex), extra = [];
    rows.forEach(r=>{ if(r.fno || r.mtf) return; const a = ann[r.isin] && ann[r.isin][r.side]; if(!a || !(a.mtf > 0)) return;
      if(a.mtf >= r.qty - 1e-6){ r.mtf = true; return; }
      const f = a.mtf / r.qty; extra.push({...r, qty:a.mtf, valueAfterBrok:r.valueAfterBrok*f, mtf:true});
      r.qty -= a.mtf; r.valueAfterBrok *= 1 - f; });
    rows.push(...extra);
  }
  // Charges block
  const lineVal = re => { const l = lines.find(x=>re.test(x)); return l ? lastNum(l) : null; };
  const payin = lineVal(/Pay\s*In\s*\/\s*Pay\s*out Obligation/i);
  const netLine = lines.findIndex(x=>/Net amount\s+(Receivable|receivable)/i.test(x));
  const net = netLine>=0 ? lastNum(lines[netLine]) : null;
  const stt = lineVal(/S\.?\s*T\.?\s*T\.?|Securities Transaction Tax/i);
  const stamp = lineVal(/Stamp Duty/i);
  const txn = lineVal(/TRANSACTION CHARGES|Exchange Transaction Charges/i);
  const sebi = lineVal(/SEBI\s+(?:FEES|turnover)/i);
  let gst = 0; lines.forEach((x,k)=>{ if(/(Integrated|Central|State)?\s*GST\s*@/i.test(x)) gst += Math.abs(lastNum(x)||0);
    if(/^\s*Amount \(Rs\.?\)/i.test(x) && /CGST|SGST|IGST|UTT/i.test((lines[k-1]||'') + (lines[k-2]||''))) gst += Math.abs(lastNum(x)||0); });
  // Spread brokerage + all charges so the trades add up to the net amount
  const gb = rows.filter(r=>r.side==='buy').reduce((a,r)=>a + r.qty*r.wap, 0);
  const gs = rows.filter(r=>r.side==='sell').reduce((a,r)=>a + r.qty*r.wap, 0);
  // Brokerage from the value after brokerage (more exact than the rounded per-share figure)
  rows.forEach(r=>{ const d = r.side==='buy' ? r.valueAfterBrok - r.qty*r.wap : r.qty*r.wap - r.valueAfterBrok; r.brokerage = d > -0.5 && d < r.qty*r.wap*0.02 ? Math.max(0, d) : r.qty*r.brokPerShare; });
  const brokTotal = rows.reduce((a,r)=>a + r.brokerage, 0);
  const payable = gb >= gs;
  let allCharges = net!=null ? (payable ? Math.abs(net) - (gb - gs) : (gs - gb) - Math.abs(net)) : null;
  const turnover = gb + gs;
  let chargesOk = allCharges!=null && allCharges >= brokTotal - 1 && allCharges < turnover*0.02;
  if(!chargesOk){ warnings.push(net==null ? 'The net amount wasn’t found, so only brokerage is counted.' : 'The charges didn’t add up, so only brokerage is counted.'); allCharges = brokTotal; }
  const other = Math.max(0, allCharges - brokTotal);
  rows.forEach(r=>{
    const gross = r.qty*r.wap, charges = turnover ? other * gross/turnover : 0;
    const brokerage = r.brokerage;
    r.gross = gross; r.brokerage = brokerage; r.charges = charges;
    r.amount = r.side==='buy' ? gross + brokerage + charges : gross - brokerage - charges;
    r.netRate = r.amount / r.qty;
  });
  const check = net!=null ? Math.abs(rows.reduce((a,r)=>a + (r.side==='buy' ? r.amount : -r.amount), 0) - (payable ? Math.abs(net) : -Math.abs(net))) : null;
  const fno = rows.filter(r=>r.fno);
  return {broker, client, ucc, pan, date, cnNo, rows: rows.filter(r=>!r.fno), fno, warnings,
    totals:{buy:gb, sell:gs, brokerage:brokTotal, stt, gst, stamp, txn, sebi, other, payin, net, payable, matches: check!=null && check < 1}};
}

/* ================================================================
   CONTRACT NOTE UPLOAD (PDF)
   Each note's trades are saved into the chosen portfolio's trade history
   (collection "trades"), with the broker, contract note number, ISIN, rate,
   brokerage and charges on every trade. A record of each note is kept in
   "contracts" so the same note is never counted twice, and an ISIN → stock
   memory ("meta/isin") makes later notes match automatically.
   ================================================================ */
let CONTRACTS = [], ISINMAP = {};
let cnTarget = 'auto', cnPending = null, cnBusy = false, cnDel = null;
/* Several PDFs at once: they wait in cnQueue and open one after another; cnLog keeps what happened to each.
   Passwords that opened a note are remembered per portfolio in cnpass/<pid> (readable only by the owner and editors). */
let cnQueue = [], cnLog = [], cnBatch = 0, cnReading = false, CN_PW = {}, cnRemember = true;
const PDFJS = '/vendor/pdfjs/';
let pdfjsP = null;
function loadScriptOnce(src){ return new Promise((res, rej)=>{ const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = ()=>rej(new Error('The PDF reader could not load. Check your internet connection and try again.')); document.head.appendChild(s); }); }
function loadPdfjs(){
  if(window.pdfjsLib && window.pdfjsWorker) return Promise.resolve(window.pdfjsLib);
  return pdfjsP ||= (async()=>{
    await loadScriptOnce(PDFJS + 'pdf.min.js');
    await loadScriptOnce(PDFJS + 'pdf.worker.min.js');   // runs the reader on this page (no separate worker)
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
    return window.pdfjsLib;
  })().catch(e=>{ pdfjsP = null; throw e; });
}
async function pdfLines(buf, password){
  const lib = await loadPdfjs();
  const doc = await lib.getDocument({data: new Uint8Array(buf), password: password || undefined, isEvalSupported:false, disableFontFace:true}).promise;
  let lines = [], all = [], done = false;
  for(let p=1; p<=doc.numPages; p++){
    const pl = pdfTextLines((await (await doc.getPage(p)).getTextContent()).items);
    all = all.concat(pl);
    if(done) continue;   // later pages are the trade-by-trade annexure: kept only in lines.annex
    lines = lines.concat(pl);
    if(lines.some(l=>/Net amount/i.test(l)) && lines.some(l=>/Obligation/i.test(l))) done = true;
  }
  lines.annex = all;   // every page, for the MTF marks in the annexure
  return lines;
}
const brokerKey = b => slugify(b).slice(0, 30);
const titleCase = s => fixName(String(s).toLowerCase().replace(/\b[a-z]/g, c=>c.toUpperCase()).replace(/\bLtd\.?$|\bLimited$/i,'').replace(/\s+/g,' ').trim());
function guessPortfolio(cn){
  const ct = new Set(String(cn.client||'').toLowerCase().split(/[^a-z]+/).filter(Boolean));
  const emkay = /emkay/i.test(cn.broker);
  let best = null, bestScore = 0;
  PORTFOLIOS.forEach(p=>{
    const base = p.name.replace(/·\s*emkay/i,'').toLowerCase().split(/[^a-z]+/).filter(Boolean);
    if(!base.length) return;
    const hit = base.filter(t=>ct.has(t)).length; if(hit < Math.min(2, base.length)) return;
    const score = hit/base.length*10 + (/emkay/i.test(p.name) === emkay ? 3 : 0);
    if(score > bestScore){ bestScore = score; best = p.id; }
  });
  return best;
}
/* ISINs whose company name changed in a demerger, so the name on a contract note points at the wrong holding.
   INE155A01022 is the old Tata Motors ISIN; since Oct 2025 it belongs to Tata Motors Passenger Vehicles (TMPV),
   while the new commercial-vehicle company took the name "Tata Motors" (TMCV, ISIN INE1TAE01010). */
const ISIN_FIXED = {'INE155A01022':'Tata Motors Passenger Vehicles', 'INE1TAE01010':'Tata Motors', 'INE596F01018':'PTC Industries', 'INE445C01015':'Xpro India'};
function matchStockFor(row, pid){
  if(ISIN_FIXED[row.isin]) return ISIN_FIXED[row.isin];
  const held = (P(pid)?.stocks || []).map(r=>r[0]), all = Object.keys(STOCKS);
  if(ISINMAP[row.isin]){ const m = fixName(ISINMAP[row.isin]), mk = nameKey(m); return held.find(h=>nameKey(h)===mk) || all.find(h=>nameKey(h)===mk) || m; }
  const k = nameKey(String(row.name||'').replace(/([a-z])(limited|ltd)\b/ig, '$1 $2'));   // "INDIALIMITED": a wrapped line joined without a space
  const ok = h => { const hk = nameKey(h); return hk && (hk===k || (hk.length>=6 && k.startsWith(hk)) || (k.length>=6 && hk.startsWith(k))); };
  return held.find(ok) || all.find(ok) || null;
}
function holdQty(pid, stock){ const r = rawPositions(P(pid)).find(x=>x.type==='stocks' && x.key===stock); return r ? r.qty : 0; }
async function cnTrySaved(file){
  const first = cnTarget!=='auto' && CN_PW[cnTarget] ? [CN_PW[cnTarget]] : [];
  const tried = new Set();
  for(const pw of [...first, ...Object.values(CN_PW)]){
    if(!pw || tried.has(pw)) continue; tried.add(pw);
    try{ return {lines: await pdfLines(await file.arrayBuffer(), pw), password: pw}; }
    catch(e){ if(!(e && e.name==='PasswordException')) throw e; }
  }
  return null;
}
async function handleContractFile(file, password){
  if(!file) return;
  const box = document.getElementById('cn-preview');
  cnReading = true; renderCnQueue();
  box.innerHTML = `<p class="msg">Reading ${esc(file.name)}…</p>`;
  let lines, usedPw = password || '';
  try{ lines = await pdfLines(await file.arrayBuffer(), password); }
  catch(e){
    if(e && e.name==='PasswordException'){
      const got = password ? null : await cnTrySaved(file).catch(()=>null);
      if(got){ lines = got.lines; usedPw = got.password; }
      else { cnReading = false; cnPending = {file, needPassword:true, wrong: !!password}; renderCnQueue(); renderContractPreview(); return; }
    } else { cnReading = false; cnFail(file, (e && e.message) || 'This PDF could not be read.'); return; }
  }
  cnReading = false;
  const cn = parseContractNote(lines);
  if(!cn.rows.length && !cn.fno.length){ cnFail(file, 'No trades were found in this PDF. It should be a contract note with a per-security summary (ISIN, quantity, rate) or F&O contracts.'); return; }
  const pid = cnTarget!=='auto' ? cnTarget : guessPortfolio(cn);
  cnPending = {file, cn, pid, detected: cnTarget==='auto' && !!pid, map: {}, password: usedPw, pwTyped: !!password, pwSaved: !!usedPw && !password};
  renderCnQueue();
  cn.rows.forEach((r,i)=>{ cnPending.map[i] = pid ? (matchStockFor(r, pid) || '__new__:'+titleCase(r.name)) : null; });
  renderContractPreview();
}
function cnId(cn){ return `${brokerKey(cn.broker)}-${cn.cnNo || cn.date}`; }
function cnFail(file, text){
  if(cnQueue.length || cnBatch > 1){ cnLog.push({name:file.name, status:'error', text}); cnPending = null; cnNext(); return; }
  cnPending = {file, error:text}; renderCnQueue(); renderContractPreview();
}
function cnAddFiles(list){
  const files = [...(list||[])].filter(f=>f && (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)));
  if(!files.length) return;
  if(!cnPending && !cnReading && !cnQueue.length){ cnLog = []; cnBatch = 0; }
  cnQueue.push(...files); cnBatch += files.length;
  if(!cnPending && !cnReading) cnNext(); else renderCnQueue();
}
function cnNext(){
  cnPending = null;
  const f = cnQueue.shift();
  if(f) handleContractFile(f); else { renderCnQueue(); renderContractPreview(); }
}
function cnSkip(){
  const x = cnPending; if(x && x.file) cnLog.push({name:x.file.name, status:'skipped', text:'Skipped'});
  cnNext();
}
function renderCnQueue(){
  const box = document.getElementById('cn-queue'); if(!box) return;
  const cur = cnPending && cnPending.file ? cnPending.file.name : '';
  if(cnBatch < 2 && !cnLog.length){ box.innerHTML = ''; return; }
  const doneN = cnLog.length, pos = Math.min(cnBatch, doneN + (cur || cnReading ? 1 : 0));
  const ico = {saved:'<span class="up">✓</span>', skipped:'<span class="flat">–</span>', error:'<span class="down">!</span>'};
  box.innerHTML = `<div class="cn-q">
    <div class="cn-q-top"><b>${cnQueue.length || cur || cnReading ? `File ${pos} of ${cnBatch}` : `All ${cnBatch} file${cnBatch===1?'':'s'} done`}</b>
      ${cnQueue.length ? `<span class="flat">· next: ${cnQueue.slice(0,3).map(f=>esc(f.name)).join(', ')}${cnQueue.length > 3 ? ` +${cnQueue.length-3} more` : ''}</span>` : ''}</div>
    ${cnLog.length ? `<ul class="cn-q-log">${cnLog.map(l=>`<li>${ico[l.status]||''} <span class="cn-q-n">${esc(l.name)}</span> <span class="flat">${esc(l.text)}</span></li>`).join('')}</ul>` : ''}
  </div>`;
}
async function cnRememberPw(pid, pw){
  if(!pid || !pw || CN_PW[pid]===pw || canSave!==true) return;
  try{ await DB.doc('cnpass/' + pid).set({pw, setAt:new Date().toISOString()}); CN_PW = {...CN_PW, [pid]:pw}; }catch(e){}
}
async function cnForgetPw(){
  for(const pid of Object.keys(CN_PW)){ try{ await DB.collection('cnpass').doc(pid).delete(); }catch(e){} }
  CN_PW = {}; renderContractUpload();
}
function renderContractPreview(){
  const box = document.getElementById('cn-preview'); if(!box) return;
  const x = cnPending; if(!x){ box.innerHTML = ''; return; }
  if(x.needPassword){
    box.innerHTML = `<p class="msg"><b>${esc(x.file.name)}</b>${Object.keys(CN_PW).length ? ' · none of the remembered passwords opened it' : ''}</p>
      <div class="cn-pass"><label class="fld" for="cn-pw"><span>${x.wrong ? 'That password didn’t work. Try again' : 'This PDF is password-protected. Enter its password'} (contract notes usually use your PAN in capitals)</span>
      <input type="password" id="cn-pw" autocomplete="off"></label><button type="button" class="btn primary" id="cn-pw-go">Open PDF</button>
      ${cnQueue.length || cnBatch > 1 ? `<button type="button" class="btn" id="cn-cancel">Skip this file</button>` : ''}</div>
      ${canSave===true ? `<label class="cn-rem"><input type="checkbox" id="cn-pw-rem" ${cnRemember?'checked':''}> Remember this password for the portfolio, so its next notes open without asking</label>` : ''}`;
    document.getElementById('cn-pw').focus(); return;
  }
  if(x.error){ box.innerHTML = `<p class="msg err">${esc(x.file.name)}: ${esc(x.error)}</p>`; return; }
  const pwLine = x.pwSaved ? `<p class="msg ok">🔑 Opened with the remembered password${x.pid && CN_PW[x.pid]===x.password ? ` for ${esc(P(x.pid)?.name||'')}` : ''}.</p>`
    : x.pwTyped && cnRemember && canSave===true ? `<p class="msg">🔑 The password will be remembered for the portfolio you save this into.</p>` : '';
  const cn = x.cn, t = cn.totals, pid = x.pid, dup = CONTRACTS.find(c=>c.id===cnId(cn));
  const stocks = pid ? [...new Set([...(P(pid)?.stocks||[]).map(r=>r[0])])].sort((a,b)=>a.localeCompare(b)) : [];
  const others = Object.keys(STOCKS).filter(n=>!stocks.includes(n)).sort((a,b)=>a.localeCompare(b));
  const rowsHtml = cn.rows.map((r,i)=>{
    const m = x.map[i], newName = titleCase(r.name);
    const held = pid && m ? holdQty(pid, m) : 0;
    const warn = r.side==='sell' && pid ? (held + 1e-9 < r.qty ? `<span class="ttag sell" title="The portfolio holds ${qf.format(held)} before this note">Holds ${qf.format(held)}</span>` : '') : '';
    const isNew = m && m.startsWith('__new__:'), newTag = isNew ? '<span class="ttag inh" title="Not found in your holdings; it will be added as a new stock. Pick a stock from the list if it already exists.">New stock</span>' : '';
    return `<tr>
      <td><span class="ttag ${r.side}">${r.side==='buy'?'Buy':'Sell'}</span> <label class="cn-mtf${r.mtf?' on':''}" title="${r.mtf ? 'Saved as an MTF trade (margin-funded). Untick if it was a normal trade.' : 'Tick if this was an MTF (margin-funded) trade.'}"><input type="checkbox" data-cnmtf="${i}" ${r.mtf?'checked':''}>MTF</label></td>
      <td><span class="nm">${esc(r.name)}</span><span class="sname">${esc(r.isin)}${r.symbol?` · ${esc(r.symbol)}`:''}</span></td>
      <td><select class="cn-map" data-cnrow="${i}" aria-label="Stock for ${esc(r.name)}" ${pid?'':'disabled'}>
        ${m ? '' : `<option value="" selected disabled>Choose the stock…</option>`}
        ${stocks.length ? `<optgroup label="In this portfolio">${stocks.map(n=>`<option value="${esc(n)}" ${m===n?'selected':''}>${esc(n)}</option>`).join('')}</optgroup>` : ''}
        <optgroup label="Other stocks">${others.map(n=>`<option value="${esc(n)}" ${m===n?'selected':''}>${esc(n)}</option>`).join('')}</optgroup>
        <optgroup label="New stock"><option value="__new__:${esc(newName)}" ${m==='__new__:'+newName?'selected':''}>New: ${esc(newName)}</option></optgroup>
      </select>${newTag}${warn}</td>
      <td>${qf.format(r.qty)}</td><td>${price(r.wap)}</td><td>${money(r.brokerage)}</td><td>${money(r.charges)}</td>
      <td>${money(r.amount)}</td><td>${price(r.netRate)}</td></tr>`; }).join('');
  const allMapped = cn.rows.every((r,i)=>x.map[i]);
  const totalCharges = t.brokerage + t.other, nAll = cn.rows.length + cn.fno.length;
  const fnoHtml = cn.fno.length ? `<h4 class="bd-h">F&amp;O trades · ${cn.fno.length}</h4><div class="tbl-box"><table class="cn-table"><thead><tr><th>Side</th><th>Contract</th><th>Expiry</th><th>Qty</th><th>Rate (WAP)</th><th>Brokerage</th><th>Other charges</th><th>Net amount</th><th>Net rate</th></tr></thead>
      <tbody>${cn.fno.map(r=>`<tr><td><span class="ttag ${r.side}">${r.side==='buy'?'Buy':'Sell'}</span></td>
        <td><span class="nm">${esc(r.contract.under)} ${r.contract.kind==='FUT' ? 'Futures' : `${esc(String(r.contract.strike))} ${r.contract.opt}`}</span><span class="sname">${esc(r.symbol)}</span></td>
        <td>${fmtDate(r.contract.expiry)}</td><td>${qf.format(r.qty)}</td><td>${price(r.wap)}</td><td>${money(r.brokerage)}</td><td>${money(r.charges)}</td><td>${money(r.amount)}</td><td>${price(r.netRate)}</td></tr>`).join('')}</tbody></table></div>` : '';
  box.innerHTML = `
    <p class="msg"><b>${esc(x.file.name)}</b></p>${pwLine}
    <div class="cn-head">
      <div><span>Broker</span><b>${esc(cn.broker)}</b></div>
      <div><span>Client</span><b>${esc(cn.client||'—')}</b><small>${esc(cn.ucc||'')}${cn.pan?` · PAN ${esc(cn.pan)}`:''}</small></div>
      <div><span>Trade date</span><b>${cn.date ? fmtDate(cn.date) : '—'}</b></div>
      <div><span>Contract note</span><b>${esc(cn.cnNo||'—')}</b></div>
      <div class="cn-pf"><label class="fld" for="cn-pf"><span>Save into portfolio${x.detected ? ' · detected from the client name' : ''}</span>
        <select id="cn-pf"><option value="" ${pid?'':'selected'} disabled>Choose a portfolio…</option>${PORTFOLIOS.map(p=>`<option value="${esc(p.id)}" ${pid===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label></div>
    </div>
    ${dup ? `<p class="msg warnc">This contract note was already saved on ${fmtStamp(dup.savedAt)} into ${esc(P(dup.pid)?.name || dup.pid)}. Saving again replaces those trades; nothing is counted twice.</p>` : ''}
    ${cn.warnings.map(w=>`<p class="msg warnc">${esc(w)}</p>`).join('')}
    ${cn.rows.some(r=>r.mtf) ? `<p class="msg">MTF is ticked where the note marks the trade as margin-funded. Untick any that were normal trades before saving.</p>` : ''}
    ${cn.rows.length ? `${cn.fno.length ? `<h4 class="bd-h">Share trades · ${cn.rows.length}</h4>` : ''}<div class="tbl-box"><table class="cn-table"><thead><tr><th>Side</th><th>Security in the note</th><th>Stock in tracker</th><th>Qty</th><th>Rate (WAP)</th><th>Brokerage</th><th>Other charges</th><th>Net amount</th><th>Net rate</th></tr></thead>
      <tbody>${rowsHtml}</tbody></table></div>` : ''}
    ${fnoHtml}
    <div class="cn-tot">
      <div><span>Buy value</span><b>${money(t.buy)}</b></div><div><span>Sell value</span><b>${money(t.sell)}</b></div>
      <div><span>Brokerage</span><b>${money(t.brokerage)}</b></div>
      ${t.stt!=null?`<div><span>STT</span><b>${money(Math.abs(t.stt))}</b></div>`:''}
      ${t.gst?`<div><span>GST</span><b>${money(t.gst)}</b></div>`:''}
      ${t.stamp!=null?`<div><span>Stamp duty</span><b>${money(Math.abs(t.stamp))}</b></div>`:''}
      ${t.txn!=null?`<div><span>Exchange charges</span><b>${money(Math.abs(t.txn))}</b></div>`:''}
      ${t.sebi!=null?`<div><span>SEBI fees</span><b>${money(Math.abs(t.sebi))}</b></div>`:''}
      <div><span>All charges</span><b>${money(totalCharges)}</b></div>
      <div><span>${t.payable ? 'Net payable' : 'Net receivable'}</span><b>${t.net!=null ? money(Math.abs(t.net)) : '—'}</b></div>
    </div>
    <p class="msg ${t.matches?'ok':'warnc'}">${t.matches ? 'The trades and charges add up exactly to the contract note’s net amount.' : 'The totals could not be matched to the note’s net amount; check the figures before saving.'} Net rate includes brokerage and all charges, so the holding’s average price matches what was actually paid.</p>
    <div class="btnrow"><button type="button" class="btn primary" id="cn-save" ${pid && allMapped && tradeWritable() ? '' : 'disabled'}>Save ${nAll} ${cn.rows.length ? '' : 'F&amp;O '}trade${nAll===1?'':'s'}${pid?` into ${esc(P(pid)?.name||'')}`:''}</button>
      <button type="button" class="btn" id="cn-cancel">${cnQueue.length ? 'Skip this file' : 'Cancel'}</button></div>
    <p class="msg" id="cn-msg" role="status">${!pid ? 'Choose the portfolio above.' : !allMapped ? 'Choose the stock for every row.' : !tradeWritable() ? (writeBlocked() || 'Saving isn’t available right now.') : ''}</p>`;
}
async function saveContract(){
  const x = cnPending; if(!x || !x.cn || !x.pid || cnBusy) return;
  const cn = x.cn, pid = x.pid, id = cnId(cn), msg = document.getElementById('cn-msg');
  cnBusy = true; document.getElementById('cn-save').disabled = true;
  try{
    // Undo an earlier save of the same note (it may have gone to another portfolio)
    const prev = CONTRACTS.find(c=>c.id===id);
    if(prev) await removeContractTrades(prev);
    const byStock = new Map(), isinNew = {};
    cn.rows.forEach((r,i)=>{
      let stock = x.map[i]; if(stock.startsWith('__new__:')) stock = stock.slice(8);
      isinNew[r.isin] = stock;
      const ev = {id:`cn-${id}-${r.isin}-${r.side}${r.mtf?'-mtf':''}`, date:cn.date, type:r.side, qty:r.qty, price:+r.netRate.toFixed(6), seq:Date.now()+i,
        src:'contract', broker:cn.broker, cn:cn.cnNo||'', isin:r.isin, symbol:r.symbol||'', wap:r.wap, brokerage:+r.brokerage.toFixed(2), charges:+r.charges.toFixed(2), amount:+r.amount.toFixed(2)};
      if(r.mtf) ev.mtf = true;
      if(!byStock.has(stock)) byStock.set(stock, []); byStock.get(stock).push(ev);
    });
    let n = 0;
    for(const [stock, evs] of byStock){
      msg.className = 'msg'; msg.textContent = `Saving ${++n} of ${byStock.size}: ${stock}…`;
      const ids = new Set(evs.map(e=>e.id));
      const next = [...(TRADES.get(pid+'|'+stock)||[]).filter(e=>!ids.has(e.id)), ...evs];
      await writeKey(pid, stock, next);
    }
    ISINMAP = {...ISINMAP, ...isinNew, ...ISIN_FIXED};
    try{ await DB.doc('meta/isin').set({map:ISINMAP, updatedAt:new Date().toISOString()}); }catch(e){}
    const rec = {pid, broker:cn.broker, client:cn.client||'', ucc:cn.ucc||'', cnNo:cn.cnNo||'', date:cn.date, file:x.file.name, savedAt:new Date().toISOString(),
      trades: cn.rows.map((r,i)=>({stock:(x.map[i]||'').replace(/^__new__:/,''), side:r.side, qty:r.qty, isin:r.isin}))
        .concat(cn.fno.map(r=>({stock:r.name, side:r.side, qty:r.qty, fno:true}))),
      kind: cn.fno.length ? (cn.rows.length ? 'mixed' : 'fno') : 'eq',
      fno: cn.fno.map((r,i)=>({...r.contract, cid:r.contract.id, id:`${id}-f${i}`, side:r.side, qty:r.qty, wap:r.wap, gross:+r.gross.toFixed(2), brokerage:+r.brokerage.toFixed(2), charges:+r.charges.toFixed(2), amount:+r.amount.toFixed(2), price:+r.netRate.toFixed(6)})),
      totals:{buy:+cn.totals.buy.toFixed(2), sell:+cn.totals.sell.toFixed(2), brokerage:+cn.totals.brokerage.toFixed(2), charges:+(cn.totals.brokerage+cn.totals.other).toFixed(2), net:cn.totals.net, payable:cn.totals.payable}};
    let pdfNote = '';
    if(prev && prev.pdf) rec.pdf = prev.pdf;
    else { msg.className = 'msg'; msg.textContent = 'Keeping a copy of the PDF…';
      try{ rec.pdf = await cnUploadPdf(x.file); }catch(e){ pdfNote = ' The PDF itself couldn’t be kept, so it can’t be downloaded from here; you can attach it later in the list below.'; } }
    await DB.collection('contracts').doc(id).set(rec);
    CONTRACTS = [...CONTRACTS.filter(c=>c.id!==id), {id, ...rec}];
    const name = P(pid)?.name || '';
    if(x.password && (x.pwTyped ? cnRemember : true)) await cnRememberPw(pid, x.password);
    const nSaved = cn.rows.length + cn.fno.length;
    cnLog.push({name:x.file.name, status:'saved', text:`${nSaved} trade${nSaved===1?'':'s'} saved into ${name}`});
    cnPending = null; cnBusy = false;
    resetCaches(); renderTabs(); renderSummary();
    renderContractUpload();
    if(cnQueue.length){ cnNext(); return; }
    document.getElementById('cn-preview').innerHTML = `<p class="msg ok">Saved ${nSaved} trade${nSaved===1?'':'s'} from ${esc(cn.broker)} contract note ${esc(cn.cnNo)} into ${esc(name)}. ${cn.fno.length ? `F&amp;O positions are in Holdings → <b>F&amp;O</b>.${cn.rows.length ? ' Holdings, gains and totals are updated too.' : ''}` : 'Holdings, gains and totals are updated everywhere.'} <button type="button" class="linkbtn" data-view="${esc(pid)}">Open ${esc(name)} →</button>${rec.pdf ? ' The PDF is kept and can be downloaded from the list below.' : esc(pdfNote)}</p>`;
  }catch(e){
    cnBusy = false; msg.className = 'msg err';
    msg.textContent = e && e.code==='invalid_argument' ? 'You don’t have permission to save trades here.' : e && e.code==='quota_exceeded' ? 'The page’s storage is full.' : 'Saving stopped; try again. Nothing is counted twice when you retry.';
    document.getElementById('cn-save').disabled = false;
  }
}
/* The original contract note PDF is kept as an artifact asset (id in the contract's row as pdf.id) so it can be downloaded again */
let ASSETS = null, CN_DL = {};   // CN_DL[id] = status text for that row
async function cnAssets(){ if(ASSETS) return ASSETS; try{ ASSETS = await window.claude.use('assets'); }catch(e){ ASSETS = null; } return ASSETS; }
const cnPdfName = c => { let n = String(c.file || `${c.broker||'contract'}-note-${c.cnNo||c.date||''}`).replace(/[\\/:*?"<>|]+/g, ' ').trim(); return /\.pdf$/i.test(n) ? n : n + '.pdf'; };
async function cnUploadPdf(file){
  const a = await cnAssets(); if(!a) throw {code:'not_granted'};
  const r = await a.upload(file, {type:'application/pdf'});
  return {id:r.id, name:file.name || 'contract-note.pdf', size:r.sizeBytes};
}
/* PDFs are fetched in the background as soon as the list shows them, so one click on Download saves at once */
const CN_BLOB = {};
function cnFetchPdf(pdfId){
  if(!CN_BLOB[pdfId]) CN_BLOB[pdfId] = fetch('/_blob/' + pdfId).then(r=>{ if(!r.ok) throw new Error(r.status); return r.blob(); }).catch(e=>{ delete CN_BLOB[pdfId]; throw e; });
  return CN_BLOB[pdfId];
}
function cnPrefetch(){ CONTRACTS.forEach(c=>{ if(c.pdf && c.pdf.id) cnFetchPdf(c.pdf.id).catch(()=>{}); }); }
let CN_DLNS = null;
async function cnDownload(id){
  const c = CONTRACTS.find(x=>x.id===id); if(!c || !c.pdf) return;
  const set = t => { CN_DL[id] = t; renderContractList(); };
  let blob;
  try{ blob = await cnFetchPdf(c.pdf.id); }
  catch(e){ set('The saved PDF couldn’t be loaded. Try again in a moment.'); return; }
  let dl = CN_DLNS; if(!dl){ try{ dl = CN_DLNS = await window.claude.use('downloads'); }catch(e){ dl = null; } }
  if(!dl){ set('Downloads aren’t available in this view. Open the page in claude.ai to download.'); return; }
  try{ await dl.save({filename:cnPdfName(c), data:blob}); set(''); }
  catch(e){ set(e && e.code==='declined' ? '' : e && e.code==='rate_limited' ? 'Another download is waiting for your answer.' : 'The download didn’t start. Try again.'); }
}
async function cnAttach(id, file){
  const c = CONTRACTS.find(x=>x.id===id); if(!c || !file) return;
  if(!/pdf$/i.test(file.type) && !/\.pdf$/i.test(file.name)){ CN_DL[id] = 'Choose a PDF file.'; renderContractList(); return; }
  CN_DL[id] = 'Uploading…'; renderContractList();
  try{
    const pdf = await cnUploadPdf(file);
    const {id:_drop, ...rec} = c;
    await DB.collection('contracts').doc(id).set({...rec, pdf});
    CONTRACTS = CONTRACTS.map(x=>x.id===id ? {...x, pdf} : x); CN_DL[id] = '';
  }catch(e){ CN_DL[id] = e && e.code==='too_large' ? 'That PDF is over 20 MB.' : e && e.code==='quota_or_state' ? 'The page’s file storage is full.' : 'It couldn’t be uploaded. Try again.'; }
  renderContractList();
}
async function removeContractTrades(rec){
  const prefix = `cn-${rec.id}-`;
  for(const [k, evs] of [...TRADES]){
    if(!k.startsWith(rec.pid+'|') || !evs.some(e=>String(e.id).startsWith(prefix))) continue;
    const stock = k.slice(rec.pid.length+1), next = evs.filter(e=>!String(e.id).startsWith(prefix));
    await writeKey(rec.pid, stock, next);
  }
}
async function removeContract(id){
  const rec = CONTRACTS.find(c=>c.id===id); cnDel = null; if(!rec) return;
  try{ await removeContractTrades(rec); await DB.collection('contracts').doc(id).delete(); CONTRACTS = CONTRACTS.filter(c=>c.id!==id);
    if(rec.pdf && rec.pdf.id){ try{ const a = await cnAssets(); if(a) await a.delete(rec.pdf.id); }catch(e){} } }
  catch(e){}
  resetCaches(); renderTabs(); renderSummary(); renderContractList();
}
/* Saved notes show 10 at a time. Paging works on the table's current row order, so sorting by a column re-pages the sorted list. */
const CN_PER = 10; let CN_PAGE = 0;
function cnApplyPage(){
  const tbl = document.querySelector('#cn-list table.cn-table'), nav = document.getElementById('cn-pager');
  if(!tbl || !tbl.tBodies[0]) return;
  const rows = [...tbl.tBodies[0].rows], pages = Math.max(1, Math.ceil(rows.length / CN_PER));
  CN_PAGE = Math.min(Math.max(0, CN_PAGE), pages - 1);
  rows.forEach((r, i)=>{ r.hidden = Math.floor(i / CN_PER) !== CN_PAGE; });
  if(!nav) return;
  const from = CN_PAGE*CN_PER + 1, to = Math.min(rows.length, from + CN_PER - 1);
  const nums = [...Array(pages).keys()].filter(i=>pages <= 7 || i===0 || i===pages-1 || Math.abs(i-CN_PAGE) <= 1);
  let last = -1, btns = '';
  nums.forEach(i=>{ if(i - last > 1) btns += '<span class="flat">…</span>'; btns += `<button type="button" class="pg-n${i===CN_PAGE?' on':''}" data-cn-pg="${i}" ${i===CN_PAGE?'aria-current="page"':''} aria-label="Page ${i+1}">${i+1}</button>`; last = i; });
  nav.innerHTML = `<button type="button" class="btn sm" data-cn-pg="${CN_PAGE-1}" ${CN_PAGE===0?'disabled':''}>← Previous</button>
    <span class="pg-nums">${btns}</span>
    <button type="button" class="btn sm" data-cn-pg="${CN_PAGE+1}" ${CN_PAGE>=pages-1?'disabled':''}>Next →</button>
    <span class="flat pg-info">${from}–${to} of ${rows.length}</span>`;
}
document.addEventListener('click', e=>{ const b = e.target.closest('[data-cn-pg]'); if(!b || b.disabled) return; CN_PAGE = +b.dataset.cnPg; cnApplyPage(); document.querySelector('#cn-list .sec-head')?.scrollIntoView({block:'nearest'}); });
function renderContractList(){
  const box = document.getElementById('cn-list'); if(!box) return;
  const list = CONTRACTS.slice().sort((a,b)=>String(b.date+b.savedAt).localeCompare(String(a.date+a.savedAt)));
  const w = tradeWritable();
  box.innerHTML = `<div class="sec-head"><div><h3>Contract notes saved</h3><div class="note">${list.length ? 'Removing a note removes its trades from the portfolio.' : 'Contract notes you save will be listed here.'}</div></div></div>
    ${list.length ? `<div class="tbl-box"><table class="cn-table"><thead><tr><th>Trade date</th><th>Broker</th><th>Contract note</th><th>Client</th><th>Portfolio</th><th>Trades</th><th>Net amount</th><th>PDF</th><th></th></tr></thead><tbody>
      ${list.map(c=>`<tr><td>${c.date?fmtDate(c.date):'—'}</td><td>${esc(c.broker)}</td><td>${esc(c.cnNo)}</td><td>${esc(c.client)}</td>
        <td>${P(c.pid)?`<button type="button" class="linkbtn" data-view="${esc(c.pid)}">${esc(P(c.pid).name)}</button>`:esc(c.pid)}</td>
        <td>${(c.trades||[]).length}</td><td>${c.totals && c.totals.net!=null ? `${money(Math.abs(c.totals.net))} ${c.totals.payable?'paid':'received'}` : '—'}</td>
        <td class="cn-pdf">${c.pdf && c.pdf.id ? `<span class="cn-pdf-acts"><button type="button" class="btn sm" data-cn-dl="${esc(c.id)}" title="${esc(cnPdfName(c))}"><svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2v8m0 0l-3-3m3 3l3-3M3 13h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg> Download</button></span>`
          : w && ASSETS ? `<button type="button" class="btn sm" data-cn-attach="${esc(c.id)}">Attach PDF</button>` : `<span class="flat" title="This note was saved before PDFs were kept">Not kept</span>`}
          ${CN_DL[c.id] ? `<small class="cn-pdf-msg" role="status">${esc(CN_DL[c.id])}</small>` : ''}</td>
        <td>${!w ? '' : cnDel===c.id ? `<span class="tr-ask">Remove its trades?</span> <button type="button" class="btn danger sm" data-cn-del-yes="${esc(c.id)}">Remove</button> <button type="button" class="btn sm" data-cn-del-no>Keep</button>` : `<button type="button" class="btn sm del" data-cn-del="${esc(c.id)}">Remove</button>`}</td></tr>`).join('')}
    </tbody></table></div>
    ${list.length > CN_PER ? `<nav class="cn-pager" aria-label="Contract notes pages" id="cn-pager"></nav>` : ''}
    <input type="file" id="cn-attach-file" accept="application/pdf,.pdf" hidden>` : ''}`;
  const tbl = box.querySelector('table.cn-table');
  if(tbl){ tbl.addEventListener('rowsorted', cnApplyPage); cnApplyPage(); }
  if(!ASSETS && w) cnAssets().then(a=>{ if(a) renderContractList(); });
  cnPrefetch();
  if(!CN_DLNS) try{ window.claude.use('downloads').then(d=>{ CN_DLNS = d; }).catch(()=>{}); }catch(e){}
}
function renderContractUpload(){
  const box = document.getElementById('cn-body'); if(!box) return;
  box.innerHTML = `
    <div class="cn-steps">
      <label class="fld" for="cn-target"><span>Portfolio</span>
        <select id="cn-target">
          <option value="auto" ${cnTarget==='auto'?'selected':''}>Detect from the client name in the note</option>
          ${PORTFOLIOS.map(p=>`<option value="${esc(p.id)}" ${cnTarget===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}
        </select></label>
      <label class="drop" id="cn-drop" for="cn-file">
        <svg width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 1.5h5.5L13 5v9a1 1 0 01-1 1H4a1 1 0 01-1-1V2.5a1 1 0 011-1z" stroke="currentColor" stroke-width="1.4"/><path d="M9.5 1.5V5H13" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 9h5M5.5 11.5h3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
        <span><b>Choose contract note PDFs</b> (one or many) or drop them here · Emkay, HDFC Securities and other SEBI-format notes</span>
        <input type="file" id="cn-file" accept="application/pdf,.pdf" multiple>
      </label>
    </div>
    ${canSave===true && Object.keys(CN_PW).length ? `<p class="msg cn-pwline">🔑 Passwords remembered for ${Object.keys(CN_PW).map(pid=>esc(P(pid)?.name || pid)).join(', ')}. Notes for these open without asking. <button type="button" class="linkbtn" id="cn-pw-forget">Forget them</button></p>` : ''}
    <div id="cn-queue"></div>
    <div id="cn-preview"></div>`;
  const f = document.getElementById('cn-file'), drop = document.getElementById('cn-drop');
  f.addEventListener('change', ()=>{ cnAddFiles(f.files); f.value = ''; });
  drop.addEventListener('dragover', e=>{ e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', ()=>drop.classList.remove('over'));
  drop.addEventListener('drop', e=>{ e.preventDefault(); drop.classList.remove('over'); cnAddFiles(e.dataTransfer.files); });
  renderCnQueue(); renderContractPreview(); renderContractList();
}
document.addEventListener('change', e=>{ const t = e.target; if(!t.dataset || t.dataset.cnmtf==null || !cnPending || !cnPending.cn) return;
  const r = cnPending.cn.rows[+t.dataset.cnmtf]; if(r){ r.mtf = t.checked; renderContractPreview(); } });
document.addEventListener('change', e=>{ if(e.target.id==='cn-attach-file' && e.target.files && e.target.files[0]) cnAttach(e.target.dataset.for, e.target.files[0]); });
function subscribeContracts(){
  if(!DB) return;
  DB.collection('contracts').onSnapshot(snap=>{ CONTRACTS = snap.docs.filter(d=>d.exists).map(d=>{ const v = {id:d.id, ...thaw(d.data())};
      if(Array.isArray(v.trades)) v.trades = v.trades.map(t=>t && !t.fno && typeof t.stock==='string' ? {...t, stock:fixName(t.stock)} : t);
      return v; });
    if(!['import','tools','reports','audit','analytics'].includes(view)) renderTable();
    if(view==='import' && !cnBusy){ renderContractList(); if(cnPending && cnPending.cn) renderContractPreview(); }
    if(view==='dayreport') renderDayReport(); else if(view==='daytrades') renderDayTrades(); }, ()=>{});
  DB.doc('meta/isin').onSnapshot(s=>{ const m = s.exists ? (thaw(s.data().map)||{}) : {};
    ISINMAP = Object.fromEntries(Object.entries(m).map(([k, v])=>[k, fixName(v)]));
    // store the corrected names once
    if(Object.keys(m).some(k=>m[k]!==ISINMAP[k]) && canSave===true) DB.doc('meta/isin').set({map:ISINMAP, updatedAt:new Date().toISOString()}).catch(()=>{}); }, ()=>{});
  DB.collection('audits').onSnapshot(snap=>{ AUDITS = snap.docs.filter(d=>d.exists).map(d=>({id:d.id, ...thaw(d.data())})); if(view==='audit') renderAudit(); }, ()=>{});
  DB.doc('meta/indices').onSnapshot(s=>{ const d = s.exists ? s.data() : null; IDXSEL_DB = d && Array.isArray(d.list) && d.list.length ? thaw(d.list) : null; if(!idxPick) renderIdx(); }, ()=>{});
  DB.doc('meta/mtf').onSnapshot(s=>{ const d = s.exists ? s.data() : {}; MTFCFG = thaw(d.cfg)||{}; MTF_PATCHES = Array.isArray(d.patches) ? thaw(d.patches) : [];
    const pt = mtfApplyPatch(Array.isArray(d.lots) ? thaw(d.lots) : []); MTFLOTS = pt.lots; if(pt.changed) mtfPersistPatch();
    [SERIES, SERIES_ALL].forEach(o=>{ for(const k in o) if(k.endsWith('|mtf')) delete o[k]; });
    if(view==='analytics' && anType==='mtf'){ try{ renderAnalysis(); }catch(e){} }
    try{ renderSummary(); if(view==='dayreport') renderDayReport(); }catch(e){}
    if(assetType==='mtf' && !mtfSetOpen && !mtfMode) renderTable(); }, ()=>{});
  DB.doc('meta/chartcache').onSnapshot(s=>{ if(s.exists){ CHJ.at = s.data().at || null; } }, ()=>{});
  DB.collection('cnpass').onSnapshot(snap=>{ const m = {}; snap.docs.forEach(d=>{ if(d.exists){ const v = d.data(); if(v && v.pw) m[d.id] = String(v.pw); } }); const had = Object.keys(CN_PW).length; CN_PW = m; if(view==='import' && !cnBusy && !cnPending && had !== Object.keys(m).length) renderContractUpload(); }, ()=>{});
}
document.addEventListener('click', e=>{
  const t = e.target;
  if(t.closest('#cn-save')){ saveContract(); return; }
  if(t.closest('#cn-cancel')){ if(cnQueue.length || cnBatch > 1) cnSkip(); else { cnPending = null; renderContractPreview(); } return; }
  if(t.closest('#cn-pw-forget')){ cnForgetPw(); return; }
  if(t.closest('#cn-pw-go')){ const pw = document.getElementById('cn-pw').value; const f = cnPending && cnPending.file; if(f) handleContractFile(f, pw); return; }
  const d = t.closest('[data-cn-del]'); if(d){ cnDel = d.dataset.cnDel; renderContractList(); return; }
  if(t.closest('[data-cn-del-no]')){ cnDel = null; renderContractList(); return; }
  const y = t.closest('[data-cn-del-yes]'); if(y){ removeContract(y.dataset.cnDelYes); return; }
  const dlb = t.closest('[data-cn-dl]'); if(dlb){ cnDownload(dlb.dataset.cnDl); return; }
  const at = t.closest('[data-cn-attach]'); if(at){ const f = document.getElementById('cn-attach-file'); if(f){ f.dataset.for = at.dataset.cnAttach; f.value = ''; f.click(); } return; }
});
document.addEventListener('keydown', e=>{ if(e.key==='Enter' && e.target && e.target.id==='cn-pw'){ e.preventDefault(); document.getElementById('cn-pw-go').click(); } });
document.addEventListener('change', e=>{
  const t = e.target;
  if(t.id==='cn-target'){ cnTarget = t.value; return; }
  if(t.id==='cn-pw-rem'){ cnRemember = t.checked; return; }
  if(t.id==='cn-pf' && cnPending && cnPending.cn){ cnPending.pid = t.value; cnPending.detected = false; cnPending.cn.rows.forEach((r,i)=>{ cnPending.map[i] = matchStockFor(r, t.value) || '__new__:'+titleCase(r.name); }); renderContractPreview(); return; }
  if(t.classList && t.classList.contains('cn-map') && cnPending){ cnPending.map[+t.dataset.cnrow] = t.value; renderContractPreview(); }
  if(t.dataset && t.dataset.cnmtf != null && cnPending && cnPending.cn){ const r = cnPending.cn.rows[+t.dataset.cnmtf]; if(r){ r.mtf = t.checked; renderContractPreview(); } }
});

/* ================================================================
   ROUTING & EVENTS
   ================================================================ */
function toggleRow(type, key){
  const k = type+'|'+key;
  if(expanded.has(k)) expanded.delete(k); else expanded.add(k);
  renderTable();
  const tr = document.querySelector(`#tbl tbody tr[data-type="${type}"][data-key="${window.CSS && CSS.escape ? CSS.escape(key) : key.replace(/"/g,'\\"')}"]`);
  if(tr) tr.focus({preventScroll:true});
}
/* fromHash: the address already shows this page (Back/Forward, first load). replace: change the address
   without a new Back step (a removed portfolio, arrow keys through the tabs). Otherwise Back returns here. */
function setView(v, fromHash, replace){
  if(v==='analysis') v = 'analytics';
  view = VIEWS.includes(v) ? v : 'all';
  importFresh = true;
  if(!fromHash){
    if(window.ATCRouter) ATCRouter.trackerNavigated(view, replace);   // the website's router (routes/router.js)
    else if(window.ATCNav) ATCNav.go('#'+view, replace);
    else { try{ history.replaceState(null,'','#'+view); }catch(e){ location.hash = view; } }
  }
  renderAll();
}
function setAsset(a){ assetType = a; try{ localStorage.setItem('rdv-asset', a); }catch(e){} renderTable(); }
/* New accounts start with the demo portfolio: a note says what it is, with a button to remove it */
let demoAsk = false, demoBusy = false;
function renderDemoNote(){
  const box = document.getElementById('demo-note'); if(!box) return;
  const show = !!P(DEMO_PID) && canSave===true;
  box.hidden = !show; if(!show){ box.innerHTML = ''; return; }
  box.innerHTML = `<div class="dn-text"><b>This is a demo portfolio.</b> It has sample trades so you can see how the tracker works. When you are ready, remove it and add your own portfolio (Import → New portfolio).</div>
    <div class="dn-act">${demoAsk
      ? `<span class="dn-q">Remove the demo portfolio and its sample trades?</span><button type="button" class="btn danger" data-demo-rm-yes ${demoBusy?'disabled':''}>${demoBusy?'Removing…':'Remove'}</button><button type="button" class="btn" data-demo-rm-no ${demoBusy?'disabled':''}>Keep</button>`
      : `<button type="button" class="btn" data-demo-rm>Remove demo portfolio</button>`}</div>`;
}
document.addEventListener('click', async e=>{
  if(e.target.closest('[data-demo-rm]')){ demoAsk = true; renderDemoNote(); return; }
  if(e.target.closest('[data-demo-rm-no]')){ demoAsk = false; renderDemoNote(); return; }
  if(e.target.closest('[data-demo-rm-yes]')){
    demoBusy = true; renderDemoNote();
    try{ await dropPortfolioData(DEMO_PID); demoAsk = false; if(view===DEMO_PID) setView('all', false, true); }
    catch(err){ alert((err && err.message) || 'The demo portfolio could not be removed. Try again.'); }
    demoBusy = false; renderDemoNote();
  }
});
function renderAll(){
  try{ renderDemoNote(); }catch(e){}
  try{ syncCaBtn(); }catch(e){}
  try{ syncMnav(); }catch(e){}
  try{ renderIdx(); }catch(e){}
  renderTabs(); renderSummary();
  const an = view==='analytics', misc = TOP_VIEWS.includes(view) && !an;
  document.querySelectorAll('.tn-item,.tn-mi').forEach(b=>{ if(b.dataset.view===view) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current'); });
  { const mi = document.querySelector('.tn-mi[aria-current="page"]'), dl = document.getElementById('tn-drop-l'), db = document.getElementById('tn-drop');
    if(dl) dl.textContent = mi ? mi.querySelector('b').textContent : 'More';
    if(db){ if(mi) db.setAttribute('aria-current','page'); else db.removeAttribute('aria-current'); } }
  try{ const cur = document.querySelector('.tn-item[aria-current="page"]'); if(cur) cur.scrollIntoView({block:'nearest', inline:'nearest'}); }catch(e){}
  document.getElementById('summary').hidden = misc;
  document.getElementById('misc').hidden = !misc;
  document.getElementById('analysis').hidden = !an;
  document.getElementById('holdings').hidden = an || misc;
  if(an) renderAnalysis(); else if(misc) renderMisc(); else renderTable();
  checkMini();
}

/* "More" dropdown in the top bar: Reports, Audit, Tools, Day trades, Help */
function tnMenu(open){
  const m = document.getElementById('tn-menu'), b = document.getElementById('tn-drop'); if(!m || !b) return;
  if(open){
    const r = b.getBoundingClientRect(); m.hidden = false;
    const w = m.offsetWidth, left = Math.max(8, Math.min(r.left, innerWidth - w - 8));
    m.style.left = left + 'px'; m.style.top = (r.bottom + 6) + 'px';
    b.setAttribute('aria-expanded', 'true');
    (m.querySelector('.tn-mi[aria-current="page"]') || m.querySelector('.tn-mi')).focus();
  } else { m.hidden = true; b.setAttribute('aria-expanded', 'false'); }
}
document.addEventListener('click', e=>{
  const b = e.target.closest && e.target.closest('#tn-drop');
  if(b){ tnMenu(document.getElementById('tn-menu').hidden); return; }
  const m = document.getElementById('tn-menu');
  if(m && !m.hidden && !(e.target.closest && e.target.closest('#tn-menu'))) tnMenu(false);
  if(e.target.closest && e.target.closest('.tn-mi')) setTimeout(()=>tnMenu(false), 0);
}, true);
document.addEventListener('keydown', e=>{
  const m = document.getElementById('tn-menu'); if(!m || m.hidden) return;
  if(e.key==='Escape'){ tnMenu(false); document.getElementById('tn-drop').focus(); return; }
  if(e.key==='ArrowDown' || e.key==='ArrowUp'){ e.preventDefault(); const its = [...m.querySelectorAll('.tn-mi')], i = its.indexOf(document.activeElement);
    its[(i + (e.key==='ArrowDown' ? 1 : -1) + its.length) % its.length].focus(); }
});
addEventListener('resize', ()=>tnMenu(false));
addEventListener('scroll', ()=>{ const m = document.getElementById('tn-menu'); if(m && !m.hidden) tnMenu(false); }, {passive:true});
let collapsed = false;
try{ collapsed = localStorage.getItem('rdv-side') === 'collapsed'; }catch(e){}
function applySide(){
  document.documentElement.classList.toggle('side-collapsed', collapsed);
  const b = document.getElementById('side-toggle'), label = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
  b.setAttribute('aria-expanded', String(!collapsed)); b.setAttribute('aria-label', label); b.title = label;
}
applySide();

const toTop = () => { try{ window.scrollTo({top:0, behavior:'smooth'}); }catch(e){} };
/* Investment-type tabs: drag left/right with the mouse to scroll. A drag of more
   than a few pixels swallows the click that follows, so it doesn't switch tabs. */
(function(){
  let drag = null, moved = false;
  document.addEventListener('pointerdown', e=>{
    if(e.pointerType !== 'mouse' || e.button !== 0) return;
    const box = e.target.closest('.atabs');
    if(!box || box.scrollWidth <= box.clientWidth) return;
    drag = {box, x:e.clientX, left:box.scrollLeft, id:e.pointerId}; moved = false;
  });
  document.addEventListener('pointermove', e=>{
    if(!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if(!moved && Math.abs(dx) < 5) return;
    if(!moved){ moved = true; drag.box.classList.add('dragging'); try{ drag.box.setPointerCapture(drag.id); }catch(err){} }
    drag.box.scrollLeft = drag.left - dx;
    e.preventDefault();
  });
  const end = e=>{
    if(!drag || (e && e.pointerId !== drag.id)) return;
    drag.box.classList.remove('dragging');
    try{ drag.box.releasePointerCapture(drag.id); }catch(err){}
    drag = null;
    if(moved) setTimeout(()=>{ moved = false; }, 0);
  };
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
  document.addEventListener('click', e=>{
    if(moved && e.target.closest('.atabs')){ e.stopPropagation(); e.preventDefault(); moved = false; }
  }, true);
  document.addEventListener('dragstart', e=>{ if(e.target.closest && e.target.closest('.atabs')) e.preventDefault(); });
})();
document.addEventListener('click', e=>{
  if(e.target.closest('#side-toggle')){
    collapsed = !collapsed; applySide(); PANEL.autoSide = false; panelRelayout();
    try{ localStorage.setItem('rdv-side', collapsed ? 'collapsed' : 'open'); }catch(err){}
    return;
  }
  const go = e.target.closest('[data-go-type]');
  if(go){ assetType = go.dataset.goType; try{ localStorage.setItem('rdv-asset', assetType); }catch(err){} setView(go.dataset.goPf); toTop(); return; }
  const v = e.target.closest('[data-view]');
  if(v){ closeDrawer(); setView(v.dataset.view); toTop(); return; }
  const at = e.target.closest('[data-atype]');
  if(at){ setAsset(at.dataset.atype); return; }
  const gt = e.target.closest('tbody tr[data-goto]');
  if(gt){ setAsset(gt.dataset.goto); return; }
  const s = e.target.closest('[data-sort]');
  if(e.target.closest('#act-mtf')){ const m = document.getElementById('act-menu'); m.hidden = true; document.getElementById('act-btn').setAttribute('aria-expanded','false'); }
  if(e.target.closest('[data-mtf-set]')){ mtfSetOpen = !mtfSetOpen; mtfMsg = ''; renderTable(); return; }
  if(e.target.closest('[data-mtf-add]')){ mtfMode = 'form'; mtfEdit = null; mtfMsg = ''; renderTable(); return; }
  if(e.target.closest('[data-mtf-pastebtn]')){ mtfMode = 'paste'; mtfPaste = null; mtfMsg = ''; renderTable(); setTimeout(()=>{ const t = document.getElementById('mtf-paste'); if(t) t.focus(); }); return; }
  const me = e.target.closest('[data-mtf-edit]'); if(me){ mtfMode = 'form'; mtfEdit = me.dataset.mtfEdit; mtfMsg = ''; renderTable(); document.getElementById('mtf-panel').scrollIntoView({block:'nearest'}); return; }
  if(e.target.closest('[data-mtf-close]')){ mtfMode = ''; mtfEdit = null; mtfPaste = null; renderTable(); return; }
  if(e.target.closest('[data-mtf-fsave]')){ mtfSaveForm(); return; }
  const md2 = e.target.closest('[data-mtf-del]'); if(md2){ mtfDelete(md2.dataset.mtfDel); return; }
  if(e.target.closest('[data-mtf-read]')){ const t = document.getElementById('mtf-paste'), txt = t ? t.value : ''; mtfPaste = mtfParse(txt); renderTable(); const t2 = document.getElementById('mtf-paste'); if(t2) t2.value = txt; return; }
  if(e.target.closest('[data-mtf-addp]')){ mtfAddPasted(); return; }
  if(e.target.closest('[data-mtf-save]')){ mtfSaveCfg(); return; }
  if(s){ const k = s.dataset.sort; if(k===effSort || SORT_ALIAS[effSort]===k) setSort(effSort, -sortDirFor()); else setSort(k); return; }
  const cs = e.target.closest('[data-csort]');
  if(cs){ const k = cs.dataset.csort; if(k===cmpKey) cmpDir*=-1; else { cmpKey=k; cmpDir = k==='name'?1:-1; }
    renderCompare(); return; }
  const rg = e.target.closest('[data-range]');
  if(rg){ anRange = +rg.dataset.range; try{ localStorage.setItem('rdv-range', String(anRange)); }catch(err){}
    document.querySelectorAll('#an-range button').forEach(b=>b.setAttribute('aria-pressed', String(b===rg)));
    updateCharts(); return; }
  const pr = e.target.closest('tbody tr[data-pf]');
  if(pr){ setView(pr.dataset.pf); toTop(); return; }
  const srow = e.target.closest('tbody tr[data-slbmrow]');
  if(srow && !e.target.closest('a,button,input,select')){ const k = srow.dataset.slbmrow; SLBM_OPEN.has(k) ? SLBM_OPEN.delete(k) : SLBM_OPEN.add(k); SLBL.del = ''; renderTable(); return; }
  const frow = e.target.closest('tbody tr[data-fnorow]');
  if(frow && !e.target.closest('a,button,input,select')){ const k = frow.dataset.fnorow; FNO_OPEN.has(k) ? FNO_OPEN.delete(k) : FNO_OPEN.add(k); renderTable(); return; }
  const mrow = e.target.closest('tbody tr[data-mtfrow]');
  if(mrow && !e.target.closest('a,button,input,select')){ const k = mrow.dataset.mtfrow; MTF_OPEN.has(k) ? MTF_OPEN.delete(k) : MTF_OPEN.add(k); renderTable(); return; }
  const r = e.target.closest('tbody tr[data-key]');
  if(r){ toggleRow(r.dataset.type, r.dataset.key); return; }
  if(e.target.closest('#d-close') || e.target.id==='overlay') closeDrawer();
});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape') closeDrawer();
  const row = e.target.closest && e.target.closest('tbody tr[tabindex]');
  if(row && (e.key==='Enter' || e.key===' ')){
    e.preventDefault();
    if(row.dataset.slbmrow){ const k = row.dataset.slbmrow; SLBM_OPEN.has(k) ? SLBM_OPEN.delete(k) : SLBM_OPEN.add(k); renderTable(); }
    else if(row.dataset.fnorow){ const k = row.dataset.fnorow; FNO_OPEN.has(k) ? FNO_OPEN.delete(k) : FNO_OPEN.add(k); renderTable(); }
    else if(row.dataset.mtfrow){ const k = row.dataset.mtfrow; MTF_OPEN.has(k) ? MTF_OPEN.delete(k) : MTF_OPEN.add(k); renderTable(); }
    else if(row.dataset.key) toggleRow(row.dataset.type, row.dataset.key);
    else if(row.dataset.pf) setView(row.dataset.pf);
    else if(row.dataset.goto) setAsset(row.dataset.goto);
  }
  if(e.target.classList && e.target.classList.contains('tab') && ['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();
    const fwd = e.key==='ArrowRight'||e.key==='ArrowDown';
    const L = SIDE_VIEWS, i = Math.max(0, L.indexOf(view)), n = L[(i + (fwd?1:L.length-1)) % L.length];
    setView(n, false, true); document.getElementById('tab-'+n).focus();
  }
});
/* Compact summary bar: slides in once the full summary scrolls under the header.
   It is fixed, so it never changes the page height and cannot block scrolling. */
let miniTick = false;
function checkMini(){
  miniTick = false;
  const el = document.getElementById('summary'), bar = document.getElementById('mini');
  const hdr = stickBottom();
  bar.classList.toggle('show', !el.hidden && el.getBoundingClientRect().bottom < hdr);
  stickHead();
}
/* The table box scrolls sideways, so CSS sticky can't pin its header to the page. Moving the real header
   with the scroll made it jiggle, so instead a copy of the header (column names + total row) sits in a
   fixed bar right under the top bar / compact summary. Being fixed, it stays perfectly still while the page
   scrolls; it follows the table's sideways scroll, and its column names still sort the table. */
let floatDirty = true;
/* The index strip sticks under the top bar; the compact summary and the floating table header sit below it. */
function stickBottom(){
  const tb = document.querySelector('.topbar'), t = tb ? tb.getBoundingClientRect().bottom : 0, s = document.getElementById('idx-strip'), tape = document.getElementById('idx-tape');
  const show = !!(s && tape && !s.hidden && s.children.length && window.scrollY > 0 && s.getBoundingClientRect().bottom < t + 4);
  if(show !== tape.classList.contains('show')){ tape.classList.toggle('show', show); tape.setAttribute('aria-hidden', String(!show)); if(show) renderTape(); }
  const h = show ? tape.offsetHeight + 'px' : '0px';
  if(document.documentElement.style.getPropertyValue('--idx-h') !== h) document.documentElement.style.setProperty('--idx-h', h);
  return show ? Math.max(t, 0) + tape.offsetHeight : t;
}
/* Fill the ticker. Prices change every few seconds: only the numbers are swapped then, so the band keeps running smoothly. */
let tapeKey = '';
function renderTape(){
  const tr = document.getElementById('idx-tape-track'); if(!tr) return;
  const items = idxSel().map(sym=>{
    const v = idxVal(sym), fx = sym.startsWith('FX:'), fmt = fx ? (x=>(+x).toFixed(4)) : (x=>idxNum.format(x));
    if(!v) return {sym, n:IDX_LABEL[sym], v:'—', c:'', t:'flat'};
    const ch = v.prev ? v.ltp - v.prev : 0, pc = v.prev ? ch/v.prev*100 : 0;
    return {sym, n:IDX_LABEL[sym], v:(fx?'₹':'')+fmt(v.ltp), c:`${ch>0?'▲':ch<0?'▼':''} ${ch>0?'+':''}${fmt(ch)} (${pc>0?'+':''}${pc.toFixed(2)}%)`, t:tone(ch)};
  });
  const key = items.map(i=>i.sym).join('|');
  if(key !== tapeKey){
    tapeKey = key;
    const one = items.map(i=>`<span class="idx-ti" data-ts="${esc(i.sym)}"><span class="tn">${esc(i.n||i.sym)}</span><b class="tv"></b><span class="tc"></span></span>`).join('');
    tr.innerHTML = `<div class="idx-tape-set">${one}</div><div class="idx-tape-set" aria-hidden="true">${one}</div>`;
  }
  items.forEach(i=>tr.querySelectorAll(`[data-ts="${CSS.escape(i.sym)}"]`).forEach(el=>{
    const v = el.querySelector('.tv'), c = el.querySelector('.tc');
    if(v.textContent !== i.v) v.textContent = i.v;
    if(c.textContent !== i.c) c.textContent = i.c;
    const cls = 'tc ' + i.t; if(c.className !== cls) c.className = cls;
  }));
  tapeRun();
}
/* The band runs by itself (about 45 px a second). Drag it, use the trackpad / Shift + mouse wheel, or the ‹ › buttons to move it by hand;
   it stops while the mouse is over it and starts again a few seconds after you let go. */
const TAPE = {x:0, last:0, raf:0, hover:false, hold:0, drag:null, anim:null, moved:false,
  still: (()=>{ try{ return matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){ return false; } })()};
function tapeRun(){ if(!TAPE.raf) TAPE.raf = requestAnimationFrame(tapeStep); }
function tapeStep(ts){
  TAPE.raf = 0;
  const tape = document.getElementById('idx-tape'), tr = document.getElementById('idx-tape-track');
  if(!tape || !tape.classList.contains('show') || !tr.firstElementChild){ TAPE.last = 0; return; }
  const dt = TAPE.last ? Math.min(0.1, (ts - TAPE.last)/1000) : 0; TAPE.last = ts;
  if(TAPE.anim){ const k = Math.min(1, (ts - TAPE.anim.t0)/320), e = 1 - Math.pow(1-k, 3);
    TAPE.x = TAPE.anim.from + (TAPE.anim.to - TAPE.anim.from)*e; if(k>=1) TAPE.anim = null; }
  else if(!TAPE.drag && !TAPE.hover && !TAPE.still && Date.now() > TAPE.hold) TAPE.x -= 45*dt;
  const W = tr.firstElementChild.getBoundingClientRect().width;
  if(W){ while(TAPE.x <= -W){ TAPE.x += W; if(TAPE.anim){ TAPE.anim.from += W; TAPE.anim.to += W; } if(TAPE.drag) TAPE.drag.x0 += W; }
         while(TAPE.x > 0){ TAPE.x -= W; if(TAPE.anim){ TAPE.anim.from -= W; TAPE.anim.to -= W; } if(TAPE.drag) TAPE.drag.x0 -= W; } }
  tr.style.transform = `translateX(${TAPE.x.toFixed(1)}px)`;
  tapeRun();
}
function tapeNudge(dx){ TAPE.anim = {from:TAPE.x, to:TAPE.x + dx, t0:performance.now()}; TAPE.hold = Date.now() + 4000; tapeRun(); }
(()=>{
  const tape = document.getElementById('idx-tape'), view = document.getElementById('idx-tape-view');
  tape.addEventListener('click', e=>{ const b = e.target.closest('[data-tn]'); if(b) tapeNudge(+b.dataset.tn * Math.max(200, view.clientWidth*0.6)); });
  view.addEventListener('mouseenter', ()=>{ TAPE.hover = true; });
  view.addEventListener('mouseleave', ()=>{ TAPE.hover = false; TAPE.hold = Math.max(TAPE.hold, Date.now() + 800); });
  view.addEventListener('pointerdown', e=>{ if(e.button) return; TAPE.drag = {id:e.pointerId, sx:e.clientX, x0:TAPE.x}; TAPE.anim = null; TAPE.moved = false; });
  view.addEventListener('pointermove', e=>{
    const d = TAPE.drag; if(!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.sx;
    if(!TAPE.moved && Math.abs(dx) > 4){ TAPE.moved = true; view.classList.add('drag'); try{ view.setPointerCapture(e.pointerId); }catch(_){} }
    if(TAPE.moved){ TAPE.x = d.x0 + dx; tapeRun(); }
  });
  const end = e=>{ if(!TAPE.drag || TAPE.drag.id !== e.pointerId) return; TAPE.drag = null; view.classList.remove('drag'); TAPE.hold = Date.now() + 3000; };
  view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
  view.addEventListener('click', ()=>{ if(TAPE.moved){ TAPE.moved = false; return; } window.scrollTo({top:0, behavior:'smooth'}); });
  view.addEventListener('wheel', e=>{
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if(!dx) return; e.preventDefault(); TAPE.anim = null; TAPE.x -= dx; TAPE.hold = Date.now() + 3000; tapeRun();
  }, {passive:false});
})();
function stickHead(){
  const fl = document.getElementById('tot-float'), tbl = document.getElementById('tbl'), hd = tbl && tbl.tHead;
  if(!fl) return;
  if(!hd || document.getElementById('holdings').hidden){ fl.hidden = true; return; }
  const box = tbl.parentElement, bar = document.getElementById('mini');
  const top = bar.classList.contains('show') ? (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight - 1 : stickBottom();
  const hr = hd.getBoundingClientRect(), br = box.getBoundingClientRect();
  if(!(hr.top < top && br.bottom > top + hr.height + 24)){ fl.hidden = true; return; }
  if(floatDirty || fl.hidden){
    const ft = document.getElementById('tbl-float'), ws = [...hd.rows[0].cells].map(c=>c.getBoundingClientRect().width);
    ft.className = tbl.className; ft.style.width = tbl.getBoundingClientRect().width + 'px';
    ft.innerHTML = `<colgroup>${ws.map(w=>`<col style="width:${w}px">`).join('')}</colgroup>` + hd.outerHTML.replace(/\sid="[^"]*"/g, '');
    floatDirty = false;
  }
  const t = top + 'px', l = br.left + 'px', w = box.clientWidth + 'px';
  if(fl.style.top!==t) fl.style.top = t; if(fl.style.left!==l) fl.style.left = l; if(fl.style.width!==w) fl.style.width = w;
  fl.hidden = false;
  document.getElementById('tot-float-in').scrollLeft = box.scrollLeft;
}
window.addEventListener('resize', ()=>{ floatDirty = true; stickHead(); });
try{ const tb = document.getElementById('tbl');
  tb.parentElement.addEventListener('scroll', ()=>{ const fi = document.getElementById('tot-float-in'); if(fi) fi.scrollLeft = tb.parentElement.scrollLeft; }, {passive:true}); }catch(e){}
window.addEventListener('scroll', ()=>{ if(!miniTick){ miniTick = true; requestAnimationFrame(checkMini); } }, {passive:true});
window.addEventListener('resize', checkMini);
try{ const box = document.querySelector('#holdings .tbl-box');
  new ResizeObserver(()=>box.style.setProperty('--boxw', box.clientWidth+'px')).observe(box); }catch(e){}
document.getElementById('act-btn').addEventListener('click', e=>{
  const m = document.getElementById('act-menu'), open = m.hidden; m.hidden = !open; e.currentTarget.setAttribute('aria-expanded', String(open));
  if(open) document.getElementById('opt-zero').focus();
});
document.getElementById('sort-btn').addEventListener('click', e=>{
  const m = document.getElementById('sort-menu'), open = m.hidden; renderSortMenu(); m.hidden = !open; e.currentTarget.setAttribute('aria-expanded', String(open));
  const am = document.getElementById('act-menu'); if(open && !am.hidden){ am.hidden = true; document.getElementById('act-btn').setAttribute('aria-expanded','false'); }
  if(open){ const f = m.querySelector('[aria-checked="true"]'); if(f) f.focus(); }
});
document.getElementById('sort-menu').addEventListener('click', e=>{
  const it = e.target.closest('[data-so]');
  if(it){ const k = it.dataset.so; if(k===sortKey || (k==='name' && sortKey==='label')) return; setSort(k); const f = document.getElementById('sort-menu').querySelector('[aria-checked="true"]'); if(f) f.focus(); return; }
  const dr = e.target.closest('[data-sod]');
  if(dr){ setSort(sortKey, +dr.dataset.sod); }
});
document.addEventListener('pointerdown', e=>{ const m = document.getElementById('sort-menu'); if(!m.hidden && !e.target.closest('#sort-wrap')){ m.hidden = true; document.getElementById('sort-btn').setAttribute('aria-expanded','false'); } });
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ const m = document.getElementById('sort-menu'); if(!m.hidden){ m.hidden = true; document.getElementById('sort-btn').setAttribute('aria-expanded','false'); document.getElementById('sort-btn').focus(); } } });
renderSortMenu();
document.addEventListener('click', e=>{ const m = document.getElementById('act-menu'); if(!m.hidden && !e.target.closest('.actions:not(#sort-wrap)')){ m.hidden = true; document.getElementById('act-btn').setAttribute('aria-expanded','false'); } });
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ const m = document.getElementById('act-menu'); if(!m.hidden){ m.hidden = true; document.getElementById('act-btn').setAttribute('aria-expanded','false'); document.getElementById('act-btn').focus(); } } });
document.getElementById('opt-zero').addEventListener('change', e=>{
  showZero = e.target.checked; try{ localStorage.setItem('rdv-zero', showZero ? 'on' : 'off'); }catch(err){}
  resetCaches(); renderAll();
});
document.getElementById('q').addEventListener('input', e=>{ query = e.target.value; renderTable(); });
document.getElementById('an-pf').addEventListener('change', e=>{ anPf = e.target.value; renderAnalysis(); });
document.getElementById('an-type').addEventListener('change', e=>{ anType = e.target.value; try{ localStorage.setItem('rdv-antype', anType); }catch(x){} updateCharts(); renderPerf(); });
(()=>{ const pp = document.getElementById('perf-panel'); if(!pp) return;
  pp.addEventListener('click', e=>{
    const k = e.target.closest('[data-perf-kind]'); if(k){ PERF.kind = k.dataset.perfKind; renderPerf(); return; }
    if(e.target.closest('[data-perf-kite]')){ const d = perfData(); pxFromKite(d.rows.filter(r=>r.miss).map(r=>[r.id, r.name])); }
  });
  pp.addEventListener('change', e=>{ const t = e.target;
    if(t.matches('[data-perf-m]')) PERF.m = t.value;
    else if(t.matches('[data-perf-y]')) PERF.y = +t.value;
    else if(t.matches('[data-perf-fy]')) PERF.fy = +t.value;
    else if(t.matches('[data-perf-from]')) PERF.from = t.value;
    else if(t.matches('[data-perf-to]')) PERF.to = t.value;
    else return;
    t.blur(); renderPerf(); });
})();
mergePortfolios();
if(window.ATCRouter){
  const shown = ATCRouter.attachTracker({
    view: () => view,
    hasView: v => VIEWS.includes(v),
    viewName: id => (P(id) || {}).name || '',
    ready: () => dbState !== 'loading',
    show: v => { closeDrawer(true); setView(v, true); },
    stocksReady: () => dbState !== 'loading' && (tradesIn || !DB),
    hasStock: (type, key) => !!T(type) && rawOf(type, key).length > 0,
    openStock: (type, key) => openDrawer(type, key, true),
    closeStock: () => closeDrawer(true),
  });
  if(!shown) renderAll();
} else {
  window.addEventListener('hashchange', ()=>{ closeDrawer(); setView(location.hash.slice(1), true); });
  setView(location.hash.slice(1) || 'all', true);
}
renderAsof();
initDb();
