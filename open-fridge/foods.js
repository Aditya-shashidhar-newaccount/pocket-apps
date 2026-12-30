// Foods: name, French shop name, shelf, unit, usual amount bought, tap step, days it keeps, one person's share, drawing
(function(R){
const A=R.ART;
const bowl=(c,top='')=>`<path d="M10 32Q14 14 32 14T54 32Z" fill="${c}"/>${top}<path d="M7 31h50q0 20-15 26H22Q7 51 7 31Z" fill="#8fd3c1"/><path d="M7 31h50v4H7Z" fill="#fff" opacity=".45"/>`;
const dots=c=>[[20,25],[27,20],[35,19],[43,24],[31,27],[39,29],[24,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="${c}"/>`).join('');
const tin=(l,m)=>`<path d="M14 14h36v40q-18 7-36 0Z" fill="#c9d3d8"/><path d="M14 22h36v24q-18 6-36 0Z" fill="${l}"/><ellipse cx="32" cy="14" rx="18" ry="5" fill="#e8eef0"/><ellipse cx="32" cy="14" rx="13" ry="3" fill="#b9c5cb"/>${m}`;
const bag=(c,b,m)=>`<path d="M16 12h32l3 44q-19 5-38 0Z" fill="${c}"/><path d="M14 6h36l-2 9H16Z" fill="${b}"/><path d="M18 30h28v16H18Z" fill="#fff" opacity=".85"/>${m}`;
const jar=(c,l)=>`<rect x="18" y="5" width="28" height="9" rx="3" fill="${l}"/><path d="M17 14h30q5 4 5 10v28q0 7-7 7H19q-7 0-7-7V24q0-6 5-10Z" fill="${c}"/><path d="M12 30h40v17H12Z" fill="#fff" opacity=".88"/>`;
const block=(a,b,c,m='')=>`<path d="M6 32L20 18H58L46 32Z" fill="${a}"/><path d="M6 32H46V52H6Z" fill="${b}"/><path d="M46 32L58 18V37L46 52Z" fill="${c}"/>${m}`;
const round=(c,d,t)=>`<circle cx="32" cy="37" r="21" fill="${c}"/><path d="M17 32q3-8 10-10" stroke="${d}" stroke-width="3.5" fill="none" stroke-linecap="round"/>${t}`;
const D={
onion:`<path d="M32 4q3 7 1 12 18 5 20 23 0 20-21 20T11 39Q13 21 31 16 28 9 32 4Z" fill="#c9834a"/><path d="M32 17Q20 32 27 58M33 17q12 15 5 41" stroke="#a5642f" stroke-width="2.200" fill="none"/>`,
garlic:`<path d="M30 4h5q-1 9 3 14 16 8 16 24 0 17-22 17T10 42q0-16 16-24 5-6 4-14Z" fill="#eadff0"/><path d="M31 19Q19 34 26 57M34 19q11 15 5 38" stroke="#a98fb5" stroke-width="2.400" fill="none"/>`,
ginger:`<path d="M8 34q2-12 14-10 2-12 11-10 8 2 5 12 14-4 18 6 2 12-12 12-2 12-12 11-8-1-8-9Q8 48 8 34Z" fill="#d9b178"/><path d="M20 28q4 3 3 9M36 28q-3 5 1 10M29 44q3-3 7-2" stroke="#b58a4e" stroke-width="2" fill="none" stroke-linecap="round"/>`,
pepper:`<path d="M29 5h6v12h-6Z" fill="#4f9a4d"/><path d="M32 18q6-6 14-2 10 6 6 24-4 20-13 18-4-2-7 1-3-3-7-1-9 2-13-18-4-18 6-24 8-4 14 2Z" fill="#e23b2e"/><path d="M18 24q-3 8 0 16" stroke="#ff8d7c" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
mushroom:`<path d="M24 34h16l3 20q-11 7-22 0Z" fill="#f3e9da"/><path d="M5 36Q7 10 32 10t27 26q-13 6-27 6T5 36Z" fill="#b98a62"/><circle cx="22" cy="24" r="3" fill="#d6b08c"/><circle cx="38" cy="20" r="4" fill="#d6b08c"/>`,
cucumber:`<g transform="rotate(-32 32 32)"><rect x="4" y="23" width="56" height="19" rx="9.500" fill="#3f8f4b"/><path d="M12 29h18M35 29h14" stroke="#78bd72" stroke-width="3" stroke-linecap="round"/><ellipse cx="57" cy="32.500" rx="4" ry="9" fill="#d8efbd"/></g>`,
salad:`<path d="M32 58Q8 58 6 38 4 26 14 24 12 10 26 12 32 2 40 11q13-2 11 12 11 3 7 16-4 19-26 19Z" fill="#7cc35c"/><path d="M32 56V26M32 44L18 32M32 40l13-13" stroke="#cdea9f" stroke-width="3" fill="none" stroke-linecap="round"/>`,
cabbage:`<circle cx="32" cy="34" r="25" fill="#a6cf83"/><path d="M32 12v44M32 26Q20 24 13 32M32 26q12-2 19 6M32 40q-9-2-15 6M32 40q9-2 15 6" stroke="#e2f1c9" stroke-width="3" fill="none" stroke-linecap="round"/>`,
coriander:`<path d="M26 60L32 34M38 60L33 34M32 60V30" stroke="#5a9d4b" stroke-width="3" stroke-linecap="round"/><g fill="#58ad4f"><circle cx="32" cy="14" r="9"/><circle cx="19" cy="22" r="9"/><circle cx="45" cy="22" r="9"/><circle cx="26" cy="29" r="8"/><circle cx="39" cy="29" r="8"/></g><path d="M25 53h14v5H25Z" fill="#e7564a"/>`,
lemon:`<path d="M4 34q6-3 8-9Q20 11 34 13t20 16q1 4 6 6-5 4-8 9-9 11-22 9T11 41q-2-4-7-7Z" fill="#ffd93b"/><path d="M17 29q4-8 13-9" stroke="#fff2a6" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
okra:`<path d="M16 6h9l2 8H15Z" fill="#7fae58"/><path d="M14 14h14q2 26-6 46Q11 40 14 14Z" fill="#5f9d45"/><path d="M38 8h9l2 8H37Z" fill="#7fae58"/><path d="M36 16h14q2 24-6 42-11-18-8-42Z" fill="#71b055"/><path d="M21 18v32M43 20v28" stroke="#a5cf85" stroke-width="2.500" stroke-linecap="round"/>`,
corn:tin('#ffcf3a','<path d="M32 27q8 0 8 8t-8 8-8-8 8-8Z" fill="#f2a71d"/>'),
orange:round('#ff9a2e','#ffc98a','<path d="M32 17q2-9 12-9-1 9-12 9Z" fill="#5fa852"/><circle cx="32" cy="17" r="2" fill="#7a5a2c"/>'),
paneer:block('#fffdf5','#f6efdc','#e5dabd'),
tofu:block('#fbf6e6','#efe5c8','#dccfa8','<path d="M14 38h.1M24 44h.1M34 38h.1" stroke="#cfc095" stroke-width="3.500" stroke-linecap="round"/>'),
prawns:`<path d="M50 14Q22 4 12 26 6 46 26 54q10 3 14-4-12 0-16-9-3-12 9-15 9-2 17 2 8-6 0-14Z" fill="#ff9278"/><path d="M27 17l4 9M16 28l8 5M16 44l9-3M40 14l0 11" stroke="#e8634c" stroke-width="2.500" stroke-linecap="round"/><path d="M36 50l8 8 2-10Z" fill="#e8634c"/><circle cx="46" cy="19" r="2" fill="#12302f"/>`,
tuna:tin('#4d9fd0','<path d="M20 34q8-8 18 0l5-4v9l-5-4q-10 7-18-1Z" fill="#fff"/>'),
kidneybeans:bowl('#b5443c',dots('#8c2d28')),
milk:`<path d="M18 20L24 8h16l6 12v36q-14 5-28 0Z" fill="#fff" stroke="#b9ccd4" stroke-width="2"/><path d="M18 30h28v15H18Z" fill="#5aa9dd"/><path d="M24 8h16v-3H24Z" fill="#5aa9dd"/>`,
cream:`<path d="M20 24h24v30q-12 5-24 0Z" fill="#fffaf0" stroke="#d9cdb8" stroke-width="2"/><path d="M20 24l5-9h14l5 9Z" fill="#f3b8a8"/><path d="M20 34h24v11H20Z" fill="#f3b8a8"/>`,
feta:block('#ffffff','#f3f6f6','#d9e3e5','<path d="M14 38l5 4M27 36l4 6M36 44l4-3" stroke="#c4d2d6" stroke-width="2" stroke-linecap="round"/>'),
mozzarella:`<path d="M8 40Q8 16 32 16t24 24q0 14-24 14T8 40Z" fill="#fdfcf7"/><path d="M16 36q2-11 13-13" stroke="#e4e2d6" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M8 40q0 14 24 14t24-14q-8 8-24 8T8 40Z" fill="#e6ebe6"/>`,
noodles:bowl('#ffe3a0','<path d="M16 28q4-9 8 0t8 0 8 0 8 0M20 21q4-6 8 0t8 0 7 0" stroke="#e3a942" stroke-width="2.600" fill="none" stroke-linecap="round"/>'),
wraps:`<ellipse cx="32" cy="46" rx="27" ry="8" fill="#e6c088"/><ellipse cx="32" cy="40" rx="27" ry="8" fill="#f3d7a8"/><ellipse cx="32" cy="34" rx="27" ry="8" fill="#e6c088"/><ellipse cx="32" cy="29" rx="27" ry="9" fill="#f8e2ba"/><path d="M20 28h5M33 32h6M38 26h4" stroke="#c79655" stroke-width="3" stroke-linecap="round"/>`,
couscous:bowl('#f8dc92',dots('#fff0c4')),
flour:bag('#f4f1ea','#d9d2c2','<path d="M32 33v10M32 37l-4-3M32 37l4-3M32 41l-4-3M32 41l4-3" stroke="#c79a4a" stroke-width="2.200" stroke-linecap="round"/>'),
besan:bag('#ffd873','#efb73a','<circle cx="28" cy="38" r="4" fill="#e8b44c"/><circle cx="36" cy="38" r="4" fill="#e8b44c"/>'),
tinnedtomato:tin('#e5432d','<circle cx="32" cy="35" r="7" fill="#fff"/><circle cx="32" cy="35" r="5" fill="#e5432d"/>'),
coconutmilk:tin('#f7f3ea','<circle cx="32" cy="35" r="8" fill="#8a5b3a"/><circle cx="32" cy="35" r="5" fill="#fff"/>'),
pesto:jar('#6da544','#2f6b3b'),
poha:bowl('#fff6dc','<path d="M18 26l6-3M28 21l6 2M38 22l5 4M28 28l7-1" stroke="#dcc58c" stroke-width="4" stroke-linecap="round"/>'),
puffedrice:bag('#fff3d2','#e98a2d','<circle cx="26" cy="38" r="3" fill="#e8cf95"/><circle cx="33" cy="35" r="3" fill="#e8cf95"/><circle cx="38" cy="40" r="3" fill="#e8cf95"/><circle cx="31" cy="42" r="3" fill="#e8cf95"/>'),
batter:`<path d="M10 24h44l-5 30q-17 6-34 0Z" fill="#9fc9dd"/><ellipse cx="32" cy="24" rx="22" ry="8" fill="#fffaf0"/><path d="M22 23q5-4 10 0t10 0" stroke="#e2d6bd" stroke-width="2.600" fill="none" stroke-linecap="round"/>`,
own:`<path d="M10 24h44v26q0 6-6 6H16q-6 0-6-6Z" fill="#bfe0ee"/><rect x="6" y="15" width="52" height="11" rx="5" fill="#4f9fbf"/><path d="M16 34h32v12H16Z" fill="#fff" opacity=".85"/>`};
const F={},f=(id,n,fr,g,u,pk,st,days,sv,art,x)=>F[id]={n,fr,g,u,pk,st,days,sv,art:D[art||id]||A[art||id],...x};
// vegetables
f('onion','Onion','oignon','veg','',3,1,30,.5);f('garlic','Garlic','ail','veg','cloves',10,2,40,2);f('ginger','Ginger','gingembre','veg','g',50,10,21,5);
f('potato','Potato','pomme de terre','veg','',5,1,21,1.5);f('carrot','Carrot','carotte','veg','',4,1,14,1);f('tomato','Tomato','tomate','veg','',4,1,6,1.5);
f('courgette','Courgette','courgette','veg','',2,1,7,1);f('aubergine','Aubergine','aubergine','veg','',1,1,7,.75);f('pepper','Pepper','poivron','veg','',2,1,8,.75);
f('mushroom','Mushrooms','champignons','veg','g',250,50,4,100);f('spinach','Spinach','épinards','veg','g',200,50,4,100);f('broccoli','Broccoli','brocoli','veg','g',400,100,5,130);
f('cauliflower','Cauliflower','chou-fleur','veg','g',700,100,7,150);f('greenbeans','Green beans','haricots verts','veg','g',300,50,5,120);f('peas','Frozen peas','petits pois surgelés','veg','g',400,50,null,80,'peas');
f('leek','Leek','poireau','veg','',2,1,9,1);f('cabbage','Cabbage','chou','veg','g',800,100,18,130);f('sweetpotato','Sweet potato','patate douce','veg','',2,1,14,1);
f('butternut','Butternut','courge butternut','veg','g',900,100,30,220);f('okra','Okra','gombo','veg','g',300,50,4,150);f('cucumber','Cucumber','concombre','veg','',1,.5,7,.5);
f('salad','Salad leaves','salade','veg','heads',1,.5,4,.25);f('avocado','Avocado','avocat','veg','',2,1,4,.5);f('coriander','Fresh herbs','herbes fraîches','veg','bunches',1,.5,5,.15);f('corn','Sweetcorn','maïs','veg','g',285,50,null,70);
// fruit
f('lemon','Lemon','citron','fruit','',2,1,21,.5);f('banana','Banana','banane','fruit','',4,1,5,1);f('apple','Apple','pomme','fruit','',4,1,28,1);f('pear','Pear','poire','fruit','',3,1,6,1);
f('orange','Orange','orange','fruit','',4,1,14,1);f('berries','Berries','fruits rouges','fruit','g',250,50,3,80,'strawberry');f('mango','Mango','mangue','fruit','',1,1,5,.5);
// protein. hard: past its days, leave it out of recipes
f('egg','Eggs','œufs','prot','',6,1,21,2,0,{k:'egg'});f('paneer','Paneer','paneer','prot','g',200,50,7,90,0,{k:'dairy'});f('tofu','Tofu','tofu ferme','prot','g',200,50,7,100);
f('chicken','Chicken','poulet','prot','g',400,100,2,150,0,{k:'meat',hard:1});f('beef','Minced beef','bœuf haché','prot','g',350,50,1,120,0,{k:'meat',hard:1});
f('salmon','Salmon','saumon','prot','g',260,65,1,130,0,{k:'fish',hard:1});f('cod','White fish','cabillaud ou colin','prot','g',260,65,1,130,0,{k:'fish',hard:1});f('prawns','Prawns','crevettes','prot','g',250,50,1,110,0,{k:'fish',hard:1});
f('tuna','Tinned tuna','thon en boîte','prot','g',140,70,null,70,0,{k:'fish'});
// dairy
f('milk','Milk','lait','dairy','ml',1000,100,5,200,0,{k:'dairy'});f('yogurt','Yogurt','yaourt nature','dairy','g',500,125,14,125,0,{k:'dairy'});f('cream','Cream','crème','dairy','ml',200,50,7,50,0,{k:'dairy'});
f('butter','Butter or ghee','beurre','dairy','g',250,25,45,10,0,{k:'dairy'});f('cheese','Cheese','fromage râpé','dairy','g',200,50,21,30,'emmental',{k:'dairy'});f('feta','Feta','feta','dairy','g',200,50,14,60,0,{k:'dairy'});f('mozzarella','Mozzarella','mozzarella','dairy','g',125,125,7,65,0,{k:'dairy'});
// cupboard
f('rice','Rice','riz','cup','g',1000,100,null,75);f('pasta','Pasta','pâtes','cup','g',500,100,null,100);f('noodles','Noodles','nouilles','cup','g',250,50,null,80);f('bread','Bread','pain','cup','slices',10,1,4,2);
f('wraps','Rotis or wraps','galettes de blé','cup','',6,1,10,2);f('couscous','Couscous','couscous','cup','g',500,50,null,70);f('semolina','Semolina (rava)','semoule de blé','cup','g',500,50,null,60);f('oats','Oats',"flocons d'avoine",'cup','g',500,50,null,50);
f('redlentils','Red lentils','lentilles corail','cup','g',500,50,null,80);f('moong','Moong dal','haricots mungo cassés','cup','g',500,50,null,80);f('lentils','Green lentils','lentilles vertes','cup','g',500,50,null,70);
f('chickpeas','Chickpeas','pois chiches cuits','cup','g',265,65,null,130);f('kidneybeans','Kidney beans','haricots rouges cuits','cup','g',265,65,null,130);
f('tinnedtomato','Tinned tomatoes','tomates concassées','cup','g',400,100,null,150);f('coconutmilk','Coconut milk','lait de coco','cup','ml',400,100,null,130);f('pesto','Pesto','pesto','cup','g',190,30,null,40,0,{k:'dairy'});
f('flour','Flour','farine','cup','g',1000,50,null,60);f('besan','Chickpea flour (besan)','farine de pois chiche','cup','g',500,50,null,60);
for(const[k,v]of Object.entries({wraps:'rotis',egg:'eggs',tuna:'tuna',cod:'white fish',peas:'peas',tinnedtomato:'tomatoes',besan:'chickpea flour',semolina:'semolina',butter:'butter',coriander:'herbs',salad:'salad',corn:'corn',tomato:'tomato',beef:'beef'}))F[k].sh=v;
f('poha','Flattened rice (poha)','riz aplati (poha)','cup','g',500,50,null,60);f('puffedrice','Puffed rice (murmura)','riz soufflé nature','cup','g',200,25,null,30);f('batter','Idli and dosa batter','pâte à idli et dosa','cup','g',1000,100,5,200);F.poha.sh='poha';F.puffedrice.sh='puffed rice';F.batter.sh='batter';
const BASE={chaat:'Chaat masala and chutneys',spice:'Indian spices',soy:'Soy sauce',stock:'Stock cubes',herbs:'Dried herbs',mustard:'Mustard',vinegar:'Vinegar',sugar:'Sugar'};
const GR={veg:'Vegetables',fruit:'Fruit',prot:'Eggs, fish, meat, tofu',dairy:'Milk and cheese',cup:'Cupboard'};
R.OF_FOODS={F,BASE,GR,own:D.own};
})(typeof window!=='undefined'?window:globalThis);
