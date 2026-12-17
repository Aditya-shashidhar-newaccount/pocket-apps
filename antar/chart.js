// Antar — sidereal (Lahiri) birth chart, Vimshottari dasha and practice suggestions.
// Uses the Swiss Ephemeris (WebAssembly build @swisseph/browser, Moshier mode, AGPL-3.0) and falls back to astronomy-engine (MIT) if WebAssembly is unavailable.
(function(){
const SIGNS=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const RASHI=['Mesha','Vrishabha','Mithuna','Karka','Simha','Kanya','Tula','Vrishchika','Dhanu','Makara','Kumbha','Meena'];
const LORD=['mars','venus','mercury','moon','sun','mercury','venus','mars','jupiter','saturn','saturn','jupiter'];
const NAK=[['Ashwini','the Ashwini Kumaras, divine healers'],['Bharani','Yama, lord of dharma'],['Krittika','Agni, fire'],['Rohini','Brahma (Prajapati), the creator'],['Mrigashira','Soma, the moon'],['Ardra','Rudra'],['Punarvasu','Aditi, mother of the gods'],['Pushya','Brihaspati, the guru'],['Ashlesha','the Nagas, serpent deities'],['Magha','the Pitris, ancestors'],['Purva Phalguni','Bhaga, joy'],['Uttara Phalguni','Aryaman, friendship'],['Hasta','Savitri, the sun\'s light'],['Chitra','Tvashtri (Vishvakarma), the divine craftsman'],['Swati','Vayu, wind'],['Vishakha','Indra and Agni'],['Anuradha','Mitra, friendship'],['Jyeshtha','Indra'],['Mula','Nirriti'],['Purva Ashadha','Apas, the waters'],['Uttara Ashadha','the Vishvedevas'],['Shravana','Vishnu'],['Dhanishta','the eight Vasus'],['Shatabhisha','Varuna'],['Purva Bhadrapada','Aja Ekapada'],['Uttara Bhadrapada','Ahir Budhnya'],['Revati','Pushan, the nourisher']];
const DASHA=[['ketu',7],['venus',20],['sun',6],['moon',10],['mars',7],['rahu',18],['jupiter',16],['saturn',19],['mercury',17]];
const EXALT={sun:0,moon:1,mars:9,mercury:5,jupiter:3,venus:11,saturn:6,rahu:1,ketu:7};
const DEBIL={sun:6,moon:7,mars:3,mercury:11,jupiter:9,venus:5,saturn:0,rahu:7,ketu:1};
const OWN={sun:[4],moon:[3],mars:[0,7],mercury:[2,5],jupiter:[8,11],venus:[1,6],saturn:[9,10],rahu:[],ketu:[]};
const ORDER=['sun','moon','mars','mercury','jupiter','venus','saturn','rahu','ketu'];
const norm=x=>((x%360)+360)%360;
let swe=null,SE=null,AE=null,engine='';
async function load(){if(engine)return engine;
 try{SE=await import('./vendor/swisseph-browser.js');swe=new SE.SwissEphemeris();await swe.init(new URL('vendor/swisseph.wasm',location.href).href);swe.setSiderealMode(SE.SiderealMode.Lahiri);engine='Swiss Ephemeris';return engine}catch(e){console.warn('Swiss Ephemeris unavailable, using astronomy-engine',e)}
 await new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/astronomy.browser.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});AE=window.Astronomy;engine='astronomy-engine';return engine}
function lahiri(jdUT){const y=(jdUT-2451545)/365.25;return 23.85306+y*0.0139694} // fallback approximation, within ~0.01°
function positions(dateUTC,lat,lon){
 const out={};
 if(swe){const jd=swe.dateToJulianDay(dateUTC);const F=SE.CalculationFlag.Sidereal|SE.CalculationFlag.Speed;
  const ids={sun:0,moon:1,mercury:2,venus:3,mars:4,jupiter:5,saturn:6,rahu:10};
  for(const [k,id] of Object.entries(ids)){const r=swe.calculatePosition(jd,id,F);out[k]={lon:norm(r.longitude),retro:r.longitudeSpeed<0}}
  out.ketu={lon:norm(out.rahu.lon+180),retro:true};out.rahu.retro=true;
  if(lat!=null){const h=swe.calculateHouses(jd,lat,lon);out.asc={lon:norm(h.ascendant-swe.getAyanamsa(jd))}}
  out.ayanamsa=swe.getAyanamsa(jd);out.jd=jd;return out}
 const A=AE,t=A.MakeTime(dateUTC),jd=t.ut+2451545,ay=lahiri(jd);
 const J2K=b=>A.Ecliptic(A.GeoVector(b,t,true)).elon;
 const bodies={sun:A.Body.Sun,moon:A.Body.Moon,mercury:A.Body.Mercury,venus:A.Body.Venus,mars:A.Body.Mars,jupiter:A.Body.Jupiter,saturn:A.Body.Saturn};
 for(const [k,b] of Object.entries(bodies)){const l=J2K(b);const t2=A.MakeTime(new Date(dateUTC.getTime()+864e5));const l2=A.Ecliptic(A.GeoVector(b,t2,true)).elon;let d=l2-l;if(d>180)d-=360;if(d<-180)d+=360;out[k]={lon:norm(l-ay),retro:d<0}}
 const T=(jd-2451545)/36525;const node=125.0445479-1934.1362891*T+0.0020754*T*T;
 out.rahu={lon:norm(node-ay),retro:true};out.ketu={lon:norm(node-ay+180),retro:true};
 if(lat!=null){const gst=A.SiderealTime(t);const ramc=norm(gst*15+lon)*Math.PI/180;const eps=(23.4392911-0.0130042*T)*Math.PI/180;const la=lat*Math.PI/180;
  const asc=Math.atan2(Math.cos(ramc),-(Math.sin(ramc)*Math.cos(eps)+Math.tan(la)*Math.sin(eps)))*180/Math.PI;out.asc={lon:norm(asc-ay)}}
 out.ayanamsa=ay;out.jd=jd;return out}
