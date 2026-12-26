const E=(en,ar,m,s,lo,hi,rest,rir,inc,note,alt,bw)=>({id:en,en,ar,m,s,lo,hi,rest,rir,inc,note,alt,bw});
const DAYS=[
{name:'علوي للقوة',ex:[
E('Barbell Bench Press','بنش بالبار','صدر',4,4,6,180,'1-2',2.5,'ثبّت لوحي الكتف وانزل بتحكم','Dumbbell Bench Press'),
E('Weighted Pull-Up','عقلة بوزن','ظهر',4,5,8,180,'1-2',2.5,'سجّل الوزن المضاف فقط','Neutral-Grip Pulldown',1),
E('Seated DB Shoulder Press','ضغط كتف دمبل','كتف أمامي',3,6,10,150,'1-2',2,'لا تقوّس أسفل الظهر','Machine Shoulder Press'),
E('Chest-Supported Row','تجديف بإسناد الصدر','ظهر',3,6,10,150,'1-2',2.5,'اسحب بالمرفقين','T-Bar Row'),
E('Dumbbell Lateral Raise','رفرفة جانبية','كتف جانبي',4,12,20,75,'0-1',1,'دون تأرجح','Machine Lateral Raise'),
E('EZ-Bar Curl','بايسبس بار EZ','بايسبس',3,8,12,90,'1',2.5,'المرفقان ثابتان','Cable Curl'),
E('EZ Skull Crusher','ترايسبس مستلقيًا','ترايسبس',3,8,12,90,'1',2.5,'أنزل البار خلف الرأس قليلًا','Close-Grip Bench Press')]},
{name:'أرجل وبطن',ex:[
E('Back Squat','سكوات','فخذ أمامي',4,5,8,180,'1-2',5,'أعمق مدى مع ظهر ثابت','Hack Squat'),
E('Romanian Deadlift','رفعة رومانية','فخذ خلفي',3,6,10,180,'2',5,'الحوض للخلف والبار قريب','Dumbbell RDL'),
E('Leg Press','دفع الأرجل','فخذ أمامي',3,10,15,150,'1',5,'لا تقفل الركبة بعنف','Bulgarian Split Squat'),
E('Seated Leg Curl','ثني أرجل جالس','فخذ خلفي',4,8,12,90,'0-1',2.5,'نزول بطيء','Lying Leg Curl'),
E('Leg Extension','رفرفة أمامية','فخذ أمامي',3,10,15,90,'0-1',2.5,'توقف لحظة بالأعلى','Sissy Squat'),
E('Hip Thrust','دفع الحوض','مؤخرة',2,8,12,120,'1',5,'اعصر المؤخرة بالأعلى','Cable Glute Kickback'),
E('Standing Calf Raise','سمانة واقف','سمانة',4,8,15,90,'0-1',5,'توقف في الإطالة','Seated Calf Raise'),
E('Cable Crunch','بطن كابل','بطن',3,10,15,75,'1',2.5,'اثنِ الجذع لا الورك','Machine Crunch')]},
{name:'دفع للتضخيم',ex:[
E('Incline DB Press','ضغط مائل دمبل','صدر',4,8,12,150,'1',2,'ميل 30° للصدر العلوي','Incline Smith Press'),
E('Machine Chest Press','ضغط صدر جهاز','صدر',3,8,12,120,'1',2.5,'مدى كامل','Weighted Dips'),
E('Cable Fly','تفتيح كابل','صدر',3,12,15,90,'0-1',2.5,'إطالة متحكمة','Pec Deck'),
E('Cable Lateral Raise','رفرفة جانبية كابل','كتف جانبي',4,12,20,75,'0-1',1.25,'الكابل من خلف الجسم','Machine Lateral Raise'),
E('Overhead Cable Extension','ترايسبس فوق الرأس','ترايسبس',3,10,15,90,'0-1',2.5,'إطالة كاملة','DB Overhead Extension'),
E('Triceps Pushdown','ترايسبس بوش داون','ترايسبس',3,10,15,75,'0-1',2.5,'المرفقان ملاصقان','Machine Dip')]},
{name:'سحب وبطن',ex:[
E('Barbell Row','تجديف بالبار','ظهر',4,6,10,150,'1-2',2.5,'جذع ثابت','Seated Cable Row'),
E('Lat Pulldown','سحب علوي','ظهر',3,10,12,120,'1',2.5,'اسحب نحو الترقوة','Single-Arm Pulldown'),
E('Straight-Arm Pulldown','سحب بذراع مفرودة','ظهر',2,12,15,90,'1',2.5,'ركّز على المجانص','Dumbbell Pullover'),
E('Reverse Pec Deck','تفتيح خلفي','كتف خلفي',4,12,20,75,'0-1',2.5,'لا تبالغ في ضم اللوحين','Face Pull'),
E('Dumbbell Shrug','ترابيس دمبل','ترابيس',3,10,15,90,'1',2,'ارفع دون تدوير','Machine Shrug'),
E('Incline DB Curl','بايسبس مائل','بايسبس',3,10,15,90,'0-1',1,'إطالة كاملة','Preacher Curl'),
E('Hammer Curl','هامر كيرل','بايسبس',3,8,12,90,'1',2,'للعضدية والساعد','Rope Hammer Curl'),
E('Wrist Curl','ثني الرسغ','ساعد',3,12,20,60,'0-1',2.5,'مدى كامل','Reverse Wrist Curl'),
E('Hanging Leg Raise','رفع أرجل معلق','بطن',3,10,15,90,'1',2.5,'لف الحوض لأعلى','Ab Wheel')]}];
const POOL=[['Machine Lateral Raise','رفرفة جانبية جهاز','كتف جانبي'],['Low-to-High Cable Fly','تفتيح من أسفل','صدر'],['Preacher Curl','بايسبس ارتكاز','بايسبس'],['Rope Pushdown','ترايسبس حبل','ترايسبس'],['Face Pull','فيس بول','كتف خلفي'],['Seated Cable Row','تجديف كابل','ظهر'],['Reverse Curl','كيرل عكسي','ساعد']].map(([en,ar,m])=>E(en,ar,m,3,10,15,75,'1',2.5,''));
const ALL=[...DAYS.flatMap(d=>d.ex),...POOL];
const exBy=id=>ALL.find(x=>x.id===id)||ALL.find(x=>x.alt===id);

