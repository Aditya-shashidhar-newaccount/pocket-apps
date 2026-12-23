// Antara — deity paths, the ten Mahavidyas, daily rituals, planets and weekdays.
// Sanskrit texts are standard public-domain verses (Rig Veda, Puranic and stotra literature); explanations are written for Antara.
// Planet links for the Mahavidyas follow David Frawley, "Tantric Yoga and the Wisdom Goddesses" (vedanet.com); other lineages differ.

window.WEEKDAYS=[
 {d:'Sunday',g:'sun',who:'Surya, Rama',vidya:'bhuvaneshvari',paths:['surya']},
 {d:'Monday',g:'moon',who:'Shiva, Parvati',vidya:'sundari',paths:['shiva']},
 {d:'Tuesday',g:'mars',who:'Hanuman, Durga, Kartikeya',vidya:'bhairavi',paths:['hanuman','durga']},
 {d:'Wednesday',g:'mercury',who:'Ganesha, Vishnu, Krishna',vidya:'matangi',paths:['ganesha','vishnu','krishna']},
 {d:'Thursday',g:'jupiter',who:'Guru, Dakshinamurthy, Vishnu',vidya:'tara',paths:['guru','vishnu']},
 {d:'Friday',g:'venus',who:'Lakshmi, Devi',vidya:'kamala',paths:['lakshmi','durga']},
 {d:'Saturday',g:'saturn',who:'Hanuman, Shani, Shiva',vidya:'dhumavati',paths:['hanuman','shiva']}
];
window.GRAHAS={
 sun:{n:'Sun',hi:'Surya',day:0,dev:'ॐ सूर्याय नमः',lat:'Om Suryaya Namah',paths:['surya','gayatri'],vidya:'bhuvaneshvari',med:'trataka on a candle at dawn, Gayatri, Surya namaskar',rules:'self, vitality, father, confidence'},
 moon:{n:'Moon',hi:'Chandra',day:1,dev:'ॐ सोमाय नमः',lat:'Om Somaya Namah',paths:['shiva'],vidya:'sundari',med:'calming breath (left-nostril Chandra Bhedana), Yoga Nidra, Om Namah Shivaya',rules:'mind, emotions, mother, sleep'},
 mars:{n:'Mars',hi:'Mangala',day:2,dev:'ॐ अङ्गारकाय नमः',lat:'Om Angarakaya Namah',paths:['hanuman','durga'],vidya:'bhairavi',med:'cooling breath (Sheetali), Hanuman Chalisa, metta for anger',rules:'energy, courage, anger, siblings'},
 mercury:{n:'Mercury',hi:'Budha',day:3,dev:'ॐ बुधाय नमः',lat:'Om Budhaya Namah',paths:['ganesha','vishnu'],vidya:'matangi',med:'Bhramari, concentration practice, Vishnu or Ganesha mantra',rules:'speech, learning, nerves, trade'},
 jupiter:{n:'Jupiter',hi:'Guru',day:4,dev:'ॐ बृहस्पतये नमः',lat:'Om Brihaspataye Namah',paths:['guru','vishnu'],vidya:'tara',med:'Guru meditation, study of scripture, Gayatri',rules:'wisdom, teachers, children, faith'},
 venus:{n:'Venus',hi:'Shukra',day:5,dev:'ॐ शुक्राय नमः',lat:'Om Shukraya Namah',paths:['lakshmi'],vidya:'kamala',med:'heart and metta meditation, Lakshmi mantra, devotional music',rules:'love, beauty, comfort, art'},
 saturn:{n:'Saturn',hi:'Shani',day:6,dev:'ॐ शनैश्चराय नमः',lat:'Om Shanaishcharaya Namah',paths:['hanuman','shiva'],vidya:'dhumavati',med:'Vipassana (patient, disciplined sitting), Hanuman Chalisa on Saturdays, service',rules:'discipline, delays, work, endurance'},
 rahu:{n:'Rahu',hi:'Rahu',day:null,dev:'ॐ राहवे नमः',lat:'Om Rahave Namah',paths:['durga'],vidya:'bagalamukhi',med:'grounding breath and trataka, Durga mantra, less screen time',rules:'obsession, ambition, the foreign and new'},
 ketu:{n:'Ketu',hi:'Ketu',day:null,dev:'ॐ केतवे नमः',lat:'Om Ketave Namah',paths:['ganesha'],vidya:'chinnamasta',med:'silent meditation, self-inquiry, Ganesha mantra',rules:'detachment, the spiritual, sudden breaks'}
};
window.NAVAGRAHA={dev:'नमः सूर्याय सोमाय मङ्गलाय बुधाय च। गुरुशुक्रशनिभ्यश्च राहवे केतवे नमः॥',lat:'Namah Suryaya Somaya Mangalaya Budhaya cha, Guru Shukra Shanibhyashcha Rahave Ketave Namah',mean:'Salutations to the Sun, Moon, Mars and Mercury, to Jupiter, Venus and Saturn, and to Rahu and Ketu.'};

/* ---------- builders ---------- */
const DUR=s=>Math.max(1,Math.round(s/60));
const R=(lines,times,t)=>({t:t||'Recite',sound:['tanpura'],recite:{lines,times:times||1},share:0});
function deityPath(d){
 const name=d.name,M=d.mantra,S=d.shloka;
 const japa=(n,mode)=>({t:`Japa, ${n} mala${n>1?'s':''}${mode?' '+mode:''}`,sound:d.sound||['tanpura','om_drone'],japa:1,malas:n,chant:mode?null:{lat:M.lat,dev:M.dev,lead:9},say:[mode==='whispered'?'Now whisper the mantra, lips barely moving.':mode==='silent'?'Now repeat it only in the mind. Let the mala keep moving.':'Hold the mala in the right hand, over the middle finger. Move one bead toward you with the thumb for each repetition. Do not use the index finger and do not cross the large guru bead: turn back at it.'],share:n});
 const L=[
  {id:d.id+'1',title:`Meet ${name}`,min:15,sum:d.meet,parts:[
   {t:'Who '+(d.pron||'they')+' are',sound:['tanpura'],say:d.about,share:1},
   {t:'Setting up',sound:['tanpura'],say:d.setup||['Choose a clean, quiet place you can return to every day. Face east or north.','Light a lamp of ghee or oil, and incense if you like. A picture or small statue helps the eyes settle.','Sit on a mat or folded blanket, spine upright, hands resting on the knees.'],share:1},
   {t:'Dhyana',sound:['tanpura'],say:['Close your eyes. Picture '+name+' in front of you, a little above eye level.'],cues:d.dhyana,share:2},
   {t:'Name mantra',sound:['tanpura','om_drone'],chant:{lat:d.name1.lat,dev:d.name1.dev,lead:9},japa:1,say:['We begin with the simple name mantra. Repeat it after the voice, then continue on your own, one bead per repetition.'],share:2}]},
  {id:d.id+'2',title:'The dhyana shloka',min:15,sum:'Learn the verse that calls the form to mind, line by line, with its meaning.',mantra:{text:S.lat,dev:S.dev,meaning:S.mean},parts:[
   {t:'Meaning',sound:['tanpura'],say:['This verse is recited before japa to bring '+name+' clearly to mind.','Its meaning: '+S.mean.replace(/ \([^)]*\)$/,'')],share:1},
   R([{dev:S.dev,lat:S.lat}],3,'Recite with the voice'),
   {t:'Rest in the form',sound:['tanpura','om_drone'],say:['Let the picture the verse painted stay in front of you.'],cues:d.dhyana.slice(0,3),share:2}]},
  {id:d.id+'3',title:'The mantra: sound and meaning',min:20,sum:'How to pronounce the main mantra, what each part means, and your first full mala.',mantra:{text:M.lat,dev:M.dev,meaning:M.mean},parts:[
   {t:'Sound by sound',sound:['tanpura'],say:M.teach||['Listen to each part, then the whole mantra.'],share:1},
   R([{dev:M.dev,lat:M.lat}],3,'Repeat after the voice'),
   japa(1)]},
  {id:d.id+'4',title:'Aloud, whispered, silent',min:25,sum:'The three levels of japa: vaikhari (aloud), upamshu (whispered) and manasika (mental), each subtler and stronger.',mantra:{text:M.lat,dev:M.dev,meaning:M.mean},parts:[japa(1),japa(1,'whispered'),japa(1,'silent')]},
  {id:d.id+'5',title:'Contemplation',min:25,sum:d.contemplate,mantra:{text:M.lat,dev:M.dev,meaning:M.mean},parts:[
   R([{dev:S.dev,lat:S.lat}],1,'Dhyana shloka'),
   {t:'Contemplation',sound:d.sound||['tanpura','om_drone'],say:['Sit with what '+name+' stands for.'],cues:d.teach,share:2},
   japa(1,'silent')]},
  ...(d.stotra?[{id:d.id+'6',title:d.stotra.title,min:d.stotra.min||20,sum:d.stotra.sum,parts:[{t:'About this hymn',sound:['tanpura'],say:[d.stotra.sum],share:1},R(d.stotra.lines,1,d.stotra.title)]}]:[]),
  {id:d.id+'7',title:'Full sitting and your sankalpa',min:35,sum:'Shloka, three malas and meditation in one sitting. Then take a sankalpa to continue daily.',sankalpa:{path:d.id,mantra:M.lat,dev:M.dev,count:108,days:d.sk?.days||40,weekdays:d.sk?.weekdays||[],why:d.sk?.why||''},parts:[
   R([{dev:S.dev,lat:S.lat}],1,'Dhyana shloka'),japa(3),
   {t:'Silence',sound:['om_drone'],say:['Let the mantra fall away. Rest in the stillness it leaves.'],share:1},
   {t:'Sankalpa',sound:['tanpura'],say:['Hold water or a flower in the right palm. Say your name, today\'s date, and what you will practise: which mantra, how many times a day, for how many days, and why.','Then offer it at the feet of '+name+'.','In the Sankalpa page you can record it and track every day.'],share:0.5}]}];
 return {id:d.id,goal:'deity',cat:'Mantra',name:d.title||name,color:d.color,breath:'nadi',schedule:'daily',blurb:d.blurb,note:d.note,days:d.days,
  levels:[{name:'Seven-day introduction',lessons:L},{name:'Daily practice',daily:true,lessons:[{id:d.id+'d',daily:true,title:`Daily ${name} practice`,min:20,sum:'Repeat every day. Shloka, mantra japa and a few minutes of silence.',mantra:{text:M.lat,dev:M.dev,meaning:M.mean},parts:[R([{dev:S.dev,lat:S.lat}],1,'Dhyana shloka'),japa(1),{t:'Silence',sound:['om_drone'],say:['Rest in silence.'],share:0.5}]},...(d.extraDaily||[])]}]}}

