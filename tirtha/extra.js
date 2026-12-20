// Tirtha: what not to miss inside, when to go, daily aarti patterns, and goddess types.
// Written for this app from widely published temple traditions. Timings change: always check locally.

// By form id (see forms.js): things inside the temple not to miss, and the best days and times.
window.FORM_SEE = {
"kaalbhairav":{see:["His mount, the dog: a statue facing him, and the real dogs around the temple, which devotees feed as his companions.","His staff (danda). In Varanasi the priests tap devotees on the back with a peacock-feather wand as his protection, and the staff itself is worshipped.","The black protective thread (kala dhaga), blessed at the shrine and tied on the wrist or neck.","His face, often a silver or painted mask covered in flowers and vermilion; usually only the face is seen.","The smaller shrines around the sanctum, often of the Goddess (Durga or Kali) and Hanuman: complete the darshan by visiting them too.","In Kashi, the eight Bhairavas (Ashta Bhairav) guard the city's directions; some pilgrims visit all eight."], when:"Sundays and Tuesdays, Kalashtami (the 8th day of the waning moon each month), and above all Kalabhairav Jayanti in November–December. Night aarti is especially popular."},
"mahakal":{see:["The Bhasma Aarti before dawn, when the lingam is covered in sacred ash (book online well ahead).","The lingam faces south (dakshinamukhi), unusual among Jyotirlingas.","The Nagchandreshwar shrine on the top floor, opened only on Nag Panchami.","The Kotiteerth tank inside the complex, and the Mahakal Lok corridor outside."], when:"Mondays, Shravan month (July–August) and Mahashivaratri. The Bhasma Aarti is daily, around 4 am."},
"kali":{see:["Her image: dark, tongue out, often standing on Shiva lying beneath her feet, the moment she stops her rampage.","The sword (khadga) and the garland of red hibiscus flowers.","At Dakshineswar: the 12 Shiva temples along the Ganga and Ramakrishna's room. At Kalighat: her unusual image with three large eyes and a long golden tongue.","The sacrificial post (hari-kath) in some old Bengal temples."], when:"Tuesdays, Saturdays and new-moon nights; Kali Puja on the Diwali new moon is the biggest night."},
"bhadrakali":{see:["Kalamezhuthu: huge powder drawings of the goddess on the floor, made and wiped away in one night.","The sacred grove (kavu) and the snake shrines (sarpa kavu) next to many Bhagavathy temples.","Valkannadi, bronze mirror images, and the lamp wall lit on festival nights.","Theyyam or Padayani masked dances on festival nights in north and central Kerala."], when:"Tuesdays and Fridays; Malayalam month Meenam (March–April) for Bharani and Pongala festivals."},
"durga":{see:["Her lion or tiger facing the sanctum.","Mahishasura the buffalo demon under her feet, and her trident through him.","Panels of the nine Durgas (Navadurga) in many halls.","The kalasha (pot) set up for Navaratri, with sprouting barley."], when:"Tuesdays and Fridays; the nine nights of Navaratri (Sept–Oct and March–April); Durga Puja in Bengal."},
"chamunda":{see:["At Chamundi Hill, Mysuru: the giant Mahishasura statue at the top and the monolithic Nandi on the 1,000 steps.","Her fierce, gaunt form in carvings, seated on a corpse or an owl."], when:"Fridays of the Ashadha month (June–July) and the ten days of Mysuru Dasara."},
"lakshmi":{see:["Elephants pouring water over her (Gajalakshmi) above doorways.","Her owl (in Bengal) or lotus seat.","At Kolhapur: Kiranotsav, when for a few days a year the setting sun lights her face.","The Sri Yantra in front of her in many shrines."], when:"Fridays, Diwali night (Lakshmi Puja), and Sharad Purnima."},
"saraswati":{see:["Her veena and swan, and the books and pens placed at her feet to be blessed.","Children writing their first letters in rice or sand (Aksharabhyasam, Vidyarambham), especially at Basar and in Kerala."], when:"Vasant Panchami (Jan–Feb), and the last three days of Navaratri (Saraswati Puja, Vijayadashami)."},
"annapurna":{see:["The golden Annapurna image, shown only for a few days around Diwali (Dhanteras to Annakut), when a mountain of food is offered."], when:"Dhanteras and Annakut around Diwali; mornings for the bhog."},
"mariamman":{see:["The neem tree and the anthill (snake mound) in the courtyard, both treated as the goddess.","The fire pit for theemithi (fire-walking) at festivals.","Devotees carrying pots of milk or fire (pal kudam, theechatti) on their heads."], when:"Fridays and Tuesdays, Aadi month (July–August) and the Panguni festival (March–April)."},
"lalita":{see:["The Sri Chakra, the sacred geometric diagram of the Goddess, often in front of the main image.","At Madurai: the parrot in Meenakshi's hand, the golden lotus tank and the hall of a thousand pillars. At Kanchipuram: Kamakshi seated in a yogic pose.","At Kamakhya: no image, only a natural rock cleft kept wet by a spring."], when:"Fridays and full moons; Navaratri; the Chithirai festival in Madurai (April–May) when Meenakshi weds Shiva; Ambubachi Mela at Kamakhya (June), when the temple shuts for three days."},
"tara":{see:["The cremation ground beside Tarapith, central to its Tantric tradition.","The samadhi of the saint Bamakhepa."], when:"Tuesdays, Saturdays and new-moon nights."},
"vaishno":{see:["The three natural rock forms (pindis) of Mahakali, Mahalakshmi and Mahasaraswati.","Ardhkuwari (Garbh Joon), the narrow cave halfway up.","The Bhairon Nath temple higher up: tradition says the pilgrimage is complete only after visiting it."], when:"All year; Navaratri is busiest. Register (yatra slip) before starting from Katra."},
"narasimha":{see:["Prahlada standing before him with folded hands.","At Simhachalam the image is covered in sandal paste all year, revealed only on Chandanotsavam (April–May).","Lakshmi seated on his lap in Lakshmi-Narasimha shrines, calming his anger."], when:"Saturdays and Swati star days; Narasimha Jayanti (April–May), at dusk."},
"venkateswara":{see:["The hundi, where devotees drop their offerings and vows.","The tonsure halls where pilgrims offer their hair.","The Varaha Swamy temple by the tank: custom says to visit it before Venkateswara.","The Tirupati laddu, the famous prasad."], when:"Saturdays; Vaikuntha Ekadashi (Dec–Jan) and the Brahmotsavam (Sept–Oct)."},
"jagannath":{see:["The Nilachakra (blue wheel) on top of the temple, and the flag that is changed every evening by a priest climbing the spire.","The Ananda Bazar where Mahaprasad cooked in the temple kitchen is sold and shared.","Smoke from the world's largest temple kitchen, which cooks in earthen pots over wood fires."], when:"Rath Yatra (June–July); Snana Purnima; daily evening when the flag is changed."},
"vitthal":{see:["The brick he stands on, and you may touch his feet (pada-sparsha darshan) in the long queue at Pandharpur.","Rukmini's separate shrine in the same complex.","The Namdev step at the entrance, named after the saint who asked to be the step touched by every devotee."], when:"Ekadashi days; Ashadhi and Kartiki Ekadashi, when the Warkari pilgrims arrive."},
"khandoba":{see:["Turmeric (bhandara) thrown everywhere, turning the temple gold.","His horse and dog, and the great sword (khanda) that devotees try to lift at Jejuri.","The lamp towers (deepmal) on the steps of Jejuri hill."], when:"Sundays; Somvati Amavasya (a new moon falling on a Monday) and Champa Shashti (Nov–Dec)."},
"sai":{see:["Dwarkamai, the old mosque where he lived, with the dhuni fire he kept burning (its ash, udi, is given as prasad).","The Samadhi Mandir and the Chavadi where he slept on alternate nights."], when:"Thursdays; Guru Purnima, Ram Navami and Vijayadashami (his samadhi day)."},
"ayyanar":{see:["The giant clay or brick horses offered to him, sometimes several storeys high.","Guardian gods such as Karuppasamy with his sickle, at the edge of the shrine."], when:"The annual village festival, often in Masi or Panguni (Feb–April)."},
"jyotirlinga":{see:["The lingam itself, often in a sanctum below floor level that you step down into.","Nandi facing the sanctum, and the tank or river where pilgrims bathe first."], when:"Mondays, the month of Shravan (July–August) and Mahashivaratri (Feb–March)."}
};

