// Tirtha v22: checked facts for the Kumbakonam / Navagraha pilot temples.
// Taken from the public-source audit of 22 Dec 2026 (Aditya's workbook): temple authority (TN HR&CE) pages,
// government tourism pages and travel guides. Nobody phoned or visited the temples. Wording is our own.
window.CHECKED = "22 Dec 2026";
const HR = id => `https://hrce.tn.gov.in/hrcehome/index_temple.php?tid=${id}`;
const HRC = id => `https://hrce.tn.gov.in/hrcehome/index_temple.php?action=contact_us&tid=${id}`;
const HRP = id => `https://hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=${id}`;
// st: off = published by the temple authority, rep = reported by travel/tourism pages only,
//     con = sources disagree or the official text is misprinted, hold = no usable hours found.
// pin: ok (from open map data, not checked at the gate) | name (directions search by name) | hide (pin is wrong: not on map)
window.VERIFIED = {
"Q11149940":{key:"SUN",n:"Suryanar Kovil (Surya Temple)",aka:"Suriyanar Koil Suryanar Koil Thirumangalakudi Surya temple",town:"Suryanar Koil (Thirumangalakudi)",di:"Thanjavur district",
  h:{st:"rep",w:[["06:00","12:30"],["16:00","20:00"]],src:["Tamil Nadu tourism guide","https://www.tamilnadutourism.com/attractions/temples/guru-navagrahastalam-suryanar-koil"],note:"Two travel guides agree on these hours; the temple hasn't published them. Some listings say it opens at 7:00 am."},
  arch:"The shrine is dedicated to Surya, with shrines for the other eight planets in the same complex. The stonework is attributed to the time of the Chola king Kulottunga I, with later additions; no exact founding year is confirmed."},
"Q6347890":{key:"MOON",n:"Kailasanathaswamy Temple, Thingalur",aka:"Kailasanathar Chandran Chandra Thingalur",town:"Thingalur 613204",di:"Thanjavur district",
  h:{st:"con",w:[["06:00","13:00"],["16:00","21:00"]],src:["TN HR&CE temple page",HRP(14150)],note:"The temple authority's text gives these hours for Saturday to Monday. Its timetable prints the evening with morning (AM) times, and one directory says it opens at 7:00 am Tuesday to Friday, so other days aren't confirmed."},
  office:["04362 261499","TN HR&CE temple page",HRC(14150)],
  arch:"A Shiva temple at Thingalur, the Moon (Chandra) stop of the Navagraha circuit. Its founding date and building phases are not confirmed."},
"Q3537334":{key:"MARS",n:"Vaithiyanathaswamy Temple (Vaitheeswaran Koil)",aka:"Vaitheeswaran Koil Vaidyanathaswamy Vaitheeswarankoil Angaraka Sevvai",town:"Vaitheeswarankoil 609117",di:"Mayiladuthurai district",
  h:{st:"rep",w:[["06:00","13:00"],["16:00","21:00"]],src:["Incredible India (government tourism)","https://www.incredibleindia.gov.in/en/tamil-nadu/thanjavur/vaitheeswaran-koil"],note:"Published by government tourism and a second guide; we haven't confirmed them with the temple. One directory reports longer Sunday hours (5:30 am to 9:30 pm), which is unconfirmed. Festival and eclipse days may differ."},
  office:["04364 279423","TN HR&CE temple page",HRC(18030)],
  arch:"A Shiva temple, the Mars (Angaraka) stop of the Navagraha circuit. Look for the gateway towers and the Siddhamirtham tank. Devotees link the temple with healing; that is a belief, not a medical treatment. No exact founding date is confirmed."},
"Q7655931":{key:"MERCURY",rit:"Kalasanthi 8:30 am, Uchikala 11:00 am, Sayaraksha 5:30 pm, Ardhajama 8:30 pm.",n:"Suvedaranyeswaraswamy Temple, Thiruvenkadu",aka:"Swetharanyeswarar Budhan Budha Thiruvenkadu Thriuvengadu Thiruvengadu Mercury",town:"Thiruvenkadu 609114",di:"Mayiladuthurai district",
  h:{st:"off",w:[["06:00","12:30"],["16:00","20:30"]],src:["TN HR&CE temple page",HR(18027)],note:"The last ritual of the day is listed until 9:30 pm; that is not public darshan time."},
  office:["04364 256424","TN HR&CE temple page",HRC(18027)],
  arch:"A Shiva temple at Thiruvenkadu, the Mercury (Budhan) stop. Inscriptions are recorded on the eastern and western gateway towers and on pillars, and one on the central shrine dates from the reign of Rajaraja I. An inscription dates that record or gift, not the whole complex."},
"Q4779245":{key:"JUPITER",rit:"Kalasanthi 8:00 am, Uchikala 12:30 pm, Sayaraksha 5:00 pm, Ardhajama 8:30 pm (about 30 minutes each).",n:"Abathsagayeswaraswamy Temple, Alangudi (Guru Sthalam)",aka:"Apatsahayesvarar Apathsahayeswarar Alangudi Guru Jupiter Guru sthalam",town:"Alangudi 612801",di:"Thiruvarur district",s:"Tamil Nadu",g:"guru",bd:"Navagraha temple (Tamil Nadu)",
  h:{st:"off",w:[["06:00","13:00"],["16:00","21:00"]],src:["TN HR&CE temple page","https://alangudiapathsagayeeswarar.hrce.tn.gov.in/hrcehome/index_temple.php?tid=14252"],
     exc:[{dow:[4],w:[["06:00","21:00"]],t:"Thursdays: the temple authority lists 6:00 am to 9:00 pm without the midday break."}],note:"Festival days may change the timings; no dated notice found."},
  office:["04374 269407","TN HR&CE temple page","https://alangudiapathsagayeeswarar.hrce.tn.gov.in/hrcehome/index_temple.php?action=contact_us&tid=14252"],
  pin:"hide",pinWhy:"The map point we had for this temple is in a different Alangudi (Pudukkottai district), so we've taken it off the map until the entrance is checked.",
  travel:"The temple authority names Kumbakonam (about 17 km) and Needamangalam (about 7 km) as the nearest bus and rail points.",
  arch:"This Shiva temple at Alangudi in Thiruvarur district is the Guru (Jupiter) stop of the Navagraha circuit. Don't confuse it with other places called Alangudi."},
"Q4693267":{key:"VENUS",n:"Agneeswarar Temple, Kanjanur (Sukra Sthalam)",aka:"Agniswarar Kanjanoor Kanjanur Sukran Sukra Shukra Venus",town:"Kanjanur",di:"Thanjavur district",
  h:{st:"con",w:[["06:00","12:30"],["16:00","21:00"]],src:["Tamil Nadu tourism guide","https://www.tamilnadutourism.com/attractions/temples/sukra-navagrahastalam-agniswarar-temple"],note:"Travel guides disagree. One gives these hours every day; another gives 6:00 am to 2:00 pm and 4:00 to 8:00 pm on Fridays and Saturdays. The temple hasn't published hours we could find."},
  arch:"A Shiva temple at Kanjanur, the Venus (Sukra) stop. A travel guide describes a five-tier gateway tower and two enclosures; that isn't confirmed on site."},
"Q7809358":{key:"SATURN",n:"Dharbaranyeswaraswamy Temple, Thirunallar (Saneeswara Sthalam)",aka:"Tirunallar Thirunallar Saneeswaran Saneeswarar Shani Saturn Dharbaranyeswarar",town:"Thirunallar 609607",di:"Karaikal district",s:"Puducherry",
  h:{st:"hold",src:["Temple's own website (pooja timetable)","https://thirunallarutemple.org/?page_id=5026"],note:"The temple's website publishes a ritual timetable, not public darshan hours. Saturdays are far busier and hours may differ. The 2026 Sanipeyarchi festival notice (March 2026) is over and doesn't apply to future dates."},
  office:["04368 236530","Temple's own website","https://thirunallarutemple.org/"],
  travel:"The temple suggests Karaikal (about 6 km) for onward local travel if buses don't pass Thirunallar.",
  arch:"Dedicated to Dharbaranyeswarar (Shiva), with the famous Saneeswara (Saturn) shrine. Nala Theertham is the temple tank. The story of King Nala is temple tradition and doesn't date the present building."},
"Q7283571":{key:"RAHU",rit:"Six daily rituals starting at 6:00 am, 8:00 am, 12:30 pm, 4:30 pm, 7:30 pm and 8:30 pm.",n:"Naganatha Swamy Temple, Thirunageswaram (Rahu Sthalam)",aka:"Tirunageswaram Naganathar Thirunageswaram Rahu sthalam",town:"Thirunageswaram 612204",di:"Thanjavur district",s:"Tamil Nadu",g:"rahu",bd:"Navagraha temple (Tamil Nadu)",
  h:{st:"off",w:[["06:00","13:00"],["16:00","21:00"]],src:["TN HR&CE temple page","https://tirunageswaramnaganathar.hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=17999"],
     exc:[{season:["12-16","01-14"],w:[["05:00","12:30"],["16:00","20:30"]],t:"In the Tamil month of Margazhi (about mid-December to mid-January) the temple authority lists 5:00 am to 12:30 pm and 4:00 to 8:30 pm. Check this year's Margazhi dates."}],note:"The temple says it stays open during Rahu kaalam, but how that changes the midday break isn't stated."},
  office:["0435 2463354","TN HR&CE public services page","https://tirunageswaramnaganathar.hrce.tn.gov.in/hrcehome/public_services.php?tid=17999"],
  pin:"name",pinWhy:"The map point is approximate and not checked at the entrance; Oppiliappan temple is close by. Directions search for the temple by name.",
  arch:"A Shiva temple in Thirunageswaram known for its Rahu shrine. Traditions of Rahu worship are separate from the building's history; no founder or date is confirmed."},
"Q6958429":{key:"KETU",rit:"Ushakala 6:00 am, Kalasandhi 8:00 am, Uchikala 12:00 pm, Rakala 7:00 pm, Ardhajama 8:00 pm (about 30 minutes each).",n:"Naaganathaswamy Temple, Keezhaperumpallam (Ketu Sthalam)",aka:"Nagannathaswamy Keelaperumpallam Keezhaperumpallam Ketu Kethu",town:"Keezhaperumpallam 609105",di:"Mayiladuthurai district",
  h:{st:"off",w:[["05:30","12:30"],["15:30","20:30"]],src:["TN HR&CE temple page",HR(18032)],note:"The Rahu kaalam and Yamagandam table on the same page lists ritual times, not opening hours."},
  office:["04364 260424","TN HR&CE temple page",HRC(18032)],
  arch:"Shiva is worshipped here as Naganatha Swamy; the shrine is associated with Ketu. The district tourism council describes a flat entrance tower rather than a tall tiered one."},
"Q4682610":{key:"KUM",n:"Adi Kumbeswarar Temple, Kumbakonam",aka:"Aadhikumbeswarar Kumbeswarar",town:"Kumbakonam",di:"Thanjavur district",
  h:{st:"off",w:[["06:00","12:30"],["16:00","21:00"]],src:["TN HR&CE temple page",HRP(18019)]},office:["0435 2420276","TN HR&CE temple page",HRC(18019)],
  arch:"This Shiva temple is linked with the Mahamaham festival. Start at the eastern gateway tower, which the temple authority gives as 128 ft, with separate north, west and south gateways. The story of the creation pot is temple tradition; no founding date is confirmed."},
"Q6374500":{key:"KASI",n:"Kasi Viswanathar Temple, Kumbakonam",aka:"Kasiviswanathar Navakannigai",town:"Kumbakonam",di:"Thanjavur district",
  h:{st:"off",w:[["06:00","12:30"],["16:00","20:30"]],src:["TN HR&CE temple page",HRC(18054)]},office:["0435 2400658","TN HR&CE temple page",HRC(18054)],
  pin:"name",pinWhy:"Three different Kumbakonam temples share this exact map point, so directions search by name instead."},
"Q15271554":{key:"RAMA",n:"Ramaswamy Temple, Kumbakonam",aka:"Ramaswami Thennagaayothi",town:"Kumbakonam",di:"Thanjavur district",
  h:{st:"off",w:[["06:00","11:30"],["16:30","21:30"]],src:["TN HR&CE temple page",HRP(18048)],note:"The noon ritual (12:00 to 12:30) falls after the morning closing; visitors may not be able to attend it."},office:["0435 2400240","TN HR&CE temple page",HRC(18048)],
  arch:"A temple of Rama and Sita known for its carved pillars and Ramayana murals. Architectural historian S. R. Balasubrahmanyam dates it to the 17th century. Check whether the murals can be seen and photographed."},
"Q5068407":{key:"CHAKRA",n:"Chakrapani Temple, Kumbakonam",aka:"Chakkarapani Chakrapani Kovil",town:"Kumbakonam",di:"Thanjavur district",
  h:{st:"off",w:[["06:30","12:00"],["17:00","21:00"]],src:["TN HR&CE temple page",HR(18017)]},office:["0435 2403284","TN HR&CE temple page",HRC(18017)]},
"Q6958787":{key:"NAGES",n:"Nageswaraswamy Temple, Kumbakonam",aka:"Naageswara Nagesvara Nageswaran",town:"Kumbakonam",di:"Thanjavur district",noyear:1,
  h:{st:"con",w:[["06:10","12:15"],["16:00","20:45"]],src:["TN HR&CE temple page",HRC(18044)],note:"The temple authority lists these windows, but its closing-time field says something different. Not the same temple as the Rahu shrine at Thirunageswaram."},office:["0435 2430386","TN HR&CE temple page",HRC(18044)],
  pin:"name",pinWhy:"Three different Kumbakonam temples share this exact map point, so directions search by name instead.",
  arch:"Scholars discuss Kumbakonam's Nageswara temple as early Chola work. The exact year 907 CE we used to show isn't supported, so we've removed it."},
"Q7423098":{key:"SARAN",n:"Sarangapani Temple, Kumbakonam",aka:"Sarangapani Kovil Divya Desam",town:"Kumbakonam",di:"Thanjavur district",
  h:{st:"hold",note:"We couldn't find reliable hours: the temple-named website's pooja page describes other temples."},office:["0435 2430349","Temple website (Executive Officer contact)","https://www.sarangapanitemple.org/Contact.html"],
  arch:"A Vishnu temple counted among the 108 Divya Desams. The main stone shrine is shaped like a chariot, and the first tier of the gateway tower has labelled dance reliefs. S. R. Balasubrahmanyam suggests a Later Chola phase for the present stone shrine."},
"Q3437182":{key:"DARA",rit:"Rituals start at about 9:00 am, 12:00 pm, 5:00 pm and 7:30 pm.",n:"Airavatesvara Temple, Darasuram",aka:"Iravadeeswarar Airavateswarar Darasuram",town:"Darasuram",di:"Thanjavur district",noyear:1,
  h:{st:"off",w:[["07:30","12:30"],["16:00","20:00"]],src:["TN HR&CE temple page",HRC(14052)],note:"These are the shrine's hours. The Archaeological Survey of India lists the monument grounds as 6:30 am to 8:30 pm; whether you can enter the grounds while the shrine is closed isn't confirmed."},
  office:["0435 2417157","TN HR&CE temple page",HRC(14052)],
  arch:"Built under Rajaraja II in the 12th century and part of UNESCO's Great Living Chola Temples. Look for the chariot-shaped front hall and the small narrative carvings."},
"Q7899087":{key:"OPP",n:"Oppiliappan Temple (Venkatachalapathi Swamy Temple)",aka:"Uppiliappan Venkatachalapathi Oppiliappan Koil",town:"Thirunageswaram 612204",di:"Thanjavur district",
  h:{st:"off",w:[["06:00","13:00"],["16:00","21:00"]],src:["TN HR&CE temple page","https://oppiliappanperumal.hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=17995"],note:"Rituals before 6:00 am and after 9:00 pm don't mean visitors can enter then."},
  office:["0435 2463385","TN HR&CE temple page","https://oppiliappanperumal.hrce.tn.gov.in/hrcehome/index_temple.php?action=contact_us&tid=17995"],
  arch:"A Vishnu temple associated with Oppiliappan and Bhoomidevi. The salt-free offering is a temple tradition, not a health instruction."},
"Q7653286":{key:"SWAMI",n:"Swaminatha Swamy Temple, Swamimalai",aka:"Swamimalai Murugan",town:"Swamimalai 612302",di:"Thanjavur district",
  h:{st:"off",w:[["06:00","13:00"],["16:00","21:00"]],src:["TN HR&CE temple page","https://swamimalaiswaminathar.hrce.tn.gov.in/hrcehome/index_temple.php?action=temple_eo&tid=18002"],
     exc:[{t:"On monthly Krittikai days and major festivals the temple says it stays open through midday. Those dates aren't listed."}]},
  office:["0435 2454421","TN HR&CE temple page","https://swamimalaiswaminathar.hrce.tn.gov.in/hrcehome/index_temple.php?action=contact_us&tid=18002"],
  arch:"A Murugan temple, one of his six abodes in Tamil devotion. A visitor guide describes about sixty steps up to the shrine; step-free access isn't confirmed."},
"Q7781411":{key:"DHENU",n:"Dhenupureeswarar Temple, Patteeswaram",aka:"Thenupuriswarar Patteswaram Patteeswaram Durgai Amman Durga",town:"Patteeswaram",di:"Thanjavur district",
  h:{st:"off",w:[["06:00","13:00"],["16:00","21:00"]],src:["TN HR&CE temple page",HR(18013)],exc:[{t:"During the Tamil month of Adi (mid-July to mid-August) the temple authority lists 4:00 am to 10:00 pm. Which shrine it covers isn't stated."}],note:"The authority's closing-time field is misprinted, so the midday break is inferred from the two windows."},
  office:["0435 2445227","TN HR&CE temple page","https://hrce.tn.gov.in/hrcehome/index_temple.php?action=temple_eo&tid=18013"],
  pin:"name",pinWhy:"The temple and its Durgai Amman shrine have two map points 1.6 km apart and the entrance isn't checked, so directions search by name.",
  arch:"A Shiva temple that also houses the well-known Durgai Amman shrine. A travel guide describes a seven-tier gateway, several enclosures and inscriptions; those aren't confirmed on site."},
"Q20558861":{key:"DHENU",n:"Durgai Amman shrine, Patteeswaram",aka:"Patteeswaram Durga Dhenupureeswarar",town:"Patteeswaram",di:"Thanjavur district",partOf:"Q7781411",
  h:{st:"hold",note:"This shrine is inside the Dhenupureeswarar temple; see that temple's hours."},pin:"name",pinWhy:"The temple and this shrine have two map points 1.6 km apart and the entrance isn't checked, so directions search by name."},
"Q5521034":{key:"GANGA",n:"Brihadisvara Temple, Gangaikonda Cholapuram",aka:"Piragatheswarar Rajendra Chola Gangaikondacholapuram",town:"Gangaikonda Cholapuram 612901",di:"Ariyalur district",noyear:1,
  h:{st:"con",w:[["06:30","20:30"]],src:["Archaeological Survey of India","https://asi.nic.in/pages/WorldHeritageCholaTemples"],note:"These are the monument hours listed by the ASI. The temple authority lists the shrine as open 6:00 am to 12:00 pm, but its evening line is misprinted, so evening shrine hours aren't confirmed."},
  arch:"An 11th-century Chola temple built under Rajendra I, part of UNESCO's Great Living Chola Temples. The great tower over the sanctum is a vimana, not a gateway tower."},
"Q6359089":{key:"KAMPA",n:"Kampagareswaraswamy Temple, Thirubhuvanam",aka:"Kampaheswarar Kampahareswarar Thirubuvanam Tirubuvanam Sarabha",town:"Thirubhuvanam 612103",di:"Thanjavur district",
  h:{st:"hold"},pin:"name",pinWhy:"Its map point is identical to the Mahalingeswarar temple in another town, so directions search by name.",
  arch:"A late Chola temple linked to Kulottunga III by architectural scholars, who record a foundation inscription on the south wall of the main shrine. Look for the separate Sarabha shrine."},
"Q6732944":{key:"MAHA",n:"Mahalingeswarar Temple, Thiruvidaimarudur",aka:"Mahalingaswamy Thiruvidaimaruthur",town:"Thiruvidaimarudur",di:"Thanjavur district",
  h:{st:"hold"},pin:"name",pinWhy:"Its map point is identical to the Kampagareswaraswamy temple in Thirubhuvanam, so directions search by name."},
"Q7560005":{key:"SOME",n:"Someswarar Temple, Kumbakonam",aka:"Someswara",town:"Kumbakonam",di:"Thanjavur district",
  h:{st:"hold"},pin:"name",pinWhy:"Three different Kumbakonam temples share this exact map point, so directions search by name instead."},
"Q30624722":{key:"DWARAKA",n:"Venkateswara Temple, Dwaraka Tirumala",aka:"Dwaraka Tirumala Dwarakatirumala Chinna Tirupati Eluru",town:"Dwaraka Tirumala 534426",di:"Eluru district",s:"Andhra Pradesh",
  h:{st:"hold",note:"Travel directories disagree on the hours, and the temple's own timetable wasn't checked. This is a different temple from Tirumala near Tirupati."},
  office:["08829 271427","temple's own website","https://www.dwarakatirumaladevasthanam.org/contactus"],
  pin:"hide",pinWhy:"The map point we had for this temple was next to Tirumala near Tirupati, about 400 km away. We've taken it off the map until the real entrance in Eluru district is checked."},
"Q1424358":{key:"MADURAI",n:"Meenakshi Amman Temple, Madurai",aka:"Meenakshi Sundareswarar Madurai Meenakshi",town:"Madurai",di:"Madurai district",
  h:{st:"off",w:[["05:00","12:30"],["16:00","22:00"]],src:["TN HR&CE temple page","https://maduraimeenakshi.hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=31962"]},
  rit:"Palliyarai (night procession to the bedchamber): 9:30 to 10:00 pm."},
"Q12977534":{key:"KODE",n:"Kodeeswaraswamy Temple, Kottaiyur",aka:"Kodeeswarar Kottaiyur",town:"Kottaiyur, Kumbakonam",di:"Thanjavur district",
  h:{st:"off",w:[["06:00","12:00"],["16:00","20:00"]],src:["TN HR&CE temple page",HRC(18005)]}}
};
// records that are not temples (villages) or are duplicates: hidden, old links go to the real temple
window.HIDE_IDS = {"Q4708229":"Q4779245","Q2716522":"Q7283571","Q25553407":"Q3437182","Q1365587":"Q3537334"};
// a record whose description says it is a town or village and whose name isn't a temple name
const PLACE_DS=/^(village|panchayat town|census town|town|city|neighbourhood|human settlement|suburb|village panchayat)\b/i;
const TEMPLE_W=/temple|mandir|kovil|koil|kshetra|gurudwara|gurdwara|sahib|\bmath\b|mutt|devasthan|shrine|caves?\b|monuments?|basadi|stupa|vihar|gompa|monastery|dham\b|peeth|matha|ambalam|kavu|sthan|deul|bhagava|devi|swamy|swami|eswar|ishwar|esvar|nath\b|perumal|amman|ganapath|sastha|jinalaya|derasar/i;
window.NAVAGRAHA = ["Q11149940","Q6347890","Q3537334","Q7655931","Q4779245","Q4693267","Q7809358","Q7283571","Q6958429"];
window.ST_LABEL = {off:"Published by the temple authority",rep:"Reported by tourism and travel guides",con:"Sources disagree",hold:"Not verified"};