function vidyaPath(v){const N=v.name1;
 const L=[
  {id:'mv_'+v.id+'1',title:'Who she is',min:15,sum:v.sum,parts:[{t:'Her story',sound:['tanpura'],say:v.story,share:1},{t:'Her place in the ten',sound:['tanpura'],say:[`${v.name} is linked with ${v.planet}. ${v.day}`,v.teachShort],share:1},{t:'Sit with her',sound:['om_drone'],say:['Close your eyes and simply hold her name in your heart.'],share:1}]},
  {id:'mv_'+v.id+'2',title:'Dhyana: her form',min:20,sum:'A guided visualisation of her traditional form, detail by detail.',parts:[{t:'Dhyana',sound:['tanpura','om_drone'],say:['Breathe slowly. In the space of the heart, or in front of you, let her form appear.'],cues:v.form,share:1}]},
  {id:'mv_'+v.id+'3',title:'Name japa',min:20,sum:'The open name mantra, which needs no initiation: one mala with the voice, then on your own.',mantra:{text:N.lat,dev:N.dev,meaning:N.mean},parts:[{t:'Japa',sound:['tanpura','om_drone'],chant:{lat:N.lat,dev:N.dev,lead:9},japa:1,malas:1,say:['Hold her form in the mind as you repeat the name.'],share:1}]},
  {id:'mv_'+v.id+'4',title:'Her teaching in meditation',min:25,sum:v.medSum,parts:[{t:v.medTitle,sound:v.sound||['om_drone'],say:v.medSay,cues:v.medCues,share:1}]},
  {id:'mv_'+v.id+'5',title:'Full sitting',min:35,sum:'Dhyana, three malas of the name mantra, and her meditation together.',mantra:{text:N.lat,dev:N.dev,meaning:N.mean},sankalpa:{path:'mv_'+v.id,mantra:N.lat,dev:N.dev,count:108,days:21,weekdays:v.wd,why:''},parts:[{t:'Dhyana',sound:['tanpura'],cues:v.form.slice(0,4),share:1},{t:'Japa, 3 malas',sound:['tanpura','om_drone'],chant:{lat:N.lat,dev:N.dev,lead:5},japa:1,malas:3,share:2},{t:v.medTitle,sound:v.sound||['om_drone'],say:v.medSay.slice(0,1),cues:v.medCues.slice(0,3),share:1}]}];
 return {id:'mv_'+v.id,goal:'tantra',cat:'Tantra',name:v.name,color:v.color,breath:'nadi',schedule:'daily',blurb:v.blurb,
  note:'Name japa, dhyana and meditation are open to everyone. Her bija and full mantras, yantra puja and advanced sadhana are traditionally given only with diksha (initiation) from a qualified guru of the lineage. Antara does not teach them.',
  levels:[{name:'Introduction (open to all)',lessons:L},{name:'Advanced sadhana (with initiation only)',guru:true,lessons:[{id:'mv_'+v.id+'g',guru:true,daily:true,title:'Your guru-given mantra',min:30,sum:'Only if you have received her mantra through diksha. Enter it yourself; Antara keeps it on this device and never shows a bija mantra on its own.',parts:[{t:'Japa',sound:['tanpura','om_drone'],japa:1,malas:1,guruMantra:'mv_'+v.id,say:['Remember your guru. Repeat the mantra exactly as you received it.'],share:1}]}]}]}}

