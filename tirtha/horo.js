// Tirtha v24: My horoscope. Uses Antara's chart engine unchanged (chart.js: Swiss Ephemeris WebAssembly,
// sidereal Lahiri) so both apps give the same chart. Birth details live in localStorage "antar.birth",
// shared with Antara on the same device, never sent anywhere.
const HG={sun:"surya",moon:"chandra",mars:"mangala",mercury:"budha",jupiter:"guru",venus:"shukra",saturn:"shani",rahu:"rahu",ketu:"ketu"};
const HN={sun:"Sun (Surya)",moon:"Moon (Chandra)",mars:"Mars (Mangala)",mercury:"Mercury (Budha)",jupiter:"Jupiter (Guru)",venus:"Venus (Shukra)",saturn:"Saturn (Shani)",rahu:"Rahu",ketu:"Ketu"};
const HAB={sun:"Su",moon:"Mo",mars:"Ma",mercury:"Me",jupiter:"Ju",venus:"Ve",saturn:"Sa",rahu:"Ra",ketu:"Ke"};
const SI_GRID=[11,0,1,2,10,-1,-1,3,9,-1,-1,4,8,7,6,5]; // South Indian layout: fixed sign boxes
let chartP=null;
function loadChart(){ if(window.CHART) return Promise.resolve(); if(!chartP) chartP=new Promise((ok,no)=>{ const s=document.createElement("script"); s.src="chart.js"; s.onload=ok; s.onerror=()=>{chartP=null; no(new Error("Couldn't load the chart engine (offline?)"))}; document.head.appendChild(s) }); return chartP }
function birthGet(){ try{ return JSON.parse(localStorage.getItem("antar.birth")||"null") }catch(e){ return null } }
function birthSet(b){ localStorage.setItem("antar.birth",JSON.stringify(b)) }
const fmtD=d=>d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
function dm(d){ const m=Math.round(d*60); return Math.floor(m/60)+"°"+String(m%60).padStart(2,"0")+"′" }
function ord(n){ return n+(n===1?"st":n===2?"nd":n===3?"rd":"th") }
function openHoro(edit){ const el=liveOverlay(); const b=birthGet();
  el.innerHTML=`<div class="shtop"><button class="btn" id="lvX">✕</button><b>My horoscope</b><span></span></div><div class="horo" id="horo"></div>`;
  $("#lvX").onclick=()=>closeLive();
  if(b&&!edit) showHoro(b); else horoForm(b) }
function horoForm(b){ const box=$("#horo"); b=b||{};
  box.innerHTML=`<p class="note">Your Vedic birth chart (D1) and Vimshottari dashas, calculated on this phone with the Swiss Ephemeris. Your birth details stay on this phone.</p>
   <label>Date of birth<input type="date" id="hDate" value="${esc(b.date||"")}"></label>
   <label>Time of birth<input type="time" id="hTime" value="${esc(b.time||"")}"></label>
   <p class="note" style="margin-top:-4px">The ascendant (lagna) and houses need the exact time. Without it we use 12:00 noon and the houses may be wrong.</p>
   <label>Place of birth<input id="hPlace" placeholder="Town or city, e.g. Kumbakonam" value="${esc(b.city||"")}" autocomplete="off"></label><div class="sugg" id="hSugg" style="display:none"></div>
   <details${b.lat!=null?" open":""}><summary>Coordinates and time zone</summary>
    <div class="hrow"><label>Latitude<input type="number" step="0.0001" id="hLat" value="${b.lat??""}"></label><label>Longitude (east +)<input type="number" step="0.0001" id="hLon" value="${b.lon??""}"></label></div>
    <label>Time zone at birth (hours from UTC)<input type="number" step="0.25" id="hTz" value="${b.tz??5.5}"></label><p class="note">India is +5.5. Choosing a place in India fills this in.</p></details>
   <p class="warn" id="hErr" style="display:none"></p>
   <button class="btn primary big" id="hGo">Show my horoscope</button>`;
  let t=null; const inp=$("#hPlace"), sg=$("#hSugg");
  inp.oninput=()=>{ clearTimeout(t); const q=inp.value.trim(); if(q.length<3){ sg.style.display="none"; return }
    t=setTimeout(async()=>{ try{ const r=await geocode(q); sg.innerHTML=r.map((x,k)=>`<button data-gk="${k}">${esc(x.name)}</button>`).join("")||`<p class="note">No match. Type the coordinates below.</p>`; sg.style.display="block";
      $$("#hSugg [data-gk]").forEach(bt=>bt.onclick=()=>{ const x=r[+bt.dataset.gk]; inp.value=x.name.replace(/ · .*$/,""); $("#hLat").value=x.lat.toFixed(4); $("#hLon").value=x.lon.toFixed(4);
        if(x.lat>6&&x.lat<37&&x.lon>68&&x.lon<98) $("#hTz").value=5.5; sg.style.display="none"; inp.closest(".horo").querySelector("details").open=true }) }catch(e){ sg.innerHTML=`<p class="note">Place search needs internet. Type the coordinates below.</p>`; sg.style.display="block" } },350) };
  $("#hGo").onclick=()=>{ const nb={date:$("#hDate").value,time:$("#hTime").value||"12:00",lat:parseFloat($("#hLat").value),lon:parseFloat($("#hLon").value),tz:parseFloat($("#hTz").value),city:inp.value.trim()};
    if(!$("#hTime").value) nb.noTime=1;
    if(!nb.date||!Number.isFinite(nb.lat)||!Number.isFinite(nb.lon)||!Number.isFinite(nb.tz)){ const e=$("#hErr"); e.textContent="Enter the date, and pick a place (or type its coordinates)."; e.style.display="block"; return }
    birthSet(nb); showHoro(nb) } }
