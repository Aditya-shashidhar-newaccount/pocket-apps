// Antara — paths, levels and lessons. Written in our own words from public descriptions of each practice
// and, for Silva, from the method as described in "The Silva Mind Control Method" (Silva & Miele).
window.SOUNDS = {
  silence:{n:'Silence'},
  om_strong:{n:'Om, deep male chant',f:'om_strong.mp3',c:'"OM AUM MANTRA MALE CHANT Bb" by CarlosCarty, freesound.org/s/522687, CC BY 4.0'},
  om_chant:{n:'Om, Indian chanter',f:'om_chant.mp3',c:'"OM MANTRA 2" by Ashishprajapati, freesound.org/s/511613, CC0'},
  om_drone:{n:'Om of creation (long drone)',f:'om_drone.mp3',c:'"Ohm of Creation" by BaDoink, freesound.org/s/565834, CC0'},
  om_group:{n:'Om, three voices',f:'om_group.mp3',c:'"01 Ohm 3 voices" by ellenmentor, freesound.org/s/395402, CC BY 4.0'},
  sanskrit_chant:{n:'Sanskrit healing chant',f:'sanskrit_chant.mp3',c:'"meditat_test2" by neeluchawla, freesound.org/s/201550, CC0'},
  temple_chanting:{n:'Hindu temple chanting',f:'temple_chanting.mp3',c:'"Chanting people in Indian Hindu temple" by nickcase, freesound.org/s/553169, CC0'},
  temple_mantra:{n:'Mantra in an Indian temple',f:'temple_mantra.mp3',c:'"Mantra In Indian Temple" by venaportae, freesound.org/s/272177, CC0'},
  gate_gate:{n:'Gate Gate (Heart Sutra)',f:'gate_gate.mp3',c:'"Om Gate Gate Paragate…" by djgriffin, freesound.org/s/20289, CC BY 4.0'},
  tanpura:{n:'Tanpura drone',f:'tanpura.mp3',c:'"Tanpura 10" by sankalp, freesound.org/s/153262, CC0'},
  bowl:{n:'Singing bowl',f:'bowl.mp3',c:'"Tibetan singing bowl" by enhuber, freesound.org/s/400819, CC0'},
  rain:{n:'Gentle rain',f:'rain.mp3',c:'"Gentle rain sound" by Legnalegna55, freesound.org/s/551989, CC0'},
  ocean:{n:'Ocean waves',f:'ocean.mp3',c:'"ocean waves 01" by rucisko, freesound.org/s/164767, CC0'},
  bw_delta:{n:'Delta 2 Hz (deep sleep, healing)',f:'bw_delta.mp3',bw:1,c:'Binaural beat made for Antara (200 Hz carrier)'},
  bw_theta:{n:'Theta 6 Hz (deep meditation)',f:'bw_theta.mp3',bw:1,c:'Binaural beat made for Antara'},
  bw_alpha:{n:'Alpha 10 Hz (Silva level, relaxed focus)',f:'bw_alpha.mp3',bw:1,c:'Binaural beat made for Antara'},
  bw_beta:{n:'Beta 15 Hz (alert focus)',f:'bw_beta.mp3',bw:1,c:'Binaural beat made for Antara'},
  bw_gamma:{n:'Gamma 40 Hz (insight, compassion)',f:'bw_gamma.mp3',bw:1,c:'Binaural beat made for Antara'}
};
window.BELL={f:'bell.mp3',c:'"Tibetan Singing Bowl (Struck)" by Truthiswithin, freesound.org/s/193022, CC0'};
window.GOALS=[
 {id:'mind',name:'Mind training',sub:'Alpha mind training in the Silva style: programme your mind, habits and body'},
 {id:'focus',name:'Concentration',sub:'So\'ham, dharana, yoga meditation, Om'},
 {id:'aware',name:'Mindfulness',sub:'Vipassana and everyday awareness'},
 {id:'anxiety',name:'Anxiety and stress',sub:'Steady: a 15-day plan to calm anxiety'},
 {id:'breath',name:'Breath',sub:'Pranayama'},
 {id:'daily',name:'Daily rituals',sub:'Sandhyavandanam, Hanuman Chalisa'},
 {id:'deity',name:'Mantra by deity',sub:'One path for each deity'},
 {id:'buddhist',name:'Buddhist and Zen',sub:'The Buddha\'s mindfulness, Zen, Bodhidharma and Shaolin, Tibetan'},
 {id:'faith',name:'Christian and other faiths',sub:'Christian prayer, the Rosary, Sufi dhikr, Jewish meditation, Sikh Naam Simran'},
 {id:'tantra',name:'Tantra',sub:'The ten Mahavidyas, Vigyan Bhairav'},
 {id:'heal',name:'Healing and Reiki',sub:'Reiki and the healing course'}
];