/* ---------- deities ---------- */
const DEITIES=[
{id:'shiva',name:'Shiva',pron:'he',color:'#7fb2ff',days:[1],sound:['om_drone','tanpura'],
 blurb:'Om Namah Shivaya, the Mahamrityunjaya mantra and Shiva dhyana. Monday is his day; Mahashivaratri and Shravan month are the great times.',
 meet:'Who Shiva is, his form, and the five-syllable name.',
 about:['Shiva is pure awareness, the still ground in which everything appears and dissolves. As Mahadeva he is the yogi on Mount Kailash, the first teacher of yoga.','His five-syllable mantra, Na Ma Shi Va Ya, comes from the Shri Rudram hymn of the Yajur Veda, and is open to everyone.','Mondays, the evening twilight on the thirteenth day of each lunar fortnight, and the monsoon month of Shravan are especially his.'],
 dhyana:['He sits in lotus posture on a tiger skin, on snowy Kailash.','His body is white with ash, like camphor. His matted hair holds the crescent moon and the river Ganga.','A serpent coils at his throat, which is blue from holding the poison of the world.','His third eye is closed in deep meditation. His face is utterly peaceful.','Beside him is Parvati. Feel their stillness enter you.'],
 name1:{dev:'ॐ शिवाय नमः',lat:'Om Shivaya Namah'},
 shloka:{dev:'कर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम्। सदावसन्तं हृदयारविन्दे भवं भवानीसहितं नमामि॥',lat:'Karpura gauram karunavataram, samsara saram bhujagendra haram, sada vasantam hridayaravinde, bhavam bhavani sahitam namami',mean:'I bow to Shiva, white as camphor, compassion in form, the essence of the world, wearing the king of serpents, who always lives in the lotus of the heart, together with Bhavani.'},
 mantra:{dev:'ॐ नमः शिवाय',lat:'Om Namah Shivaya',mean:'I bow to Shiva, the auspicious one, my own inner Self.',teach:['Om. Then Na, Mah, Shi, Vaa, Ya.','Na is earth, Ma water, Shi fire, Va air, Ya space. The mantra dissolves the five elements back into awareness.','Keep Shi bright and Va long: Om Namah Shivaaya.']},
 contemplate:'Reflect on Shiva as the witness in you that never changes.',
 teach:['Notice the one who is aware of your thoughts. That witness is not disturbed by them.','Like the sky behind passing clouds, it is always still.','Rest as that stillness. This is Shiva.'],
 stotra:{title:'Mahamrityunjaya mantra',sum:'This is the great death-conquering mantra from the Rig Veda, chanted for healing and protection. Many teachers give it openly; others ask for a teacher\'s blessing first.',lines:[{dev:'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय माऽमृतात्॥',lat:'Om tryambakam yajamahe sugandhim pushti vardhanam, urvarukamiva bandhanan mrityor mukshiya maamritat',mean:'We worship the three-eyed one, fragrant, who nourishes all. Like a ripe cucumber freed from its vine, may we be freed from death, not from immortality.'}]},
 sk:{days:48,weekdays:[1],why:'Mondays, or 48 days of daily japa'}},
{id:'hanuman',name:'Hanuman',pron:'he',color:'#ff8a3d',days:[2,6],
 blurb:'Hanuman dhyana, his shloka and the full Hanuman Chalisa, verse by verse. Tuesday and Saturday are his days.',
 meet:'Who Hanuman is, his strength and devotion, and his name mantra.',
 about:['Hanuman is strength joined with devotion: the perfect servant of Ram, son of the Wind, Anjani and Kesari.','He is worshipped for courage, protection from fear, health, and the strength to serve.','Tuesdays and Saturdays are his days. Many people read the Hanuman Chalisa daily.'],
 dhyana:['He kneels with folded hands, gazing at Ram, Lakshman and Sita in his heart.','His body is golden red, powerful, his face calm.','In one hand a mace, the other in blessing.','Feel his steady strength fill your chest and arms.'],
 name1:{dev:'ॐ श्री हनुमते नमः',lat:'Om Shri Hanumate Namah'},
 shloka:{dev:'मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम्। वातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये॥',lat:'Manojavam maruta tulya vegam, jitendriyam buddhimatam varishtham, vatatmajam vanara yutha mukhyam, shri rama dutam sharanam prapadye',mean:'I take refuge in Ram\'s messenger, swift as the mind, fast as the wind, master of the senses, wisest of the wise, son of the Wind, chief of the monkey army.'},
 mantra:{dev:'ॐ श्री हनुमते नमः',lat:'Om Shri Hanumate Namah',mean:'Salutations to the glorious Hanuman.',teach:['Om. Shree. Ha-nu-ma-te. Na-mah.']},
 contemplate:'Reflect on strength that serves something larger than yourself.',
 teach:['Where in your life do you need courage right now?','Picture Hanuman\'s leap across the ocean. Fear is only the moment before the leap.','Offer your effort to something greater than you, as he offered his to Ram.'],
 sk:{days:40,weekdays:[2,6],why:'40 days of Hanuman Chalisa, or every Tuesday and Saturday'},
 extraDaily:[]},
{id:'ganesha',name:'Ganesha',pron:'he',color:'#ff5d6c',days:[3],
 blurb:'The remover of obstacles, honoured first in every puja. Vakratunda shloka, name mantra and Ganesha Gayatri. Wednesday and Chaturthi are his days.',
 meet:'Who Ganesha is and why every practice begins with him.',
 about:['Ganesha is honoured first before any undertaking: he removes obstacles and also places them where we need to slow down.','His elephant head stands for wisdom and wide listening, his large belly for holding all experience, his mouse for the restless mind brought under control.','Wednesdays, and the fourth day after each new moon and full moon, are his.'],
 dhyana:['He sits on a lotus, a large and gentle elephant-headed figure, red or golden.','One tusk is broken: he used it to write the Mahabharata.','In his hands a noose, a goad, a sweet modak, and a hand raised in blessing.','A little mouse sits at his feet, watching the modak.'],
 name1:{dev:'ॐ श्री गणेशाय नमः',lat:'Om Shri Ganeshaya Namah'},
 shloka:{dev:'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',lat:'Vakratunda mahakaya surya koti samaprabha, nirvighnam kuru me deva sarva karyeshu sarvada',mean:'O curved-trunked, mighty one, shining like a million suns: make all my work free of obstacles, always.'},
 mantra:{dev:'ॐ एकदन्ताय विद्महे वक्रतुण्डाय धीमहि। तन्नो दन्ती प्रचोदयात्॥',lat:'Om ekadantaya vidmahe vakratundaya dhimahi, tanno danti prachodayat',mean:'Ganesha Gayatri: we know the one-tusked, we meditate on the curved trunk; may that tusked one inspire us.',teach:['This is the Ganesha Gayatri, in the same metre as the Gayatri mantra.','Ekadantaya vidmahe: we know the one-tusked. Vakratundaya dhimahi: we meditate on the curved trunk. Tanno danti prachodayat: may he inspire us.']},
 contemplate:'Reflect on the obstacles in your path and what they are teaching you.',
 teach:['Name one obstacle you face. Offer it to Ganesha.','Ask: is this something to remove, or something to learn from?','Feel the patience of the elephant: slow, steady, unstoppable.'],
 sk:{days:21,weekdays:[3],why:'21 days, or each Wednesday and Sankashti Chaturthi'}},
{id:'saraswati',name:'Saraswati',pron:'she',color:'#e8f0ff',days:[3,4],
 blurb:'The goddess of learning, speech and music. Ya Kundendu verse, name mantra and Saraswati Gayatri. Vasant Panchami is her festival.',
 meet:'Who Saraswati is, and how students and artists worship her.',
 about:['Saraswati is the flowing river of knowledge, speech, music and art, and the consort of Brahma the creator.','Students worship her before study and exams; musicians before practice. Vasant Panchami, in late winter, is her day.','White is her colour: purity and clarity of mind.'],
 dhyana:['She sits on a white lotus by a river, dressed in white.','She plays the veena with two hands. In the others, a book and a crystal mala.','A swan rests beside her, able to separate milk from water, truth from illusion.','Her face is calm and bright, like the full moon.'],
 name1:{dev:'ॐ सरस्वत्यै नमः',lat:'Om Saraswatyai Namah'},
 shloka:{dev:'या कुन्देन्दुतुषारहारधवला या शुभ्रवस्त्रावृता। या वीणावरदण्डमण्डितकरा या श्वेतपद्मासना॥',lat:'Ya kundendu tushara hara dhavala, ya shubhra vastravrita, ya vina vara danda mandita kara, ya shveta padmasana',mean:'She who is white as jasmine, the moon and a garland of snow, who wears white, whose hands are graced by the veena, who sits on a white lotus.'},
 mantra:{dev:'ॐ वाग्देव्यै च विद्महे ब्रह्मपत्न्यै च धीमहि। तन्नो वाणी प्रचोदयात्॥',lat:'Om vagdevyai cha vidmahe brahmapatnyai cha dhimahi, tanno vani prachodayat',mean:'Saraswati Gayatri: we know the goddess of speech, we meditate on Brahma\'s consort; may Vani, the word, inspire us.'},
 contemplate:'Reflect on learning as a form of worship.',
 teach:['Bring to mind something you are learning now.','Offer your effort and your confusion to her.','Feel clarity arrive like still, clear water.'],
 sk:{days:21,weekdays:[],why:'21 days before an exam or a performance'}},
{id:'vishnu',name:'Vishnu',pron:'he',color:'#4d8bff',days:[3,4],
 blurb:'The preserver. Shantakaram dhyana, Om Namo Narayanaya and the twelve-syllable Vasudeva mantra. Ekadashi and Thursday are his days.',
 meet:'Who Vishnu is, his avatars, and the eight-syllable mantra.',
 about:['Vishnu protects and sustains the world. Whenever goodness declines, he comes down in a human form, such as Rama or Krishna.','He rests on the serpent Ananta on the ocean of milk, with Lakshmi at his feet.','Ekadashi, the eleventh lunar day, and Thursdays are his.'],
 dhyana:['He reclines on the coiled serpent Shesha, on an ocean of milk.','His skin is the blue of rain clouds. He wears yellow silk.','In his hands: conch, discus, mace and lotus.','A lotus rises from his navel, holding Brahma. Lakshmi sits at his feet.'],
 name1:{dev:'ॐ नमो नारायणाय',lat:'Om Namo Narayanaya'},
 shloka:{dev:'शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं विश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम्। लक्ष्मीकान्तं कमलनयनं योगिभिर्ध्यानगम्यं वन्दे विष्णुं भवभयहरं सर्वलोकैकनाथम्॥',lat:'Shantakaram bhujagashayanam padmanabham suresham, vishvadharam gagana sadrisham meghavarnam shubhangam, lakshmikantam kamalanayanam yogibhir dhyana gamyam, vande vishnum bhavabhaya haram sarva lokaika natham',mean:'I bow to Vishnu, peaceful in form, lying on the serpent, lotus-navelled, lord of the gods, support of the universe, vast as the sky, cloud-coloured, beloved of Lakshmi, lotus-eyed, reached by yogis in meditation, who removes the fear of worldly life, the one lord of all worlds.'},
 mantra:{dev:'ॐ नमो भगवते वासुदेवाय',lat:'Om Namo Bhagavate Vasudevaya',mean:'I bow to the Lord Vasudeva, who dwells in all beings. The twelve-syllable mantra of the Bhagavata Purana.'},
 contemplate:'Reflect on what sustains you, and how you sustain others.',
 teach:['Feel what holds your life together: breath, people, purpose.','Vishnu is that sustaining power. Thank it.','Where can you protect and nourish something good this week?'],
 sk:{days:21,weekdays:[4],why:'From one Ekadashi to the next, or each Thursday'}},
{id:'krishna',name:'Krishna',pron:'he',color:'#3a6bd6',days:[3],
 blurb:'Krishna as the flute player and teacher of the Gita. The Hare Krishna maha-mantra and Gita contemplation.',
 meet:'Who Krishna is, and the joy of the maha-mantra.',
 about:['Krishna is Vishnu\'s most loved avatar: the playful child of Vrindavan, the flute player, and the teacher of the Bhagavad Gita on the battlefield.','His path is bhakti, devotion with joy.','Janmashtami is his birthday.'],
 dhyana:['He stands with one leg crossed, playing the flute under a kadamba tree.','His skin is dark blue, a peacock feather in his hair, yellow silk around him.','Cows gather to listen. His smile is mischievous and tender.'],
 name1:{dev:'ॐ श्री कृष्णाय नमः',lat:'Om Shri Krishnaya Namah'},
 shloka:{dev:'वसुदेवसुतं देवं कंसचाणूरमर्दनम्। देवकीपरमानन्दं कृष्णं वन्दे जगद्गुरुम्॥',lat:'Vasudeva sutam devam, kamsa chanura mardanam, devaki paramanandam, krishnam vande jagadgurum',mean:'I bow to Krishna, son of Vasudeva, destroyer of Kamsa and Chanura, supreme joy of Devaki, teacher of the world.'},
 mantra:{dev:'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे। हरे राम हरे राम राम राम हरे हरे॥',lat:'Hare Krishna Hare Krishna Krishna Krishna Hare Hare, Hare Rama Hare Rama Rama Rama Hare Hare',mean:'The maha-mantra from the Kali-Santarana Upanishad, calling on the divine energy (Hare), the all-attractive (Krishna) and the source of joy (Rama).'},
 contemplate:'Reflect on the Gita: act fully, without clinging to the result.',
 teach:['Do your duty with full heart, and let go of the outcome.','Krishna says: whatever you do, offer it to me.','Feel the lightness of acting without anxiety.'],
 sk:{days:40,weekdays:[],why:'16 malas a day is the traditional ISKCON vow; start smaller'}},
{id:'rama',name:'Rama',pron:'he',color:'#2e9d6b',days:[0,2],
 blurb:'Rama, the ideal of dharma. Shri Ram Jai Ram, the Rama dhyana, and the thirteen-syllable taraka mantra.',
 meet:'Who Rama is, and the power of his name.',
 about:['Rama, the seventh avatar of Vishnu, is the hero of the Ramayana: truthful, kind and steady in dharma through every hardship.','Saints like Tulsidas, Kabir and Ramdas taught that his name alone is enough.','Ram Navami is his birthday.'],
 dhyana:['He stands, green-dark like a rain cloud, holding his bow.','Sita stands at his left, Lakshman at his right, Hanuman kneels at his feet.','His eyes are calm and compassionate.'],
 name1:{dev:'श्री राम',lat:'Shri Ram'},
 shloka:{dev:'रामाय रामभद्राय रामचन्द्राय वेधसे। रघुनाथाय नाथाय सीतायाः पतये नमः॥',lat:'Ramaya ramabhadraya ramachandraya vedhase, raghunathaya nathaya sitayah pataye namah',mean:'Salutations to Rama, the auspicious Rama, the moon-like Rama, the creator, lord of the Raghus, the lord, husband of Sita.'},
 mantra:{dev:'श्री राम जय राम जय जय राम',lat:'Shri Ram Jai Ram Jai Jai Ram',mean:'Victory to Rama. Thirteen syllables, made famous by Samarth Ramdas.'},
 contemplate:'Reflect on doing the right thing when it is hard.',
 teach:['Rama gave up a kingdom to keep his father\'s word.','Where is dharma, the right action, asking something of you?','Let his steadiness become yours.'],
 sk:{days:40,weekdays:[],why:'A daily count of the taraka mantra'}},
{id:'durga',name:'Durga',pron:'she',color:'#e0453a',days:[2,5],
 blurb:'Durga, the protective Mother. Sarvamangala and Ya Devi verses, name mantra, and Navaratri practice.',
 meet:'Who Durga is, and the Devi Mahatmyam.',
 about:['Durga is the combined power of all the gods. She defeated the buffalo demon Mahishasura. Her story is told in the Devi Mahatmyam.','She protects, removes fear and destroys the inner demons of ego, anger and ignorance.','Navaratri, the nine nights, is her great festival. Tuesdays and Fridays are common days.'],
 dhyana:['She rides a lion, radiant, with eight or ten arms.','Each hand holds a weapon given by a god: trident, discus, conch, bow, sword, thunderbolt, lotus.','Her face is calm even in battle. Her eyes look at you with a mother\'s love.'],
 name1:{dev:'ॐ दुर्गायै नमः',lat:'Om Durgayai Namah'},
 shloka:{dev:'सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥',lat:'Sarva mangala mangalye shive sarvartha sadhike, sharanye tryambake gauri narayani namostu te',mean:'O auspiciousness of all that is auspicious, kind one who fulfils every aim, refuge, three-eyed Gauri, Narayani: salutations to you.'},
 mantra:{dev:'या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता। नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥',lat:'Ya devi sarva bhuteshu shakti rupena samsthita, namastasyai namastasyai namastasyai namo namah',mean:'To the goddess who lives in all beings as power: salutations, salutations, salutations again and again. From the Devi Mahatmyam, chapter 5.'},
 contemplate:'Reflect on the power within you that protects what you love.',
 teach:['The same Devi lives in all beings as power, as intelligence, as compassion, as peace.','Feel her as strength in your own spine.','What inner demon would you ask her to defeat?'],
 sk:{days:9,weekdays:[2,5],why:'The nine nights of Navaratri'}},
{id:'lakshmi',name:'Lakshmi',pron:'she',color:'#ffc93c',days:[5],
 blurb:'Lakshmi, goddess of abundance and grace. Mahalakshmi Ashtakam verse, name mantra and Lakshmi Gayatri. Friday is her day.',
 meet:'Who Lakshmi is: abundance of every kind, not only money.',
 about:['Lakshmi is prosperity in every form: wealth, health, beauty, harmony and spiritual richness. She rose from the churning of the ocean of milk.','She stays where there is cleanliness, gratitude and honest effort.','Fridays and Diwali are hers.'],
 dhyana:['She sits on a pink lotus in a lotus pond, golden-skinned, in red silk.','Two of her hands hold lotuses; gold coins pour from another; one is raised in blessing.','Two white elephants pour water over her from golden pots.'],
 name1:{dev:'ॐ श्री महालक्ष्म्यै नमः',lat:'Om Shri Mahalakshmyai Namah'},
 shloka:{dev:'नमस्तेऽस्तु महामाये श्रीपीठे सुरपूजिते। शङ्खचक्रगदाहस्ते महालक्ष्मि नमोऽस्तु ते॥',lat:'Namaste stu mahamaye shripithe surapujite, shankha chakra gada haste mahalakshmi namostu te',mean:'Salutations to you, great Maya, seated on the throne of prosperity, worshipped by the gods, holding conch, discus and mace: Mahalakshmi, salutations to you. (Mahalakshmi Ashtakam, verse 1)'},
 mantra:{dev:'ॐ महालक्ष्म्यै च विद्महे विष्णुपत्न्यै च धीमहि। तन्नो लक्ष्मीः प्रचोदयात्॥',lat:'Om mahalakshmyai cha vidmahe vishnupatnyai cha dhimahi, tanno lakshmih prachodayat',mean:'Lakshmi Gayatri: we know Mahalakshmi, we meditate on Vishnu\'s consort; may Lakshmi inspire us.'},
 contemplate:'Reflect on gratitude as the root of abundance.',
 teach:['Name five things you already have in abundance.','Feel gratitude as warmth in the chest.','Where can you let abundance flow out from you to others?'],
 sk:{days:21,weekdays:[5],why:'Fridays, or 21 days before Diwali'}},
{id:'surya',name:'Surya',pron:'he',color:'#ff9a1f',days:[0],
 blurb:'The Sun, visible god of light and health. The twelve names of Surya with Surya Namaskar, and the Aditya shloka at dawn. Sunday is his day.',
 meet:'Who Surya is, and practice at sunrise.',
 about:['Surya is the visible divine: source of light, life and health. The Gayatri mantra itself is addressed to Savitri, the Sun\'s inspiring power.','Practise at sunrise, facing east. Never stare at the sun: look at the light around it or close your eyes and feel its warmth.','Sunday is his day. Ratha Saptami and Makar Sankranti are his festivals.'],
 dhyana:['He rides a golden chariot drawn by seven horses, the seven colours of light.','He holds two lotuses. His body shines like molten gold.','Feel his warmth on your face and his light filling your body.'],
 name1:{dev:'ॐ सूर्याय नमः',lat:'Om Suryaya Namah'},
 shloka:{dev:'जपाकुसुमसङ्काशं काश्यपेयं महाद्युतिम्। तमोऽरिं सर्वपापघ्नं प्रणतोऽस्मि दिवाकरम्॥',lat:'Japa kusuma sankasham kashyapeyam mahadyutim, tamorim sarva papaghnam pranatosmi divakaram',mean:'I bow to the maker of the day, red as the hibiscus flower, son of Kashyapa, of great brilliance, enemy of darkness, destroyer of all wrongs. (Navagraha Stotra, verse 1)'},
 mantra:{dev:'ॐ मित्राय नमः',lat:'Om Mitraya Namah',mean:'The first of the twelve Surya names, said with each round of Surya Namaskar: Mitra, Ravi, Surya, Bhanu, Khaga, Pusha, Hiranyagarbha, Marichi, Aditya, Savitri, Arka, Bhaskara.'},
 contemplate:'Reflect on the light that lets you see.',
 teach:['The same light that lights the world lights your mind.','Feel it at the brow, warm and golden.','Let it burn away what is dull or heavy.'],
 stotra:{title:'Twelve names of Surya',sum:'Say one name for each round of sun salutations, or chant them at sunrise.',lines:['मित्राय','रवये','सूर्याय','भानवे','खगाय','पूष्णे','हिरण्यगर्भाय','मरीचये','आदित्याय','सवित्रे','अर्काय','भास्कराय'].map((n,i)=>({dev:'ॐ '+n+' नमः',lat:'Om '+['Mitraya','Ravaye','Suryaya','Bhanave','Khagaya','Pushne','Hiranyagarbhaya','Marichaye','Adityaya','Savitre','Arkaya','Bhaskaraya'][i]+' Namah'}))},
 sk:{days:21,weekdays:[0],why:'Sunrise practice for 21 days, or Sundays'}},
{id:'guru',name:'Guru and Dakshinamurthy',pron:'he',color:'#f6d365',days:[4],
 blurb:'Honouring the teacher: the Guru shloka, Dakshinamurthy (Shiva as the silent teacher), and Brihaspati. Thursday and Guru Purnima.',
 meet:'The guru principle, and Shiva as the silent teacher.',
 about:['Guru means one who removes darkness. The guru principle is honoured as Brahma, Vishnu and Shiva together.','Dakshinamurthy is Shiva facing south, teaching the sages through silence under a banyan tree.','Thursday, the day of Jupiter (Guru), and Guru Purnima are for honouring teachers.'],
 dhyana:['Under a great banyan tree sits a young teacher, facing south.','His right hand rests with the thumb and first finger joined in a circle: the self joined with the infinite.','Old sages sit before him. He says nothing, and their doubts dissolve.'],
 name1:{dev:'ॐ गुरवे नमः',lat:'Om Gurave Namah'},
 shloka:{dev:'गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः। गुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः॥',lat:'Gurur brahma gurur vishnuh gurur devo maheshvarah, guruh sakshat para brahma tasmai shri gurave namah',mean:'The guru is Brahma, the guru is Vishnu, the guru is Shiva. The guru is truly the supreme reality; salutations to that guru.'},
 mantra:{dev:'ॐ बृहस्पतये नमः',lat:'Om Brihaspataye Namah',mean:'Salutations to Brihaspati, teacher of the gods and the planet Jupiter.'},
 contemplate:'Reflect on your teachers: people, books and hard experiences.',
 teach:['Bring to mind each teacher who shaped you.','Thank them silently, one by one.','Join your thumb and first finger in a circle, and rest in silence, the way he teaches.'],
 sk:{days:16,weekdays:[4],why:'16 Thursdays is a traditional Guruvar vrat'}}
];