// Daily rhythm by tradition. Keys chosen from the temple's state and faith.
window.PUJA_STYLE = {
"north":"Most North Indian temples hold four or five aartis a day: Mangala aarti at dawn (about 4 to 6 am), Shringar aarti after the god is dressed, Bhog aarti at midday when food is offered (doors may close for a while after), Sandhya aarti at sunset, and Shayan aarti at night (about 9 to 10 pm) when the god is put to rest. The sunset Sandhya aarti, with bells, drums and lamps, is the one not to miss.",
"tamil":"Tamil temples follow six daily pujas: Ushathkalam at dawn, Kalasanthi in the morning, Uchikalam at noon, Sayarakshai at dusk (the most important, with rows of lamps), Irandamkalam in the evening and Arthajamam at night, when the god is carried to the bedchamber (palliyarai). Most close from about 12:30 to 4 pm.",
"kerala":"Kerala temples open very early: Nirmalyam darshan around 3 to 4 am (seeing the god before the morning bath), Usha puja at dawn, Ucha puja at noon, then closed until about 5 pm. At dusk comes Deeparadhana, when the sanctum doors open on a blaze of lamps, and Athazha puja at night. Dress code: men in a mundu without a shirt, women in a saree or long skirt, at most major temples.",
"south":"Many temples in Karnataka, Andhra Pradesh and Telangana begin with Suprabhata seva to wake the god at dawn, then abhisheka (bathing the image), Maha Mangalarati at noon, a break in the afternoon, evening Deeparadhana, and Ekanta seva at night.",
"odisha":"Odisha temples follow many rites a day (Jagannath at Puri has more than a dozen): Mangala alati at dawn, the bath (abakasha), several food offerings (bhoga) through the day, Sandhya alati at dusk and Bada Singhara, the last decoration, at night.",
"bengal":"Bengal temples hold Mangal arati at dawn, Bhog at midday (shared as prasad, often khichuri), and the evening Sandhya arati with conch shells, bells and the dhunuchi (incense burner): the highlight of the day.",
"himalaya":"Himalayan shrines usually open only from about May to October or November, then the deity moves to a winter seat lower down. Morning abhishek and evening aarti are the main rituals; times shift with the season.",
"jain":"Jain temples begin with the morning puja: bathing the image (prakshal) and the eightfold offering (ashtaprakari puja) of water, sandal, flowers, incense, lamp, rice, sweets and fruit. Evening aarti and mangal deevo follow at sunset. Many devotees eat nothing after dark.",
"sikh":"Gurdwaras open before dawn with Prakash, when the Guru Granth Sahib is opened, followed by Asa di Var kirtan. Rehras Sahib is sung at dusk, and at night comes Sukhasan, when the Guru is laid to rest. The langar kitchen serves all day.",
"buddhist":"Monasteries hold morning and evening prayers with chanting, long horns and drums, usually around 6 am and 6 pm. Visitors may sit quietly at the back."
};
window.pujaKey = function(t){
  if(t.r==="Sikh") return "sikh"; if(t.r==="Jain") return "jain"; if(t.r==="Buddhist") return "buddhist";
  const s=t.s;
  if(s==="Tamil Nadu"||s==="Puducherry") return "tamil"; if(s==="Kerala") return "kerala";
  if(["Karnataka","Andhra Pradesh","Telangana","Goa"].includes(s)) return "south";
  if(s==="Odisha") return "odisha"; if(["West Bengal","Tripura","Assam"].includes(s)) return "bengal";
  if((s==="Uttarakhand"&&/kedar|badri|yamunotri|gangotri|tungnath|madhyamaheshwar|rudranath|kalpeshwar|hemkund/i.test(t.n_en||t.n))) return "himalaya";
  return "north";
};

