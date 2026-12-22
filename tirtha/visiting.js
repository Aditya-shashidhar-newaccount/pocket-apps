// Tirtha: practical visiting info. Temple rules change, so the app always says to check the official site.
// VISIT_RULES[qid] = {dress, phone, entry, darshan:[...], crowd, open, site}
window.VISIT_RULES = {
"Q9375937":{dress:"Traditional dress is required for special darshan and sevas: dhoti or pyjama with kurta for men, saree or churidar with dupatta for women.",phone:"Phones, cameras and bags are not allowed inside; free lockers near the queue complexes.",darshan:["Sarva darshan (free): can take many hours on busy days","Slotted Sarva Darshan tokens (free, timed) issued at counters in Tirupati","Special Entry Darshan (₹300): book online weeks ahead","Sevas such as Suprabhatam are booked online by lucky dip"],crowd:"Weekdays outside school holidays, especially Tuesday to Thursday; avoid weekends, Vaikuntha Ekadashi and Brahmotsavam unless you want the festival.",site:"https://ttdevasthanams.ap.gov.in"},
"Q3675":{dress:"Modest Indian dress; for sparsh (touch) darshan at set hours, men in dhoti-kurta and women in saree.",phone:"Phones, cameras, bags and leather items are not allowed; lockers near the gates.",darshan:["General queue (free)","Sugam Darshan (paid, quicker): book online","Mangala Aarti before dawn needs a ticket, book early"],crowd:"Weekday mornings right after opening; avoid Mondays, Shravan month and Mahashivaratri unless you want the festival.",site:"https://shrikashivishwanath.org"},
"Q2721992":{dress:"For entering the sanctum during Bhasma Aarti, men wear a dhoti and women a saree.",phone:"Phones and cameras are not allowed in the sanctum area; lockers outside.",darshan:["General darshan (free)","Shighra (quick) darshan ticket","Bhasma Aarti around 4 am: book online well ahead, ID needed"],crowd:"Weekdays outside Shravan; arrive early. Mondays and Shravan Mondays are very crowded.",site:"https://shrimahakaleshwar.com"},
"Q1678260":{entry:"Only Hindus may enter; others can view the tower from the Raghunandan Library roof opposite.",phone:"Phones, cameras, leather items and bags are not allowed; lockers near the Lion Gate.",darshan:["Free darshan through the Lion Gate","Parimanik darshan (paid) for a closer view at set hours"],crowd:"Early morning on weekdays. Rath Yatra (June–July) draws a million people.",site:"https://jagannath.nic.in"},
"Q2666459":{entry:"Only Hindus may enter.",dress:"Men wear a mundu (dhoti) with no shirt; women a saree or churidar.",phone:"Phones and cameras are not allowed inside.",darshan:["Free queue","Special darshan tickets (paid) for quicker entry"],crowd:"Weekday afternoons are calmer; mornings and weekends very busy; Guruvayur Ekadashi (Nov–Dec) is peak.",site:"https://guruvayurdevaswom.in"},
"Q1473969":{entry:"Only Hindus may enter.",dress:"Men: mundu or dhoti, no shirt. Women: saree, set-mundu, or a dhoti worn over trousers (available on rent outside).",phone:"Phones, cameras and electronics must be deposited at the counters outside.",crowd:"Weekday mornings; the temple closes for some hours midday."},
"Q1520207":{entry:"Traditionally women aged 10 to 50 do not make this pilgrimage; the matter is before the Supreme Court.",dress:"Pilgrims usually wear black, blue or saffron and carry the irumudi bundle on the head after a 41-day vow (vratham).",darshan:["Virtual Queue booking online is required in the main season","Climb from Pamba on foot (about 5 km)"],crowd:"Open only in set seasons: Mandala–Makaravilakku (mid-November to mid-January) and the first days of each Malayalam month. Weekdays early in Mandala are calmer.",site:"https://sabarimalaonline.org"},
"Q1424358":{dress:"Modest dress; shorts and sleeveless tops are not allowed.",phone:"Phones and cameras are banned inside; deposit counters at the gates.",entry:"Non-Hindus can see the halls and corridors but not the sanctums.",darshan:["Free queue","Special darshan tickets (₹50 / ₹100) for quicker entry"],crowd:"Weekday early mornings. Chithirai festival (April–May) is the biggest."},
"Q180422":{dress:"Cover your head (scarves are given free), remove shoes and wash your feet before entering.",phone:"Photos are allowed in the complex but not inside the sanctum; no tobacco or alcohol.",entry:"Open to everyone of every faith, day and night.",darshan:["No tickets; eat at the free langar"],crowd:"Very early morning (around 3–5 am) or late night; Gurpurabs and Vaisakhi are the busiest."},
"Q611371":{phone:"Phones and cameras must be left in lockers before the Bhawan darshan.",darshan:["Yatra registration (RFID card) is required: online or at Katra","Walk about 13 km from Katra, or take a pony, palki, battery car or helicopter","Bhairon temple visited after the main darshan"],crowd:"Weekdays outside Navaratri and summer holidays; nights are quieter on the track.",site:"https://www.maavaishnodevi.org"},
"Q866014":{darshan:["Registration for the Char Dham yatra is required (Uttarakhand tourism portal)","16 km trek from Gaurikund, or pony, palki or helicopter"],crowd:"Open only from about late April / May to October / November. June is the busiest; September–October after the monsoon is calmer.",open:"Seasonal: opens on Akshaya Tritiya, closes after Diwali (Bhai Dooj).",site:"https://registrationandtouristcare.uk.gov.in"},
"Q799695":{darshan:["Char Dham registration required","Bathe in the Tapt Kund hot spring first"],crowd:"May–June is the rush; September–October is calmer.",open:"Seasonal: about late April / May to November.",site:"https://registrationandtouristcare.uk.gov.in"},
"Q8048118":{darshan:["Char Dham registration required","About 6 km trek from Janki Chatti"],open:"Seasonal: about late April / May to November.",site:"https://registrationandtouristcare.uk.gov.in"},
"Q1143887":{phone:"Phones, cameras and bags are not allowed; lockers at the entrance.",crowd:"Weekday mornings; Mondays in Shravan and Kartik Purnima are crowded.",site:"https://somnath.org"},
"Q1268294":{phone:"Phones and cameras are not allowed inside; lockers outside.",crowd:"Early morning aarti on weekdays; Janmashtami is very crowded."},
"Q7503807":{phone:"Phones, cameras, bags and even pens are not allowed; heavy security.",crowd:"Weekday mornings; Janmashtami is extremely crowded."},
"Q3629418":{darshan:["General queue can take hours","Paid VIP darshan tickets at the temple"],crowd:"Weekday early mornings. The temple closes for Ambubachi Mela (about 22–25 June)."},
"Q2365530":{entry:"Only Hindus may enter; others can view from a platform outside the wall.",crowd:"Early morning on weekdays; Mahashivaratri is the big day."},
"Q752091":{darshan:["ASI ticket (cheap for Indians); buy online or at the gate"],crowd:"Early morning for soft light and fewer people; Konark Dance Festival in December."},
"Q916943":{darshan:["No ticket; open to all"],crowd:"Late afternoon to sunset, when the granite glows; avoid midday heat."},
"Q167298":{darshan:["ASI ticket for the Western Group"],crowd:"October to March; Khajuraho Dance Festival in February."},
"Q1268562":{darshan:["ASI ticket; Ellora is closed on Tuesdays"],crowd:"Weekday mornings; the monsoon (July–September) makes the cliffs green."},
"Q13115097":{darshan:["Free queue","Paid quick darshan; online booking on the trust site"],crowd:"Avoid Tuesdays (the special day) and Angarki Chaturthi unless you want the festival."},
"Q14565670":{darshan:["Bathe at Agni Tirtham in the sea, then in the 22 temple wells (buckets poured by attendants) before darshan","Special darshan tickets available"],crowd:"Weekday mornings; avoid Mahashivaratri and new-moon days (amavasya), when many come for ancestral rites."},
"Q2671548":{crowd:"Weekday mornings; Vaikuntha Ekadashi (Dec–Jan) is the peak."},
"Q1966341":{crowd:"Early morning; Arudra Darshan (Dec–Jan) and Natyanjali (Feb–Mar) are the big events."},
"Q12447476":{crowd:"Weekdays; Tuesdays and Saturdays are packed. Devotees are asked not to take prasad home."},
"Q24906782":{crowd:"Weekday mornings; Sundays, Tuesdays and Kalashtami are crowded."}
};