/* ---------- the ten Mahavidyas ---------- */
const VIDYAS=[
{id:'kali',name:'Kali',color:'#5b3a8c',planet:'time itself, beyond all the planets. Some traditions link her with Saturn',day:'Tuesdays, Saturdays and the new moon night are traditional.',wd:[2,6],
 blurb:'The first Mahavidya: time, transformation and the death of the ego.',sum:'Kali as time, and fearless love.',
 story:['Kali appeared from Durga\'s brow to destroy the demon Raktabija, every drop of whose blood became a new demon. She drank his blood before it touched the ground.','She is time, which swallows everything. To her devotees, like Ramakrishna, she is the most tender mother.'],
 teachShort:'She teaches that everything we cling to passes, and that what remains is free.',
 form:['She is dark as the night sky, the colour that contains all colours.','Her hair is wild and loose. She wears a garland of heads, the letters of the alphabet, and a skirt of arms, our actions.','In her left hands a sword and a severed head, the ego cut off. Her right hands grant fearlessness and blessings.','She stands on Shiva, the pure awareness she rests on. Her tongue is out, red, in a moment of surprise.'],
 name1:{dev:'ॐ श्री कालिकायै नमः',lat:'Om Shri Kalikayai Namah',mean:'Salutations to Kali.'},
 medTitle:'Dissolving into the dark',medSum:'Watch every thought rise and dissolve back into infinite dark space.',medSay:['Close your eyes. See the darkness behind your eyelids as boundless space.','Every thought, image or feeling that appears, watch it dissolve back into that darkness.'],medCues:['A thought arises. It is already passing. Let Kali take it.','Even the one who watches is a thought. Let it go too.','Rest in the dark that remains. It is full, not empty.']},
{id:'tara',name:'Tara',color:'#2f5fb3',planet:'Jupiter',day:'Thursday, the day of Jupiter, is the natural day for her practice.',wd:[4],
 blurb:'The one who carries across: guidance, the guru\'s voice and the sound of Om.',sum:'Tara as the boat across suffering.',
 story:['Tara means star, and also the one who carries you across. She takes the devotee across the ocean of suffering.','When Shiva drank the world\'s poison, Tara nursed him at her breast and saved him. She is the guru\'s voice, the word that guides.'],
 teachShort:'She teaches through sound and the word: listen, and be carried.',
 form:['She is deep blue, standing on a corpse in a cremation ground lit by a great fire.','She is short and full-bellied, wearing a tiger skin. Her hair is tied up in a single matted knot.','In her four hands: a sword, scissors to cut attachments, a blue lotus, and a skull cup.','Her presence feels like a guiding star on a dark sea.'],
 name1:{dev:'ॐ तारायै नमः',lat:'Om Tarayai Namah',mean:'Salutations to Tara.'},
 medTitle:'Listening to Om',medSum:'Chant Om, then listen to its echo fading into silence, the sound that carries you across.',sound:['om_strong','tanpura'],medSay:['Chant Om aloud three times with the sound, long and full.','Then listen. Follow the vibration as it fades, until there is only silence.'],medCues:['Where does the sound go when it fades?','Let it carry you, like a boat on a dark river.','In the silence, ask for guidance, and listen.']},
{id:'sundari',name:'Tripura Sundari',color:'#e85d8f',planet:'the Moon',day:'Monday suits her as the Moon; Fridays and full moons are also common.',wd:[1,5],
 blurb:'Shodashi, Lalita: the beauty of the three worlds and the bliss of awareness. Sri Yantra meditation.',sum:'Lalita Tripura Sundari, the beauty of awareness.',
 story:['She is the most beautiful of the three worlds, also called Shodashi, the sixteen-year-old, and Lalita, the playful one.','The Shri Vidya tradition worships her through the Sri Yantra. Her thousand names, the Lalita Sahasranama, are recited widely.'],
 teachShort:'She teaches that awareness delighting in itself is the source of all beauty.',
 form:['She shines like the rising sun, red and golden, sixteen years old.','She sits on a throne whose legs are Brahma, Vishnu, Rudra and Ishvara, on the body of Sadashiva.','In her hands: a sugarcane bow, which is the mind; five flower arrows, the senses; a noose, which is attachment; and a goad to cut it.','Her smile is soft, and everything that sees her feels joy.'],
 name1:{dev:'ॐ श्री ललिताम्बिकायै नमः',lat:'Om Shri Lalitambikayai Namah',mean:'Salutations to Mother Lalita.'},
 medTitle:'Sri Yantra gazing',medSum:'Rest the eyes on the Sri Yantra, from the outer square inward to the central point, the bindu.',fig:'sriyantra',medSay:['Gaze softly at the yantra on screen.','Start at the outer gates and let the eyes travel inward, ring by ring, to the central dot.'],medCues:['Rest at the bindu, the point at the centre. All the triangles come from it.','Close the eyes and see it inside.','Feel the joy in simply being aware. That is her.']},
{id:'bhuvaneshvari',name:'Bhuvaneshvari',color:'#ff8f3d',planet:'the Sun',day:'Sunday, the Sun\'s day.',wd:[0],
 blurb:'Queen of the universe: space that holds every world. A meditation on infinite space.',sum:'Bhuvaneshvari, the space that holds the worlds.',
 story:['Her name means ruler of the worlds. She is space itself, the vastness in which all creation happens.','She is gentle and nourishing, the cosmic mother who makes room for everything.'],
 teachShort:'She teaches that the mind is space: everything can arise in it without filling it.',
 form:['She glows like the rising sun, seated on a lotus, smiling.','She has three eyes and a crescent moon on her crown.','Two hands hold a noose and a goad; two grant fearlessness and blessings.','Around her, space opens out without end.'],
 name1:{dev:'ॐ भुवनेश्वर्यै नमः',lat:'Om Bhuvaneshvaryai Namah',mean:'Salutations to Bhuvaneshvari.'},
 medTitle:'Infinite space',medSum:'Expand awareness from the body to the room, the sky, the universe.',medSay:['Feel the space inside your body, then the space of the room around you.','Let awareness expand beyond the walls, over the city, the earth, into open sky.'],medCues:['Space holds everything and is touched by nothing.','Sounds, thoughts and feelings all happen in this space.','You are this space. Rest as it.']},
{id:'bhairavi',name:'Bhairavi',color:'#d1342f',planet:'Mars',day:'Tuesday, the day of Mars.',wd:[2],
 blurb:'Tripura Bhairavi: the fire of tapas, discipline and transformation.',sum:'Bhairavi as the inner fire.',
 story:['Bhairavi is the fierce form of the goddess, the fire of tapas: discipline and austerity that burn away impurity.','She is the warrior energy of Mars, turned inward toward self-mastery.'],
 teachShort:'She teaches that discipline is a fire that purifies.',
 form:['She shines red like a thousand rising suns, in red silk, with a garland of heads.','She holds a book and a rosary, and makes the gestures of fearlessness and blessing.','Her three eyes blaze. Flames rise around her.'],
 name1:{dev:'ॐ भैरव्यै नमः',lat:'Om Bhairavyai Namah',mean:'Salutations to Bhairavi.'},
 medTitle:'The fire at the navel',medSum:'Strong rhythmic breathing with a fire at the navel burning away what you no longer need.',medSay:['Bring awareness to the navel. Picture a steady flame there.','With each in-breath the flame brightens. With each out-breath, offer something into it.'],medCues:['Offer one habit you want to burn away.','Offer one fear.','Feel heat and clarity in the belly. That is the fire of discipline.']},
{id:'chinnamasta',name:'Chinnamasta',color:'#c22e5f',planet:'Ketu',day:'Ketu has no weekday; many practise on Tuesdays.',wd:[2],
 blurb:'The self-decapitated goddess: the moment the ego is cut and energy rises freely.',sum:'Chinnamasta and the cut of the ego.',
 story:['After bathing, her two attendants were hungry. She cut off her own head, and three streams of blood fed them and herself.','She shows the moment the separate self is given up, and energy flows freely up the spine.'],
 teachShort:'She teaches self-offering and the pause where the ego drops away.',
 form:['She stands on a couple in union on a lotus, red, naked, holding her own severed head.','Three streams of blood rise from her neck: one into her own mouth, two into the mouths of her attendants, Dakini and Varnini.','Her face is not in pain but in bliss.'],
 name1:{dev:'ॐ छिन्नमस्तायै नमः',lat:'Om Chinnamastayai Namah',mean:'Salutations to Chinnamasta.'},
 medTitle:'The gap',medSum:'Gentle breath holds at the top of the breath, resting in the gap where the self-image falls away. Skip the holds if you have heart or blood-pressure problems.',medSay:['Breathe in fully. Pause gently, without strain.','In the pause, notice: who is here before any thought?'],medCues:['Rest in the gap.','Feel energy rising along the spine.','Breathe out and offer everything.']},
{id:'dhumavati',name:'Dhumavati',color:'#6d6d7a',planet:'Saturn',day:'Saturday, the day of Saturn.',wd:[6],
 blurb:'The smoky widow: disappointment, emptiness and the wisdom of letting go.',sum:'Dhumavati, wisdom in loss.',
 story:['Dhumavati is the widow goddess, old and smoky, riding a chariot with a crow banner. She appears when Sati, hungry, swallowed Shiva.','She is the goddess of what is left when everything is gone: disappointment, old age, emptiness. She gives wisdom that only loss can teach.'],
 teachShort:'She teaches what remains when hopes and possessions are gone.',
 form:['She is tall, pale and smoky, in old dirty clothes, her hair grey and loose.','She sits in a chariot without horses, with a crow on its banner.','In her hand a winnowing basket, separating grain from husk.'],
 name1:{dev:'ॐ धूमावत्यै नमः',lat:'Om Dhumavatyai Namah',mean:'Salutations to Dhumavati.'},
 medTitle:'What remains',medSum:'Let go, one by one, of roles, possessions and hopes, and notice what remains.',medSay:['Imagine your possessions fading into smoke.','Then your roles: child, friend, worker. Let them go.'],medCues:['Let go of your plans for the future.','Let go of how you want to be seen.','What remains? Rest there.']},
{id:'bagalamukhi',name:'Bagalamukhi',color:'#e6b800',planet:'Rahu',day:'Rahu has no weekday; Thursday, in yellow, is customary for her.',wd:[4],
 blurb:'The goddess who stops: paralysing hostile speech, and stilling the mind.',sum:'Bagalamukhi, the power of stillness.',
 story:['When a great storm threatened to destroy the world, Vishnu prayed and Bagalamukhi rose from a lake of turmeric and stopped it.','She pulls the tongue of a demon. Her power is to stop: she silences hostile speech and the restless mind.'],
 teachShort:'She teaches the strength of complete stillness and silence.',
 form:['She is golden yellow, dressed in yellow, seated on a golden throne in a lake of nectar.','With her left hand she pulls the tongue of a demon. With her right she raises a club.','Her face is calm: she stops harm without anger.'],
 name1:{dev:'ॐ बगलामुख्यै नमः',lat:'Om Bagalamukhyai Namah',mean:'Salutations to Bagalamukhi.'},
 medTitle:'Total stillness',medSum:'No movement, no swallowing, tongue still: a sitting of complete stillness.',medSay:['Sit perfectly still. Let the tongue rest on the floor of the mouth, not moving.','Let the breath become soft and slow. Stop all inner talk.'],medCues:['If a thought begins, stop it gently, like a hand on a bell.','The body is a statue.','Rest in silence that cannot be disturbed.']},
{id:'matangi',name:'Matangi',color:'#18a777',planet:'Mercury',day:'Wednesday, the day of Mercury.',wd:[3],
 blurb:'The outcaste goddess of speech, music and inner knowledge: a tantric Saraswati.',sum:'Matangi and the inner word.',
 story:['Matangi is a tantric form of Saraswati, linked to speech, music and the arts. She is the outcaste goddess who accepts leftover food, turning what is called impure into something sacred.','She rules the word before it is spoken: thought becoming speech.'],
 teachShort:'She teaches the source of speech, and that nothing is too lowly for the sacred.',
 form:['She is emerald green, sitting on a jewelled throne, playing a veena.','A parrot sits by her. She wears red, with a crescent moon on her brow.','Her eyes are half closed with the bliss of music.'],
 name1:{dev:'ॐ मातङ्ग्यै नमः',lat:'Om Matangyai Namah',mean:'Salutations to Matangi.'},
 medTitle:'Sound to silence',medSum:'Hum, then whisper, then think a sound, tracing the word back to its source.',medSay:['Hum softly on the out-breath, feeling the vibration in the throat.','Now just whisper. Now only think the sound.'],medCues:['Where does a word come from before you think it?','Rest at the source of speech, in the throat and heart.','Let silence speak.']},
{id:'kamala',name:'Kamala',color:'#f2a51a',planet:'Venus',day:'Friday, the day of Venus.',wd:[5],
 blurb:'The lotus goddess: abundance, grace and the full flowering of the spirit.',sum:'Kamala, the tantric Lakshmi.',
 story:['Kamala is the tantric form of Lakshmi, the last of the ten: the full flowering of consciousness.','Lotus-born, she brings abundance, beauty and harmony to inner and outer life.'],
 teachShort:'She teaches gratitude and the flowering that follows purification.',
 form:['She is golden, seated on a lotus in a lotus pond.','Four white elephants pour nectar over her from golden jars.','She holds two lotuses and makes the gestures of blessing and fearlessness.'],
 name1:{dev:'ॐ कमलायै नमः',lat:'Om Kamalayai Namah',mean:'Salutations to Kamala.'},
 medTitle:'The heart lotus',medSum:'See a lotus at the heart opening petal by petal with gratitude.',medSay:['See a closed lotus bud at the centre of the chest.','With each breath and each thing you are grateful for, a petal opens.'],medCues:['Gratitude for your body.','Gratitude for the people who love you.','The lotus is fully open. Rest in its fragrance.']}
];

