// Real baby meals only. v vegetables, p protein, s starch; f first week it can appear, to last week; src where the pairing comes from.
// The plan picks from this list. It never puts a vegetable, a protein and a starch together by itself.
(function(root){
const SRC={
PARIS:['City of Paris nurseries, vegetarian recipes for little ones (2025)','https://cdn.paris.fr/paris/2025/10/08/livret-recettes-tout-petits-tome-1-dfpe-2025-uTNc.pdf'],
NHS:['NHS, baby and toddler meal ideas','https://www.nhs.uk/baby/weaning-and-feeding/baby-and-toddler-meal-ideas/'],
NHSR:['NHS Best Start, root vegetable mash','https://www.nhs.uk/best-start-in-life/baby/recipes-and-meal-ideas/root-vegetable-mash/'],
NHSL:['NHS Best Start, lentil pasta with broccoli','https://www.nhs.uk/best-start-in-life/baby/recipes-and-meal-ideas/lentil-pasta-with-broccoli/'],
LUX:['Luxembourg Ministry of Health, baby food booklet','https://santesecu.public.lu/dam-assets/fr/publications/a/alimentation-bebe-fr-de-pt-en/alimentation-bebe-fr-2013.pdf'],
KH:['Classic baby khichdi, Hebbar\'s Kitchen','https://hebbarskitchen.com/?p=41531'],
KH2:['Khichdi for babies, Sharmis Passions','https://www.sharmispassions.com/khichdi-recipe-for-babies'],
KH3:['Baby dal khichdi, Swasthi\'s Recipes','https://www.indianhealthyrecipes.com/khichdi-recipe/'],
BXL:['Brussels Environment, pumpkin and red lentil purée','https://document.environnement.brussels/opac_css/elecfile/PureePotimarronLentillesCorailFromageBlanc'],
MIG:['Migros Famigros, vegetable and potato purée','https://famigros.migros.ch/fr/vie-de-famille/manger-et-boire/recettes/bouillie-de-carottes'],
TES:['Tesco baby weaning recipes','https://realfood.tesco.com/category/baby-weaning-recipes.html'],
SPF:['Santé publique France: mix a vegetable purée with potato, pulses, egg or poultry once each is accepted','https://www.sante.fr/node/799513']};
const L=[],m=(id,t,v,p,s,f,src,x)=>L.push({id,t,v:v.split(' '),p,s,f,to:99,src,...x});
// lentils and other pulses
m('khcar','Carrot khichdi','carrot','redlentils','rice',0,'KH');m('khsp','Sweet potato khichdi','sweetpotato','redlentils','rice',0,'KH2');m('khpum','Pumpkin khichdi','pumpkin','redlentils','rice',1,'KH2');m('khbut','Butternut khichdi','butternut','redlentils','rice',0,'KH2');
m('cpl','Carrot and red lentil purée with potato','carrot','redlentils','potato',1,'SPF');m('ppl','Pumpkin and red lentil purée with potato','pumpkin','redlentils','potato',2,'BXL');m('bpl','Butternut and red lentil purée with potato','butternut','redlentils','potato',2,'BXL');
m('khspi','Palak khichdi (mostly carrot, a little spinach)','carrot spinach','redlentils','rice',2,'KH3');m('khpea','Carrot and pea khichdi','carrot peas','redlentils','rice',4,'KH3');
m('mcar','Moong dal khichdi with carrot','carrot','moong','rice',5,'KH');m('mpum','Moong dal khichdi with pumpkin','pumpkin','moong','rice',5,'KH2');m('msp','Moong dal khichdi with sweet potato','sweetpotato','moong','rice',5,'KH2');
m('lencar','Green lentils with carrot and potato','carrot','lentils','potato',3,'PARIS');m('chisp','Mashed sweet potato, chickpeas and cauliflower, with a little rice','sweetpotato cauliflower','chickpeas',null,6,'NHS',{st:'rice'});
m('chicous','Little vegetable couscous with chickpeas','carrot','chickpeas','semolina',6,'LUX');m('chicous2','Summer vegetable couscous with chickpeas','carrot courgette','chickpeas','semolina',18,'LUX');
m('lenpas','Lentil pasta with broccoli','broccoli','redlentils','pasta',18,'NHSL');m('dahl','Red lentil and courgette dahl with rice','courgette','redlentils','rice',0,'PARIS');
// egg, always hard boiled
m('leegg','Leek and potato purée with egg','leek','egg','potato',1,'SPF');m('caegg','Carrot and potato purée with egg','carrot','egg','potato',1,'SPF');m('bregg','Broccoli and potato purée with egg','broccoli','egg','potato',2,'SPF');m('gbegg','Green bean and potato purée with egg','greenbeans','egg','potato',3,'SPF');
m('cfegg','Cauliflower and potato purée with egg','cauliflower','egg','potato',4,'SPF');m('peegg','Pea and potato purée with egg','peas','egg','potato',4,'PARIS');m('puegg','Pumpkin and potato purée with egg','pumpkin','egg','potato',4,'SPF');
m('rizcan','Egg rice with peas and carrot','carrot peas','egg','rice',6,'PARIS');m('coegg','Courgette and potato purée with egg','courgette','egg','potato',18,'SPF');
// poultry, meat and fish, for families who eat them
m('chca','Chicken, carrot and rice','carrot','chicken','rice',0,'LUX');m('chbu','Chicken, butternut and potato','butternut','chicken','potato',0,'LUX');m('chle','Chicken, leek and potato','leek','chicken','potato',1,'LUX');m('chbr','Chicken, broccoli and potato','broccoli','chicken','potato',1,'LUX');m('tugb','Turkey, green beans and potato','greenbeans','turkey','potato',3,'LUX');m('tuca','Turkey, carrot and potato','carrot','turkey','potato',3,'LUX');
m('chco','Chicken couscous','carrot','chicken','semolina',4,'LUX');m('beca','Little cottage pie','carrot','beef','potato',4,'NHS');m('begb','Beef, green beans and potato','greenbeans','beef','potato',4,'LUX');
m('cobr','Fish with potato, broccoli and carrot','broccoli carrot','cod','potato',3,'NHS');m('hkbr','Fish with potato and carrot','carrot','hake','potato',3,'NHS');m('sape','Salmon with couscous and peas','peas','salmon','semolina',4,'NHS');m('sale','Salmon, leek and potato','leek','salmon','potato',4,'SPF');m('saca','Sardine, carrot and potato','carrot','sardine','potato',9,'SPF');
// small dinners: vegetable and starch only, lunch already holds his protein
const D=[],d=(id,t,v,s,f,src,x)=>D.push({id,t,v:v.split(' '),p:null,s,f,to:99,src,...x});
d('dleek','Leek and potato soup','leek','potato',0,'SPF');d('dcar','Carrot and potato purée','carrot','potato',0,'MIG');d('dbro','Broccoli and potato purée','broccoli','potato',2,'MIG');d('dcau','Cauliflower and potato purée with emmental','cauliflower','potato',4,'NHS',{em:1});d('dbut','Butternut and potato purée','butternut','potato',0,'MIG');d('dpum','Pumpkin and potato purée','pumpkin','potato',1,'MIG');
d('dgb','Green bean and potato purée','greenbeans','potato',3,'SPF');d('dpar','Potato and parsnip purée','parsnip','potato',1,'TES');d('droot','Sweet potato and carrot mash','sweetpotato carrot',null,1,'NHSR',{st:'potato'});d('dpea','Rice and mashed peas','peas','rice',5,'NHS');d('dcp','Courgette, pea and potato purée','courgette peas','potato',4,'PARIS');d('dlcp','Leek, courgette, pea and potato purée','leek courgette peas','potato',5,'PARIS');
d('dlc','Leek and carrot with rice','leek carrot','rice',5,'PARIS');d('dqb','Quinoa with butternut','butternut','quinoa',7,'PARIS');d('dcbp','Tiny pasta with carrot and broccoli','carrot broccoli','pasta',12,'LUX');d('dtom','Tomato rice','tomato','rice',18,'PARIS');d('drat','Little ratatouille with pasta','courgette aubergine tomato','pasta',20,'NHS');d('dfen','Fennel and tomato pasta','fennel tomato','pasta',18,'LUX');
root.MEALS={L,D,SRC};if(typeof module!=='undefined')module.exports=root.MEALS;
})(typeof window!=='undefined'?window:globalThis);
