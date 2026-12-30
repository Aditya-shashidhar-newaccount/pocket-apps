// What can be cooked from what is in the fridge. Pure functions.
(function(R){
const {F}=R.OF_FOODS,{L}=R.OF_RECIPES;
const ms=s=>Date.parse(s+'T00:00:00Z'),add=(s,n)=>new Date(ms(s)+n*864e5).toISOString().slice(0,10),left=(e,t)=>e.e?Math.round((ms(e.e)-ms(t))/864e5):null;
const DIET={all:'Everything',fish:'Fish, no meat',egg:'Vegetarian, with eggs',veg:'Vegetarian, no eggs',vegan:'Vegan'};
const BAN={all:[],fish:['meat'],egg:['meat','fish'],veg:['meat','fish','egg'],vegan:['meat','fish','egg','dairy']};
const allowed=(id,s)=>!(BAN[s.diet]||[]).includes(F[id].k)&&!s.no.includes(id);
const urg=d=>d===null?0:d<=0?5:d<=1?4:d<=2?3:d<=3?2:d<=5?1:0;
const r2=x=>Math.round(x*100)/100,round=(id,q)=>F[id].u===''||['cloves','slices','heads','bunches'].includes(F[id].u)?Math.max(.25,Math.round(q*4)/4):Math.max(5,Math.round(q/5)*5);
const short=id=>F[id].sh||F[id].n.toLowerCase(),list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1],cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return(h%997)/997};
function resolve(r,o){ // o:{fr:{id:{q,e}},people,s:{diet,no,base},today}
  const use={},have=id=>{const e=o.fr[id];if(!e)return 0;const d=left(e,o.today);if(F[id].hard&&d!==null&&d<0)return 0;return Math.max(0,e.q-(use[id]||0))},U=id=>o.fr[id]?urg(left(o.fr[id],o.today)):0;
  const items=[],pick={};let v=[];
  for(const g of r.ing){
    if(g.any){const c=g.any.filter(x=>allowed(x,o.s)&&!r.ing.some(i=>!i.any&&!i[2]&&(i[0]===x||Array.isArray(i[0])&&i[0].includes(x))));if(!c.length)return null;
      const need=(x,n)=>F[x].sv*(g.k||1)*o.people/n,ok=c.filter(x=>have(x)>=need(x,g.n)*.6).sort((a,b)=>U(b)-U(a)||(have(b)/F[b].sv)-(have(a)/F[a].sv)||0);
      let ch=ok.slice(0,g.n);if(!ch.length){const x=c[0];items.push({id:x,need:round(x,need(x,1)),have:have(x),ok:false,any:true,other:c.length>1});v.push(x);continue}
      for(const x of ch){const n=round(x,Math.min(need(x,ch.length),Math.max(have(x),need(x,g.n))));items.push({id:x,need:n,have:have(x),ok:true,any:true});use[x]=(use[x]||0)+n;v.push(x)}continue}
    const al=[].concat(g[0]),a0=al[0],c=al.filter(x=>allowed(x,o.s));if(!c.length){if(g[2])continue;return null}
    const amt=x=>(typeof g[1]==='object'?g[1][x]:g[1]/F[a0].sv*F[x].sv)*o.people,ok=c.filter(x=>have(x)>=amt(x)*.7),x=ok.sort((a,b)=>U(b)-U(a)||al.indexOf(a)-al.indexOf(b))[0]||c.slice().sort((a,b)=>have(b)/amt(b)-have(a)/amt(a)||al.indexOf(a)-al.indexOf(b))[0],n=round(x,amt(x));
    items.push({id:x,need:n,have:have(x),ok:ok.includes(x),opt:!!g[2]});if(ok.includes(x))use[x]=(use[x]||0)+n;pick[al.join('/')]=x;al.forEach(y=>pick['~'+y]=pick['~'+y]||x)}
  const fill=(t,f)=>t.replace(/<(\w+)\|([^<>]*)>/g,(m,k,x)=>allowed(k,o.s)?x:'').replace(/\{v\}/g,()=>f(v)).replace(/\{([a-z/]+)\}/g,(m,p)=>{const P=p.split('/'),it=items.find(i=>!i.any&&P.includes(i.id));return it?f([it.id]):f([P[0]])});
  const miss=items.filter(i=>!i.ok&&!i.opt),base=r.base.filter(b=>!o.s.base.includes(b)),t=cap(fill(r.t,a=>list(a.map(x=>x==='mushroom'?'mushroom':x==='kidneybeans'?'bean':short(x))))).replace('Berries lassi','Berry lassi');
  const soon=items.filter(i=>i.ok&&U(i.id)>=2).sort((a,b)=>U(b.id)-U(a.id)).map(i=>i.id);
  let sc=0;for(const i of items)if(i.ok)sc+=U(i.id)*2;sc-=base.length*3;const lc=o.cooked.filter(c=>c.id===r.id).map(c=>c.d).sort().pop();if(lc){const d=(ms(o.today)-ms(lc))/864e5;sc-=d<4?16:d<8?11:d<15?7:d<25?3:0}
  if(o.m==='d'&&r.m.includes('b'))sc-=7;sc+=(r.p||1)*1.5;sc+=hash(o.today+r.id)*3.5;
  return{r,id:r.id,t,min:r.min,items,miss,base,soon,sc,steps:r.steps.map(x=>fill(x,a=>list(a.map(short))))}}