// Defaults by tradition when a temple has no specific rules
window.VISIT_DEFAULT = {
tamil:{dress:"Tamil Nadu temples expect modest dress: dhoti or trousers with a shirt for men, saree, salwar or half-saree for women. Shorts and sleeveless tops may be refused.",phone:"Many big Tamil temples ban phones inside; look for deposit counters at the gopuram."},
kerala:{dress:"Kerala temples: men usually remove their shirt and wear a mundu or dhoti; women wear a saree, set-mundu or salwar. Rules are strict.",entry:"Many Kerala temples admit only Hindus; look for the notice at the gate."},
south:{dress:"Modest dress; some temples ask men to remove shirts in the inner shrine.",phone:"Phones are often not allowed in the sanctum."},
north:{dress:"Modest dress covering shoulders and knees; many devotees cover their head.",phone:"Big temples often ban phones and leather; lockers are usually near the gate."},
odisha:{dress:"Modest dress; leather items are not allowed in many Odisha temples.",entry:"Some Odisha temples admit only Hindus."},
bengal:{dress:"Modest dress; red and white are favoured for the Goddess."},
himalaya:{dress:"Warm layers: mornings are near freezing even in summer.",open:"Most high Himalayan shrines open only from about May to November."},
jain:{dress:"No leather (belts, wallets, bags); modest dress. Don't carry food inside.",phone:"Photography is often not allowed near the images."},
sikh:{dress:"Cover your head, remove shoes and wash your feet. No tobacco or alcohol.",entry:"Gurdwaras are open to everyone; the langar is free."},
buddhist:{dress:"Modest dress; walk clockwise around stupas and prayer wheels.",phone:"Ask before photographing monks or shrine rooms."}
};
window.VISIT_ALWAYS = ["Remove footwear before entering (free shoe stands at most temples).","Walk around the shrine clockwise, keeping it on your right.","Carry small change for offerings and shoe stands."];

