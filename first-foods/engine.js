// Weekly plan, recipes, shopping and balance. Pure functions, testable in node.
(function(root){
const {F}=root.FOODS||require('./foods.js'),M=root.MEALS||require('./meals.js');
/* The baby's details come from FAMILY, set before this file loads. They are never written in the code. */
const FAM=root.FAMILY||{birth:'2020-01-15',start:'2020-07-15'},BIRTH=FAM.birth,START=FAM.start,WEEKS=24;
const ms=s=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)},iso=t=>new Date(t).toISOString().slice(0,10),add=(s,n)=>iso(ms(s)+n*864e5),wd=s=>(new Date(ms(s)).getUTCDay()+6)%7,monday=s=>add(s,-wd(s));
const W0=monday(START),B0=BIRTH.split('-').map(Number);
const END=add(W0,WEEKS*7-1),LAST=monday(END),SL=['breakfast','lunch','snack','dinner'];
const months=d=>{let[y,m,k]=d.split('-').map(Number);return(y-B0[0])*12+m-B0[1]-(k<B0[2]?1:0)};
const okAge=(id,d)=>months(d)>=(F[id].mo||6);
const STAGES=[{k:0,from:0,n:'First spoonfuls',tx:'silky smooth',how:'Blend until silky smooth, with a little cooking water.'},{k:1,from:4,n:'Real little lunches',tx:'smooth, a bit thicker each week',how:'Blend smooth, a little thicker each week.'},{k:2,from:8,n:'Mashed and grainy',tx:'mashed with a fork',how:'Mash with a fork so it stays grainy. Chop meat, fish or egg very finely.'},{k:3,from:11,n:'Soft pieces',tx:'soft pieces that squash between two fingers',how:'Serve soft pieces that squash easily between two fingers, with a little mash.'},{k:4,from:16,n:'Little chewer',tx:'small, soft pieces to chew',how:'Serve small, well-cooked pieces. Cut round foods in half, lengthways if oval.'}];
const norm=s=>({avoid:Array.isArray(s&&s.avoid)?s.avoid:['beef'],holds:Array.isArray(s&&s.holds)?s.holds:[]});
const index=(mon,s)=>Math.min(WEEKS-1,Math.max(0,Math.round((ms(mon)-ms(W0))/6048e5)-s.holds.filter(h=>h<=mon).length));
const stage=i=>STAGES.filter(s=>s.from<=i).pop();
const out=(id,s)=>s.avoid.includes(id)||(F[id].al&&s.avoid.includes(F[id].al));
const at=(a,k)=>a[((k%a.length)+a.length)%a.length];
// Portion offered, in grams (1 teaspoon = 5 g)
function portion(id,slot,i){const f=F[id],g=f.g;
  if(id==='spinach')return i<4?10:25; // nitrates: a small part of the meal, never the main vegetable before 1 year
  if(id==='prune')return 15; // laxative: a little, mixed into apple
  if(g==='veg')return slot==='dinner'?(i<9?40:80):[30,40,50,60][i]||(i<6?80:100);
  if(g==='fruit')return slot==='breakfast'?30:i<2?20:i<4?40:i<8?60:80;
  if(g==='prot')return f.s==='legume'?(i<1?5:i<4?10:20):i<2?5:10;
  if(g==='starch')return id==='oats'?5:id==='bread'?10:slot==='dinner'?(i<9?20:50):i<2?15:i<4?20:i<8?40:60;
  if(g==='dairy')return id==='emmental'?5:i<4?40:60;
  return g==='nut'?2.5:5}