/* taste: s.cu {cuisine:2 love,0 never}, s.ty {type: days a month, 0 never}, mood overrides both for today */
const monthDays=(c,ty,t)=>new Set(c.filter(x=>x.d.slice(0,7)===t.slice(0,7)&&L.find(r=>r.id===x.id)?.ty===ty).map(x=>x.d)).size;
function taste(r,o){if((o.s.cu||{})[r.cu]===0)return null;let k=(o.s.cu||{})[r.cu]===2?4:0;const n=(o.s.ty||{})[r.ty];if(n===undefined)return k;if(n===0)return null;const c=monthDays(o.cooked,r.ty,o.today),d=+o.today.slice(8),len=new Date(Date.UTC(+o.today.slice(0,4),+o.today.slice(5,7),0)).getUTCDate();if(c>=n)return null;const l=o.cooked.filter(x=>L.find(y=>y.id===x.id)?.ty===r.ty).map(x=>x.d).sort().pop(),gap=l?(ms(o.today)-ms(l))/864e5:99;if(gap<len/n*.6)return k-6;const due=n*d/len-c;return k+(due>=.5?Math.min(6,3+due*2):0)}
const ideas=(o,m,quick,mood)=>L.filter(r=>(!m||r.m.includes(m))&&(!quick||r.min<=20)&&(!mood||r.ty===mood||r.cu===mood)&&(mood||taste(r,o)!==null)).map(r=>resolve(r,{...o,m})).filter(Boolean).map(x=>(x.sc+=mood?0:taste(x.r,o),x)).sort((a,b)=>a.miss.length-b.miss.length||b.sc-a.sc);
function cook(fr,x){const n={...fr},done=[];for(const i of x.items)if(i.ok&&n[i.id]){const q=r2(n[i.id].q-i.need);if(q<=F[i.id].pk*.02||q<.13){delete n[i.id];done.push(i.id)}else n[i.id]={...n[i.id],q}}return{fr:n,done}}
function stockUp(fr,id,q,today){const e=fr[id],d=F[id].days,ex=d===null?null:add(today,d);return{...fr,[id]:e?{...e,q:r2(e.q+q),e:e.e&&ex&&e.q>F[id].pk*.3?e.e:ex}:{q:r2(q),e:ex}}}
R.OF={monthDays,add,left,DIET,allowed,urg,round,short,list,cap,resolve,ideas,cook,stockUp,L,F};
})(typeof window!=='undefined'?window:globalThis);