// Crowd tips by god (which days are the god's busy days)
window.BUSY_DAY = {"Shiva":"Mondays, Pradosham evenings and Mahashivaratri","Hanuman":"Tuesdays and Saturdays","Devi / Shakti":"Fridays, Tuesdays and the nine nights of Navaratri","Ganesha":"Tuesdays and Sankashti Chaturthi","Murugan":"Tuesdays, Krittika star days and Thaipusam","Vishnu":"Saturdays (in the south), Ekadashi days and Vaikuntha Ekadashi","Krishna":"Ekadashi days and Janmashtami","Rama":"Ram Navami","Surya":"Sundays and Makar Sankranti","Navagraha":"Saturdays (Shani) and the planet's own day","Ayyappan":"the Mandala season, mid-November to mid-January","Sikh Gurus":"Gurpurabs and Sundays","Jain Tirthankara":"Paryushan (August–September) and Mahavir Jayanti","Buddha":"Buddha Purnima"};

// Festivals: months are 1–12 (approximate, as they follow the lunar calendar)
window.FESTIVALS = [
{n:"Makar Sankranti / Pongal",m:[1],de:["Surya"],about:"Harvest festival when the sun turns north; Sun temples and Sabarimala's Makaravilakku."},
{n:"Thaipusam",m:[1,2],de:["Murugan"],about:"Murugan's great day: kavadi processions at Palani and all six abodes."},
{n:"Vasant Panchami",m:[1,2],de:["Devi / Shakti"],about:"Saraswati's day: children begin learning."},
{n:"Mahashivaratri",m:[2,3],de:["Shiva"],about:"The great night of Shiva: all-night worship at every Shiva temple."},
{n:"Holi",m:[3],de:["Krishna"],about:"Festival of colours, biggest in Mathura, Vrindavan and Barsana."},
{n:"Ram Navami",m:[3,4],de:["Rama"],about:"Rama's birthday: Ayodhya and Bhadrachalam celebrate grandly."},
{n:"Hanuman Jayanti",m:[3,4],de:["Hanuman"],about:"Hanuman's birthday (in the south it falls in December–January)."},
{n:"Chaitra Navaratri",m:[3,4],de:["Devi / Shakti"],about:"Spring nine nights of the Goddess; huge crowds at Vaishno Devi and the hill shrines."},
{n:"Akshaya Tritiya",m:[4,5],de:["Vishnu"],about:"Kedarnath, Badrinath and the Himalayan shrines open; Simhachalam's sandalwood unveiling."},
{n:"Buddha Purnima",m:[4,5],de:["Buddha"],about:"The Buddha's birth, enlightenment and passing: Bodh Gaya and Sarnath."},
{n:"Rath Yatra",m:[6,7],de:["Vishnu","Krishna"],about:"Jagannath, Balabhadra and Subhadra ride giant chariots in Puri."},
{n:"Ashadhi Ekadashi",m:[6,7],de:["Vishnu","Krishna"],about:"The Pandharpur wari: lakhs walk to Vitthal."},
{n:"Shravan month",m:[7,8],de:["Shiva"],about:"Every Monday is special for Shiva; kanwar pilgrims carry Ganga water."},
{n:"Raksha Bandhan / Nag Panchami",m:[7,8],de:["Folk / village deity"],about:"Snake shrines worshipped; Ujjain's Nagchandreshwar opens for one day."},
{n:"Krishna Janmashtami",m:[8,9],de:["Krishna"],about:"Midnight birth of Krishna: Mathura, Vrindavan, Dwarka, Udupi, Guruvayur."},
{n:"Ganesh Chaturthi",m:[8,9],de:["Ganesha"],about:"Ten days for Ganesha; biggest in Maharashtra and at the Ashtavinayak temples."},
{n:"Paryushan",m:[8,9],de:["Jain Tirthankara"],about:"Eight to ten days of Jain fasting and forgiveness."},
{n:"Sharad Navaratri and Dussehra",m:[9,10],de:["Devi / Shakti"],about:"Nine nights of the Goddess: Durga Puja in Bengal, Mysore Dasara at Chamundeshwari, garba in Gujarat."},
{n:"Diwali and Kali Puja",m:[10,11],de:["Devi / Shakti","Rama"],about:"Lakshmi puja and lamps; Kali Puja at Kalighat and Tarapith on the same night."},
{n:"Skanda Sashti",m:[10,11],de:["Murugan"],about:"Six days ending in Soorasamharam on Tiruchendur beach."},
{n:"Kartik Purnima and Dev Deepawali",m:[11],de:["Shiva","Brahma"],about:"Lamps on the Varanasi ghats; the Pushkar fair at Brahma's temple."},
{n:"Guru Nanak Gurpurab",m:[11],de:["Sikh Gurus"],about:"Birthday of Guru Nanak: the Golden Temple glows with lights."},
{n:"Karthigai Deepam",m:[11,12],de:["Shiva","Murugan"],about:"A giant flame lit atop Arunachala hill at Tiruvannamalai."},
{n:"Mandala–Makaravilakku season",m:[11,12,1],de:["Ayyappan"],about:"Sabarimala's 41-day season."},
{n:"Vaikuntha Ekadashi",m:[12,1],de:["Vishnu"],about:"The 'gate of heaven' opens at Srirangam, Tirumala and every Vishnu temple."},
{n:"Arudra Darshan",m:[12,1],de:["Shiva"],about:"Nataraja's cosmic dance celebrated at Chidambaram."}
];
// Temple-specific festivals
window.TEMPLE_FEST = {
"Q1678260":[["Rath Yatra",[6,7]],["Snana Purnima (bathing festival)",[6]]],"Q9375937":[["Brahmotsavam",[9,10]],["Vaikuntha Ekadashi",[12,1]]],
"Q1424358":[["Chithirai festival (Meenakshi's wedding)",[4,5]]],"Q3629418":[["Ambubachi Mela (temple closed 3 days)",[6]],["Durga Puja",[9,10]]],
"Q1520207":[["Mandala Pooja",[11,12]],["Makaravilakku",[1]]],"bk:arunachaleswarar":[["Karthigai Deepam",[11,12]]],
"Q7275290":[["Ashadhi Ekadashi wari",[6,7]],["Kartiki Ekadashi",[10,11]]],"Q2666459":[["Guruvayur Ekadashi",[11,12]]],
"Q4818741":[["Attukal Pongala",[2,3]]],"Q1061529":[["Mysore Dasara",[9,10]]],"Q535970":[["Kali Puja",[10,11]]],
"Q866014":[["Doors open (Akshaya Tritiya)",[4,5]],["Doors close (Bhai Dooj)",[10,11]]],"Q799695":[["Doors open",[4,5]],["Doors close",[11]]],
"Q2721992":[["Shravan Monday processions (sawari)",[7,8]],["Mahashivaratri",[2,3]]],"Q180422":[["Vaisakhi",[4]],["Guru Nanak Gurpurab",[11]]],
"Q752091":[["Konark Dance Festival",[12]]],"Q167298":[["Khajuraho Dance Festival",[2]]],"Q7785263":[["Skanda Sashti Soorasamharam",[10,11]]],
"Q3533841":[["Thaipusam",[1,2]],["Panguni Uthiram",[3,4]]],"Q2671548":[["Vaikuntha Ekadashi",[12,1]]],"Q1966341":[["Arudra Darshan",[12,1]],["Natyanjali dance festival",[2,3]]],
"Q1587164":[["Arupathimoovar festival",[3,4]]],"Q7799552":[["Aazhi Ther chariot festival",[3,4]]],"Q611371":[["Navaratri (twice a year)",[3,4,9,10]]],
"Q4955510":[["Pushkar fair (Kartik Purnima)",[10,11]]],"Q4513":[["Buddha Purnima",[4,5]]],"Q13115097":[["Ganesh Chaturthi",[8,9]],["Angarki Chaturthi",[1,2,3,4,5,6,7,8,9,10,11,12]]],
"Q3675":[["Mahashivaratri",[2,3]],["Dev Deepawali",[11]]],"Q1268294":[["Janmashtami",[8,9]]],"Q7503807":[["Janmashtami",[8,9]]],
"Q131549574":[["Kaushiki Amavasya",[9,10]]],"Q2620389":[["Chandanotsavam (sandal paste removed)",[4,5]]],"Q6360375":[["Dasara",[9,10]]],
"Q1089897":[["Shravani Mela",[7,8]]],"Q1143887":[["Kartik Purnima fair",[11]]],"Q24906782":[["Kalabhairav Jayanti",[11,12]]],"Q7809358":[["Shani Peyarchi (Saturn changes sign, about every 2.5 years)",[1,2,3,4,5,6,7,8,9,10,11,12]],["Every Saturday, above all when it falls on a new moon",[1,2,3,4,5,6,7,8,9,10,11,12]]]
};

