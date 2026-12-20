// Tirtha: tap-through side-view diagrams of a temple, from the gate (left) to the sanctum (right). Our own simple drawings.
(function(){
const G='<line x1="0" y1="170" x2="360" y2="170" stroke="#b98a5a" stroke-width="2"/>';
const wall='<rect x="6" y="146" width="348" height="24" fill="#f3e3cc" stroke="#d9bf9c"/>';
const tank='<rect x="300" y="172" width="54" height="14" rx="3" fill="#8cc6d8"/><path d="M300 172h54" stroke="#5aa3bb"/>';
const pillars=(x1,x2,y1,y2,n)=>Array.from({length:n},(_,k)=>{const x=x1+6+k*((x2-x1-12)/(n-1));return `<rect x="${x-2}" y="${y1}" width="4" height="${y2-y1}" fill="#c9965e"/>`}).join("");
const nandi=(x)=>`<g fill="#8a6a50"><ellipse cx="${x}" cy="162" rx="11" ry="7"/><circle cx="${x+10}" cy="155" r="5"/><rect x="${x-13}" y="166" width="26" height="4"/></g>`;
const flag=(x)=>`<line x1="${x}" y1="170" x2="${x}" y2="66" stroke="#c9a227" stroke-width="3"/><path d="M${x} 66l14 5-14 5z" fill="#e8631a"/>`;
const bali=(x)=>`<path d="M${x-8} 170v-6h16v6zM${x-5} 164v-5h10v5z" fill="#b07a4a"/>`;
const guards=(x)=>`<g fill="#7a5a40"><rect x="${x}" y="150" width="5" height="20" rx="2"/><rect x="${x+12}" y="150" width="5" height="20" rx="2"/></g>`;
const garbha=(x,w,y)=>`<rect x="${x}" y="${y}" width="${w}" height="${170-y}" fill="#e6c79c" stroke="#b98a5a"/><rect x="${x+w/2-6}" y="${170-24}" width="12" height="24" fill="#5a2e14"/><circle cx="${x+w/2}" cy="${170-10}" r="3" fill="#ffd34d"/>`;
const S={
Dravida:{svg:`${wall}
 <path d="M16 170V128h54v42z" fill="#e9b87a" stroke="#b98a5a"/><path d="M16 128h54l-3 -16h-48z" fill="#e6b070" stroke="#b98a5a"/><path d="M19 112h48l-3 -16h-42z" fill="#e2a865" stroke="#b98a5a"/><path d="M22 96h42l-3 -16h-36z" fill="#dda05a" stroke="#b98a5a"/><path d="M25 80h36l-3 -16h-30z" fill="#d89850" stroke="#b98a5a"/><path d="M28 64h30l-3 -16h-24z" fill="#d48c40" stroke="#b98a5a"/><rect x="26" y="34" width="34" height="9" rx="4.5" fill="#c9773a"/><rect x="36" y="140" width="14" height="30" fill="#5a2e14"/>
 ${flag(92)}${bali(110)}${nandi(132)}
 <rect x="150" y="124" width="86" height="46" fill="#f0d3a8" stroke="#b98a5a"/><rect x="146" y="118" width="94" height="7" fill="#d9a066"/>${pillars(150,236,125,170,7)}
 ${guards(240)}<rect x="256" y="132" width="10" height="38" fill="#e2bf8e" stroke="#b98a5a"/>
 ${garbha(266,52,118)}
 <path d="M266 118h52l-4-14h-44zM270 104h44l-4-14h-36zM274 90h36l-4-14h-28zM278 76h28l-3-12h-22z" fill="#e0a865" stroke="#b98a5a"/><ellipse cx="292" cy="58" rx="13" ry="8" fill="#d48c40"/><path d="M292 50v-8" stroke="#c9a227" stroke-width="3"/>
 <rect x="268" y="130" width="8" height="12" fill="#c9965e"/><rect x="308" y="130" width="8" height="12" fill="#c9965e"/>
 <g transform="translate(322 138)"><rect x="0" y="6" width="22" height="20" fill="#c97a3a"/><path d="M2 6l9-12 9 12z" fill="#e8631a"/><circle cx="4" cy="28" r="4" fill="#5a3a20"/><circle cx="18" cy="28" r="4" fill="#5a3a20"/></g>${tank}`,
 pts:{gopuram:[43,26],dhvaja:[92,58],balipitha:[110,150],vahana:[132,142],mandapa:[193,108],guards:[246,140],doorframe:[261,124],antarala:[261,160],garbha:[292,136],vimana:[292,72],niches:[312,112],prakara:[8,128],tank:[327,178],chariot:[333,128]}},
Nagara:{svg:`${wall}
 <path d="M30 170V110q0-18 20-18t20 18v60" fill="none" stroke="#c97a3a" stroke-width="6"/>
 <rect x="86" y="128" width="96" height="42" fill="#f0d3a8" stroke="#b98a5a"/>${pillars(86,182,130,170,6)}<path d="M82 128l50-34 54 34z" fill="#e4a960" stroke="#b98a5a"/><path d="M118 104l14-14 14 14" fill="#d48c40"/>
 ${guards(188)}<rect x="203" y="130" width="10" height="40" fill="#e2bf8e" stroke="#b98a5a"/>
 ${garbha(213,64,122)}
 <path d="M213 122C215 70 230 40 245 32C260 40 275 70 277 122z" fill="#e0a865" stroke="#b98a5a"/><path d="M228 122C230 80 238 55 245 46M262 122C260 80 252 55 245 46" fill="none" stroke="#c98a48"/><ellipse cx="245" cy="30" rx="11" ry="4" fill="#c9773a"/><path d="M245 26v-10" stroke="#c9a227" stroke-width="3"/>
 <rect x="216" y="134" width="8" height="12" fill="#c9965e"/><rect x="266" y="134" width="8" height="12" fill="#c9965e"/>${tank}`,
 pts:{torana:[50,84],mandapa:[134,116],guards:[194,140],doorframe:[208,124],antarala:[204,110],garbha:[245,140],shikhara:[245,70],walls:[270,154],niches:[270,130],prakara:[12,140],tank:[327,178]}},
Kalinga:{svg:`${wall}
 <rect x="70" y="122" width="90" height="48" fill="#f0d3a8" stroke="#b98a5a"/><path d="M64 122h102l-8-12h-86zM74 110h82l-8-12h-66zM82 98h66l-8-12h-50zM92 86h46l-8-10h-30z" fill="#e0a865" stroke="#b98a5a"/><circle cx="115" cy="72" r="6" fill="#c9773a"/>
 <rect x="104" y="140" width="22" height="30" fill="#5a2e14"/><rect x="98" y="132" width="34" height="6" fill="#d48c40"/>
 ${guards(164)}${garbha(180,74,120)}
 <path d="M180 120C182 62 196 30 217 22C238 30 252 62 254 120z" fill="#e0a865" stroke="#b98a5a"/><path d="M196 120V60M238 120V60M217 120V40" stroke="#c98a48"/><ellipse cx="217" cy="20" rx="14" ry="5" fill="#c9773a"/><path d="M217 15v-10" stroke="#c9a227" stroke-width="3"/>
 <g transform="translate(272 136)"><rect x="0" y="6" width="22" height="20" fill="#c97a3a"/><circle cx="4" cy="28" r="4" fill="#5a3a20"/><circle cx="18" cy="28" r="4" fill="#5a3a20"/></g>${tank}`,
 pts:{rekha:[217,60],jagamohana:[115,96],navalintel:[115,128],doorframe:[115,150],guards:[170,140],garbha:[217,140],walls:[188,150],prakara:[12,140],tank:[327,178],chariot:[283,128]}},
Kerala:{svg:`${wall}
 ${flag(40)}${bali(62)}
 <rect x="80" y="134" width="240" height="36" fill="#f0d3a8" stroke="#b98a5a"/><path d="M74 134l20-18h212l20 18z" fill="#a85a3a" stroke="#8a4a2a"/>
 ${nandi(150)}
 <rect x="182" y="110" width="76" height="60" rx="6" fill="#e6c79c" stroke="#b98a5a"/><path d="M172 112l48-40 48 40z" fill="#8f4a2a" stroke="#6a3a20"/><path d="M200 78l20-16 20 16z" fill="#b87333"/><path d="M220 62v-10" stroke="#c9a227" stroke-width="3"/>
 ${guards(186)}<rect x="214" y="146" width="12" height="24" fill="#5a2e14"/><circle cx="220" cy="160" r="3" fill="#ffd34d"/>${tank}`,
 pts:{dhvaja:[40,58],balipitha:[62,150],nalambalam:[110,122],vahana:[150,142],sreekovil:[220,90],guards:[192,140],garbha:[220,136],prakara:[12,140],tank:[327,178]}},
Vesara:{svg:`<path d="M20 170v-18l12-8h296l12 8v18z" fill="#e8cfa8" stroke="#b98a5a"/><path d="M24 160h312M26 154h308" stroke="#c98a48" stroke-dasharray="4 3"/>
 <rect x="70" y="112" width="110" height="32" fill="#f0d3a8" stroke="#b98a5a"/>${pillars(70,180,114,144,7)}<rect x="66" y="106" width="118" height="7" fill="#d9a066"/>
 ${guards(182).replace(/y="150"/g,'y="126"').replace(/height="20"/g,'height="18"')}
 <rect x="200" y="96" width="70" height="48" fill="#e6c79c" stroke="#b98a5a"/><rect x="229" y="120" width="12" height="24" fill="#5a2e14"/>
 <path d="M200 96h70l-6-12h-58zM206 84h58l-6-12h-46zM212 72h46l-6-12h-34z" fill="#e0a865" stroke="#b98a5a"/><ellipse cx="235" cy="56" rx="12" ry="6" fill="#c9773a"/><path d="M235 50v-8" stroke="#c9a227" stroke-width="3"/>`,
 pts:{jagati:[40,160],friezes:[150,160],mandapa:[125,100],guards:[188,124],doorframe:[214,122],garbha:[235,132],vimana:[235,72],walls:[262,118],prakara:[330,150]}},
Bengal:{svg:`${wall}
 <rect x="120" y="110" width="120" height="60" fill="#d88a5a" stroke="#a85a3a"/><path d="M110 112Q180 70 250 112" fill="#b8613a" stroke="#8a4a2a" stroke-width="2"/><path d="M150 96l30-30 30 30z" fill="#c9773a"/><path d="M180 66v-10" stroke="#c9a227" stroke-width="3"/>
 <g fill="#c06a40">${Array.from({length:12},(_,k)=>`<rect x="${126+(k%6)*19}" y="${118+Math.floor(k/6)*12}" width="14" height="9"/>`).join("")}</g>
 <path d="M150 170v-24q0-8 8-8t8 8v24zM194 170v-24q0-8 8-8t8 8v24z" fill="#5a2e14"/><path d="M172 170v-28q0-8 8-8t8 8v28z" fill="#3a1c0c"/>${tank}`,
 pts:{bangla:[180,82],terracotta:[140,122],mandapa:[226,128],garbha:[180,152],prakara:[12,140],tank:[327,178]}},
Himalayan:{svg:`${G}<rect x="130" y="100" width="100" height="70" fill="#e6c79c" stroke="#8a6a50"/>${Array.from({length:6},(_,k)=>`<rect x="130" y="${104+k*11}" width="100" height="4" fill="#8a5a3a"/>`).join("")}
 <path d="M120 102l60-40 60 40z" fill="#6a4a30"/><path d="M140 64l40-26 40 26z" fill="#7a5a3a"/><path d="M180 38v-14" stroke="#c9a227" stroke-width="3"/>
 <rect x="170" y="140" width="20" height="30" fill="#3a1c0c"/>${guards(156).replace(/x="(\d+)"/,'x="158"')}`,
 pts:{kathkuni:[140,128],shikhara:[180,58],doorframe:[180,132],guards:[160,150],garbha:[180,160],walls:[220,128]}}
};
S["Maru-Gurjara"]=S.Nagara;
window.styleSketch=function(style){const d=S[style]; return d?`<svg viewBox="0 0 360 192" aria-hidden="true">${d.svg.includes(G)?"":G}${d.svg}</svg>`:""};
window.templeDiagram=function(style,keys){ const d=S[style]; if(!d) return "";
  const pts=keys.map((k,i)=>[k,i+1,d.pts[k]]).filter(x=>x[2]);
  if(pts.length<3) return "";
  return `<div class="tdiag"><svg viewBox="0 0 360 192" role="img" aria-label="Diagram of a ${style} temple">${d.svg.includes(G)?"":G}${d.svg}
   ${pts.map(([k,n,[x,y]])=>`<g class="hs" data-hs="${k}" tabindex="0"><circle cx="${x}" cy="${y}" r="9"/><text x="${x}" y="${y+4}">${n}</text></g>`).join("")}</svg>
   <p class="note" style="margin:4px 0 0">Tap a number to read about that part. A simple side view from the gate (left) to the sanctum (right); real temples vary.</p></div>`;
};
})();