// Famous temples: timings and specific tips (approximate; they change, check locally).
window.TEMPLE_AARTI = {
"Q3675":"Mangala aarti about 3 am, Bhog aarti about 11:15 am, Saptarishi aarti about 7 pm, Shringar aarti about 9 pm and Shayan aarti about 10:30 pm. Tickets for Mangala aarti go fast; book on the temple trust's website.",
"Q2721992":"Bhasma Aarti daily at about 4 am (book online well in advance; dress code for those entering). Evening Sandhya aarti around 7 pm.",
"Q9375937":"Suprabhatam at about 3 am wakes the god, and Ekanta seva closes the day around midnight. Most pilgrims book special-entry darshan slots online.",
"Q2666459":"Nirmalyam darshan from about 3 am. Closed in the afternoon; evening Deeparadhana at dusk. Strict dress code.",
"Q1678260":"Mangala alati around 5 am; the flag on the spire is changed every evening. Only Hindus may enter; others can watch from the Raghunandan Library roof opposite.",
"Q3629418":"Open from early morning; closed for three days during Ambubachi Mela (June). Long queues: the special-entry ticket helps.",
"Q866014":"Open roughly from May to November. Morning rituals (abhishek) and evening aarti; in winter the deity is worshipped at Ukhimath.",
"Q799695":"Open roughly from May to November. Maha abhishek in the early morning, Geet Govind and Shayan aarti at night; in winter the deity moves to Joshimath.",
"Q24906782":"Open from early morning until night; Sundays and Tuesdays are the busiest. Pilgrims come here first, as Kaal Bhairav is the guardian who 'permits' a stay in Kashi.",
"Q1424358":"Open about 5 am to 12:30 pm and 4 pm to 10 pm. At night, around 9:30 pm, the palliyarai procession carries Sundareswarar to Meenakshi's bedchamber.",
"Q1520207":"Open only in set seasons: Mandala-Makaravilakku (mid-November to mid-January) and the first days of each Malayalam month. Pilgrims must book through the virtual queue.",
"Q611371":"Open almost round the clock; the cave aarti takes place in the morning and evening, when darshan pauses for about two hours.",
"Q180422":"Open all day and night. Prakash at about 4 am and Sukhasan around 10 pm; the langar never stops."
};