/* reusable pieces */
const SILVA_IN=n=>({t:'Going to your level',sound:['bw_alpha'],say:['Sit comfortably, feet flat, hands loose on your lap. Close your eyes.','Turn your eyes gently upward behind the lids, about twenty degrees. This eye position on its own helps the brain shift into Alpha.',n>10?`Count down slowly from ${n} to one, one number every two seconds. Keep your mind on each number.`:`Count down slowly from ${n} to one, going deeper with each number.`],countdown:n,share:0});
window.SILVA_IN=SILVA_IN;
/* The book's schedule for the countdown: 100 to 1 for ten mornings, then 50, 25, 10 and finally 5, ten days each. */
window.SILVA_COUNT=day=>day<=10?100:day<=20?50:day<=30?25:day<=40?10:5;
const SILVA_SAY='Say mentally: every day, in every way, I am getting better, better and better. Positive thoughts bring me benefits and advantages I desire.';
const SILVA_OUT='I will now count from one to five. At five I will open my eyes, wide awake, feeling better than before. One. Two. Prepare to open your eyes. Three. Open your eyes. Four. Five. Eyes open, wide awake, feeling better than before.';
const RELAX={t:'Progressive relaxation',say:['Concentrate on your scalp and let it relax. Your forehead, relax. Eyelids, relax. Your face, jaw and throat, relax.','Shoulders, relax. Chest, relax. Abdomen, relax. Arms and hands, relax.','Thighs, knees, calves, feet, toes. Your whole body is deeply relaxed.'],sound:['bw_alpha'],share:1};
const ANAPANA={t:'Anapana: breath at the nostrils',sound:['silence'],say:['Close your eyes. Keep the back straight.','Bring your attention to the area at the entrance of the nostrils.','Feel the breath going in and coming out, as it naturally is. Do not control it.'],cues:['Just know: the breath is going in, the breath is coming out.','Is it passing more through the left nostril, the right, or both?','If the mind wanders, smile and come back to the breath.'],share:1};
const SCAN={t:'Body scan',sound:['silence'],say:['Now move your attention to the top of your head.','Go part by part through the body, observing any sensation: heat, cold, tingling, pressure, pulsing, or no sensation at all.','Observe without liking or disliking. Every sensation arises and passes away.'],cues:['Face, ears, back of the head.','Neck, shoulders, arms, hands.','Chest, back, abdomen.','Hips, legs, feet and toes.','Now from the feet back up to the head.','Arising, passing away. Arising, passing away.'],share:2};
const METTA={t:'Metta: loving-kindness',sound:['bowl'],say:['Let the mind become soft. Feel the peace you have gained.','Share it: may all beings be happy, may all beings be peaceful, may all beings be liberated.'],cues:['May you be happy. May you be safe. May you live with ease.','May all beings share in my peace.'],share:1};
const CHANT=(lat,dev,lead)=>({lat,dev,lead:lead||9});

