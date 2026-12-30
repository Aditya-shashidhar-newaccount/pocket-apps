/* Carries a person's saved things (shrine, streaks, diary, birth chart) from the old address to the new one.
   The same file runs at both addresses. Tirtha also takes a copy of the birth chart that Antara keeps, and the other way round.
   Data travels in the part of the address after #, which browsers never send to a server. */
(function(){
"use strict";
var OLD="https://aditya-shashidhar-newaccount.github.io", OLDP="/pocket-apps/", NEW="https://antarameditation.org", app="antara";
var isOld=location.origin===OLD;
var NAME=app==="tirtha"?"Tirtha":"Antara", oldUrl=OLD+OLDP+(app==="tirtha"?"tirtha/":"antar/"), newUrl=NEW+"/";
var SKIP=/^antar\.(key|swr)$/, CHUNK=900000;
var MINE=app==="tirtha"?/^(tirtha\.|antar\.birth$)/:/^antar\./;
var L=window.localStorage, S=window.sessionStorage;
function hashv(k){var x=location.hash.match(new RegExp("[#&]"+k+"=([^&]*)"));return x?x[1]:null}
function pack(){var o={},i,k;for(i=0;i<L.length;i++){k=L.key(i);if(MINE.test(k)&&!SKIP.test(k))o[k]=L.getItem(k)}
 return JSON.stringify(o).replace(/[\u0080-\uffff]/g,function(c){return"\\u"+("000"+c.charCodeAt(0).toString(16)).slice(-4)})}
function enc(s){return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function dec(s){return atob(s.replace(/-/g,"+").replace(/_/g,"/"))}
function card(html){var d=document.createElement("div");d.id="carryCard";d.setAttribute("role","dialog");d.setAttribute("aria-label",NAME+" has moved");
 d.style.cssText="position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 12px);max-width:460px;margin:auto;z-index:99999;background:#fff;color:#241a12;border-radius:16px;padding:16px;font:16px/1.45 system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.45)";
 d.innerHTML=html;(document.body?Promise.resolve():new Promise(function(r){document.addEventListener("DOMContentLoaded",r)})).then(function(){document.body.appendChild(d)});return d}
var B='style="font:600 16px system-ui,sans-serif;min-height:44px;padding:10px 16px;border-radius:12px;margin:10px 8px 0 0;border:1px solid #a33d12;cursor:pointer;';
var P=B+'background:#a33d12;color:#fff"', Q=B+'background:#fff;color:#7a2e12"';

if(isOld){
 var ua=navigator.userAgent, nativeApp=/(Tirtha|Antara)App\//.test(ua), standalone=navigator.standalone||matchMedia("(display-mode: standalone)").matches;
 var next=hashv("carrynext"), then=hashv("then"), go=/[#&]carrygo/.test(location.hash);
 if(then===null) then=next===null&&!go?encodeURIComponent(location.hash.slice(1)):"";
 var send=function(i){var s=pack(),n=Math.max(1,Math.ceil(s.length/CHUNK));if(i>=n)i=0;
  if(i===n-1)try{L.setItem("carry.sent."+app,new Date().toISOString())}catch(e){}
  window.stop&&window.stop();location.replace(newUrl+location.search+"#carry="+i+"."+n+"."+enc(s.slice(i*CHUNK,(i+1)*CHUNK))+"&then="+then)};
 if(next!==null){send(parseInt(next,10)||0);return}
 if(go){send(0);return}
 if(nativeApp){var a=card("<b>"+NAME+" has a new version</b><br>Install the update to keep getting new things. Everything you saved comes along.<br><a "+P.replace('style="','style="display:inline-block;text-decoration:none;')+' href="'+newUrl+NAME+'.apk">Get the update</a><button '+Q+">Later</button>");a.querySelector("button").onclick=function(){a.remove()};return}
 if(standalone){var c=card("<b>"+NAME+" has a new address</b><br>1. Copy your saved things.<br>2. Open the new address and add it to your home screen.<br>3. Open it from there and paste.<br><button "+P+' data-c>Copy my saved things</button><button '+Q+' data-o>Open new address</button><button '+Q+" data-l>Later</button>");
  c.querySelector("[data-c]").onclick=function(e){var b=e.target;navigator.clipboard.writeText("CARRY1."+enc(pack())).then(function(){b.textContent="Copied"},function(){b.textContent="Could not copy"})};
  c.querySelector("[data-o]").onclick=function(){window.open(newUrl+"#"+decodeURIComponent(then),"_blank")};
  c.querySelector("[data-l]").onclick=function(){c.remove()};return}
 if(L.getItem("carry.sent."+app)){window.stop&&window.stop();location.replace(newUrl+location.search+(then?"#"+decodeURIComponent(then):""));return}
 send(0);return;
}

/* ---- new address ---- */
var QUIET=/\.(lang|onboarded|seenTour|recent|prefs|loc)$/;
function take(txt){var o=JSON.parse(txt),clash={},n=0,k;for(k in o){if(!MINE.test(k)||SKIP.test(k)||typeof o[k]!=="string")continue;
  var cur=L.getItem(k);if(cur===null){L.setItem(k,o[k]);n++}else if(cur!==o[k]&&!QUIET.test(k)){clash[k]=o[k]}}
 if(Object.keys(clash).length)L.setItem("carry.pending",JSON.stringify(clash));return n}
function askPending(){var p=L.getItem("carry.pending");if(!p)return;
 var c=card("<b>Two sets of saved things</b><br>You had saved things at the old address, and there are some here too. Which should "+NAME+" use?<br><button "+P+' data-u>Use the old ones</button><button '+Q+" data-k>Keep these</button>");
 c.querySelector("[data-u]").onclick=function(){var o=JSON.parse(p);for(var k in o)L.setItem(k,o[k]);L.removeItem("carry.pending");location.reload()};
 c.querySelector("[data-k]").onclick=function(){L.removeItem("carry.pending");c.remove()}}
var part=hashv("carry");
if(part!==null){
 var t=hashv("then")||"", bare=location.pathname+location.search+(t?"#"+decodeURIComponent(t):"");
 var raw=part.split("."), i=+raw[0], n=+raw[1], ok=false;
 try{ok=new URL(document.referrer).origin===OLD}catch(e){} // only the old address may hand data over
 if(!document.referrer&&/(Tirtha|Antara)App\/2/.test(navigator.userAgent)) ok=true; // our own Android app: no outside link can open a page inside it
 try{
  if(ok&&n>=1&&n<=30&&i>=0&&i<n){
   S.setItem("carry."+i,dec(raw[2]));
   if(i<n-1){window.stop&&window.stop();location.replace(oldUrl+location.search+"#carrynext="+(i+1)+"&then="+t);return}
   var all="",j;for(j=0;j<n;j++){all+=S.getItem("carry."+j)||"";S.removeItem("carry."+j)}
   take(all);
  }
 }catch(e){console.warn("carry failed",e)}
 history.replaceState(null,"",bare);
}
askPending();
/* iPhone home-screen apps keep their own storage, so nothing can follow by itself: offer a paste, once */
if(navigator.standalone&&!L.getItem("carry.asked")&&!L.getItem("tirtha.shrine")&&!L.getItem("antar.quiz")){
 var c2=card("<b>Used "+NAME+" before?</b><br>If you copied your saved things from the old one, paste them here.<br><button "+P+' data-p>Paste</button><button '+Q+" data-n>I am new</button>");
 c2.querySelector("[data-n]").onclick=function(){L.setItem("carry.asked","1");c2.remove()};
 c2.querySelector("[data-p]").onclick=function(e){var b=e.target;navigator.clipboard.readText().then(function(s){s=s.trim();if(s.indexOf("CARRY1.")!==0)throw 0;take(dec(s.slice(7)));L.setItem("carry.asked","1");location.reload()}).catch(function(){b.textContent="Nothing to paste yet"})}}
})();
