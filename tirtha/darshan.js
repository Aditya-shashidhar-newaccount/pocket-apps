// Tirtha v20: live darshan links, Today (panchang) card, daily Gita verse, My shrine.
// Live links: official temple streams as listed by the Ministry of Tourism (utsav.gov.in/livedarshan), Dec 2026.
window.LIVE_DARSHAN = {
"Q1143887":"https://youtube.com/@SomnathTempleOfficialChannel",
"Q1268294":"http://www.dwarkadhish.org/",
"Q2721992":"https://youtu.be/_re1jbuXlfc",
"Q3595240":"https://www.mahalaxmikolhapur.com/shri-ambabai-mahalaxmi-live-darshan.php",
"Q7275290":"https://www.vitthalrukminimandir.org/onlineDarshan.html",
"Q6319435":"http://www.shreejyotiba.com/jyotiba_live_darshan.php?lang=E",
"Q124256588":"http://srinainadevi.com/",
"Q9375937":"https://svbcttd.com/",
"Q30624722":"https://www.youtube.com/@DwarakaTirumalaDevasthanam",
"Q3766931":"https://www.youtube.com/c/SrikalahastiDevasthanam",
"Q6363266":"https://www.youtube.com/@Kanipakam",
"Q6360375":"https://www.youtube.com/@Kanakadurgatemple",
"Q7852108":"https://shrituljabhavani.org/LiveShriTuljabhavani.html",
"Q110823714":"https://www.khandoba.com/front/media/livedarshan",
"Q24949172":"https://www.thawemandir.org/live-darshan.php",
"Q28154167":"https://www.motidungri.com/live.html",
"Q5589834":"http://govinddevji.net/",
"Q3634500":"https://www.youtube.com/c/ShriShyamDarshan",
"Q120825698":"https://www.ganpatipule.co.in/live-aarti.html",
"Q127110007":"https://maashardalive.com/Home#live-darshan",
"Q1093334":"https://shriomkareshwar.org/HLiveDarshan.aspx",
"Q16909797":"https://shrisanwariyaseth.org/",
"Q6096471":"https://www.ssndtonline.org/?p=home/live_darshan",
"Q13115097":"https://www.siddhivinayak.org/live-darshan",
"Q7843873":"https://www.youtube.com/channel/UC3kbW3zJQWqRCI2kebTpcRg",
"Q7142072":"https://www.youtube.com/c/pashupatinathtemplemandsaur/live",
"Q18126156":"https://www.jagannathjiahd.org/",
"Q61363549":"https://www.mabaglamukhi.org/gallery/live%20darshan.html",
"Q116311650":"https://www.youtube.com/watch?v=3mBHcrPjvjY",
"Q19798643":"https://www.youtube.com/live/QKfNTnJFKfo",
"Q27963505":"https://www.youtube.com/umiyamatajiunjha",
"Q3520892":"http://mumbadevi.org.in/live-darshan.php",
"Q63343140":"https://www.ranchhodraiji.org/LiveDarshan",
"Q2426825":"https://trimbakeshwartrust.com/#live-video",
"Q3675":"https://shrikashivishwanath.org/online/live_darshan",
"Q6732911":"https://mahalakshmi-temple.com/live_darshan.asp",
"Q48728537":"https://www.youtube.com/@AnnavaramDevasthanamLive",
"Q2767976":"https://www.youtube.com/@SrisailaTv",
"Q6733045":"https://www.youtube.com/channel/UCr04yyBnhEqi-EyhTBgtssg"
};