// What a cooked portion takes from the kitchen, in grams as bought
function raw(id,g){const f=F[id];if(!g)return 0;if(f.s==='egg')return 60;if(f.g==='veg'||f.g==='fruit')return g*1.3;if(f.s==='legume')return id==='chickpeas'?g:g/2.5;if(f.g==='prot')return g*1.3;if(id==='potato')return g*1.2;if(f.g==='starch'&&f.p&&id!=='oats')return g/3;return g}
const VEG=i=>i<1?['carrot','butternut']:i<2?['parsnip','leek','carrot','broccoli','butternut']:i<4?['carrot','butternut','broccoli','leek','cauliflower','spinach','parsnip','greenbeans']:i<14?['carrot','sweetpotato','broccoli','leek','butternut','parsnip','peas','cauliflower','spinach','greenbeans','pumpkin']:i<19?['carrot','peas','broccoli','fennel','sweetpotato','asparagus','spinach','leek','cauliflower','greenbeans']:['courgette','carrot','peas','aubergine','tomato','greenbeans','broccoli','fennel','sweetpotato','asparagus'];
const FRUIT=i=>i<2?['pear','apple']:i<5?['apple','pear','banana']:i<6?['pear','banana','kiwi']:i<7?['apple','banana','mango']:i<17?['apple','banana','pear','mango','kiwi']:['strawberry','banana','apple','mango','pear','peach'].slice(0,i<21?5:6);
/* The first four weeks, meal by meal, so new foods come one at a time. Meals are ids from meals.js. */
const FV=[['khcar','khcar','khcar','khcar','khsp','khsp','khsp'],['khbut','khbut','cpl','cpl','caegg','khcar','leegg'],['cpl','khcar','bregg','bregg','khsp','caegg','khspi'],['lencar','lencar','gbegg','caegg','gbegg','khbut','khcar']];
const FM=[['chca','chca','chca','chca','chbu','chbu','chbu'],['chbu','chca','chle','chle','leegg','chbr','caegg'],['chca','chca','bregg','khcar','chbu','caegg','chbr'],['khcar','cobr','gbegg','tugb','cobr','chca','tuca']];
const FS=[[],[['apple'],['apple'],['apple'],['pear'],['pear'],['pear'],['apple']],[['apple'],['apple','peanut'],['pear'],['pear'],['apple'],['banana','peanut'],['banana']],[['apple'],['yogurt','apple'],['pear'],['pear'],['yogurt','banana'],['banana','peanut'],['yogurt','pear']]];
const need_=x=>[...x.v,x.p,x.s||x.st].filter(Boolean),byId=id=>M.L.find(x=>x.id===id)||M.D.find(x=>x.id===id);
const key=ids=>ids.filter(f=>F[f]&&!['fat','nut','fruit'].includes(F[f].g)&&f!=='emmental'&&f!=='yogurt').sort().join('+'),KEY={L:{},D:{}};for(const q of['L','D'])for(const x of M[q])KEY[q][key(need_(x))]=x;
/* the real meal behind a list of foods, or null when the parents mixed their own */
const known=items=>{const k=key(items.map(x=>x.f||x));return KEY.L[k]||KEY.D[k]||null};
/* amounts for a meal: its vegetables share the vegetable portion, and spinach stays a small part */
function fill(x,slot,i){const tot=portion('carrot',slot,i),sp=x.v.includes('spinach')?portion('spinach',slot,i):0,n=x.v.filter(v=>v!=='spinach').length,o=x.v.map(f=>({f,g:f==='spinach'?sp:Math.max(5,Math.round((tot-sp)/n/5)*5)}));
  if(x.s||x.st)o.push({f:x.s||x.st,g:portion(x.s||x.st,slot,i)});if(x.p)o.splice(x.v.length,0,{f:x.p,g:portion(x.p,slot,i)});return o}
const season=(x,mon)=>{const mo=+mon.slice(5,7);return!x.v.some(v=>['courgette','aubergine','tomato'].includes(v))||mo>=5&&mo<=10};
/* choose one meal from the list. o:{slot,i,dt,s,kind,stock,used:{id:n},last:[veg],bad(f),home,skip:[id]} */
function choose(o){const T=o.slot==='dinner'?M.D:M.L,ok=f=>!out(f,o.s)&&okAge(f,o.dt)&&!(o.bad&&o.bad(f)),st=o.stock||{};
  const can=T.filter(x=>x.f<=o.i&&need_(x).every(ok)&&!(o.skip||[]).includes(x.id)&&(season(x,o.dt)||x.v.every(v=>(st[v]||0)>30))),K=can.filter(x=>!o.kind||F[x.p]&&F[x.p].s===o.kind),L=K.length?K:can;
  const sc=(x,n)=>{const g=fill(x,o.slot,o.i),have=x.v.every(v=>(st[v]||0)>=raw(v,g.find(y=>y.f===v).g)*.8),some=x.v.some(v=>(st[v]||0)>30);let z=have?6:some?1:0;if(o.home&&x.p&&(st[x.p]||0)>10)z+=2;const u=(o.used||{})[x.id]||0;z-=u*5;if(x.v.includes('spinach')&&u)z-=20;if((o.last||[]).some(v=>x.v.includes(v)))z-=o.home?1:3;return z+((n*7+o.i*5+wd(o.dt)*3)%T.length)/T.length*3};
  return L.map((x,n)=>[sc(x,T.indexOf(x)),x]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])[0]||null}
