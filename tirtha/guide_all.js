// Tirtha: guidance for EVERY temple, worked out from what we know about it:
// its gods, faith, state, size (tier, badges), heritage protection.
// It is typical practice, labelled as such; hand-written rules (visiting.js, etiquette.js) always win.
(function(){
const SOUTH=["Tamil Nadu","Puducherry","Andhra Pradesh","Telangana","Karnataka"];
const BOARD={
 "Tamil Nadu":"Most temples here are run by the state HR&CE department. Big ones sell special darshan tickets (often ₹20–₹100) and archanai tickets at a counter inside the gopuram.",
 "Puducherry":"Big temples sell special darshan and archanai tickets at a counter inside.",
 "Andhra Pradesh":"Temples are run by the AP Endowments department. Big ones sell sheeghra (quick) darshan tickets at the counter and often online on the AP temples portal.",
 "Telangana":"Temples are run by the Telangana Endowments department. Big ones sell quick darshan and seva tickets at the counter.",
 "Karnataka":"Many temples are run by the state Muzrai department. Big ones sell quick darshan and seva tickets at the counter; many also give a free meal (anna prasada).",
 "Kerala":"Temples here are run by the Travancore, Cochin or Malabar Devaswom boards or by families. There is rarely a paid quick queue; you book offerings (vazhipadu) at the counter.",
 "Maharashtra":"Big temples are run by trusts; some sell a paid quick darshan or 'mukh darshan' (face view) line on busy days.",
 "Gujarat":"Temples are run by trusts and are free; darshan opens at fixed times (mangla, shringar, rajbhog, sandhya).",
 "Rajasthan":"Temples are run by trusts or families; darshan is free, often at fixed jhanki times.",
 "Odisha":"Temples are free; hereditary priests (pandas) may offer to guide you for a fee.",
 "West Bengal":"Temples are free; priests (pandas) at big Kali temples may offer special pujas for a fee.",
 "Himachal Pradesh":"Big Devi temples are run by government temple trusts; darshan is free, with lines for the elderly.",
 "Jammu and Kashmir":"Big shrines are run by shrine boards; registration may be needed.",
 "Uttarakhand":"The Char Dham shrines are run by the Badrinath-Kedarnath temple committee (BKTC); registration is needed in season."
};
const HOURS={
 south:"Usually open about 6 am to 12:30 pm and 4 pm to 8:30 pm, closed in the afternoon.",
 kerala:"Usually open about 4:30 am to 11:30 am and 5 pm to 8 pm. Closed in the afternoon.",
 north:"Usually open about 5–6 am to 12–1 pm and 4 pm to 9 pm; small shrines may stay open all day.",
 jain:"Usually open from dawn to evening. The puja is in the morning, done by people who have bathed and changed into puja clothes.",
 sikh:"Open from early morning to late night; big gurdwaras are open round the clock.",
 buddhist:"Usually open about 6 am to 6 pm, with chanting at dawn and dusk.",
 folk:"Small village shrines often have a priest only in the morning and evening; at other times you may only see the gate."
};
const DE={
 "Shiva":["Bow to Nandi first; don't walk between Nandi and the lingam","Offer water, milk and bel (bilva) leaves; tulsi and ketaki (kewda) flowers are not offered to Shiva","Go only halfway round the lingam: don't cross the channel where the abhishek water flows out"],
 "Vishnu":["Offer tulsi leaves; take the theertham (holy water) in your right palm and sip it","In the south the priest touches a silver crown (satari) to your head: bow for it","Bow to Garuda, who faces the god"],
 "Krishna":["Offer tulsi, butter or sweets","Ekadashi days and Janmashtami are the busiest"],
 "Rama":["Offer tulsi; greet Hanuman, who usually stands facing Rama","Ram Navami is the big day"],
 "Hanuman":["Offer sindoor with oil, a garland of betel leaves or vada, and red flowers","Tuesdays and Saturdays are busiest","In some Hanuman temples only men touch the idol; follow the priest"],
 "Ganesha":["Offer durva grass, red flowers and modak; tulsi is not offered to Ganesha","Many pray here first before other gods"],
 "Murugan":["Offer flowers and panchamritam; many carry a kavadi or shave their head as a vow","Tuesdays, Krittika days and Skanda Shashti are busiest"],
 "Devi / Shakti":["Offer red flowers, kumkum, bangles or a red chunari","Fridays and Navaratri are the big days","Some goddess temples keep old rules on who may enter the inner shrine; follow the notice at the gate"],
 "Surya":["Offer water (arghya) to the sun at sunrise","Sundays and Makar Sankranti are special"],
 "Brahma":["Brahma temples are very rare; offer flowers and pray quietly"],
 "Navagraha":["Walk round the nine planets clockwise nine times, without touching them","For Shani: offer sesame oil and black sesame, stand to one side rather than face him, and leave the offerings there"],
 "Ayyappan":["Pilgrims keep a vow (no meat, alcohol or tobacco) and wear black or blue"],
 "Jain Tirthankara":["No leather (belts, wallets, bags) and no food inside","Only those who have bathed and wear puja clothes touch the images","Keep quiet; ask before photographing the images"],
 "Buddha":["Walk clockwise round stupas and prayer wheels","Don't point your feet at the Buddha; sit with them tucked","Ask before photographing monks or inside the prayer hall"],
 "Sikh Gurus":["Cover your head (scarves are usually given), take off your shoes and wash your feet","Never point your feet at the Guru Granth Sahib; no tobacco or alcohol","Langar (free meal) is open to everyone: sit in rows on the floor"],
 "Folk / village deity":["Village gods are cared for by local families; ask the pujari before entering or taking photos","Some village shrines still make animal offerings at festivals","Follow what local people do: where they stop, you stop"]
};
const BADGE={
 "Jyotirlinga":"One of the 12 Jyotirlingas: expect long queues, a paid quick-darshan or abhishek ticket, and strict rules on phones.",
 "Shakti Peetha":"A Maha Shakti Peetha: busiest on Fridays, Tuesdays and Navaratri; many have a paid quick line on those days.",
 "Mahavidya sthana":"A Mahavidya seat: Tantric worship may happen at night; ask before entering inner rooms.",
 "UNESCO World Heritage":"Part of a UNESCO site: an ASI ticket is sold at the gate (about ₹40 for Indians, ₹600 for foreigners; free under 15).",
 "Great Living Chola Temples (UNESCO)":"A living Chola temple and UNESCO site: worship is free; photos are fine outside the sanctum.",
 "Navagraha temple (Tamil Nadu)":"A Navagraha temple: parihara (remedy) pujas for this planet are booked at the counter; go on the planet's own day for the special puja.",
 "Ashtavinayak":"One of the Ashtavinayak: tradition says start and end the circuit at Morgaon.",
 "Arupadai Veedu (Murugan's six abodes)":"One of Murugan's six abodes: kavadi pilgrims fill it at Thaipusam and Skanda Shashti.",
 "Pancha Bhoota Sthalam (five elements)":"One of the five-element Shiva temples: ask the priest how the element is shown here.",
 "Pancharama Kshetra":"One of the five Pancharama temples: many visit all five in one day at Mahashivaratri or in Kartika month.",
 "Char Dham":"A Char Dham shrine: registration and token slots in the busy season.",
 "Chota Char Dham":"A Chota Char Dham shrine: Uttarakhand yatra registration is needed; open only about May to November."
};
function region(t){ if(t.r==="Sikh") return "sikh"; if(t.r==="Jain") return "jain"; if(t.r==="Buddhist") return "buddhist";
  if(t.de.length===1&&t.de[0]==="Folk / village deity") return "folk"; if(t.s==="Kerala") return "kerala"; return SOUTH.includes(t.s)?"south":"north" }
function size(t){ return t.tier===3&&(t.bd.length||t.book||t.hz>=2||(t.ds||"").length>60)?"major":t.tier===3?"known":"local" }
window.autoGuide=function(t){
  const rg=region(t), sz=size(t), out={darshan:[],vip:"",etq:[],hours:HOURS[rg],typ:""};
  const faith=rg==="sikh"||rg==="jain"||rg==="buddhist";
  out.typ = faith?({sikh:"gurdwaras",jain:"Jain temples",buddhist:"Buddhist sites"})[rg] : rg==="folk"?"village shrines" : (sz==="local"?"local temples":"temples")+" in "+t.s;
  // darshan and tickets
  if(faith) out.darshan.push("Free for everyone, no tickets.");
  else if(sz==="local") out.darshan.push("A local temple: one free queue for everyone. Archana or offerings may have a small receipt if there is a counter.");
  else { out.darshan.push("General darshan is free."); if(BOARD[t.s]) out.darshan.push(BOARD[t.s]) }
  if(t.hz>=2&&!t.bd.includes("UNESCO World Heritage")) out.darshan.push(t.hz===3?"Part of a UNESCO site: an ASI ticket may be sold at the gate (about ₹40 for Indians, ₹600 for foreigners). Worship in a living temple is free.":"A Monument of National Importance: if it is a ticketed ASI site, the ticket is about ₹25 for Indians and ₹300 for foreigners (free under 15). Worship in a living temple is free.");
  t.bd.forEach(b=>{ if(BADGE[b]) out.darshan.push(BADGE[b]) });
  // VIP
  if(faith) out.vip="No VIP or paid darshan: everyone is equal here.";
  else if(rg==="folk"||sz==="local") out.vip="No VIP pass at a temple this size: everyone uses one queue. Elderly or disabled visitors are usually let through first if you ask.";
  else if(t.s==="Kerala") out.vip="Kerala temples rarely sell quick-darshan passes. Some big ones allow quicker entry with a special offering (such as a ghee lamp); ask at the counter.";
  else if(SOUTH.includes(t.s)) out.vip=sz==="major"?"Likely yes: big temples here usually sell a special or quick darshan ticket (often ₹20–₹300) at the counter near the entrance; some also online. Ask for 'special darshan'.":"Possibly: if there is a ticket counter, ask for a 'special darshan' ticket (often ₹20–₹100). Smaller temples have one queue.";
  else out.vip=sz==="major"?"Some big temples here run a paid quick-darshan or donation queue on busy days; others have none. Ask at the temple office.":"Usually none: one queue for everyone. Ask at the office if you are elderly or disabled.";
  out.passNote=!faith&&rg!=="folk"&&sz==="major";
  // customs from each god (max 2 gods, 3 lines each) then common ones
  const seen=new Set(); t.de.slice(0,2).forEach(d=>(DE[d]||[]).forEach(x=>{ if(!seen.has(x)){ seen.add(x); out.etq.push(x) } }));
  if(t.g&&t.g!=="all"&&!t.de.includes("Navagraha")) DE.Navagraha.forEach(x=>{ if(!seen.has(x)){ seen.add(x); out.etq.push(x) } });
  return out };
})();