const score=(x,sets,bw=83)=>Math.max(...sets.map(([w,r])=>{const l=w+(x.bw?bw:0);return l>0?l*(1+r/30):r}));
const maxW=s=>Math.max(...s.map(v=>v[0]));
function next(x,hist,bw,rg){
 const a=hist.at(-1),b=hist.at(-2);
 if(!a)return null;
 const low=s=>s.some(v=>v[1]<x.lo);
 if(rg&&(rg[0]!==x.lo||rg[1]!==x.hi)&&(x.bw||maxW(a)>0)&&a.some(v=>v[1]<x.lo||v[1]>x.hi)){
  const w=Math.max(0,Math.round((score(x,a,bw)/(1+(x.lo+1)/30)-(x.bw?bw||83:0))/x.inc)*x.inc);
  return{code:'keep',msg:'تغيّر نطاق العدات: هذا وزن تقديري جديد',sets:a.map(()=>[w,x.lo])}}
 if(a.length>=x.s&&a.every(v=>v[1]>=x.hi))
  return{code:'up',msg:`زد الوزن ${x.inc} كجم وابدأ من ${x.lo} عدات`,sets:a.map(v=>[v[0]+x.inc,x.lo])};
 if(b&&low(a)&&low(b)&&maxW(a)>=maxW(b))
  return{code:'down',msg:'خفّض الوزن قليلًا',sets:a.map(v=>[Math.max(0,Math.min(v[0]-x.inc,Math.round(v[0]*.93/x.inc)*x.inc)),x.lo])};
 if(b&&maxW(a)===maxW(b)&&score(x,a,bw)<score(x,b,bw)*.96)
  return{code:'hold',msg:'تراجع الأداء: حافظ على الوزن واستعد أرقامك السابقة',sets:b};
 return{code:low(a)?'keep':'reps',msg:low(a)?'حافظ على الوزن حتى تبلغ الحد الأدنى':'نفس الوزن، وزد عدة في كل مجموعة',sets:a.map(v=>[v[0],v[1]<x.lo?x.lo:Math.min(x.hi,v[1]+1)])};
}
const diff=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/864e5);
function readiness(log,muscles,today,muscleOf=i=>exBy(i)?.m){
 const w=log.filter(e=>e.type==='w'),last=w.at(-1);
 if(!last)return'جاهز: ابدأ أول جلسة';
 if(last.date===today)return'أنهيت تمرين اليوم، والباقي استشفاء';
 let streak=0;while(w.some(e=>diff(today,e.date)===streak+1))streak++;
 if(streak>=3)return'تمرنت 3 أيام متتالية أو أكثر: الأفضل راحة اليوم';
 if(streak&&muscles.length){const done=new Set(Object.keys(last.ex).map(muscleOf));
  if(muscles.filter(m=>done.has(m)).length/muscles.length>.4)return'تداخل كبير مع تمرين أمس: الراحة أفضل';}
 return'مناسب للتدريب اليوم';
}
const CODES=['SU','MO','TU','WE','TH','FR','SA'];
function ics(r,from=new Date()){
 const p=n=>String(n).padStart(2,'0'),[h,m]=r.time.split(':').map(Number),d=new Date(from);
 if(!r.days.length)return'';
 while(!r.days.includes(CODES[d.getDay()]))d.setDate(d.getDate()+1);
 const stamp=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
 const ev=(id,min,title,days)=>['BEGIN:VEVENT',`UID:${id}@hadid`,`DTSTAMP:${stamp}`,`DTSTART:${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(min/60|0)}${p(min%60)}00`,'DURATION:PT15M',`RRULE:FREQ=WEEKLY;BYDAY=${days}`,`SUMMARY:${title}`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${title}`,'TRIGGER:PT0M','END:VALARM','END:VEVENT'];
 const out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//hadid//AR'];
 for(let k=0;k<r.n;k++)out.push(...ev('r'+k,Math.min(1439,h*60+m+k*r.gap),k?'هل سجلت تمرينك؟':'موعد التمرين 🏋️',r.days.join(',')));
 out.push(...ev('goals',Math.max(0,h*60+m-120),'راجع أهداف الأسبوع في تطبيق حديد',CODES[d.getDay()]),'END:VCALENDAR');
 return out.join('\r\n');
}
if(typeof module!=='undefined')module.exports={DAYS,next,score,readiness,ics};