/* Build one week. stock: grams already at home. */
function build(mon,s,stock,home_){
  s=norm(s);stock={...(stock||{})};const i=index(mon,s),has=(id,g)=>(stock[id]||0)>=raw(id,g)*.8,take=(id,g)=>{stock[id]=Math.max(0,(stock[id]||0)-raw(id,g))},ok=(id,k)=>!out(id,s)&&okAge(id,add(mon,k)),days=[],used={};
  const veg_=!['chicken','turkey','beef','cod','hake','salmon'].some(x=>!out(x,s)),fat=k=>home_&&i<1&&!has('oil',5)&&has('butter',5)&&ok('butter',k)?'butter':ok('oil',k)?'oil':ok('butter',k)?'butter':null;
  const fr=FRUIT(i),fo=i<7?0:i*2,hf=fr.filter(x=>ok(x,6)&&has(x,portion(x,'snack',i))).sort((a,b)=>stock[b]-stock[a]),frs=[...new Set([...hf,...fr.map((_,t)=>at(fr,fo+t))])].filter(x=>ok(x,6));let lastL=[],lastD=[];
  for(let k=0;k<7;k++){
    const dt=add(mon,k),d={breakfast:[],lunch:[],snack:[],dinner:[]},put=(sl,id,g)=>{if(id&&ok(id,k)&&!d[sl].some(x=>x.f===id)){g=g||portion(id,sl,i);d[sl].push({f:id,g});take(id,g)}},serve=(sl,x)=>{if(!x)return;used[x.id]=(used[x.id]||0)+1;fill(x,sl,i).forEach(y=>put(sl,y.f,y.g));if(x.em)put(sl,'emmental');put(sl,sl==='lunch'&&k===6&&i>6&&ok('butter',k)?'butter':fat(k))};
    let x=null;if(i<4){const y=byId((veg_?FV:FM)[i][k]),fine=y&&need_(y).every(f=>ok(f,k));if(fine&&(!home_||y.v.every(v=>has(v,20))))x=y;
      else x=choose({slot:'lunch',i,dt,s,kind:y&&F[y.p]&&!out(y.p,s)?F[y.p].s:null,stock,used:{},home:home_,skip:Object.keys(used).filter(u=>used[u]>=4)})||y&&fine&&y}
    else{const kd=veg_?['legume','egg','legume','egg','legume','legume','egg'][k]:['meat','fish','legume','egg','fish','meat',i%2?'egg':'meat'][k];x=choose({slot:'lunch',i,dt,s,kind:kd,stock,used,last:lastL,home:home_})}
    x=x||choose({slot:'dinner',i:Math.max(i,1),dt,s,stock,used});serve('lunch',x);lastL=x?x.v:[];
    if(i<4){for(const id of FS[i][k]||[]){const f=F[id].g==='fruit'?(ok(id,k)&&!(home_&&!has(id,20)&&hf[0])?id:hf[0]||frs[0]):id;put('snack',f)}if(i===3&&[3,5,6].includes(k))put('breakfast','oats')}
    else{put('breakfast','oats');const a=frs[0],b=frs[1]||a,c=frs[2]||b,milk=ok('yogurt',k)?'yogurt':null,fb=ok('fromageblanc',k)&&i>5?'fromageblanc':milk;
      [[a],[a],[milk,b],[b],[fb,b],[c],[milk,c]][k].forEach(y=>put('snack',y));if(!d.snack.length)put('snack',b);
      if(i>=8&&k===5&&i%2&&ok('avocado',k)&&ok('banana',k)){d.snack=[];put('snack','avocado',40);put('snack','banana',40)}
      if(i>=8&&k===5&&!(i%2)&&ok('prune',k)&&ok('apple',k)){d.snack=[];put('snack','apple',60);put('snack','prune',15)}
      if(k===0){const nt=at(['almond','hazelnut','walnut'],i);if(d.snack.length&&F[d.snack[0].f].g==='fruit')put('snack',nt)}
      if(k===3)put(d.breakfast.length?'breakfast':'snack','peanut');
      if(i>=8&&k%2)put('breakfast',[k<3?a:k<5?b:c].find(y=>y!=='kiwi')||'banana');if(!d.breakfast.length)put('breakfast',a);
      if(k===1&&i>=11)put('snack','bread');
      if(i>=7){const y=choose({slot:'dinner',i,dt,s,stock,used,last:[...lastL,...lastD],home:home_});serve('dinner',y);lastD=y?y.v:[]}}
    days.push(d)}
  return{days,left:stock}}