/* ---------- Gayatri & Sandhya ---------- */
const GAY={dev:'ॐ भूर्भुवः स्वः। तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि। धियो यो नः प्रचोदयात्॥',lat:'Om bhur bhuvah svah, tat savitur varenyam, bhargo devasya dhimahi, dhiyo yo nah prachodayat',mean:'We meditate on the adorable radiance of the divine Savitri, who pervades earth, sky and heaven: may it inspire our minds. (Rig Veda 3.62.10)'};
const ACHAMANA={t:'Achamana: sipping water',sound:['tanpura'],say:['Hold a little water in the right palm, cupped so it is the size of a bean.','Sip it three times, once after each name.'],recite:{lines:[{dev:'ॐ अच्युताय नमः',lat:'Om Achyutaya Namah'},{dev:'ॐ अनन्ताय नमः',lat:'Om Anantaya Namah'},{dev:'ॐ गोविन्दाय नमः',lat:'Om Govindaya Namah'}],times:1},share:0};
const SANKALPA_S=t=>({t:'Sankalpa',sound:['tanpura'],say:['Place your right hand over your left on your right thigh, and say silently why you are doing this practice today.'],recite:{lines:[{dev:`ममोपात्त समस्त दुरितक्षयद्वारा श्री परमेश्वर प्रीत्यर्थं ${t} सन्ध्याम् उपासिष्ये॥`,lat:`Mamopatta samasta durita kshaya dvara shri parameshvara prityartham ${t==='प्रातः'?'pratah':t==='मध्याह्न'?'madhyahna':'sayam'} sandhyam upasishye`,mean:'To remove all faults I have gathered, and to please the Supreme Lord, I perform this sandhya.'}],times:1},share:0});
const MARJANA={t:'Marjana: sprinkling',sound:['tanpura'],say:['With the ring finger, sprinkle a few drops of water on the head while the verse is recited.'],recite:{lines:[{dev:'ॐ आपो हि ष्ठा मयोभुवः। ता न ऊर्जे दधातन। महे रणाय चक्षसे॥',lat:'Om apo hi shtha mayobhuvah, ta na urje dadhatana, mahe ranaya chakshase',mean:'Waters, you bring happiness: give us strength, so we may see great joy. (Rig Veda 10.9.1)'}],times:1},share:0};
const ARGHYA=dir=>({t:'Arghya: offering water to the Sun',sound:['tanpura'],say:[`Stand facing ${dir}. Fill both cupped hands with water.`,'With each Gayatri, raise the hands and pour the water out between the fingers toward the sun, three times.'],recite:{lines:[GAY],times:3},share:0});
const GJAPA=n=>({t:`Gayatri japa, ${n}`,sound:['tanpura'],chant:{lat:GAY.lat,dev:GAY.dev,lead:3},japa:1,target:n,say:['Sit again. Count on the finger joints or a mala. Repeat silently or softly.'],share:2});
const DIK={t:'Dik vandana: the directions',sound:['tanpura'],say:['Turn slowly and bow to each direction.'],recite:{lines:[{dev:'प्राच्यै दिशे नमः',lat:'Prachyai dishe namah (east)'},{dev:'दक्षिणायै दिशे नमः',lat:'Dakshinayai dishe namah (south)'},{dev:'प्रतीच्यै दिशे नमः',lat:'Pratichyai dishe namah (west)'},{dev:'उदीच्यै दिशे नमः',lat:'Udichyai dishe namah (north)'},{dev:'ऊर्ध्वाय नमः',lat:'Urdhvaya namah (above)'},{dev:'अधराय नमः',lat:'Adharaya namah (below)'}],times:1},share:0};
const SAMARPANA={t:'Samarpana: offering it all',sound:['tanpura'],recite:{lines:[{dev:'कायेन वाचा मनसेन्द्रियैर्वा बुद्ध्यात्मना वा प्रकृतेः स्वभावात्। करोमि यद्यत् सकलं परस्मै नारायणायेति समर्पयामि॥',lat:'Kayena vacha manasendriyair va, buddhyatmana va prakriteh svabhavat, karomi yadyat sakalam parasmai, narayanayeti samarpayami',mean:'Whatever I do with body, speech, mind, senses, intellect or by my nature, I offer it all to the Supreme, Narayana.'}],times:1},share:0};
const SANDHYA=(t,dir,n)=>[ACHAMANA,{t:'Pranayama with Gayatri',sound:['tanpura'],seq:'nadi',say:['Close the right nostril with the thumb. Breathe in through the left while mentally reciting the Gayatri. Hold, then breathe out through the right.'],share:1},SANKALPA_S(t),MARJANA,ARGHYA(dir),GJAPA(n),DIK,SAMARPANA];
const GAYATRI_PATH={id:'gayatri',goal:'daily',cat:'Daily',name:'Gayatri and Sandhyavandanam',color:'#ffb347',breath:'nadi',schedule:'daily',
 blurb:'The Gayatri mantra and the thrice-daily Sandhyavandanam ritual, learned step by step over seven days, then practised every day.',
 note:'Traditionally the Gayatri mantra and Sandhyavandanam are received at Upanayana from a guru or father, and the exact procedure differs between Rig, Yajur and Sama Veda and between sampradayas. Antara teaches a simplified common form. If you have a family tradition, follow it; many modern teachers (for example the Arya Samaj and Gayatri Pariwar) give the Gayatri openly to all.',
 levels:[{name:'Seven-day introduction',lessons:[
  {id:'g1',title:'What the Gayatri is',min:15,sum:'The mantra of the Rig Veda, its metre, its meaning word by word.',mantra:{text:GAY.lat,dev:GAY.dev,meaning:GAY.mean},parts:[{t:'The mantra',sound:['tanpura'],say:['The Gayatri mantra comes from the Rig Veda, the oldest Indian scripture, and was revealed to the sage Vishvamitra. Gayatri is the name of its rhythm: three lines of eight syllables.','Om bhur bhuvah svah: the three worlds, earth, the in-between and heaven, also body, breath and mind.','Tat savitur varenyam: that most excellent Savitri, the divine light behind the sun.','Bhargo devasya dhimahi: we meditate on the radiance of the divine.','Dhiyo yo nah prachodayat: may it awaken and guide our minds.'],share:1},R([GAY],3,'Listen and repeat'),{t:'Rest in the light',sound:['om_drone'],say:['Picture a golden light at the brow.'],share:1}]},
  {id:'g2',title:'Achamana and pranayama',min:15,sum:'Purifying with water and breath: the two steps that open every Vedic ritual.',parts:[ACHAMANA,{t:'Pranayama with Gayatri',sound:['tanpura'],seq:'nadi',say:['Right thumb on the right nostril, ring finger by the left.','Breathe in left, mentally reciting the Gayatri. Hold, reciting it again. Out right, reciting it once more. Then the other side.'],share:2}]},
  {id:'g3',title:'Sankalpa and marjana',min:15,sum:'Stating the purpose, and sprinkling water with the Apo hi shtha verse.',parts:[SANKALPA_S('प्रातः'),MARJANA,{t:'Sit',sound:['tanpura'],say:['Sit with the coolness of the water on the head.'],share:1}]},
  {id:'g4',title:'Arghya to the Sun',min:15,sum:'Offering water to the rising sun with the Gayatri, three times.',parts:[ARGHYA('east, toward the rising sun'),{t:'Feel the light',sound:['tanpura'],say:['Close the eyes and feel the sunlight on your face.'],share:1}]},
  {id:'g5',title:'Gayatri japa',min:25,sum:'28 repetitions, then 108: counting on the finger joints or a mala.',parts:[{t:'How to count',sound:['tanpura'],say:['Use the thumb to touch the joints of the fingers of the right hand: ten joints give ten repetitions. Or use a mala of 108.','Sit facing east in the morning, north at noon, west in the evening.'],share:0.5},GJAPA(28),GJAPA(108)]},
  {id:'g6',title:'Directions and offering',min:15,sum:'Dik vandana to the six directions, and the samarpana verse that offers all actions.',parts:[DIK,SAMARPANA,{t:'Silence',sound:['om_drone'],share:1}]},
  {id:'g7',title:'Your first complete sandhya',min:30,sum:'All the steps together, in order. From tomorrow, practise it daily.',sankalpa:{path:'gayatri',mantra:'Gayatri',dev:GAY.dev,count:108,days:40,weekdays:[],why:'Daily sandhya'},parts:SANDHYA('प्रातः','east, toward the rising sun',28)}]},
 {name:'Daily sandhya',daily:true,lessons:[
  {id:'gd1',daily:true,title:'Pratah sandhya (dawn)',min:25,sum:'Before or at sunrise, facing east.',parts:SANDHYA('प्रातः','east, toward the rising sun',108)},
  {id:'gd2',daily:true,title:'Madhyahnika (noon)',min:20,sum:'Around midday, facing north or east.',parts:SANDHYA('मध्याह्न','the sun overhead',28)},
  {id:'gd3',daily:true,title:'Sayam sandhya (dusk)',min:25,sum:'At sunset, facing west.',parts:SANDHYA('सायं','west, toward the setting sun',108)},
  {id:'gd4',daily:true,title:'Gayatri japa only, 108',min:15,sum:'When there is no time for the full ritual: pranayama and one mala.',parts:[GJAPA(108)]}]}]};