// Traditional order of circuits (ids in visiting order)
window.CIRCUIT_ORDER = {
"Ashtavinayak":{ids:["Q6912006","Q7508177","Q97101188","Q5101323","Q6523426","Q7928965","Q7293114"],note:"Tradition starts and ends at Morgaon. Mahad (Varadvinayak) comes after Pali but is not on our map yet."},
"Chota Char Dham":{ids:["Q8048118","Q866014","Q799695"],note:"Go west to east: Yamunotri, Gangotri (not on our map yet), Kedarnath, then Badrinath."},
"Char Dham":{ids:["Q799695","Q1678260","Q14565670","Q1268294"],note:"Usually done clockwise: Badrinath in the north, Puri in the east, Rameswaram in the south, Dwarka in the west."},
"Navagraha temple (Tamil Nadu)":{ids:["Q11149940","Q6347890","Q3537334","Q7655931","Q4779245","Q4693267","Q7809358","Q7283571","Q6958429"],note:"The usual order starts at Suryanar Kovil (Sun) and follows the planets: Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu. All are within about 60 km of Kumbakonam. This is the traditional order, not a driving plan; check each temple's hours for your date."},
"Arupadai Veedu (Murugan's six abodes)":{ids:["Q7785423","Q7785263","Q3533841","Q7653286","Q7785451","Q7156977"],note:"The traditional order of the six abodes: Thiruparankundram, Tiruchendur, Palani, Swamimalai, Tiruttani, Pazhamudircholai."}
};