const cache=new Map;
/* Suggested week. Leftover vegetables from the suggested week before are used first. */
function suggest(mon,s){s=norm(s);const key=JSON.stringify([mon,s]);if(cache.has(key))return cache.get(key).days;
  let carry={};if(mon>W0){const p=add(mon,-7);suggest(p,s);const w=cache.get(JSON.stringify([p,s])).days,n=need(w,W0===p?wd(START):0),st={};for(const id in n)if(F[id].g==='veg'){const l=Math.ceil(Math.max(0,n[id]-((cache.get(JSON.stringify([p,s])).carry)[id]||0))/F[id].k)*F[id].k+((cache.get(JSON.stringify([p,s])).carry)[id]||0)-n[id];if(l>150)st[id]=l}carry=st}
  const b=build(mon,s,carry);cache.set(key,{days:b.days,carry});return b.days}
function need(days,from=0,skip){const n={};days.forEach((d,k)=>{if(k<from)return;for(const sl of SL)if(!(skip&&skip(k,sl)))for(const x of d[sl]||[])n[x.f]=(n[x.f]||0)+raw(x.f,x.g)});return n}
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1],cap=t=>t?t[0].toUpperCase()+t.slice(1):t;
const nm=id=>({chicken:'chicken',redlentils:'red lentil',lentils:'green lentil',chickpeas:'chickpea',peas:'pea',greenbeans:'green bean',fromageblanc:'fromage blanc',oats:'baby cereal',peanut:'peanut',almond:'almond',hazelnut:'hazelnut',walnut:'walnut',butter:'butter'}[id]||F[id].n.toLowerCase());
function recipe(items,slot,i){
  const ids=items.map(x=>x.f),by=g=>ids.filter(x=>F[x].g===g),v=by('veg'),p=by('prot'),st=by('starch'),fr=by('fruit'),da=by('dairy').filter(x=>x!=='emmental'),nu=by('nut'),fa=by('fat'),soft=stage(i).k,q=id=>items.find(x=>x.f===id).g;
  const real=known(items),V=list(v.map(nm)),P=list(p.map(nm)),leg=p.find(x=>F[x].s==='legume'),fi=p.find(x=>F[x].s==='fish'),w=soft<2?'purée':soft<3?'mash':'bites',steps=[];
  let t='',mins=20;
  if(!ids.length)return{t:'His usual milk',steps:[],mins:0};
  if(slot==='breakfast'&&ids[0]==='oats')return{t:fr.length?`Baby cereal with ${list(fr.map(nm))}`:'Baby cereal',mins:3,steps:['Warm a little of his usual milk.','Stir in 1 teaspoon of cereal until creamy.',...fr.map(x=>F[x].m+', then stir it in.'),...nu.map(x=>F[x].m+'.'),'Offer from a spoon, then the rest of his milk.']};
  if(!v.length&&!p.length){mins=10;const c=fr.filter(x=>['apple','pear','prune'].includes(x));
    t=ids.includes('prune')&&ids.includes('apple')?'Apple compote with a little prune':ids.includes('avocado')&&ids.includes('banana')?'Smashed avocado and banana':da.length&&fr.length?`${cap(nm(da[0]))} with ${list(fr.map(nm))}`:da.length?`Plain ${nm(da[0])}`:fr.length?(c.length?`${cap(list(fr.map(nm)))} compote`:soft>2?`Soft ${list(fr.map(nm))} bites`:`${cap(list(fr.map(nm)))} mash`):list(ids.map(nm));
    if(st.includes('bread'))t+=' with bread to chew';fr.forEach(x=>steps.push(F[x].m+'.'));if(fr.length&&soft<2)steps.push('Blend or mash until smooth. No added sugar.');if(da.length)steps.push(fr.length?'Swirl into the '+nm(da[0])+'.':'Serve plain. No sugar or honey.');for(const x of nu)steps.push(F[x].m+'.');
  }else t=real?real.t:cap(list([...v.map(nm),...p.map(nm),...st.map(nm)]));
  if(v.length||p.length){
    if(fr.length&&slot!=='snack')t+=`, then ${list(fr.map(nm))}`;
    for(const x of[...v,...st,...p])if(F[x].m)steps.push(`${F[x].n}: ${F[x].m[0].toLowerCase()+F[x].m.slice(1)}.`);
    steps.push(stage(i).how);
    for(const x of nu)steps.push(F[x].m+'.');for(const x of fr)steps.push(`For after: ${F[x].n.toLowerCase()}. ${F[x].m}.`);
    if(ids.includes('emmental'))steps.push('Melt the emmental through while it is hot.');
    if(fa.length)steps.push(`Finish with ${q(fa[0])===2.5?'half a':q(fa[0])/5} teaspoon of ${fa[0]==='oil'?'raw oil':'butter or ghee'}.`);
    if(i>=4&&!ids.includes('emmental'))steps.push('For flavour, add a tiny pinch of '+at(['cumin','coriander','parsley','basil'],ids.join('').length)+'. No salt.');else steps.push('No salt.');
    if(ids.some(x=>['lentils','chickpeas'].includes(x)))mins=35;else if(v.length>0)mins=25;
  }
  return{t:cap(t),steps,mins,src:real?M.SRC[real.src]:null,own:!real&&(v.length>0||p.length>0)}}