const CH=window.CHALISA||{open:[],ch:[],close:{}};
const HC_PATH={id:'chalisa',goal:'daily',cat:'Daily',name:'Hanuman Chalisa',color:'#ff7b29',breath:'calm',schedule:'daily',
 blurb:'Learn the forty verses of Tulsidas\'s Hanuman Chalisa over six days, with meaning, then recite it daily. A 40-day sankalpa is traditional.',
 note:'Anyone may recite the Chalisa. Traditional guidance: bathe first, sit facing east or north, light a lamp, and begin with Shri Guru Charan.',
 levels:[{name:'Learn it in six days',lessons:[
  {id:'hc1',title:'The opening dohas',min:15,sum:'Who wrote it, and the two opening couplets with their meaning.',parts:[{t:'About',sound:['tanpura'],say:['The saint Tulsidas wrote the Hanuman Chalisa about five hundred years ago. Chalisa means forty: it has forty short verses, with couplets at the start and the end.','It opens by cleaning the mirror of the mind with the guru\'s grace, so that Ram\'s glory can be seen clearly.'],share:1},R(CH.open,3,'Opening dohas')]},
  {id:'hc2',title:'Verses 1 to 10',min:20,sum:'Hanuman\'s qualities and form, and how he served Ram.',parts:[R(CH.ch.slice(0,10),2,'Verses 1 to 10')]},
  {id:'hc3',title:'Verses 11 to 20',min:20,sum:'Lakshman revived, Ram\'s praise, the leap across the ocean.',parts:[R(CH.ch.slice(10,20),2,'Verses 11 to 20')]},
  {id:'hc4',title:'Verses 21 to 30',min:20,sum:'Hanuman as guardian and protector.',parts:[R(CH.ch.slice(20,30),2,'Verses 21 to 30')]},
  {id:'hc5',title:'Verses 31 to 40 and closing',min:20,sum:'The siddhis, devotion, and the closing doha.',parts:[R([...CH.ch.slice(30,40),CH.close],2,'Verses 31 to 40')]},
  {id:'hc6',title:'The full Chalisa',min:15,sum:'The whole Chalisa once, then a silent minute. Take your sankalpa.',sankalpa:{path:'chalisa',mantra:'Hanuman Chalisa',dev:'श्री हनुमान चालीसा',count:1,unit:'recitation',days:40,weekdays:[2,6],why:'40 days, or every Tuesday and Saturday'},parts:[R([...CH.open,...CH.ch,CH.close],1,'Hanuman Chalisa'),{t:'Silence',sound:['om_drone'],share:1}]}]},
 {name:'Daily',daily:true,lessons:[
  {id:'hcd',daily:true,title:'Daily Hanuman Chalisa',min:12,sum:'One full recitation with the voice. Turn the voice off in Settings to read at your own pace.',parts:[R([...CH.open,...CH.ch,CH.close],1,'Hanuman Chalisa')]},
  {id:'hcd7',daily:true,title:'Seven recitations',min:70,sum:'For Tuesdays, Saturdays and special days.',parts:[R([...CH.open,...CH.ch,CH.close],7,'Hanuman Chalisa ×7')]}]}]};

