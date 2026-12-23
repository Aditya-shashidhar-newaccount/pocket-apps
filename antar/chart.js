// Antara — sidereal (Lahiri) birth chart, Vimshottari dasha and practice suggestions.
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
  for(let j=0;j<9;j++){const [al,ay]=DASHA[(k+j)%9];const alen=yrs*ay/120;const ae=new Date(as.getTime()+alen*yr);if(ae>start){const pr=[];let ps=as;const ai=(k+j)%9;for(let q=0;q<9;q++){const [pl,py]=DASHA[(ai+q)%9];const pe=new Date(ps.getTime()+alen*py/120*yr);if(pe>start)pr.push({lord:pl,start:ps<start?start:ps,end:pe});ps=pe}antar.push({lord:al,start:as<start?start:as,end:ae,praty:pr})}as=ae}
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
 const res={engine,utc,asc,ascLon:P.asc?.lon,pl,moonSign,nak:nak(P.moon.lon),ds,md,ad,sadeSati,ayanamsa:P.ayanamsa};res.read=analyse(res);return res}
// ---- In-depth reading: dignity, friendships, aspects, navamsa, neecha bhanga, combustion nuance and yogas.
// Rules follow Brihat Parashara Hora Shastra, Phaladeepika and Saravali as commonly taught; schools differ, so every result says why.
const NAME={sun:'Sun',moon:'Moon',mars:'Mars',mercury:'Mercury',jupiter:'Jupiter',venus:'Venus',saturn:'Saturn',rahu:'Rahu',ketu:'Ketu'};
const FRIEND={sun:{f:['moon','mars','jupiter'],e:['venus','saturn']},moon:{f:['sun','mercury'],e:[]},mars:{f:['sun','moon','jupiter'],e:['mercury']},mercury:{f:['sun','venus'],e:['moon']},jupiter:{f:['sun','moon','mars'],e:['mercury','venus']},venus:{f:['mercury','saturn'],e:['sun','moon']},saturn:{f:['mercury','venus'],e:['sun','moon','mars']}};
const MT={sun:[4,0,20],moon:[1,3,30],mars:[0,0,12],mercury:[5,16,20],jupiter:[8,0,10],venus:[6,0,15],saturn:[10,0,20]};
const ORB={moon:12,mars:17,mercury:14,jupiter:11,venus:10,saturn:15},ORB_R={mercury:12,venus:8};
const DIGB={jupiter:1,mercury:1,moon:4,venus:4,saturn:7,sun:10,mars:10};
const ASP={mars:[4,7,8],jupiter:[5,7,9],saturn:[3,7,10]};
const KEN=[1,4,7,10],TRI=[1,5,9],DUS=[6,8,12];
const BEN=['jupiter','venus','mercury','moon'];
const from=(s,ref)=>((s-ref+12)%12)+1;
const th=n=>n+(n===1?'st':n===2?'nd':n===3?'rd':'th');
function analyse(c){
 const P={};c.pl.forEach(p=>P[p.k]=p);const L=c.asc;const moon=P.moon;
 const lordOf=k=>L==null?[]:[...Array(12).keys()].filter(h=>LORD[(L+h)%12]===k).map(h=>h+1);
 const houseLord=h=>LORD[(L+h-1)%12];
 const aspects=(q,s)=>{if(['rahu','ketu'].includes(q.k))return false;const d=from(s,q.sign);return (ASP[q.k]||[7]).includes(d)};
 const conj=(a,b)=>a.sign===b.sign&&a.k!==b.k;
 const link=(a,b)=>conj(a,b)||aspects(a,b.sign)&&aspects(b,a.sign)||(OWN[a.k].includes(b.sign)&&OWN[b.k].includes(a.sign));
 const linkHow=(a,b)=>conj(a,b)?'sit together in '+RASHI[a.sign]:(OWN[a.k].includes(b.sign)&&OWN[b.k].includes(a.sign))?'exchange signs':'aspect each other';
 const kendraFromLM=p=>{const r=[];if(L!=null&&KEN.includes(from(p.sign,L)))r.push('your ascendant');if(p.k!=='moon'&&KEN.includes(from(p.sign,moon.sign)))r.push('your Moon');return r};
 const out={};
 for(const p of c.pl){const k=p.k;const plus=[],minus=[];let sc=0;
  p.d9=Math.floor(p.lon/(10/3))%12;p.lords=lordOf(k);
  if(k==='rahu'||k==='ketu'){const disp=P[LORD[p.sign]];plus.push(`Acts through its sign lord ${NAME[disp.k]}${disp.house?` (in your ${th(disp.house)} house)`:''}.`);if(p.dig==='exalted')plus.push('In its exaltation sign as many texts give it.');if(p.dig==='debilitated')minus.push('In its debilitation sign as many texts give it.');
   const cj=c.pl.filter(q=>conj(p,q));if(cj.length)minus.push(`Joins ${cj.map(q=>NAME[q.k]).join(' and ')}, colouring ${cj.length>1?'them':'it'} with its restless energy.`);
   out[k]={plus,minus,score:p.dig==='exalted'?1:p.dig==='debilitated'?-1:0};continue}
  // dignity
  const mt=MT[k];
  if(p.dig==='exalted'){sc+=3;const dd=Math.abs(p.deg-({sun:10,moon:3,mars:28,mercury:15,jupiter:5,venus:27,saturn:20}[k]));plus.push(`Exalted in ${RASHI[p.sign]}${dd<5?', close to its deepest exaltation point':''}.`)}
  else if(mt&&p.sign===mt[0]&&p.deg>=mt[1]&&p.deg<mt[2]){sc+=2.5;plus.push(`In its moolatrikona (strong home) degrees of ${RASHI[p.sign]}.`)}
  else if(p.dig==='own sign'){sc+=2;plus.push(`In its own sign ${RASHI[p.sign]}.`)}
  else if(p.dig!=='debilitated'){const lord=LORD[p.sign];if(lord===k){}else if(FRIEND[k].f.includes(lord)){sc+=1;plus.push(`In a friend's sign (${RASHI[p.sign]}, ruled by ${NAME[lord]}).`)}else if(FRIEND[k].e.includes(lord)){sc-=1;minus.push(`In an enemy's sign (${RASHI[p.sign]}, ruled by ${NAME[lord]}).`)}}
  // neecha bhanga
  if(p.dig==='debilitated'){sc-=3;minus.push(`Debilitated in ${RASHI[p.sign]}.`);
   const nb=[];const disp=P[LORD[p.sign]];const exL=P[LORD[EXALT[k]]];
   const dk=kendraFromLM(disp);if(dk.length)nb.push(`its sign lord ${NAME[disp.k]} is in a kendra (angle) from ${dk.join(' and ')}`);
   if(exL&&exL.k!==disp.k){const ek=kendraFromLM(exL);if(ek.length)nb.push(`${NAME[exL.k]}, lord of its exaltation sign ${RASHI[EXALT[k]]}, is in a kendra from ${ek.join(' and ')}`)}
   if(disp.k!==k&&(conj(disp,p)||aspects(disp,p.sign)))nb.push(`its sign lord ${NAME[disp.k]} ${conj(disp,p)?'sits with it':'aspects it'}`);
   if(exL&&exL.k!==k&&exL.k!==disp.k&&(conj(exL,p)||aspects(exL,p.sign)))nb.push(`${NAME[exL.k]}, its exaltation lord, ${conj(exL,p)?'sits with it':'aspects it'}`);
   const exHere=c.pl.filter(q=>q.k!==k&&conj(q,p)&&q.dig==='exalted'&&!['rahu','ketu'].includes(q.k));if(exHere.length)nb.push(`it sits with ${exHere.map(q=>NAME[q.k]).join(' and ')}, exalted in the same sign`);
   const ownK=kendraFromLM(p);if(ownK.length)nb.push(`it is itself in a kendra from ${ownK.join(' and ')}`);
   if(exL&&disp.k!==exL.k&&KEN.includes(from(exL.sign,disp.sign)))nb.push(`its sign lord and exaltation lord are in kendras from each other`);
   if(p.d9===EXALT[k])nb.push(`it is exalted in the navamsa (D9)`);
   if(nb.length){const add=Math.min(4.5,1.5*nb.length);sc+=add;p.nbCap=true;p.nbhanga=nb;plus.push(`Neecha bhanga (debilitation cancelled): ${nb.join('; ')}.`)}
   if(p.retro){sc+=1;plus.push('Retrograde while debilitated, which several texts read as gaining strength (cheshta bala).')}}
  // navamsa
  if(p.d9===p.sign){sc+=1;plus.push('Vargottama: same sign in the birth chart and navamsa, which steadies it.')}
  else if(p.d9===EXALT[k]&&p.dig!=='debilitated'){sc+=1;plus.push(`Exalted in the navamsa (D9).`)}
  else if(p.d9===DEBIL[k]){sc-=0.5;minus.push('Debilitated in the navamsa (D9).')}
  // combustion with nuance
  if(k!=='sun'&&ORB[k]){const dist=Math.abs(((p.lon-P.sun.lon+540)%360)-180);const orb=p.retro&&ORB_R[k]?ORB_R[k]:ORB[k];p.combust=dist<orb;p.combDist=dist;
   if(p.combust){let pen=dist<orb/3?2.5:dist<orb*2/3?1.8:1.2;const why=[];
    if(k==='mercury'){pen*=0.5;why.push('Mercury is never far from the Sun, so classical readers treat its combustion mildly, and the Sun and Mercury together form Budha-Aditya yoga')}
    if(['exalted','own sign'].includes(p.dig)||p.nbhanga){pen*=0.6;why.push(`it keeps the strength of its ${p.dig||'cancelled'} dignity`)}
    const helpers=c.pl.filter(q=>q.k!==k&&['jupiter','venus'].includes(q.k)&&conj(q,p));if(helpers.length){pen*=0.7;why.push(`${helpers.map(q=>NAME[q.k]).join(' and ')} with it soften the burn`)}
    if(p.retro){pen*=0.8;why.push('being retrograde it is brighter and closer to Earth')}
    sc-=pen;minus.push(`Combust: ${dist.toFixed(1)}° from the Sun (limit ${orb}°)${dist<orb/3?', deeply':''}.`+(why.length?` Softened because ${why.join('; ')}.`:''))}}
  // houses
  if(p.house){if(DIGB[k]===p.house){sc+=1;plus.push(`Has directional strength (dig bala) in the ${th(p.house)} house.`)}
   if(DUS.includes(p.house)){sc-=0.8;minus.push(`In the ${th(p.house)} house, a dusthana (house of struggle).`)}
   else if([1,4,5,7,9,10].includes(p.house)){sc+=0.5;plus.push(`In the ${th(p.house)} house, ${TRI.includes(p.house)?'a trikona (house of fortune)':'a kendra (angle)'}.`)}}
  // conjunctions and aspects from others
  for(const q of c.pl){if(q.k===k||['rahu','ketu'].includes(q.k))continue;const cj=conj(q,p),as=!cj&&aspects(q,p.sign);if(!cj&&!as)continue;
   const how=cj?'sits with it':`aspects it (${th(from(p.sign,q.sign))} house aspect)`;
   if(q.k==='jupiter'){sc+=1;plus.push(`Jupiter ${how}, a protective influence.`)}
   else if(q.k==='venus'||(q.k==='mercury'&&!q.combust)||q.k==='moon'){sc+=0.4;plus.push(`${NAME[q.k]} ${how}.`)}
   else if(q.k==='saturn'||q.k==='mars'){const good=q.dig==='exalted'||q.dig==='own sign'||FRIEND[k].f.includes(q.k);sc+=good?0.3:-0.6;(good?plus:minus).push(`${NAME[q.k]} ${how}${good?`, and as ${q.dig==='exalted'?'an exalted':q.dig==='own sign'?'a well placed':'a friendly'} planet it supports more than it harms`:''}.`)}}
  for(const n of ['rahu','ketu'])if(conj(P[n],p)){sc-=0.6;minus.push(`${NAME[n]} sits with it${n==='rahu'?' (grahana-like eclipse influence)':''}.`)}
  if(p.lords.length)plus.push(`Rules your ${p.lords.map(th).join(' and ')} house${p.lords.length>1?'s':''}.`);
  if(p.nbCap)sc=Math.min(sc,2.4);out[k]={plus,minus,score:Math.round(sc*10)/10}}
 for(const k in out){const s=out[k].score;out[k].label=s>=3?'Strong':s>=1?'Good':s>-1?'Mixed':s>-3?'Weak':'Afflicted'}
 // yogas
 const Y=[];const weak=p=>{const s=out[p.k].score;return p.combust&&p.k!=='mercury'||(p.dig==='debilitated'&&!p.nbhanga)||s<-1};
 const qual=ps=>{const w=ps.filter(weak);const cb=ps.filter(p=>p.combust);if(w.length)return{strength:'reduced',note:` It works to a lesser extent because ${w.map(p=>NAME[p.k]+(p.combust?' is combust':p.dig==='debilitated'?' is debilitated':' is weak')).join(' and ')}.`};if(cb.length)return{strength:'slightly reduced',note:` ${cb.map(p=>NAME[p.k]).join(' and ')} ${cb.length>1?'are':'is'} combust, so it gives results a little less fully.`};return{strength:'full',note:''}};
 if(L!=null){
  const yk=c.pl.filter(p=>p.lords.some(h=>[4,7,10].includes(h))&&p.lords.some(h=>[5,9].includes(h)));
  for(const p of yk){const q=qual([p]);Y.push({name:'Yogakaraka',ps:[p.k],strength:q.strength,text:`${NAME[p.k]} rules both a kendra and a trikona (houses ${p.lords.join(' and ')}), making it the single best planet for your ascendant.${q.note}`})}
  const seen=new Set();
  for(const kh of KEN)for(const th_ of TRI){const a=P[houseLord(kh)],b=P[houseLord(th_)];if(a.k===b.k)continue;const key=[a.k,b.k].sort().join();if(seen.has(key))continue;
   if(link(a,b)){seen.add(key);const hs=[...new Set([...a.lords,...b.lords])].sort((x,y)=>x-y);const dk=(a.lords.includes(10)&&b.lords.includes(9))||(a.lords.includes(9)&&b.lords.includes(10));const q=qual([a,b]);
    Y.push({name:dk?'Dharma-Karmadhipati Raja Yoga':'Raja Yoga',ps:[a.k,b.k],strength:q.strength,text:`${NAME[a.k]} (lord of ${a.lords.map(th).join(', ')}) and ${NAME[b.k]} (lord of ${b.lords.map(th).join(', ')}) ${linkHow(a,b)}, joining a kendra lord with a trikona lord${dk?': the 9th (dharma) and 10th (karma) lords, the most prized combination':''}.${q.note}`})}}
  const vr={6:'Harsha',8:'Sarala',12:'Vimala'};for(const h of DUS){const p=P[houseLord(h)];if(DUS.includes(p.house))Y.push({name:`${vr[h]} Vipareeta Raja Yoga`,ps:[p.k],strength:'full',text:`${NAME[p.k]}, lord of the ${th(h)}, sits in the ${th(p.house)}: a difficult house lord in a difficult house, which turns obstacles into gains.`})}
  const MP={mars:'Ruchaka',mercury:'Bhadra',jupiter:'Hamsa',venus:'Malavya',saturn:'Shasha'};for(const [k,n] of Object.entries(MP)){const p=P[k];if(KEN.includes(p.house)&&['exalted','own sign'].includes(p.dig)){const q=qual([p]);Y.push({name:`${n} Yoga (Pancha Mahapurusha)`,ps:[k],strength:q.strength,text:`${NAME[k]} is ${p.dig==="own sign"?"in its own sign":"exalted"} in a kendra (${th(p.house)} house).${q.note}`})}}
  for(const p of c.pl)if(p.nbhanga){const q=out[p.k].score>=0;Y.push({name:'Neecha Bhanga Raja Yoga',ps:[p.k],strength:q?'full':'partial',text:`${NAME[p.k]} is debilitated but the debilitation is cancelled (${p.nbhanga.length} rule${p.nbhanga.length>1?'s':''} met). Tradition says such a planet often rises after early struggle and can give more than an ordinary placement.`})}}
 const J=P.jupiter;if(KEN.includes(from(J.sign,moon.sign))){const q=qual([J,moon]);Y.push({name:'Gaja Kesari Yoga',ps:['jupiter','moon'],strength:q.strength,text:`Jupiter is in a kendra (${th(from(J.sign,moon.sign))}) from the Moon: wisdom, standing and protection.${q.note}`})}
 if(conj(P.sun,P.mercury)){const d=P.mercury.combDist||0;Y.push({name:'Budha-Aditya Yoga',ps:['sun','mercury'],strength:d<4?'reduced':'full',text:`The Sun and Mercury sit together in ${RASHI[P.sun.sign]}: intelligence and skill with words.${d<4?' Mercury is very close to the Sun, so many readers count it weaker.':''}`})}
 if(conj(moon,P.mars))Y.push({name:'Chandra-Mangala Yoga',ps:['moon','mars'],strength:'full',text:'The Moon and Mars sit together: drive and earning power.'});
 const adhi=['mercury','venus','jupiter'].filter(k=>[6,7,8].includes(from(P[k].sign,moon.sign)));if(adhi.length>=2)Y.push({name:'Adhi Yoga',ps:adhi,strength:adhi.length===3?'full':'partial',text:`${adhi.map(k=>NAME[k]).join(', ')} in the 6th to 8th from the Moon.`});
 const pairs=new Set();for(const a of c.pl)for(const b of c.pl){if(a.k>=b.k||['rahu','ketu'].includes(a.k)||['rahu','ketu'].includes(b.k))continue;if(OWN[a.k].includes(b.sign)&&OWN[b.k].includes(a.sign)&&!pairs.has(a.k+b.k)){pairs.add(a.k+b.k);const bad=a.house&&(DUS.includes(a.house)||DUS.includes(b.house));Y.push({name:bad?'Parivartana (Dainya)':'Parivartana Yoga',ps:[a.k,b.k],strength:bad?'mixed':'full',text:`${NAME[a.k]} and ${NAME[b.k]} sit in each other's signs, so each acts as if in its own sign.${bad?' One end is in a dusthana, so results come through effort.':''}`})}}
 const near=c.pl.filter(p=>!['sun','rahu','ketu','moon'].includes(p.k)&&[2,12,1].includes(from(p.sign,moon.sign)));if(!near.length){const cancel=c.pl.some(p=>!['sun','rahu','ketu','moon'].includes(p.k)&&(KEN.includes(from(p.sign,moon.sign))||(L!=null&&KEN.includes(from(p.sign,L)))));Y.push({name:'Kemadruma Yoga',ps:['moon'],strength:cancel?'cancelled':'present',text:`No planet sits beside the Moon (2nd or 12th from it), which can feel like isolation.${cancel?' It is cancelled because planets occupy kendras from the Moon or ascendant.':''} Moon practices (Shiva, Durga, Monday japa) steady it.`})}
 const order={full:0,'slightly reduced':1,partial:2,reduced:3,mixed:4,present:5,cancelled:6};Y.sort((a,b)=>order[a.strength]-order[b.strength]);
 return{planets:out,yogas:Y}}