/* Shopping: walk from this week to the asked week, so what is left over is used before buying more. */
function shop(mon,o){ // o:{today,weekOf(mon)->days,stock,logged(date,slot)}
  const start=monday(o.today<START?START:o.today);let av={...o.stock},res=[];
  for(let w=start<mon?start:mon;w<=mon;w=add(w,7)){
    const n=need(o.weekOf(w),0,(k,sl)=>{const d=add(w,k);return d<START||d>END||d<o.today||o.logged(d,sl)});res=[];
    for(const id in n){const have=av[id]||0,miss=n[id]-have>F[id].k*.03||have<n[id]*.5?n[id]-have:0,c=Math.ceil(miss/F[id].k-.02),b=miss?Math.max(1,c):0;const left=have+b*F[id].k-n[id];
      res.push({f:id,need:n[id],have,buy:b,left:Math.max(0,left)});av[id]=Math.max(0,left)}
  }
  return res}
const buyText=(id,n)=>n+' '+(n>1?F[id].many:F[id].one);
/* Balance of one day against the French daily guide for 6 to 12 months, eased in over the first weeks. */
const GR=[['veg','Vegetables'],['fruit','Fruit'],['starch','Starches'],['prot','Protein'],['fat','Good fats'],['milk','Milk']];
function balance(meals,milk,i){
  const e={veg:0,fruit:0,starch:0,prot:0,fat:0,milk:0},ml=milk.reduce((a,m)=>a+(+m.ml||0),0),feeds=milk.filter(m=>m.kind==='breast').length;let dairy=0,foods=new Set;
  for(const m of meals)for(const x of m.items||[]){const f=F[x.f];if(!f)continue;const g=(+x.g||0)*(x.a??1);if(g<=0)continue;foods.add(x.f);
    if(f.own&&f.mix.length>1){ // a mixed dish: mostly vegetables, starch, fruit or dairy, with less protein and little fat
      const W={veg:3,fruit:3,starch:3,dairy:3,prot:1,fat:.3},t=f.mix.reduce((a,k)=>a+W[k],0);for(const k of f.mix){const q=g*W[k]/t;if(k==='dairy')dairy+=q*.9;else e[k]+=q}continue}
    if(f.g==='veg')e.veg+=g;else if(f.g==='fruit'){e.fruit+=g;if(x.f==='avocado')e.fat+=g*.1}else if(f.g==='starch')e.starch+=x.f==='oats'?g*3:g;else if(f.g==='prot')e.prot+=f.s==='legume'?g*.5:g;else if(f.g==='fat')e.fat+=g;else if(f.g==='dairy')dairy+=x.f==='emmental'?g*7:g*.9;else if(f.g==='nut')e.fat+=g*.5}
  e.milk=ml+dairy;
  const T={veg:portion('carrot','lunch',i)*.7,fruit:i<2?0:portion('apple','snack',i)*.7,starch:portion('potato','lunch',i)*.7,prot:i<1?2.5:i<4?5:10,fat:5,milk:500};
  const r=GR.map(([k,n])=>{let sc=T[k]?Math.min(1,e[k]/T[k]):e[k]?1:0;if(k==='milk'&&feeds)sc=Math.min(1,Math.max(sc,(feeds+ml/165)/3));return{k,n,e:e[k],t:T[k],s:sc,on:!!T[k]||e[k]>0}});
  const c=r.filter(x=>x.on),avg=c.reduce((a,x)=>a+x.s,0)/c.length;
  return{r,avg,ml,feeds,dairy,foods,any:meals.length+milk.length>0,mealsN:meals.length,low:r.filter(x=>x.t&&x.s<.7).map(x=>x.k),protHigh:e.prot>20,milkHigh:e.milk>800}}