// Kinds of goddess, for the Devi filter. Each tests the temple's name (and badges).
window.DEVI_TYPES = [
["durga","Durga",/durga|vindhyavasini|mahishasur|navadurga|jhandewal|ambaji|bhavani|tulja/i],
["kali","Kali",/\bkali\b|\bkaali\b|kalika|mahakali|kalibari|kali ?bari|kalighat|dakshineswar/i],
["lakshmi","Lakshmi",/lakshmi|laxmi|padmavat|thayar|ambabai|mahalaxmi/i],
["saraswati","Saraswati",/saraswat|sarasvat|sharada|sarada|\bbasar\b/i],
["lalita","Parvati & Lalita",/parvati|gauri|\buma\b|kamakshi|meenakshi|lalitha?|tripura ?sundari|rajarajes|akilandes|annapurn|ambika|kamakhya|visalakshi|abirami/i],
["bhagavathy","Bhagavathy (Kerala)",/bhagavath|bhagavati|bhadrakali|kodungallur|chottanikkara|attukal|kurumba|kodungallur/i],
["amman","Amman & village mothers",/mariamm|mariyamm|amman|ellamma|yellamma|renuka|poleramma|gangamma|maisamma|pochamma|sammakka|kanaka ?maha|kateel|mookambika/i],
["mahavidya","Mahavidya sthanas",null],
["hill","Hill goddesses (Himalaya)",/vaishno|jwala|naina|chintpurni|mansa|hadimba|hidimba|dhari devi|surkanda|kunjapuri|chandi devi|bhimakali|chamunda devi|bajreshwari|brajeshwari|sharda mai|purnagiri/i],
["peetha","18 Maha Shakti Peethas",null]
];
window.deviType = function(t,id){
  const d=DEVI_TYPES.find(x=>x[0]===id); if(!d) return true;
  if(id==="peetha") return t.bd.includes("Shakti Peetha");
  if(id==="mahavidya") return t.bd.includes("Mahavidya sthana");
  return d[2].test(t.n_en||t.n);
};

// The 18 Maha Shakti Peethas of the Ashtadasha Shakti Peetha stotram (attributed to Adi Shankara): the goddess's name at each seat.
// Four are not on the map: Shankari (Trincomalee, Sri Lanka), Sharada (Kashmir, across the Line of Control), Shrinkhala (site disputed) and Madhaveshwari (Alopi Devi, Prayagraj; not in our data yet).
window.PEETHA_NAME={"Q2738610":"Kamakshi","Q1061529":"Chamundeshwari","Q101314175":"Jogulamba","Q2767976":"Bhramaramba","Q3595240":"Mahalakshmi",
 "Q97142868":"Ekaveerika (Renuka)","ov:d60d34a4-2625-4a":"Mahakali (worshipped here as Harsiddhi)","ov:cffc9ea7-079c-48":"Puruhutika",
 "Q4915588":"Girija (Biraja)","Q70957775":"Manikyamba","Q3629418":"Kamarupa (Kamakhya)","Q124213960":"Vaishnavi (Jwalamukhi)",
 "Q6749050":"Mangala Gauri","Q7935940":"Vishalakshi"};
// Main seats of the ten Mahavidyas (wisdom goddesses of Tantra)
window.MAHAVIDYA_OF={"Q3629418":"all ten Mahavidyas, each with her own shrine on Nilachal hill","Q131549574":"Tara","Q96407828":"Tara","Q15209592":"Chhinnamasta","ov:b8603c3b-f86c-4d":"Chhinnamasta (as Chhinnamastika)",
 "Q61363549":"Bagalamukhi","Q114024074":"Bagalamukhi","Q7843873":"Tripura Sundari (Shodashi)","Q12986343":"Bhuvaneshwari"};