// ---- Panchang (approximate, calculated on the phone)
(function(){
const rad=Math.PI/180, n360=x=>((x%360)+360)%360;
const TITHI=['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi'];
const NAK=['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
const VRAT={3:['Vinayaka Chaturthi','Ganesha'],18:['Sankashti Chaturthi','Ganesha'],7:['Durga Ashtami','Devi / Shakti'],10:['Ekadashi','Vishnu'],25:['Ekadashi','Vishnu'],12:['Pradosh','Shiva'],27:['Pradosh','Shiva'],22:['Kalashtami','Shiva'],28:['Masik Shivaratri','Shiva'],14:['Purnima','Vishnu'],29:['Amavasya','Shiva']};
function lons(date){ const d=date.getTime()/864e5+2440587.5-2451545;
  const g=(357.528+0.9856003*d)*rad, sun=280.460+0.9856474*d+1.915*Math.sin(g)+0.020*Math.sin(2*g);
  const Mp=(134.963+13.064993*d)*rad,D=(297.850+12.190749*d)*rad,F=(93.272+13.229350*d)*rad;
  const moon=218.316+13.176396*d+6.289*Math.sin(Mp)+1.274*Math.sin(2*D-Mp)+0.658*Math.sin(2*D)+0.214*Math.sin(2*Mp)-0.186*Math.sin(g)-0.114*Math.sin(2*F);
  return {sun:n360(sun),moon:n360(moon)} }
// sunrise equation (about a minute of accuracy away from the poles)
function sunTimes(date,lat,lon){ const dn=Math.floor(date.getTime()/864e5+lon/360); const n=2440588+dn-2451545+0.0008;
  const Js=n-lon/360, M=n360(357.5291+0.98560028*Js), Mr=M*rad, C=1.9148*Math.sin(Mr)+0.02*Math.sin(2*Mr)+0.0003*Math.sin(3*Mr);
  const L=n360(M+C+180+102.9372)*rad, Jt=2451545+Js+0.0053*Math.sin(Mr)-0.0069*Math.sin(2*L);
  const dec=Math.asin(Math.sin(L)*Math.sin(23.44*rad)); const cw=(Math.sin(-0.833*rad)-Math.sin(lat*rad)*Math.sin(dec))/(Math.cos(lat*rad)*Math.cos(dec));
  const w=Math.acos(Math.max(-1,Math.min(1,cw)))/rad; const toD=j=>new Date((j-2440587.5)*864e5);
  return {rise:toD(Jt-w/360),set:toD(Jt+w/360),noon:toD(Jt)} }
const RAHU=[8,2,7,5,6,4,3]; // which eighth of the daytime, Sunday first
window.panchang=function(lat,lon,when){ const now=when||new Date(); const st=sunTimes(now,lat,lon);
  const at=st.rise; const L=lons(at); const el=n360(L.moon-L.sun), i=Math.floor(el/12), k=i%15;
  const tithi=k===14?(i<15?'Purnima':'Amavasya'):(i<15?'Shukla ':'Krishna ')+TITHI[k];
  const ay=23.853+(at.getUTCFullYear()+at.getUTCMonth()/12-2000)*0.013969; const nk=Math.floor(n360(L.moon-ay)/(360/27));
  const day=(st.set-st.rise)/8, wd=new Date(st.noon.getTime()+lon/15*36e5).getUTCDay(), r=RAHU[wd]-1;
  const mu=(st.set-st.rise)/15;
  return {tithi,paksha:i<15?'Shukla (waxing)':'Krishna (waning)',nak:NAK[nk],vrat:VRAT[i]||null,rise:st.rise,set:st.set,
    rahu:[new Date(st.rise.getTime()+day*r),new Date(st.rise.getTime()+day*(r+1))],abhijit:[new Date(st.rise.getTime()+mu*7),new Date(st.rise.getTime()+mu*8)],ti:i} };
})();

// ---- a Bhagavad Gita verse for each day (our own plain-English wording)
window.GITA=[
["2.47","You have a right to do your work, but never to its fruits. Don't work for the reward, and don't stop working either."],
["2.14","Heat and cold, pleasure and pain come and go as the senses meet the world. They don't last: bear them calmly."],
["2.20","The self is never born and never dies. It did not come into being and will not stop being. It is not killed when the body is killed."],
["2.22","As a person throws off worn-out clothes and puts on new ones, the self leaves worn-out bodies and takes on new ones."],
["2.48","Do your work steady in yoga, letting go of attachment, even-minded in success and failure. That evenness is yoga."],
["2.50","Yoga is skill in action."],
["2.56","One whose mind is not shaken by sorrow, who does not chase pleasure, and who is free from craving, fear and anger is called wise and steady."],
["2.63","Brooding on things brings attachment, attachment brings desire, desire brings anger, anger clouds the mind, and a clouded mind loses its way."],
["2.70","Rivers keep flowing into the ocean, yet it stays full and still. One who stays at peace as desires flow in finds real peace."],
["3.8","Do the work that is yours to do. Action is better than doing nothing; even keeping the body alive needs action."],
["3.21","Whatever a great person does, others follow. The standard they set, the world takes up."],
["3.35","Better your own path walked imperfectly than another's walked well."],
["4.7","Whenever goodness fades and wrong grows strong, I take form again."],
["4.38","Nothing in this world purifies like knowledge. In time, one who is steady in yoga finds it within."],
["5.10","One who acts and offers the work to the Divine, without clinging, is untouched by wrong, like a lotus leaf by water."],
["6.5","Lift yourself up by your own effort; never put yourself down. You are your own best friend, and can be your own enemy."],
["6.17","For one who is moderate in eating and resting, in work, sleep and waking, yoga takes away sorrow."],
["6.19","Like a lamp in a windless place that does not flicker: so is the steady mind of one who meditates."],
["6.26","Wherever the restless mind wanders, gently bring it back and rest it in the self."],
["6.35","The mind is restless and hard to hold, it is true. But it is held by steady practice and by letting go."],
["9.22","To those who worship me with a single heart, I bring what they lack and protect what they have."],
["9.26","A leaf, a flower, a fruit or a little water: whatever is offered to me with love, I accept."],
["9.27","Whatever you do, whatever you eat, offer or give: do it as an offering to me."],
["10.20","I am the self that lives in the heart of every being."],
["12.13","One who hates no being, who is friendly and kind, free of 'I' and 'mine', and the same in joy and sorrow, is dear to me."],
["12.15","One who does not disturb the world and is not disturbed by it, free from excitement, anger and fear, is dear to me."],
["15.15","I am seated in the hearts of all. From me come memory, knowledge and their loss."],
["16.21","Desire, anger and greed are three gates to ruin. Leave all three."],
["17.20","A gift given because it is right to give, to one who cannot return it, at the right place and time, is a pure gift."],
["18.66","Let go of every other duty and take refuge in me alone. I will free you from all wrong. Do not grieve."],
["18.78","Where there is Krishna, master of yoga, and Arjuna with his bow, there are fortune, victory, well-being and wisdom."]
];
window.gitaToday=function(){ const d=new Date(); const k=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5)%GITA.length; return GITA[k] };