function another(items,slot,i,s,date,stock){ // a different idea for the same meal
  s=norm(s);if(slot==='lunch'||slot==='dinner'){const c=known(items),T=slot==='dinner'?M.D:M.L,fine=T.filter(x=>x.f<=i&&need_(x).every(f=>!out(f,s)&&okAge(f,date))&&season(x,date)),P=c&&c.p&&F[c.p].s,n=[...fine.filter(x=>!P||F[x.p].s===P),...fine.filter(x=>P&&F[x.p].s!==P)],h=n.filter(x=>x.v.every(v=>(stock[v]||0)>30)),o=[...h,...n.filter(x=>!h.includes(x))];
    const y=o[(c?o.indexOf(c)+1:0)%Math.max(1,o.length)];if(!y)return items;const r=fill(y,slot,i);if(y.em&&!out('emmental',s))r.push({f:'emmental',g:5});const fa=items.find(x=>F[x.f].g==='fat');if(fa)r.push(fa);return r}
  const L=FRUIT(i).filter(f=>!out(f,s)&&okAge(f,date)),b=items.filter(x=>F[x.f].g==='fruit').map(x=>x.f)[0],n=at(L,L.indexOf(b)+1);return items.filter(x=>F[x.f].g!=='fruit').concat(b&&n?[{f:n,g:portion(n,slot,i)}]:[])}