// Prasad to try, where to stay, what to eat (well-known, stable facts only)
window.TEMPLE_FOOD = {
"Q9375937":{prasad:"The Tirupati laddu (GI-tagged), given after darshan and sold at the laddu counters.",eat:"Free annaprasadam meals at the Tarigonda Vengamamba complex on the hill.",stay:"TTD rooms and cottages on the hill and in Tirupati, booked on the TTD site; free halls for pilgrims."},
"Q1678260":{prasad:"Mahaprasad cooked in clay pots in the temple kitchen and sold at Ananda Bazaar inside; dry nirmalya to take home.",eat:"Khaja (flaky layered sweet) and chhena poda (baked cottage-cheese cake).",stay:"Hotels and dharamshalas along Grand Road and the beach."},
"Q2666459":{prasad:"Palpayasam, the temple's slow-cooked milk rice pudding.",eat:"Free annadanam lunch run by the Devaswom; Kerala sadya meals in town.",stay:"Devaswom guest houses near the temple."},
"Q1520207":{prasad:"Aravana payasam (dark jaggery rice pudding) and unniyappam, sold in tins and packets.",stay:"Rooms at Sannidhanam are basic and limited; most pilgrims return the same day or stay at Pamba or Nilakkal."},
"Q3533841":{prasad:"Panchamritam, a GI-tagged jam of banana, jaggery, ghee, honey and cardamom."},
"Q180422":{prasad:"Karah prasad (wheat halwa in ghee) given in cupped hands.",eat:"The langar: free meals for everyone, around the clock. Outside, try Amritsari kulcha and lassi.",stay:"Free and low-cost sarais run by the SGPC around the complex."},
"Q611371":{prasad:"Prasad packets with dry fruit, puffed rice and a silver-coloured coin.",stay:"Shrine Board rooms at Katra and at the Bhawan, booked online."},
"Q3675":{eat:"Kachori-sabzi and jalebi for breakfast, lassi in clay cups, malaiyyo foam in winter, and Banarasi paan.",stay:"Guesthouses on the ghats; book well ahead for Dev Deepawali."},
"Q2721992":{prasad:"Mahakal laddus sold by the temple.",eat:"Poha-jalebi breakfast and dal bafla.",stay:"Temple trust bhakt niwas and hotels near the Mahakal Lok."},
"Q1424358":{eat:"Jigarthanda (a cold milk drink) and Madurai's night-time idli and parotta stalls."},
"Q13115097":{prasad:"Modaks and laddus from the temple counter."},
"Q7503807":{eat:"Mathura peda, the city's famous milk sweet."},
"Q4955510":{eat:"Malpua (sweet fried pancakes) near the ghats; Pushkar is strictly vegetarian and alcohol-free."},
"Q12447476":{prasad:"By custom, prasad here is not taken home or eaten on the way; ask the priests."},
"Q866014":{eat:"Simple dal, rice and tea at stalls along the trek.",stay:"GMVN huts and tents at Kedarnath, booked ahead; private camps on the route."},
"Q799695":{stay:"GMVN and private lodges in Badrinath; book ahead in May–June."},
"Q1143887":{stay:"Somnath Trust guest houses near the temple."},
"Q752091":{eat:"Chhena poda and Odisha thalis near the temple."},
"Q535970":{eat:"Mishti doi, rosogolla and kachori in the lanes around the temple."},
"Q7275290":{eat:"Simple Maharashtrian thalis; the wari pilgrims are fed free along the route."},
"Q14565670":{stay:"Temple and private lodges near the east gate."}
};
window.FOOD_DEFAULT = {
tamil:"Many big Tamil temples run free annadanam lunches; look for the hall near the kitchen. Sweet pongal and puliyodarai are classic prasad.",
kerala:"Payasam and appam are common offerings; many temples serve free lunch (annadanam).",
south:"Many temples run free annadanam meals at midday.",
north:"Prasad is usually sweets (laddu, peda or batasha) bought from shops at the gate.",
bengal:"Bhog (khichuri, vegetables and sweet) is often served at midday on festival days.",
odisha:"Ask about the temple's bhoga; many Odisha temples cook and sell it.",
himalaya:"Carry dry fruit and water; food stalls close early.",
sikh:"Every gurdwara runs a free langar; sit on the floor in rows with everyone.",
jain:"Jain bhojanalayas near the temples serve simple meals without onion or garlic, before sunset.",
buddhist:"Monastery kitchens sometimes offer butter tea; ask before entering."
};
