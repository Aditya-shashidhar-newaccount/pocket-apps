/* Antara: meditations tuned to the mood you are in right now (added 2026-12-20).
   A light, separate layer from the person's main course or sadhana. Each mood has one short
   session of its own, the Calm now practices that fit it, and lessons from the person's own
   courses that are known to help with it. */
(function(){
const D=['deep'];
const P=(t,say,cues,o={})=>({t,sound:o.sound||D,say,cues:cues||[],share:o.share??1,...(o.breath?{breath:o.breath,words:o.words,fixed:o.fixed}:{})});
const L=(id,title,min,sum,parts,outro)=>({id,title,min,sum,parts,outro});
const MOODS=[
 {id:'anxious',name:'Anxious',color:'#7fd1ae',calm:['cn_sigh','cn_54321'],fit:['m8_13','m8_7','st1'],lesson:L('md_anxious','Settle the alarm',7,'A long out-breath to calm the body\'s alarm, then the five senses to bring you back to the room.',[
  P('Long out-breath',['Sit or stand, feet on the floor. We will breathe in for four and out for six. A longer out-breath slows the heart.'],[],{share:.3}),
  P('In 4, out 6',[],[],{breath:[4,0,6,0],words:['In','','Out',''],fixed:150}),
  P('Five senses',['Now look around. Silently name five things you can see.'],['Four things you can feel: your feet, your clothes, the chair.','Three things you can hear.','Two things you can smell, or like the smell of.','One slow breath. You are here, and right now you are safe enough.'],{share:1.4})],'Anxiety rises and falls like a wave. This one is already passing.')},
 {id:'stressed',name:'Stressed',color:'#ffb36b',calm:['cn_pmr','cn_box'],fit:['m8_7','m8_14','sl5'],lesson:L('md_stressed','Put the day down',8,'Two sighs to release pressure, then letting the jaw, shoulders and belly go.',[
  P('Double sigh',['Breathe in through the nose, then sip in a little more on top. Then a long, slow breath out through the mouth. This double sigh is one of the fastest ways to release stress.'],[],{share:.3}),
  P('Sighs',[],[],{breath:[2,1,6,0],words:['In','More','Out…',''],fixed:90}),
  P('Letting go',['Let the breath be normal now. We will release the places where stress hides.'],['Unclench the jaw. Let the tongue rest.','Drop the shoulders away from the ears.','Soften the hands.','Let the belly go. No need to hold it in.','Picture setting down a heavy bag at the end of a long day.'],{share:1.6})],'Carry this softer body into the next thing you do.')},
 {id:'low',name:'Low',color:'#9fa8ff',calm:['cn_hug','cn_nidra'],fit:['m8_20','mt1','m8_19'],lesson:L('md_low','A small warm light',10,'Hand on the heart, a kind phrase, and one good memory. Gentle, not forced cheerfulness.',[
  P('Kindness first',['Place a hand on your chest. Feel its warmth and gentle pressure.','Say silently: "This is hard right now. I am not alone in feeling this. May I be gentle with myself."'],['Breathe under the hand.','No need to feel better yet. Just be with yourself kindly.'],{share:1.2}),
  P('One good memory',['Bring to mind one small moment when you felt cared for, or at ease. A person, a place, a meal.'],['See it again. The colours, the sounds.','Notice any warmth, even a little, in the chest or face.','Let that warmth spread like a small light.'],{share:1.3}),
  P('A kind wish',['Say: "May I be kind to myself. May I find some ease today."'],[],{share:.5})],'If low mood stays for weeks, please talk to someone you trust or a doctor. You deserve support.')},
 {id:'angry',name:'Angry',color:'#ff7a6b',calm:['cn_shake','cn_voo'],fit:['pr5','m8_13','mt5'],lesson:L('md_angry','Cool the fire',8,'A cooling breath, feeling where anger lives in the body, and space before you act.',[
  P('Cooling breath',['If you can, curl the tongue like a tube, or rest it behind the teeth. Breathe in through the mouth, feeling the cool air. Breathe out slowly through the nose.'],[],{share:.3}),
  P('Cool in, slow out',[],[],{breath:[4,0,6,0],words:['Cool in','','Slow out',''],fixed:120}),
  P('Feel it, not the story',['Breathe normally. Where is the anger in the body? The jaw, the chest, the hands?','Feel the heat and pressure directly, and let the story about who did what wait for a minute.'],['Breathe into that place.','Anger is energy. It can be felt without being acted on.','Notice it change, even slightly.'],{share:1.4}),
  P('Space',['Ask: what do I really need here? Respect? Rest? To be heard? You can act on that later, calmly.'],[],{share:.5})],'Wait until the heat passes before you reply to anyone.')},
 {id:'restless',name:'Restless',color:'#ffcf70',calm:['cn_shake','cn_box'],fit:['m8_9','m8_8'],lesson:L('md_restless','Steady ground',7,'Feel your weight, then box breathing: four in, four hold, four out, four hold.',[
  P('Weight',['Feel the weight of your body pressing down into the chair or floor. Let gravity hold you.'],['Feet heavy.','Hips heavy.','Hands heavy.'],{share:.6}),
  P('Box breathing',['Now breathe in a square: in four, hold four, out four, hold four.'],[],{share:.3}),
  P('Box',[],[],{breath:[4,4,4,4],fixed:150}),
  P('Still',['Rest. Notice the body is a little more still.'],[],{share:.5})])},
 {id:'tired',name:'Tired',color:'#8ecae6',calm:['cn_cold','cn_shake'],fit:['pr7','pr1'],lesson:L('md_tired','Gentle energy',6,'Sit tall, a few brisk breaths, and a bright image. A lift without caffeine.',[
  P('Sit tall',['Sit up straight, as if a thread pulls the crown of your head upward. Open the eyes if they are closed.'],[],{share:.3}),
  P('Brisk breaths',['Breathe in and out through the nose a little faster than normal, evenly, for about a minute. Stop if you feel dizzy.'],[],{share:.3,sound:['bw_beta']}),
  P('Even and quick',[],[],{breath:[2,0,2,0],fixed:60,sound:['bw_beta']}),
  P('Bright',['Now breathe normally. Picture morning sunlight on your face, warm and bright, filling the body with energy.'],['Feel the alertness in the eyes and face.','Stretch the arms up, then lower them.'],{sound:['bw_beta']})],'If you are tired every day, sleep may need attention: try the Deep sleep course tonight.')},
 {id:'sleep',name:'Can\'t sleep',color:'#6c7bd9',calm:['cn_478','cn_nidra'],fit:['sl1','sl2','sl3','sl4','sl6'],lesson:L('md_sleep','Ease into sleep',12,'4-7-8 breathing, then heavy, warm limbs. Play it in bed with the lights off.',[
  P('In bed',['Lie down, lights off. Breathe in for four, hold for seven, and out slowly for eight.'],[],{sound:['deep','rain'],share:.3}),
  P('4-7-8',[],[],{breath:[4,7,8,0],words:['In','Hold','Out',''],fixed:150,sound:['deep','rain']}),
  P('Heavy and warm',['Let the breath be natural. Feel the arms grow heavy and warm.'],['Heavy, warm legs.','Heavy, warm belly.','Loose face.','Let sleep come when it is ready.'],{sound:['deep','rain'],share:2})],'Sleep well.')},
 {id:'scattered',name:'Scattered',color:'#e0c068',calm:['cn_box','cn_leaves'],fit:['m8_3','m8_11','f1'],lesson:L('md_scattered','One point',8,'Count ten breaths, again and again, until the mind gathers into one point.',[
  P('Counting',['Rest attention on the breath at the nostrils. Count each out-breath from one to ten, then start again. If you lose count, begin at one.'],['One breath at a time.','Back to one, gently.','The mind gathers each time you return.'],{sound:['bw_alpha'],share:2}),
  P('One point',['Now drop the counting. Rest attention on one point: the feeling of air at the tip of the nose.'],[],{sound:['bw_alpha']})],'Start your next task now, while the mind is gathered.')},
 {id:'overwhelmed',name:'Overwhelmed',color:'#c8a2ff',calm:['cn_orient','cn_hug'],fit:['m8_7','m8_15','m8_21'],lesson:L('md_overwhelmed','One thing at a time',8,'Notice, gather, widen: the three-minute breathing space, then choosing just the next small step.',[
  P('Notice',['Ask: what is here? Name the main thoughts and feelings in a word each, without solving them.'],[],{share:.8}),
  P('Gather',['Bring all attention to the breath at the belly.'],['In.','Out.'],{share:.8}),
  P('Widen',['Feel the whole body breathing.'],[],{share:.6}),
  P('The next step',['You do not have to do everything. Ask: what is the one next small thing? Only that.'],['See yourself doing just that one thing.'],{share:.8})],'One thing, then the next.')},
 {id:'good',name:'Good',color:'#6fcf97',calm:[],fit:['mt8','mt6','m8_22'],lesson:L('md_good','Savour and share',8,'Let a good mood sink in, then share it as goodwill. Good moods are worth practising too.',[
  P('Savour',['Notice the good mood. Where do you feel it in the body? Lightness, warmth, a smile?','Stay with it for twenty seconds or more: it helps the brain remember it.'],['Let it fill the body.'],{share:1.2}),
  P('Gratitude',['Name three things you are grateful for right now.'],['One.','Two.','Three.'],{share:1}),
  P('Share',['Now wish the same good feeling to someone you love, then to everyone: "May you feel this too."'],[],{share:1})],'Carry this into your day.')}
];
window.MOOD_LIST=MOODS;
window.MOOD_PATH={id:'mood',goal:'aware',cat:'Mood',name:'Right now: for your mood',color:'#bdb3cc',breath:'none',free:1,hidden:true,blurb:'Short sessions for the way you feel right now.',levels:[{name:'Moods',lessons:MOODS.map(m=>m.lesson)}]};
})();