const alts=(id,i,s,date)=>{s=norm(s);const f=F[id];return Object.keys(F).filter(x=>!F[x].own&&x!==id&&F[x].g===f.g&&!out(x,s)&&okAge(x,date)&&(x!=='bread'&&x!=='oats'||f.g!=='starch'||id==='oats')&&(f.g!=='veg'&&f.g!=='fruit'||true))};
/* Learn from the diary. logs: [{date,slot,items:[{f,g,a}],mood}], milkOf(date) -> feeds. Everything is worked out again from the logs, so correcting an entry corrects the plan. */
function learn(logs,today,i,milkOf){
  const L=logs.filter(m=>m.date<=today&&m.date>add(today,-10)&&(m.items||[]).length).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:SL.indexOf(a.slot)-SL.indexOf(b.slot)),A=x=>x.a??1;
  const R={size:{},paused:{},early:{},had:{},fruit:false,noDairy:false,notes:[]};
  for(const m of logs)for(const x of m.items||[])if(A(x)>0&&F[x.f])R.had[x.f]=(R.had[x.f]||0)+1;
  const sum=m=>m.items.reduce((a,x)=>[a[0]+x.g*A(x),a[1]+x.g],[0,0]),whole=m=>{const[e,o]=sum(m);return m.mood==='no'||e<o*.25};
  // refused foods rest for 3 days, then come back
  for(const m of L)for(const x of m.items){if(!F[x.f]||F[x.f].own||F[x.f].g==='fat')continue;const others=m.items.filter(y=>y!==x&&F[y.f]&&F[y.f].g!=='fat');
    if(!whole(m)&&A(x)<=.25&&(!others.length||others.some(y=>A(y)>=.5))||whole(m)&&F[x.f].g===(m.slot==='snack'?'fruit':'veg'))R.paused[x.f]=add(m.date,3);else if(A(x)>=.5)delete R.paused[x.f]}
  for(const f in R.paused)if(R.paused[f]<today)delete R.paused[f];
  // portions follow his appetite, meal by meal
  for(const s of SL){const q=L.filter(m=>m.slot===s).slice(-3);if(q.length<2)continue;R.size[s]={};
    for(const g of['veg','starch','fruit','dairy']){const it=q.flatMap(m=>m.items.filter(x=>F[x.f]&&!F[x.f].own&&F[x.f].g===g&&(whole(m)||A(x)>.25)));if(it.length<2)continue;const e=it.reduce((a,x)=>a+x.g*A(x),0)/it.length,o=it.reduce((a,x)=>a+x.g,0)/it.length,rep={veg:'carrot',starch:it.some(x=>x.f==='oats')&&s==='breakfast'?'oats':'rice',fruit:'apple',dairy:'yogurt'}[g],std=portion(rep,s,i);
      let t=std;if(it.every(x=>A(x)>=.95))t=Math.max(std,Math.min(std*1.6,e*1.2));else if(e<o*.6)t=Math.min(std,Math.max(std*.4,e*1.25));R.size[s][g]=t/std}
    const z=R.size[s],up=z.veg>1.08||z.starch>1.08||z.fruit>1.08,dn=z.veg<.92||z.starch<.92||z.fruit<.92,N=s==='snack'?'snacks':s==='lunch'?'lunches':s==='dinner'?'dinners':'breakfasts';
    if(up&&!dn)R.notes.push(['up',`He finished his last ${q.length} ${N}, so the next ones are a little bigger.`]);else if(dn&&!up)R.notes.push(['down',`He left a good part of his last ${N}, so I'm offering a bit less. You can always give more.`]);else if(up&&dn)R.notes.push(['up',`Portions at ${s} now follow what he really eats.`])}
  for(const f in R.paused)R.notes.push([f,`He wasn't keen on ${F[f].n.toLowerCase()}. I've taken it out until ${add(R.paused[f],1)}, then we try again, because babies often need up to 10 tries.`,add(R.paused[f],1)]);
  // meals he already has join the plan early
  for(const s of['breakfast','snack','dinner']){const d=new Set(L.filter(m=>m.slot===s&&m.date>add(today,-7)&&sum(m)[0]>0).map(m=>m.date));if(d.size>=2)R.early[s]=1}
  const days=[...new Set(L.map(m=>m.date))].slice(-3);
  if(days.length===3&&i>=2){const b=days.map(d=>balance(L.filter(m=>m.date===d),milkOf(d),i));
    if(b.every(x=>x.low.includes('fruit'))){R.fruit=true;R.notes.push(['apple','Fruit was low three days in a row, so there is a little fruit after lunch.'])}
    if(b.filter(x=>x.milkHigh).length>1){R.noDairy=true;R.notes.push(['yogurt','Milk and dairy went over 800 ml on most days, so yogurt makes way for fruit for now.'])}}
  return R}