// ---- temple bell, synthesised on the phone (our own sound)
window.ringBell=function(strength){ try{ const A=window.__ac||(window.__ac=new (window.AudioContext||window.webkitAudioContext)()); if(A.state==="suspended") A.resume();
  const t=A.currentTime, base=620, out=A.createGain(); out.gain.value=0.9*(strength||1); out.connect(A.destination);
  [[1,1,4.5],[2.01,.55,3.2],[2.76,.45,2.6],[5.4,.25,1.6],[8.93,.12,1.0],[13.3,.06,.6]].forEach(([r,a,dec])=>{ const o=A.createOscillator(), g=A.createGain(); o.type="sine"; o.frequency.value=base*r; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(a*.35,t+.004); g.gain.exponentialRampToValueAtTime(.0001,t+dec); o.connect(g); g.connect(out); o.start(t); o.stop(t+dec+.05) });
  // wobble of a real bell: two close partials beating
  const o2=A.createOscillator(), g2=A.createGain(); o2.frequency.value=base*1.004; g2.gain.setValueAtTime(.12,t); g2.gain.exponentialRampToValueAtTime(.0001,t+4); o2.connect(g2); g2.connect(out); o2.start(t); o2.stop(t+4.1);
}catch(e){} };

// YouTube channels (UC… ids) or single videos (v:…) of the official streams above, so they play inside Tirtha
window.LIVE_YT={
"Q1143887":"UCT1egsvA08YcdMLiEu1DTRg","Q9375937":"UCS2Y83GD-fc7qqgNW5uj41g","Q30624722":"UCq3Gm9-s--yqkOw5E_iC3Cg","Q3766931":"UCOd6QWk4msomHg1Ijv6r3KQ",
"Q6363266":"UCqwX6GoSx3sIfx3UzY1AUig","Q6360375":"UCh82LJ6iwg68CLTHmy4BX1w","Q3634500":"UCT-3fEwrrxlwMrWgMvoqt-w","Q7142072":"UC5AftTLtLX2j2kdiBHtZBeg",
"Q27963505":"UCJhH7NV0ArTSUA3r4uXnGCw","Q48728537":"UC2m4o6e6TtbEQDj360pqBUw","Q2767976":"UCNIzL2dT2gZxQae2LHXvl0A","Q7843873":"UC3kbW3zJQWqRCI2kebTpcRg",
"Q6733045":"UCr04yyBnhEqi-EyhTBgtssg","Q2721992":"v:_re1jbuXlfc","Q116311650":"v:3mBHcrPjvjY","Q19798643":"v:QKfNTnJFKfo"};
// official booking sites (tickets are sold only by the temple or government)
window.BOOK_URL={
"Q9375937":"https://ttdevasthanams.ap.gov.in","Q3675":"https://shrikashivishwanath.org","Q2721992":"https://shrimahakaleshwar.com",
"Q611371":"https://www.maavaishnodevi.org","Q1520207":"https://sabarimalaonline.org","Q2666459":"https://guruvayurdevaswom.in",
"Q866014":"https://registrationandtouristcare.uk.gov.in","Q799695":"https://registrationandtouristcare.uk.gov.in","Q8048118":"https://registrationandtouristcare.uk.gov.in",
"Q1143887":"https://somnath.org","Q13115097":"https://www.siddhivinayak.org","Q1678260":"https://jagannath.nic.in"};