function applyAudit(T, byId){
  for(const [id,v] of Object.entries(VERIFIED)){ const t=byId[id]; if(!t) continue;
    t.aka=(t.n+" "+(v.aka||"")); t.n=v.n; t.town=v.town; t.di=v.di; if(v.s) t.s=v.s; t.ver=v;
    if(v.g) t.g=v.g; if(v.bd && !t.bd.includes(v.bd)) t.bd.push(v.bd); if(v.g && !t.de.includes("Navagraha")) t.de.push("Navagraha");
    if(v.noyear){ t.y=""; t.noyear=1 } }
  T.forEach(t=>{ if(!t.ver && PLACE_DS.test(t.ds||"") && !TEMPLE_W.test(t.n)){ t.place=(t.ds.match(PLACE_DS)[1]||"place").toLowerCase().replace("human settlement","village or town"); t.tier=1 } });
  return T.filter(t=>!HIDE_IDS[t.id]);
}
function hm12(s){ let [h,m]=s.split(":").map(Number); const ap=h>=12?"pm":"am"; h=h%12||12; return h+":"+String(m).padStart(2,"0")+" "+ap }
function istToday(){ return new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"}) }
// windows for a date string yyyy-mm-dd (temple-local date; device time zone never moves it)
function windowsFor(v,ds){ const h=v&&v.h; if(!h||!h.w) return null;
  const [y,mo,d]=ds.split("-").map(Number), dow=new Date(Date.UTC(y,mo-1,d)).getUTCDay(), md=ds.slice(5);
  let w=h.w, applied=null; const warn=[];
  (h.exc||[]).forEach(e=>{ if(e.dow&&e.dow.includes(dow)){ w=e.w; applied=e.t }
    else if(e.season){ const [a,b]=e.season; const inS=a<=b?(md>=a&&md<=b):(md>=a||md<=b); if(inS) warn.push(e.t) }
    else if(!e.dow&&!e.season) warn.push(e.t) });
  return {w,applied,warn,dow} }
function visitCardHTML(t){ const v=t.ver, r=(window.VISIT_RULES||{})[t.id]||{}, site=r.site||(window.BOOK_URL||{})[t.id];
  const ds=istToday();
  if(!v||!v.h) return `<div class="vcard" id="vcard"><div class="vchead"><b>🕰 Darshan hours</b><span class="vst">Not verified</span></div>
     ${r.open?`<p><b>Reported:</b> ${esc(r.open)}</p>`:""}
     <p>Darshan hours not verified. Check the temple's official page before you travel.</p>
     ${site?`<a class="btn" target="_blank" rel="noopener" href="${site}">Official page ↗ <small>${esc(new URL(site).hostname)}</small></a>`:""}</div>`;
  const h=v.h;
  return `<div class="vcard" id="vcard"><div class="vchead"><b>🕰 Darshan hours</b><span class="vst st-${h.st}">${esc(ST_LABEL[h.st])}</span></div>
   ${h.w?`<label class="vcdate">Visit date <input type="date" id="vcDate" value="${ds}"> <span class="note">India time (IST)</span></label><div id="vcBody">${vcBody(v,ds)}</div>`:`<p>${h.st==="hold"?"Darshan hours not verified. Check with the temple office before you travel.":""}</p>`}
   ${h.note?`<p class="note">${esc(h.note)}</p>`:""}
   ${v.rit?`<p class="note"><b>Rituals published by the temple authority:</b> ${esc(v.rit)} Ritual times are not opening hours, and you may not be able to watch every ritual.</p>`:""}
   ${h.src?`<p class="note vsrc">Source: <a target="_blank" rel="noopener" href="${h.src[1]}">${esc(h.src[0])}</a> (${esc(new URL(h.src[1]).hostname)}), checked ${CHECKED}. We haven't confirmed these with the temple; festival days may differ.</p>`:""}
   ${officeHTML(v)}
   ${v.travel?`<p class="note">🚌 ${esc(v.travel)}</p>`:""}
  </div>` }
function vcBody(v,ds){ const x=windowsFor(v,ds); if(!x) return ""; const day=new Date(ds+"T12:00:00Z").toLocaleDateString("en-IN",{timeZone:"UTC",weekday:"long",day:"numeric",month:"long"});
  return `<p class="vwin"><b>${esc(day)}:</b> ${x.w.map(([a,b])=>`${hm12(a)} – ${hm12(b)}`).join(" · ")}</p>
   ${x.w.length>1?`<p class="note">Closed in between (${hm12(x.w[0][1])} – ${hm12(x.w[1][0])}).</p>`:""}
   ${x.applied?`<p class="note">📌 ${esc(x.applied)}</p>`:""}${x.warn.map(w=>`<p class="vwarn">⚠️ ${esc(w)}</p>`).join("")}
   ${v.h.st==="con"||v.h.st==="rep"?`<p class="vwarn">Check before leaving: these hours aren't confirmed by the temple.</p>`:""}` }
function officeHTML(v){ if(!v.office) return `<p class="note">📞 No temple office number verified. ${v.h&&v.h.src?"Open the source page above for contacts.":""}</p>`;
  const [num,src,url]=v.office, tel="+91"+num.replace(/\D/g,"").replace(/^0/,"");
  return `<div class="voffice"><a class="btn" href="tel:${tel}">📞 Call temple office</a><p class="note">${esc(num)} · listed on the <a target="_blank" rel="noopener" href="${url}">${esc(src)}</a>, checked ${CHECKED}. We haven't called it; office hours unknown.</p></div>` }
function dirUrl(t){ const v=t.ver; if(v&&(v.pin==="name"||v.pin==="hide")) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.n+", "+v.town+", "+v.di)}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${t.la},${t.lo}` }
function pinNote(t){ const v=t.ver; if(v&&v.pinWhy) return `<p class="pinnote">📍 ${esc(v.pinWhy)}</p>`;
  if(t.place) return `<p class="pinnote">ℹ️ In our data this is a ${esc(t.place)} record, not a single temple. Directions go to the ${esc(t.place)}, not a temple entrance.</p>`; return "" }
function onMap(t){ return !(t.ver&&t.ver.pin==="hide") }