/* Apply it to meals still to come. days may carry fx:{slot:1} for meals the parents set by hand. */
function adapt(days,mon,s,R,today,isLogged,stock){
  s=norm(s);const i=index(mon,s),week=[...new Set(days.flatMap(d=>SL.flatMap(q=>(d[q]||[]).map(x=>x.f))))];
  const good=(f,dt)=>!out(f,s)&&okAge(f,dt)&&!(R.paused[f]>=dt),rank=f=>(week.includes(f)?4:0)+((stock[f]||0)>20?3:0)+(R.had[f]?2:0);
  const best=(list,dt,no=[])=>list.filter(f=>good(f,dt)&&!no.includes(f)).sort((a,b)=>rank(b)-rank(a))[0];
  const size=(f,q,g)=>{const z=(R.size[q]||{})[F[f].g];if(!z||f==='bread'||f==='emmental')return g;if(f==='spinach'||f==='prune')return g;return Math.max(5,Math.round(g*z/5)*5)};
  const seen={},tasted=new Set(Object.keys(R.had)),fresh_=ids=>ids.filter(f=>F[f]&&F[f].g!=='fat'&&!tasted.has(f)).length;
  return days.map((d,k)=>{const dt=add(mon,k),o={fx:d.fx};
    for(const q of SL){let m=(d[q]||[]).map(x=>({...x}));const hand=d.fx&&d.fx[q];if(dt<today||dt<START||dt>END||isLogged(dt,q)){o[q]=m;continue}
      if(!hand){
        if(!m.length&&R.early[q]){
          if(q==='breakfast'){const c=good('oats',dt)?'oats':best(FRUIT(i),dt);if(c)m=[{f:c,g:portion(c,q,i)}]}
          if(q==='snack'){const c=best(FRUIT(i),dt);if(c)m=[{f:c,g:portion(c,q,i)}]}
if(q==='dinner'){const x=choose({slot:'dinner',i:Math.max(i,1),dt,s,stock,bad:f=>R.paused[f]>=dt||!(R.had[f]||week.includes(f)),last:[]})||choose({slot:'dinner',i:Math.max(i,1),dt,s,stock,bad:f=>R.paused[f]>=dt});if(x){m=fill(x,'dinner',i).map(y=>({...y,g:Math.min(y.g,portion('carrot','lunch',i))}));const fa=(o.lunch||[]).find(y=>F[y.f].g==='fat');if(fa)m.push({f:fa.f,g:5})}}}
        // a paused food, or a mix that is not a real meal, is replaced by a whole meal from the list
        if((q==='lunch'||q==='dinner')&&m.length){const kn=known(m),bad=kn&&need_(kn).some(f=>R.paused[f]>=dt);const two=i<4&&tasted.size&&fresh_(m.map(x=>x.f))>1;if(!kn||bad||two){const pr=m.find(x=>F[x.f].g==='prot'),x=choose({slot:q,i,dt,s,kind:pr?F[pr.f].s:null,stock,bad:f=>R.paused[f]>=dt,used:seen,skip:two?M.L.filter(y=>fresh_(need_(y))>1).map(y=>y.id):[]})||(two&&kn&&!bad?null:choose({slot:'dinner',i:Math.max(i,1),dt,s,stock,bad:f=>R.paused[f]>=dt,used:seen}));if(x){const fa=m.filter(y=>F[y.f].g==='fat');m=fill(x,q,i);if(x.em&&good('emmental',dt))m.push({f:'emmental',g:5});m.push(...fa)}}const z=known(m);if(z)seen[z.id]=(seen[z.id]||0)+1}
        m=m.map(x=>x.f==='spinach'||x.f==='prune'?{...x,g:Math.min(x.g,portion(x.f,q,i))}:x);
        m=m.map(x=>{const g=F[x.f].g;if(R.noDairy&&g==='dairy'&&x.f!=='emmental'){const c=best(FRUIT(i),dt,m.map(y=>y.f));return m.some(y=>F[y.f].g==='fruit')||!c?null:{f:c,g:portion(c,q,i)}}
          if(!(R.paused[x.f]>=dt))return x;if(x.f==='emmental')return null;const L={veg:[],fruit:FRUIT(i),starch:[],prot:[],dairy:['yogurt','fromageblanc']}[g]||[],c=best(L,dt,m.map(y=>y.f));return c?{f:c,g:portion(c,q,i)}:g==='nut'||q!=='lunch'?null:x}).filter(Boolean);
        if(q==='lunch'&&R.fruit&&m.length&&!m.some(x=>F[x.f].g==='fruit')){const c=best(FRUIT(i),dt);if(c)m.push({f:c,g:Math.round(portion(c,'snack',i)/10)*5})}
        const na=m.filter(x=>F[x.f].al&&!R.had[x.f]);if(na.length>1)m=m.filter(x=>!(F[x.f].g==='nut'&&!R.had[x.f]))}
      m=m.map(x=>({...x,g:size(x.f,q,x.g)}));const sp=m.find(x=>x.f==='spinach');if(sp&&!hand)sp.g=Math.max(5,Math.min(sp.g,Math.floor(m.reduce((a,x)=>a+(x===sp?0:x.g),0)/4/5)*5));o[q]=m;m.forEach(x=>tasted.add(x.f))}
    return o})}
root.ENG={known,choose,fill,MEALS:M,learn,adapt,BIRTH,START,END,W0,LAST,SL,STAGES,GR,ms,iso,add,wd,monday,months,okAge,norm,index,stage,out,portion,raw,build,suggest,need,recipe,shop,buyText,balance,another,alts,nm,list,cap,FRUIT,VEG};
if(typeof module!=='undefined')module.exports=root.ENG;
})(typeof window!=='undefined'?window:globalThis);