function suggest(c){const S=[];const seen=new Set();
 const add=(g,why,weight)=>{S.push({g,why,weight})};
 add(c.md.lord,`Your current Mahadasha (major period) is ${GRAHAS[c.md.lord].n}, until ${c.md.end.toLocaleDateString()}. The period lord colours these years, so its practice comes first.`,30);
 if(c.ad.lord!==c.md.lord)add(c.ad.lord,`Your current Antardasha (sub-period) is ${GRAHAS[c.ad.lord].n}, until ${c.ad.end.toLocaleDateString()}.`,8);
 const R=c.read||analyse(c);
 for(const p of c.pl){const a=R.planets[p.k];if(!a||a.score>-1)continue;
  add(p.k,`${GRAHAS[p.k].n} reads as ${a.label.toLowerCase()} in your chart (${a.minus[0]||''}), so its practice helps strengthen it.`,Math.min(8,Math.round(-a.score*2)))}
 for(const p of c.pl)if(p.nbhanga)add(p.k,`${GRAHAS[p.k].n} is debilitated but the debilitation is cancelled, so the aim is to strengthen it, not pacify it: steady, devotional practice rather than heavy remedies.`,3);
 for(const y of R.yogas)if(/Raja Yoga|Yogakaraka|Mahapurusha/.test(y.name)&&y.strength!=='full')for(const k of y.ps){const a=R.planets[k];if(a&&a.score<1)add(k,`${GRAHAS[k].n} carries your ${y.name}, which is ${y.strength}; strengthening ${GRAHAS[k].n} helps the yoga give more.`,3)}
 if(c.sadeSati)add('saturn',`Saturn is in Sade Sati, ${c.sadeSati}. Hanuman Chalisa on Saturdays and Shiva worship are the classic practices.`,9);
 if(c.asc!=null)add(LORD[c.asc],`${GRAHAS[LORD[c.asc]].n} rules your ascendant (${SIGNS[c.asc]}), the planet of the self in your chart.`,5);
 add(LORD[c.moonSign],`${GRAHAS[LORD[c.moonSign]].n} rules your Moon sign (${RASHI[c.moonSign]}), which governs the mind.`,4);
 const merged={};for(const s of S){if(!merged[s.g])merged[s.g]={g:s.g,why:[],weight:0};merged[s.g].why.push(s.why);merged[s.g].weight+=s.weight}
 return Object.values(merged).sort((a,b)=>b.weight-a.weight)}
window.CHART={SIGNS,RASHI,NAK,compute,suggest,analyse,load,get engine(){return engine}};
})();