const NAV_PATH={id:'navagraha',goal:'deity',cat:'Mantra',name:'Navagraha: the nine planets',color:'#9aa0b5',breath:'calm',
 blurb:'A short practice for the nine planets: the Navagraha shloka and each planet\'s name mantra on its own day. Use with the birth chart suggestions.',
 levels:[{name:'Practice',lessons:[
  {id:'ng1',title:'The Navagraha shloka',min:12,sum:'One verse honouring all nine planets.',mantra:{text:NAVAGRAHA.lat,dev:NAVAGRAHA.dev,meaning:NAVAGRAHA.mean},parts:[R([NAVAGRAHA],9,'Navagraha shloka')]},
  ...Object.entries(GRAHAS).map(([k,g],i)=>({id:'ng_'+k,daily:true,title:`${g.n} (${g.hi}) mantra`,min:15,sum:`${g.day!=null?WEEKDAYS[g.day].d+'. ':''}One mala of ${g.lat}. ${g.n} rules ${g.rules}.`,mantra:{text:g.lat,dev:g.dev},parts:[{t:'Japa',sound:['tanpura'],chant:{lat:g.lat,dev:g.dev,lead:9},japa:1,malas:1,share:1}]}))]}]};

window.SADHANA_PATHS=[GAYATRI_PATH,HC_PATH,...DEITIES.map(deityPath),NAV_PATH,...VIDYAS.map(vidyaPath)];
window.VIDYAS=VIDYAS;window.DEITIES=DEITIES;