async function showHoro(b){ const box=$("#horo"); box.innerHTML=`<p class="note">Calculating…</p>`;
  let c; try{ await loadChart(); c=await CHART.compute(b) }catch(e){ box.innerHTML=`<p class="warn">Couldn't calculate the chart here: ${esc(e.message||String(e))}</p><button class="btn" id="hEdit">Edit birth details</button>`; $("#hEdit").onclick=()=>horoForm(b); return }
  window._chart=c;
  const S=CHART.SIGNS, R=CHART.RASHI, P={}; c.pl.forEach(p=>P[p.k]=p);
  const now=new Date(), md=c.md, ad=c.ad, mdk=md.lord, gk=HG[mdk], gr=GRAHA[gk];
  const tmpl=T.find(t=>t.g===gk&&t.bd.includes("Navagraha temple (Tamil Nadu)"));
  const box16=SI_GRID.map(s=>{ if(s<0) return null; const here=c.pl.filter(p=>p.sign===s).map(p=>HAB[p.k]+(p.retro?"<sup>R</sup>":"")).join(" "); return `<div class="sib${c.asc===s?" asc":""}"><small>${esc(R[s])}</small>${c.asc===s?'<em>Asc</em>':""}<b>${here}</b></div>` });
  const grid=`<div class="sigrid">${box16.map((x,i)=>x||(i===5?`<div class="sic">D1 · Rashi chart<br><small>South Indian style</small></div>`:"")).join("")}</div>`;
  const houses=c.asc!=null?[...Array(12).keys()].map(h=>{ const s=(c.asc+h)%12; const ps=c.pl.filter(p=>p.sign===s); return `<tr${h===0?' class="lag"':""}><td>${h+1}</td><td>${esc(S[s])}<br><small>${esc(R[s])}</small></td><td>${ps.map(p=>`<b>${esc(HN[p.k].split(" (")[0])}</b> ${dm(p.deg)}${p.retro?" R":""}${p.dig?` <small>${esc(p.dig)}</small>`:""}${p.combust?` <small>· combust</small>`:""}`).join("<br>")||"<small>–</small>"}</td></tr>` }).join(""):"";
  const life=c.ds.filter(d=>d.start<new Date(new Date(c.utc).getTime()+110*365.25*864e5));
  box.innerHTML=`
   <div class="hsum">
    <div><span>Ascendant (lagna)</span><b>${c.asc!=null?esc(S[c.asc])+" · "+esc(R[c.asc]):"–"}</b>${b.noTime?'<small>time unknown: may be wrong</small>':""}</div>
    <div><span>Moon sign (rashi)</span><b>${esc(R[c.moonSign])}</b><small>${esc(S[c.moonSign])}</small></div>
    <div><span>Birth star (nakshatra)</span><b>${esc(c.nak.name)}</b><small>pada ${c.nak.pada}</small></div>
    <div><span>Now running</span><b>${esc(HN[mdk].split(" (")[0])} – ${esc(HN[ad.lord].split(" (")[0])}</b><small>mahadasha – antardasha${ad.praty?(()=>{const x=ad.praty.find(x=>x.start<=now&&now<x.end);return x?" – "+esc(HN[x.lord].split(" (")[0])+" pratyantar":""})():""}</small></div>
   </div>
   <div class="hnow"><b>${esc(HN[mdk])} mahadasha</b> until ${fmtD(md.end)}, with the <b>${esc(HN[ad.lord])}</b> antardasha until ${fmtD(ad.end)}.
    ${gr?`<p class="note">Mantra of ${esc(gr.name)}: <b>${esc(gr.mantra[0])}</b>. Day: ${esc(gr.day)}.</p>`:""}
    <div class="actions">${tmpl?`<button class="btn" id="hTemple">🛕 ${esc(tmpl.n.split(" (")[0])}</button>`:""}<button class="btn" id="hPray">🪔 Pray to the Navagrahas</button></div></div>
   ${grid}
   <h3>Houses (D1)</h3>
   ${c.asc!=null?`<div class="tw"><table class="htab"><tr><th>House</th><th>Sign</th><th>Planets</th></tr>${houses}</table></div>`:""}
   <h3>Vimshottari dasha</h3><p class="note">Tap a period to see its antardashas. The highlighted row is running now.</p>
   <div class="dasha">${life.map(d=>{ const cur=d.start<=now&&now<d.end; return `<details${cur?" open":""} class="${cur?"cur":""}"><summary><b>${esc(HN[d.lord].split(" (")[0])}</b><span>${fmtD(d.start)} – ${fmtD(d.end)}</span></summary>
      <ul>${d.antar.map(a=>{ const ac=a.start<=now&&now<a.end; return `<li${ac?' class="cur"':""}><span>${esc(HN[d.lord].split(" (")[0])} – ${esc(HN[a.lord].split(" (")[0])}</span><span>${fmtD(a.start)} – ${fmtD(a.end)}</span></li>${ac&&a.praty?`<li class="praty"><small>Pratyantardashas: ${a.praty.map(x=>{ const xc=x.start<=now&&now<x.end; return `${xc?"<b>":""}${esc(HN[x.lord].split(" (")[0])} until ${fmtD(x.end)}${xc?" (now)</b>":""}` }).join(" · ")}</small></li>`:""}` }).join("")}</ul></details>` }).join("")}</div>
   ${c.sadeSati?`<p class="hnow">Saturn is now in the ${esc(c.sadeSati)}: the period tradition calls Sade Sati.</p>`:""}
   <p class="note">Born ${esc(b.date)} at ${esc(b.noTime?"unknown time (12:00 used)":b.time)}${b.city?", "+esc(b.city):""} (${b.lat.toFixed(2)}, ${b.lon.toFixed(2)}, UTC${b.tz>=0?"+":""}${b.tz}). Sidereal zodiac, Lahiri ayanamsa ${c.ayanamsa.toFixed(2)}°, calculated with ${esc(c.engine)}. The same details show in Antara on this phone.</p>
   <p class="note">Astrology is a tradition of interpretation, not a prediction or advice.</p>
   <div class="actions"><button class="btn" id="hEdit">✏️ Edit birth details</button><button class="btn" id="hForget">Forget my birth details</button></div>`;
  $("#hEdit").onclick=()=>horoForm(b);
  $("#hForget").onclick=()=>{ localStorage.removeItem("antar.birth"); horoForm(null) };
  const ht=$("#hTemple"); if(ht) ht.onclick=()=>{ closeLive(); openTemple(tmpl) };
  $("#hPray").onclick=()=>{ const st=shState(); st.god="Navagraha"; LS.set("shrine",st); closeLive(); openShrine() };
}