function nak(lon){const i=Math.floor(lon/(40/3));return{i,name:NAK[i][0],deity:NAK[i][1],pada:Math.floor((lon%(40/3))/(10/3))+1,frac:(lon%(40/3))/(40/3)}}
function dashas(moonLon,birth){const n=nak(moonLon);let k=n.i%9;const out=[];let start=new Date(birth.getTime());
 const yr=365.2425*864e5;let first=true;
 for(let c=0;c<18;c++){const [lord,yrs]=DASHA[k];const len=first?yrs*(1-n.frac):yrs;const end=new Date(start.getTime()+len*yr);
  const antar=[];let as=first?new Date(start.getTime()-yrs*n.frac*yr):new Date(start.getTime());
  for(let j=0;j<9;j++){const [al,ay]=DASHA[(k+j)%9];const alen=yrs*ay/120;const ae=new Date(as.getTime()+alen*yr);if(ae>start)antar.push({lord:al,start:as<start?start:as,end:ae});as=ae}
  out.push({lord,start,end,antar});start=end;k=(k+1)%9;first=false}
 return out}
function dignity(k,sign){if(EXALT[k]===sign)return'exalted';if(DEBIL[k]===sign)return'debilitated';if(OWN[k].includes(sign))return'own sign';return''}
async function compute(b){await load();
 const [y,m,d]=b.date.split('-').map(Number),[hh,mm]=(b.time||'12:00').split(':').map(Number);
 const utc=new Date(Date.UTC(y,m-1,d,hh,mm)-b.tz*3600e3);
 const P=positions(utc,b.lat,b.lon);const asc=P.asc?Math.floor(P.asc.lon/30):null;
 const pl=ORDER.map(k=>{const lon=P[k].lon,s=Math.floor(lon/30);const n=nak(lon);
  const combust=k!=='sun'&&!['rahu','ketu'].includes(k)&&Math.abs(((lon-P.sun.lon+540)%360)-180)<({moon:12,mars:17,mercury:13,jupiter:11,venus:9,saturn:15}[k]||0);
  return{k,lon,sign:s,deg:lon%30,house:asc!=null?((s-asc+12)%12)+1:null,nak:n,retro:P[k].retro&&!['rahu','ketu'].includes(k),dig:dignity(k,s),combust}});
 const ds=dashas(P.moon.lon,utc),now=new Date();const md=ds.find(x=>x.start<=now&&now<x.end)||ds[0];const ad=md.antar.find(x=>x.start<=now&&now<x.end)||md.antar[0];
 const T=positions(now,null,null);const moonSign=Math.floor(P.moon.lon/30),satNow=Math.floor(T.saturn.lon/30);const fromMoon=(satNow-moonSign+12)%12;
 const sadeSati=fromMoon===11?'rising phase (Saturn in the 12th from your Moon)':fromMoon===0?'peak phase (Saturn over your Moon)':fromMoon===1?'setting phase (Saturn in the 2nd from your Moon)':'';
 return{engine,utc,asc,ascLon:P.asc?.lon,pl,moonSign,nak:nak(P.moon.lon),ds,md,ad,sadeSati,ayanamsa:P.ayanamsa}}
function suggest(c){const S=[];const seen=new Set();
 const add=(g,why,weight)=>{S.push({g,why,weight})};
 add(c.md.lord,`Your current Mahadasha (major period) is ${GRAHAS[c.md.lord].n}, until ${c.md.end.toLocaleDateString()}. The period lord colours these years, so its practice comes first.`,30);
 if(c.ad.lord!==c.md.lord)add(c.ad.lord,`Your current Antardasha (sub-period) is ${GRAHAS[c.ad.lord].n}, until ${c.ad.end.toLocaleDateString()}.`,8);
 for(const p of c.pl){const r=[];if(p.dig==='debilitated')r.push('debilitated in '+SIGNS[p.sign]);if(p.combust)r.push('combust (too close to the Sun)');if(p.house&&[6,8,12].includes(p.house)&&!['rahu','ketu','saturn','mars'].includes(p.k))r.push('in the '+p.house+'th house');if(r.length)add(p.k,`${GRAHAS[p.k].n} is ${r.join(' and ')}, which tradition reads as weak or troubled.`,6)}
 if(c.sadeSati)add('saturn',`Saturn is in Sade Sati, ${c.sadeSati}. Hanuman Chalisa on Saturdays and Shiva worship are the classic practices.`,9);
 if(c.asc!=null)add(LORD[c.asc],`${GRAHAS[LORD[c.asc]].n} rules your ascendant (${SIGNS[c.asc]}), the planet of the self in your chart.`,5);
 add(LORD[c.moonSign],`${GRAHAS[LORD[c.moonSign]].n} rules your Moon sign (${RASHI[c.moonSign]}), which governs the mind.`,4);
 const merged={};for(const s of S){if(!merged[s.g])merged[s.g]={g:s.g,why:[],weight:0};merged[s.g].why.push(s.why);merged[s.g].weight+=s.weight}
 return Object.values(merged).sort((a,b)=>b.weight-a.weight)}
window.CHART={SIGNS,RASHI,NAK,compute,suggest,load,get engine(){return engine}};
})();