window.PATHS=[
/* ===================== SILVA ===================== */
{id:'silva',goal:'mind',name:'Alpha Mind Training (Silva-style)',color:'#f4a024',
 blurb:'A Silva-style mind training, built from the method as published in the book: from reaching your alpha level to programming, healing and the inner laboratory. Each lesson builds on the last; finish one level to open the next.',
 levels:[
 {name:'Basic',lessons:[
  {id:'s0',title:'Beta, Alpha, Theta: what you are training',min:5,sum:'Why Silva counts backwards. Beta is the busy waking mind, Alpha the relaxed, focused level, Theta the edge of sleep. The countdown is how you learn to reach Alpha at will.',parts:[{t:'Levels of mind',say:['Your brain produces electrical rhythms, measured in cycles per second.','Beta, about fourteen and up, is your busy waking mind: talking, working, worrying.','Alpha, about seven to fourteen, is the calm, focused level you pass through when you wake up or drift off. Silva calls it inner consciousness.','Theta, about four to seven, is the edge of sleep. Delta, below four, is deep sleep.','Silva training teaches you to enter Alpha at will and stay alert there, because that is where visualisation, programming and healing work best.','You get there by turning your eyes slightly up and counting backwards. For ten mornings you count from one hundred. Then fifty, then twenty-five, then ten, and finally five, ten days each. Each shorter count trains you to get there faster.','You will always come out the same way: counting from one to five, wide awake and feeling better than before.'],sound:['bw_alpha'],share:1}]},
  {id:'s1',title:'Morning alpha: count 100 to 1',min:15,sum:'Each morning on waking: eyes turned up, count from 100 to 1, then hold one simple image, like an orange, on your mental screen. The book asks for ten mornings.',parts:[SILVA_IN(100),{t:'Mental screen',sound:['bw_alpha'],say:['Picture a large screen about two metres in front of you, a little above eye level.','Project onto it one simple thing: an orange. Stay with only this image today.','Make it more and more real: three dimensions, full colour, every detail of the peel.','When a thought drifts in, gently let it go and return to the orange. No irritation.',SILVA_SAY],share:1}],outro:SILVA_OUT},
  {id:'s2',title:'Deepening with relaxation',min:15,sum:'The book\'s sitting method: relax the body part by part, then count down. Your level gets deeper, and you can now use it any time of day.',parts:[RELAX,SILVA_IN(50),{t:'Rest',say:[SILVA_SAY],sound:['bw_alpha'],share:1}],outro:SILVA_OUT},
  {id:'s3',title:'Your place of ideal relaxation',min:15,sum:'Build a perfect place of peace you can return to.',parts:[SILVA_IN(10),{t:'Ideal place',sound:['bw_alpha','ocean'],say:['Picture a place where you feel completely at peace: a beach, a forest, a temple.','Notice the colours, the sounds, the temperature of the air.','This is your place of ideal relaxation. Every time you come here you go deeper.'],cues:['Walk around your place. Touch something. Smell the air.',SILVA_SAY],share:2}],outro:SILVA_OUT},
  {id:'s4',title:'The mental screen',min:15,sum:'Learn to see clearly on an inner screen. Recall a familiar room, then a face, then an object in detail.',parts:[SILVA_IN(10),{t:'Mental screen',sound:['bw_alpha'],say:['Picture a large movie screen about two metres in front of you, a little above your eyes.','Project onto it your own front door. See its colour, its handle, the light on it.','Now replace it with the face of someone you love. Notice every detail.'],cues:['Now an orange. See it, feel its weight, smell it, taste it.','Bring something you want onto the screen and see it complete.'],share:2}],outro:SILVA_OUT},
  {id:'s5',title:'The glass of water technique',min:10,sum:'A bedtime programme for answers. Drink half a glass while asking a question; the rest on waking.',parts:[SILVA_IN(10),{t:'Programme',sound:['bw_theta'],say:['Before bed, fill a glass with water. Close your eyes and turn them up.','Drink half the water while saying mentally: this is all I need to do to find the answer to the problem I have in mind.','Go to sleep. On waking, drink the rest with the same words. The answer may come as a dream, an idea or a hunch during the day.'],share:1}],outro:'Now sleep peacefully, or count out from one to five if you are not going to sleep.'},
  {id:'s6',title:'The three fingers technique',min:15,sum:'Join thumb and two fingers as a trigger that takes you to a focused level for study and recall.',parts:[SILVA_IN(10),{t:'Programme the trigger',sound:['bw_alpha'],say:['Bring the tips of the thumb and first two fingers of either hand together.','Say mentally: whenever I join these three fingers for a serious purpose, my mind will go instantly to a deeper level and I will remember and learn more easily.'],cues:['See yourself in an exam or a meeting, joining your fingers, calm and clear.','Feel how the answer comes easily.'],share:1}],outro:SILVA_OUT},
  {id:'s7',title:'Dream control',min:10,sum:'Programme yourself to remember dreams, then to dream about a problem and receive a solution.',parts:[SILVA_IN(10),{t:'Programme',sound:['bw_theta','rain'],say:['Keep a pen and paper by your bed.','Say mentally: I want to remember a dream, and I will remember a dream.','On later nights: I want to have a dream that contains information to solve the problem I have in mind. I will have it, remember it and understand it.'],share:1}],outro:'Drift into sleep now, or count out from one to five.'}
 ]},
 {name:'Intermediate',lessons:[
  {id:'s8',title:'Memory pegs and speed learning',min:15,sum:'Link numbers to vivid images so that lists stick, and read while at your level to absorb material.',parts:[SILVA_IN(10),{t:'Memory pegs',sound:['bw_alpha'],say:['Give each number from 1 to 10 a vivid picture: 1 a tea cup, 2 a swan, 3 a trident, 4 a chair, 5 a hand, 6 a cherry, 7 a boomerang, 8 a snowman, 9 a balloon on a string, 10 a bat and ball.','To memorise a list, make each item act on its peg in a silly, colourful way.'],cues:['Use three fingers and recall all ten pegs in order.','Now recall them backwards.'],share:2}],outro:SILVA_OUT},
  {id:'s9',title:'Headache and tension control',min:12,sum:'At your level, count out the discomfort. A Silva routine for tension headaches.',note:'See a doctor for severe, sudden or frequent headaches.',parts:[SILVA_IN(10),{t:'Release',sound:['bw_alpha'],say:['Say mentally: I have a headache, I feel a headache. I do not want a headache. I will not have a headache.','I will count from one to five, and at five I will open my eyes, wide awake, feeling fine and in perfect health. I will no longer have a headache.'],share:1}],outro:SILVA_OUT},
  {id:'s10',title:'Habit control',min:15,sum:'Use the screen to replace a habit such as overeating or smoking with a healthy image of yourself.',parts:[SILVA_IN(10),{t:'Mental screen',sound:['bw_alpha'],say:['On your screen, see yourself with the habit as it is now.','Erase the image, move it to the left. Now see yourself to the right, free of it, already the way you want to be.','Say mentally: I no longer need this. I am in control.'],cues:['Feel how good it feels to be free.','Programme a trigger: each time I would reach for it, I will take a slow breath instead.'],share:1}],outro:SILVA_OUT},
  {id:'s11',title:'The mirror of the mind',min:20,sum:'Frame a problem in blue, then its solution in white. The core Silva problem-solving technique.',parts:[SILVA_IN(10),RELAX,{t:'Mirror of the mind',sound:['bw_alpha'],say:['Imagine a full-length mirror with a blue frame in front of you.','See your problem in the blue frame exactly as it is now.','Push the image to the left. A new mirror slides in from the right with a white frame.','In the white frame see the problem solved, in full colour, with you in it, happy.'],cues:['Whenever you think of this problem from now on, see the white frame.','Step into the white-framed image. Feel it.'],share:2}],outro:SILVA_OUT},
  {id:'s12',title:'Hand levitation and glove anaesthesia',min:20,sum:'Feel your hand grow light and rise, then create numbness in it that you can transfer by touch.',parts:[SILVA_IN(10),{t:'Hand levitation',sound:['bw_theta'],say:['Rest your hands on your thighs. Focus on your right hand.','Imagine it becoming light, as if a balloon is tied to your wrist. Let it rise on its own.'],cues:['Lighter and lighter.'],share:1},{t:'Glove anaesthesia',sound:['bw_theta'],say:['Imagine your hand is in ice-cold water. Feel it becoming cool, then numb, as if in a thick glove.','Now touch your cheek with that hand and let the numb, comfortable feeling flow into the cheek.','Shake your hand to bring normal feeling back.'],share:1}],outro:SILVA_OUT}
 ]},
 {name:'Advanced',lessons:[
  {id:'s13',title:'Healing wounds and stopping bleeding',min:25,sum:'Visualise the body repairing itself: the cut closing, cells rebuilding, perfect skin in white light.',note:'A support for healing, never a replacement for first aid or medical care.',parts:[SILVA_IN(10),RELAX,{t:'Healing',sound:['bw_theta','bowl'],say:['Bring to your screen the area that needs healing.','See the blood vessels close and the bleeding stop. See new cells filling the wound from the edges inward.','See the skin whole and smooth, bathed in bright white light.'],cues:['The body knows how to heal. You are giving it clear instructions.','See it already healed, in a white frame.'],share:3}],outro:SILVA_OUT},
  {id:'s14',title:'Building your laboratory',min:25,sum:'Construct an inner laboratory with whatever tools you want, a place for deep problem-solving.',parts:[SILVA_IN(10),RELAX,{t:'Laboratory',sound:['bw_theta'],say:['Go to your place of ideal relaxation, then to a door that leads to your laboratory.','Build it any way you like: a desk, a large screen, cabinets of remedies, a clock that can run backward and forward.','Add a filing cabinet with a file for every person you know.'],cues:['Walk around. Touch every tool.','Your laboratory is ready whenever you need it.'],share:3}],outro:SILVA_OUT},
  {id:'s15',title:'Meeting your counselors',min:25,sum:'Invite two inner advisers into your laboratory. Ask them a question and wait for their answer.',parts:[SILVA_IN(10),{t:'Counselors',sound:['bw_theta','tanpura'],say:['Enter your laboratory. Stand facing a door that opens slowly.','A man and a woman enter: your counselors. Let them appear however they choose. Greet them.','Ask them a question about something that matters to you, and wait quietly.'],cues:['Notice what they say, show, or how they make you feel.','Thank them. They will be here whenever you return.'],share:3}],outro:SILVA_OUT},
  {id:'s16',title:'Mental projection',min:30,sum:'Project your awareness into metal, then a leaf, then a small animal, noticing every quality from the inside.',parts:[SILVA_IN(10),RELAX,{t:'Into metal',sound:['bw_theta'],say:['Picture a cube of stainless steel on your screen. Enter it. Feel its cold, its weight, its colour from within.','Shine a light through it. Notice the change.'],share:1},{t:'Into a plant',sound:['bw_theta'],say:['Now a leaf, a green living leaf. Project into it. Feel the cells, the water, the sunlight.'],share:1},{t:'Into an animal',sound:['bw_theta'],say:['Now a pet you know. Gently project into its body. Notice its heartbeat, its breath, its mood.'],share:1}],outro:SILVA_OUT},
  {id:'s17',title:'Distant healing practice',min:30,sum:'With a person\'s permission, picture them in your laboratory, see the problem, then correct it in a white frame.',note:'Only for people who have asked you to. It is a practice of care, not medical treatment.',parts:[SILVA_IN(10),RELAX,{t:'Case',sound:['bw_theta','sanskrit_chant'],say:['In your laboratory, bring the person onto your screen. Scan their body from head to toe.','Notice where your attention is drawn. Do not judge, just notice.','Now correct: see that area healthy and glowing. Frame the image in white and send it to them with care.'],cues:['Your counselors may help you.','See them smiling and well.'],share:3}],outro:SILVA_OUT},
  {id:'s18',title:'Silva mastery sitting',min:40,sum:'The whole method in one long session: level, relaxation, screen, mirror of the mind, laboratory and healing.',parts:[SILVA_IN(25),RELAX,{t:'Mental screen',sound:['bw_alpha'],say:['Bring your current goal onto the screen.'],share:1},{t:'Mirror of the mind',sound:['bw_alpha'],say:['Blue frame: the situation now. White frame: the situation solved.'],share:1},{t:'Laboratory and counselors',sound:['bw_theta'],say:['Go to your laboratory. Ask your counselors one question.'],share:2},{t:'Self-healing',sound:['bw_theta','bowl'],say:['Scan your own body and bathe every cell in white light.',SILVA_SAY],share:2}],outro:SILVA_OUT}
 ]}
 ]},
/* ===================== CONCENTRATION ===================== */
{id:'focus',goal:'focus',name:'Concentration (Dharana)',color:'#4fb3ff',
 blurb:'Train one-pointed attention, from counting breaths to long, unbroken focus on a flame, a sound or a point between the eyebrows.',
 levels:[
 {name:'Basic',lessons:[
  {id:'f1',title:'Counting breaths',min:8,sum:'Count each out-breath from 1 to 10, then start again. If you lose count, go back to 1.',parts:[{t:'Counting',sound:['bw_alpha'],breath:[4,0,6,0],words:['In','','Count',''],say:['Sit upright. Breathe naturally through the nose.','Count each out-breath silently: one, two, up to ten. Then start again at one.','If you lose count or go past ten, simply begin again. That is the training.'],share:1}]},
  {id:'f2',title:'Box breathing',min:6,sum:'Four counts in, hold, out, hold. Steadies the nervous system before focus work.',parts:[{t:'Box',sound:['bw_alpha'],breath:[4,4,4,4],words:['In','Hold','Out','Hold'],say:['Follow the orb: in for four, hold for four, out for four, hold for four.'],share:1}]},
  {id:'f3',title:'Trataka: candle gazing',min:10,sum:'Gaze at a flame without blinking, then hold its after-image at the brow.',parts:[{t:'Gaze',sound:['tanpura'],flame:1,say:['Sit with the flame at eye level.','Gaze at the tip of the flame without blinking for as long as is comfortable.','When the eyes water, close them and watch the after-image between your eyebrows.'],cues:['Close the eyes. Hold the inner flame.','Open and gaze again.','Close. Hold it steady.'],share:1}]},
  {id:'f4',title:'Kirtan Kriya',min:12,sum:'Sa Ta Na Ma with finger touches, aloud, whisper and silent. Studied for memory and focus.',parts:[{t:'Sa Ta Na Ma',sound:['tanpura','bw_alpha'],chant:CHANT('Sa Ta Na Ma','सा ता ना मा',6),say:['Touch thumb to index finger on Sa, middle on Ta, ring on Na, little finger on Ma.','Chant aloud for two minutes, whisper for two, silently for four, whisper for two, aloud for two.'],cues:['Whisper now.','Silent now. Keep the fingers moving.','Whisper again.','Aloud again.'],share:1}]}
 ]},
 {name:'Intermediate',lessons:[
  {id:'f5',title:'Focus on the inner sound',min:15,sum:'Listen to the Om drone, then to the faint inner hum it leaves behind.',parts:[{t:'Outer sound',sound:['om_drone'],say:['Listen to the drone with your whole attention. Nothing else exists.'],share:1},{t:'Inner sound',sound:['silence'],say:['The sound stops. Listen to the silence. You may hear a faint hum or ring inside. Rest on it.'],share:1}]},
  {id:'f6',title:'Point between the eyebrows',min:20,sum:'Hold awareness at the brow centre, the ajna, through rising and falling breath.',parts:[{t:'Ajna',sound:['bw_theta','tanpura'],say:['Close your eyes. Gently feel the point between your eyebrows.','Breathe as if in and out through that point.','Each time attention slips, return it there.'],cues:['A soft pressure or light may appear. Stay with it.','No effort, only steadiness.'],share:1}]},
  {id:'f7',title:'Deep focus work block',min:25,sum:'Beta-wave tone for study or work. One task until the bell.',parts:[{t:'Focus',sound:['bw_beta'],say:['Put on headphones. Decide the single task for this block.','When the tone starts, work only on that task until the bell.'],share:1}]}
 ]},
 {name:'Advanced',lessons:[
  {id:'f8',title:'Unbroken trataka',min:25,sum:'Long trataka rounds with growing after-image holds. Intense: stop if the eyes strain.',parts:[{t:'Rounds',sound:['tanpura','bw_theta'],flame:1,say:['Five rounds: gaze, then hold the inner flame for twice as long.'],cues:['Close. Hold.','Open. Gaze.','Close. Hold longer.','Open. Gaze.','Close. Let the inner flame fill your head.'],share:1}]},
  {id:'f9',title:'Dharana to dhyana sitting',min:40,sum:'Breath count, then brow point, then the flame within, until effort falls away into meditation.',parts:[{t:'Breath count',sound:['silence'],say:['Count ten breaths three times.'],share:1},{t:'Brow point',sound:['bw_theta'],say:['Move to the point between the eyebrows.'],share:2},{t:'Inner flame',sound:['bw_theta','tanpura'],say:['Picture a small steady flame at the brow. Let everything else dissolve.'],share:3}]}
 ]}
 ]},
/* ===================== VIPASSANA ===================== */
{id:'vipassana',goal:'aware',name:'Insight Meditation (Vipassana-style)',color:'#3ddc97',
 blurb:'The insight path: anapana to calm the mind, the body scan to see impermanence, metta to share the peace. Practise each part alone, or all three as one sitting.',
 levels:[
 {name:'Basic',lessons:[
  {id:'v1',title:'Anapana: breath awareness',min:10,sum:'Watch the natural breath at the nostrils. The foundation for everything else.',parts:[ANAPANA]},
  {id:'v2',title:'Narrowing the focus',min:15,sum:'Anapana on the small area below the nostrils, above the upper lip.',parts:[{...ANAPANA,say:[...ANAPANA.say,'Now narrow attention to the small triangle below the nostrils and above the upper lip. Feel the touch of breath there.']}]},
  {id:'v3',title:'First body scan',min:20,sum:'Anapana, then a slow scan from head to feet.',parts:[{...ANAPANA,share:1},SCAN]},
  {id:'v4',title:'Metta',min:12,sum:'Loving-kindness for yourself, loved ones, strangers, difficult people and all beings.',parts:[{t:'Metta',sound:['bowl','ocean'],say:['Place a hand on your heart. Say: may I be happy, may I be healthy, may I be safe, may I live with ease.'],cues:['Now someone you love. May you be happy.','Now a stranger. May you be happy.','Now someone difficult. May you too be free from suffering.','All beings everywhere. May all beings be happy.'],share:1}]}
 ]},
 {name:'Intermediate',lessons:[
  {id:'v5',title:'Full Vipassana sitting',min:30,sum:'All three together: anapana, body scan, metta.',parts:[ANAPANA,SCAN,METTA]},
  {id:'v6',title:'Equanimity with discomfort',min:30,sum:'Scan the body while sitting still through itches and aches, meeting them with equanimity.',parts:[ANAPANA,{...SCAN,say:[...SCAN.say,'If an ache or itch arises, do not move. Observe it as sensation, changing moment to moment.']},METTA]},
  {id:'v7',title:'Free-flow sweeping',min:30,sum:'Where sensations are subtle, sweep the whole body in one flow, top to bottom and back.',parts:[ANAPANA,{...SCAN,t:'Sweeping',say:['Let attention flow down the body like water, then back up, wherever sensations are even and subtle.','Where it is gross or blank, go part by part again.']},METTA]}
 ]},
 {name:'Advanced',lessons:[
  {id:'v8',title:'Hour of strong determination',min:60,sum:'One hour without opening the eyes, hands or legs. The traditional adhitthana sitting.',parts:[{...ANAPANA,share:1},{...SCAN,share:4},{...METTA,share:1}]},
  {id:'v9',title:'Penetrating the body',min:45,sum:'Pass attention through the body from front to back and side to side, observing sensation inside.',parts:[ANAPANA,{...SCAN,t:'Piercing',say:['Now let attention pass through the body: front to back, side to side, inside the head, chest and belly.','Observe sensations within, as they are.']},METTA]}
 ]}
 ]},
/* ===================== MINDFULNESS ===================== */
{id:'aware',goal:'aware',name:'Everyday mindfulness',color:'#9be15d',
 blurb:'Short practices for daily life, then Zen sitting and self-inquiry.',
 levels:[
 {name:'Basic',lessons:[
  {id:'m1',title:'Mindfulness of breathing',min:8,sum:'Know each breath, long or short, in or out.',parts:[{t:'Breath',sound:['rain'],say:['Feel the breath where it is clearest: nostrils, chest or belly.','Breathing in long, know it is long. Breathing out short, know it is short.'],cues:['Breathing in, I calm the body. Breathing out, I smile.'],share:1}]},
  {id:'m2',title:'Noting',min:10,sum:'Label what arises with a soft mental note: thinking, hearing, feeling.',parts:[{t:'Noting',sound:['silence'],say:['Rest on the breath. When something pulls your attention, note it softly: thinking, hearing, itching, planning.','Then return to the breath.'],share:1}]},
  {id:'m3',title:'Walking meditation',min:10,sum:'Walk slowly, feeling lifting, moving, placing.',parts:[{t:'Walking',sound:['silence'],say:['Find a path of ten to twenty steps.','Walk slowly. Note lifting, moving, placing for each foot.','At the end, stand, turn mindfully, and walk back.'],cues:['Lifting. Moving. Placing.'],share:1}]}
 ]},
 {name:'Intermediate',lessons:[
  {id:'m4',title:'Zazen',min:20,sum:'Upright posture, eyes half open, just sitting.',parts:[{t:'Zazen',sound:['silence'],say:['Spine upright, chin tucked, gaze lowered a metre ahead, eyes half open.','Left hand on right, thumbs lightly touching.','Let thoughts come and go like clouds. Just sit.'],share:1}]},
  {id:'m5',title:'Open awareness',min:20,sum:'Drop the anchor and rest as awareness itself, noticing everything without choosing.',parts:[{t:'Open',sound:['bw_gamma'],say:['Let attention open to everything at once: sounds, sensations, thoughts.','Choose nothing. Be the space where it all happens.'],share:1}]}
 ]},
 {name:'Advanced',lessons:[
  {id:'m6',title:'Self-inquiry: who am I?',min:30,sum:'Trace each thought back to the I-feeling, then rest as that.',parts:[{t:'Inquiry',sound:['om_drone','bw_theta'],say:['When a thought arises, ask: to whom does this come? To me. Who am I?','Do not answer in words. Turn toward the feeling of being and rest there.'],cues:['Who am I?','Rest as the one who is aware.'],share:1}]}
 ]}
 ]},
/* ===================== MANTRA ===================== */
{id:'mantra',goal:'focus',name:'Om and inner sound',color:'#ff7f6e',
 blurb:'Sound as meditation, not tied to one deity: Om in its three parts, So Hum, Ajapa Japa and the inner sound. Deity mantras each have their own path under Mantra by deity.',
 levels:[
 {name:'Basic',lessons:[
  {id:'n1',title:'Om (AUM) chanting',min:10,sum:'Chant A-U-M from belly, chest and head, then rest in the silence after.',parts:[{t:'Chant',sound:['om_strong'],say:['Sit tall. Breathe in fully.','On the out-breath chant Aaa from the belly, Uuu from the chest, Mmm with closed lips, feeling your skull vibrate.','Chant with the recording.'],share:2},{t:'Silence',sound:['silence'],say:['Now stop. Rest in the silence after Om. This is the fourth part, turiya.'],share:1}]},
  {id:'n2',title:'So Hum breath mantra',min:12,sum:'"So" on the in-breath, "Hum" on the out-breath. The breath becomes the mantra.',parts:[{t:'So Hum',sound:['tanpura','bw_theta'],breath:[4,0,6,0],words:['So','','Hum',''],say:['Let the breath be natural.','As you breathe in, hear So. As you breathe out, hear Hum.','So Hum means I am That.'],cues:['Notice the pause between breaths.','Let the words become fainter until only the feeling remains.'],share:1}]}
 ]},
 {name:'Intermediate',lessons:[
  {id:'n6',title:'Ajapa japa',min:20,sum:'The mantra continues by itself on the breath, without effort.',parts:[{t:'Ajapa',sound:['tanpura','bw_theta'],breath:[5,0,6,0],words:['So','','Hum',''],say:['Begin with So Hum on the breath. Then let go of repeating it. Simply listen: the breath is already saying it.'],share:1}]}
 ]},
 {name:'Advanced',lessons:[
  {id:'n8',title:'108 Om, aloud to silent',min:30,sum:'Om chanted 36 times aloud, 36 whispered, 36 in the mind, then silence.',parts:[{t:'Aloud',sound:['om_strong'],japa:1,target:36,say:['Chant Om with the recording, long and full. Tap the orb for each.'],share:1},{t:'Whisper',sound:['om_drone'],japa:1,target:36,say:['Now whisper it.'],share:1},{t:'Mental',sound:['om_drone'],japa:1,target:36,say:['Now only in the mind.'],share:1},{t:'Turiya',sound:['silence'],say:['Rest in the silence after the sound.'],share:1}]}
 ]}
 ]},
/* ===================== TANTRA ===================== */
{id:'tantra',goal:'tantra',name:'Vigyan Bhairav: tantra meditations',color:'#c77dff',
 blurb:'Techniques from the Vigyan Bhairav Tantra and kundalini yoga: breath, chakras, inner sound and inner light.',
 levels:[
 {name:'Basic',lessons:[
  {id:'t1',title:'The gap between breaths',min:12,sum:'Rest attention at the two turning points of the breath.',parts:[{t:'Gap',sound:['bw_theta','tanpura'],breath:[5,2,6,2],words:['In','Turn','Out','Rest'],say:['Follow the breath in, and notice the moment it turns.','Follow it out, and notice the moment it turns again.','Rest your whole attention in those turning points.'],cues:['The breath turns. Be there.','Let the gap widen on its own.'],share:1}]},
  {id:'t2',title:'Nadi Shodhana',min:10,sum:'Alternate-nostril breathing to balance ida and pingala before meditation.',parts:[{t:'Nadi',sound:['tanpura'],breath:[4,4,6,0],words:['In left','Hold','Out right',''],say:['Right thumb by the right nostril, ring finger by the left.','In through the left, hold, out through the right. In through the right, hold, out through the left.'],share:1}]},
  {id:'t3',title:'Chakra bija mantras',min:20,sum:'LAM, VAM, RAM, YAM, HAM, OM, then silence at the crown.',parts:[{t:'Ascent',sound:['tanpura','bw_theta'],say:['We move from the base of the spine to the crown, chanting each seed sound.'],cues:['Root, base of the spine: LAM. Red. Grounded.','Sacral, below the navel: VAM. Orange. Flowing.','Navel: RAM. Yellow. Strong.','Heart: YAM. Green. Open.','Throat: HAM. Blue. Clear.','Brow: OM. Indigo. Seeing.','Crown: silence. Violet light. Awareness.'],cueEven:1,share:1}]}
 ]},
 {name:'Intermediate',lessons:[
  {id:'t4',title:'Inner sound (nada)',min:20,sum:'Close the ears with the thumbs and listen inward for the subtle sound.',parts:[{t:'Bhramari',sound:['silence'],say:['Close your ears with your thumbs. Breathe in, then hum like a bee on the out-breath.'],breath:[4,0,8,0],words:['In','','Hum',''],share:1},{t:'Nada',sound:['silence'],say:['Stop humming. Keep the ears closed. Listen to the subtlest sound inside.'],share:2}]},
  {id:'t5',title:'Yoga Nidra',min:30,sum:'Yogic sleep: sankalpa, rotation of awareness, breath counting and imagery.',parts:[{t:'Nidra',sound:['bw_delta','rain'],say:['Lie on your back, palms up. Make a short positive resolve and repeat it three times.','Move awareness where I name, without moving.'],cues:['Right hand thumb, fingers, palm, wrist, elbow, shoulder.','Left hand thumb, fingers, palm, wrist, elbow, shoulder.','Right leg, left leg, back, belly, chest, face. Whole body.','Count breaths from 27 down to 1.','See a calm lake at dawn.','Repeat your sankalpa three times.','Slowly become aware of the room.'],cueEven:1,share:1}]}
 ]},
 {name:'Advanced',lessons:[
  {id:'t6',title:'Kundalini ascent',min:40,sum:'Breath of fire, bandhas, then awareness rising through the chakras to the crown. Intense; skip breath of fire if pregnant or with heart problems.',parts:[{t:'Breath of fire',sound:['bw_beta'],say:['Short, fast out-breaths through the nose, pumping the belly. One minute. Stop if dizzy.'],share:1},{t:'Rising',sound:['tanpura','bw_theta'],say:['Hold the root lock gently. Feel energy rise with each in-breath from the base of the spine.'],cues:['Past the navel.','Into the heart.','Through the throat.','To the brow.','Out of the crown, into light.'],cueEven:1,share:3},{t:'Stillness',sound:['om_drone'],say:['Release everything. Rest in the light above the head.'],share:2}]}
 ]}
 ]},
/* ===================== HEALING MASTERY ===================== */
{id:'heal',goal:'heal',name:'Healing mastery',color:'#ffd166',unlock:{paths:['silva','vipassana'],level:'Basic'},
 blurb:'A longer, deeper course for healing yourself and sending care to others. Unlocks after you finish the Basic level of Alpha Mind Training and Insight Meditation.',
 note:'These practices support wellbeing and do not replace medical care.',
 levels:[
 {name:'Healing course',lessons:[
  {id:'h1',title:'White light body renewal',min:25,sum:'Silva level, then white light entering every cell, organ by organ.',parts:[SILVA_IN(10),RELAX,{t:'Light',sound:['bw_delta','bowl'],say:['Above your head is a sphere of brilliant white light. It pours down through the crown.'],cues:['Into the brain and nerves.','Into the heart and lungs.','Into the stomach, liver, kidneys.','Into every bone and muscle.','Every cell is renewed.'],cueEven:1,share:3}],outro:SILVA_OUT},
  {id:'h2',title:'Healing the breath and heart',min:25,sum:'Slow resonant breathing at six breaths a minute, then metta directed to your own body.',parts:[{t:'Resonance',sound:['bw_alpha'],breath:[5,0,5,0],words:['In','','Out',''],say:['Breathe in for five, out for five. This rhythm calms the heart.'],share:2},{t:'Kindness to the body',sound:['bowl'],say:['Thank your body, part by part, for all it does. May my body be at ease.'],share:1}]},
  {id:'h3',title:'Chakra colour healing',min:30,sum:'Bija mantras with colour, spending longer where you feel blocked.',parts:[{t:'Chakras',sound:['tanpura','bw_theta'],say:['We visit each centre with its sound and colour, and stay longer wherever it feels dim.'],cues:['LAM, red, base.','VAM, orange, below the navel.','RAM, yellow, solar plexus.','YAM, green, heart.','HAM, blue, throat.','OM, indigo, brow.','Violet light at the crown, pouring down through all of them.'],cueEven:1,share:1}]},
  {id:'h4',title:'Yoga Nidra for healing',min:35,sum:'Deep Nidra with a healing sankalpa and imagery of the body repairing during sleep.',parts:[{t:'Nidra',sound:['bw_delta','rain'],say:['Lie down. Your sankalpa: my body is healing and whole.','Rotate awareness through the body as I name each part.'],cues:['Right side of the body.','Left side.','Back and front.','Whole body, heavy and warm.','See the area to be healed glowing with soft light.','Your sankalpa, three times.'],cueEven:1,share:1}]},
  {id:'h5',title:'Sending healing to others',min:30,sum:'Metta grows into tonglen: breathe in another\'s pain as smoke, breathe out light.',parts:[METTA,{t:'Tonglen',sound:['bw_gamma','bowl'],breath:[5,0,6,0],words:['Take in','','Send light',''],say:['Picture someone who is suffering. Breathe in their pain as dark smoke, into your heart where it dissolves.','Breathe out bright light to them.'],share:2}]},
  {id:'h6',title:'Master healing sitting',min:45,sum:'Silva level, laboratory, self-healing, distant healing and Om in one long session.',parts:[SILVA_IN(10),RELAX,{t:'Laboratory',sound:['bw_theta'],say:['Go to your laboratory. Your counselors are waiting.'],share:1},{t:'Self-healing',sound:['bw_delta','bowl'],say:['Bathe your body in white light, cell by cell.'],share:2},{t:'Distant healing',sound:['bw_theta','sanskrit_chant'],say:['Bring onto your screen someone who asked for help. See them well, in a white frame.'],share:2},{t:'Om',sound:['om_strong'],say:['Chant Om three times to seal the practice.'],share:1}],outro:SILVA_OUT}
 ]}
 ]}
];

/* lessons that are practised over several days before moving on */
window.REPS={s1:10,s2:3,s3:2,s4:3,s5:2,s6:2,s7:3,s8:2,s10:3,s11:3,s12:2,s13:3,s14:2,s15:2,s16:3,s17:3,
 v1:3,v2:2,v3:3,v4:2,v5:3,v6:2,v7:2,f1:3,f2:2,f3:3,f4:2,f5:2,f6:2,m1:2,m2:2,m3:2,m4:2,n1:2,n2:2,t1:2,t2:2,t3:2,h1:2,h2:2,h3:2,
 y1:2,y2:3,y3:3,y4:3,y5:3,y6:2,y7:3,pr1:2,pr2:3,pr3:2,pr4:2,pr5:2,pr6:2,pr7:3,pr8:3,pr9:3};
window.PATH_BREATH={silva:'calm',focus:'calm',vipassana:'calm',aware:'calm',mantra:'nadi',tantra:'nadi',heal:'nadi'};
