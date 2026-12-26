const EQ={B:'بار',D:'دمبل',C:'كابل',M:'جهاز',W:'وزن الجسم'},INC={B:2.5,D:2,C:2.5,M:5,W:2.5};
const LIMITS={'صدر':[10,20],'ظهر':[10,22],'كتف أمامي':[0,12],'كتف جانبي':[8,22],'كتف خلفي':[4,18],'ترابيس':[0,12],'بايسبس':[6,18],'ترايسبس':[6,18],'ساعد':[2,14],'فخذ أمامي':[8,18],'فخذ خلفي':[6,16],'مؤخرة':[0,14],'سمانة':[4,16],'بطن':[6,20]},MUSCLES=Object.keys(LIMITS);
const LIB={};
`صدر:Barbell Bench Press=B,Dumbbell Bench Press=D,Incline DB Press=D,Incline Barbell Press=B,Incline Smith Press=M,Machine Chest Press=M,Pec Deck=M,Cable Fly=C,Low-to-High Cable Fly=C,Weighted Dips=W,Push-Up=W;ظهر:Weighted Pull-Up=W,Lat Pulldown=C,Neutral-Grip Pulldown=C,Single-Arm Pulldown=C,Straight-Arm Pulldown=C,Barbell Row=B,T-Bar Row=B,Seated Cable Row=C,Chest-Supported Row=M,One-Arm DB Row=D,Dumbbell Pullover=D;كتف أمامي:Seated DB Shoulder Press=D,Machine Shoulder Press=M,Barbell Overhead Press=B,Arnold Press=D;كتف جانبي:Dumbbell Lateral Raise=D,Cable Lateral Raise=C,Machine Lateral Raise=M,Upright Row=B;كتف خلفي:Reverse Pec Deck=M,Face Pull=C,Reverse DB Fly=D;ترابيس:Dumbbell Shrug=D,Barbell Shrug=B,Machine Shrug=M;بايسبس:EZ-Bar Curl=B,Cable Curl=C,Incline DB Curl=D,Preacher Curl=M,Hammer Curl=D,Rope Hammer Curl=C;ترايسبس:EZ Skull Crusher=B,Close-Grip Bench Press=B,Overhead Cable Extension=C,DB Overhead Extension=D,Triceps Pushdown=C,Rope Pushdown=C,Machine Dip=M;ساعد:Wrist Curl=B,Reverse Wrist Curl=B,Reverse Curl=B;فخذ أمامي:Back Squat=B,Front Squat=B,Hack Squat=M,Leg Press=M,Bulgarian Split Squat=D,Leg Extension=M,Sissy Squat=W;فخذ خلفي:Romanian Deadlift=B,Dumbbell RDL=D,Seated Leg Curl=M,Lying Leg Curl=M;مؤخرة:Hip Thrust=B,Cable Glute Kickback=C;سمانة:Standing Calf Raise=M,Seated Calf Raise=M;بطن:Cable Crunch=C,Machine Crunch=M,Hanging Leg Raise=W,Ab Wheel=W`.split(';').forEach(g=>{const[m,l]=g.split(':');l.split(',').forEach(v=>{const[id,eq]=v.split('='),d=ALL.find(x=>x.id===id);LIB[id]={id,en:id,ar:d?.ar||id,m,eq,inc:d?.inc||INC[eq],bw:d?.bw||id==='Weighted Dips',note:d?.note||''}})});

const lib=id=>S.custom?.[id]||LIB[id]||{id,en:id,ar:id,m:'أخرى',inc:2.5,note:''};
const slot=(id,x={})=>({id,s:x.s||3,lo:x.lo||8,hi:x.hi||12,rest:x.rest||90,rir:x.rir||'1'});
const fresh=(sub={})=>({next:0,days:[...DAYS.map(d=>({name:d.name,ex:d.ex.map(x=>slot(sub[x.id]?x.alt:x.id,x))})),{name:'اليوم الخامس',opt:true,ex:POOL.slice(0,5).map(x=>slot(x.id,x))}]});
function migrate(){S.custom??={};if(!S.programs){S.programs={'برنامجي':{...fresh(S.sub),next:S.next||0}};S.active='برنامجي'}}
const P=()=>S.programs[S.active];
const after=i=>{const D=P().days;for(let k=1;k<=D.length;k++){const j=(+i+k)%D.length;if(!D[j].opt)return j}return 0};
const isCore=e=>!(e.opt??e.day===4);
const slotOf=id=>P().days.flatMap(d=>d.ex).find(s=>s.id===id)||slot(id,ALL.find(x=>x.id===id));
const clean=s=>String(s).replace(/[<>"'&]/g,'').trim();

let exp='',pick=null,drag=null;
const opts=(list,sel)=>list.map(([v,t])=>`<option value="${v}" ${v==sel?'selected':''}>${t}</option>`).join('');
const mus=()=>MUSCLES.map(m=>[m,m]);
function weekSets(){const o={};P().days.filter(d=>!d.opt).forEach(d=>d.ex.forEach(s=>{const x=lib(s.id);o[x.m]=(o[x.m]||0)+s.s;if(x.m2)o[x.m2]=(o[x.m2]||0)+s.s/2}));return o}
const volCard=()=>{const v=weekSets();return`<section><h3>المجموعات لكل عضلة في الدورة</h3><small>دون الأيام الاختيارية. الحدود إرشادية.</small><br>${MUSCLES.map(m=>{const n=v[m]||0,[a,b]=LIMITS[m];return`<span class="chip ${n<a?'hold':n>b?'down':''}">${m}: ${n}${n<a?' (منخفض)':n>b?' (مرتفع)':''}</span>`}).join('')}</section>`};

const row=(d,j,s)=>{const k=d+'-'+j,at=`data-d="${d}" data-i="${j}"`;return`<div class="row" data-i="${j}"><span class="grip">☰</span> <bdi>${lib(s.id).en}</bdi> <small>${ltr(s.s+'×'+s.lo+'-'+s.hi)}</small> <button data-e="exp" data-x="${k}">تعديل</button>${exp===k?`<div>${[['s','مجموعات'],['lo','أقل عدات'],['hi','أعلى عدات'],['rest','راحة بالثواني'],['rir','RIR']].map(([f,l])=>`<label>${l} <input size="4" data-p="${f}" ${at} value="${s[f]}"></label> `).join('')}<select data-p="move" ${at}><option value="">انقل إلى…</option>${P().days.map((y,n)=>n!==d&&!y.off?`<option value="${n}">${n+1}. ${y.name}</option>`:'').join('')}</select> <button data-e="rep" ${at}>استبدال</button> <button data-e="delx" ${at}>حذف التمرين</button></div>`:''}</div>`};

const results=()=>{const{m,eq,q=''}=pick;return Object.values({...LIB,...S.custom}).filter(x=>(!m||x.m===m)&&(!eq||x.eq===eq)&&(x.en+x.ar).toLowerCase().includes(q.toLowerCase())).map(x=>`<button data-e="choose" data-x="${x.id}"><bdi>${x.en}</bdi> <small>${x.m}، ${EQ[x.eq]}</small></button>`).join('')||'<p>لا نتائج. أضفه كتمرين مخصص.</p>'};
const picker=()=>`<section><h3>${pick.j===undefined?'إضافة تمرين':'استبدال <bdi>'+lib(P().days[pick.d].ex[pick.j].id).en+'</bdi>'}</h3><button data-e="close">إغلاق</button><br><input id="q" placeholder="بحث بالاسم" value="${pick.q||''}"> <select data-p="m"><option value="">كل العضلات</option>${opts(mus(),pick.m)}</select> <select data-p="eq"><option value="">كل المعدات</option>${opts(Object.entries(EQ),pick.eq)}</select><div id="res">${results()}</div></section>
<section><h3>تمرين مخصص</h3><input id="cn" placeholder="اسم التمرين"><br><label>العضلة <select id="cm">${opts(mus(),pick.m)}</select></label> <label>ثانوية <select id="cm2"><option value="">لا يوجد</option>${opts(mus())}</select></label><br><select id="ct"><option>مركب</option><option>عزل</option></select> <select id="ce">${opts(Object.entries(EQ))}</select> <button data-e="custom">أضف التمرين</button></section>`;

const vPlan=()=>pick?picker():`<section><label>النسخة <select data-p="active">${opts(Object.keys(S.programs).map(n=>[n,n]),S.active)}</select></label><br><button data-e="copy">نسخ البرنامج</button> <button data-e="delp">حذف النسخة</button> <button data-e="orig">استعادة الأصلي</button></section>${volCard()}
${P().days.map((d,i)=>{const at=`data-d="${i}"`;return`<section><h3>${i+1}. ${d.name}${d.opt?' (اختياري)':''}</h3><button data-e="ren" ${at}>تسمية</button> <button data-e="up" ${at} aria-label="تقديم اليوم">▲</button> ${d.off?'':`<button data-e="opt" ${at}>${d.opt?'اجعله أساسيًا':'اجعله اختياريًا'}</button>`} <button data-e="deld" ${at}>حذف اليوم</button>
<div class="list" data-d="${i}">${d.ex.map((s,j)=>row(i,j,s)).join('')}</div>${d.off?'':`<button data-e="add" ${at}>إضافة تمرين</button>${d.opt?` <button data-e="sug" ${at}>اقترح حسب أدائي</button>`:''}`}</section>`}).join('')}
<button data-e="addd">إضافة يوم تدريب</button> <button data-e="addr">إضافة يوم راحة</button>`;

function choose(id){const day=P().days[pick.d];
 if(pick.j===undefined)day.ex.push(slot(id,ALL.find(x=>x.id===id)));else day.ex[pick.j]={...day.ex[pick.j],id};
 pick=null;exp=''}
function act({e,d,i:j,x}){
 const prog=P(),D=prog.days,day=D[d],cur=D[prog.next];
 if(e==='exp')exp=exp===x?'':x;
 else if(e==='add')pick={d};
 else if(e==='rep')pick={d,j,m:lib(day.ex[j].id).m};
 else if(e==='close')pick=null;
 else if(e==='choose')choose(x);
 else if(e==='custom'){const n=clean($('#cn').value),eq=$('#ce').value;
  if(!n)return !!alert('اكتب اسم التمرين');if(LIB[n]||S.custom[n])return !!alert('الاسم موجود بالفعل');
  S.custom[n]={id:n,en:n,ar:n,m:$('#cm').value,m2:$('#cm2').value,type:$('#ct').value,eq,inc:INC[eq],note:''};choose(n)}
 else if(e==='delx'){if(confirm('حذف التمرين من هذا اليوم؟ سجله يبقى محفوظًا')){day.ex.splice(j,1);exp=''}}
 else if(e==='ren')day.name=clean(prompt('اسم اليوم',day.name)||'')||day.name;
 else if(e==='opt')day.opt=!day.opt;
 else if(e==='up'&&d>0){[D[d-1],D[d]]=[D[d],D[d-1]];exp=''}
 else if(e==='deld'){if(confirm('حذف هذا اليوم؟ سجل تمارينه يبقى محفوظًا')){D.splice(d,1);exp=''}}
 else if(e==='addd')D.push({name:'يوم جديد',ex:[]});
 else if(e==='addr')D.push({name:'راحة',off:true,ex:[]});
 else if(e==='sug'){const t=trends(),list=[...POOL].sort((a,b)=>(t[a.m]??0)-(t[b.m]??0)).slice(0,5);
  if(confirm('استبدال تمارين هذا اليوم بالمقترح؟\n'+list.map(p=>p.en).join('\n')))day.ex=list.map(p=>slot(p.id,p))}
 else if(e==='copy'){const n=clean(prompt('اسم النسخة الجديدة')||'');if(n&&!S.programs[n]){S.programs[n]=structuredClone(prog);S.active=n}}
 else if(e==='delp'){if(Object.keys(S.programs).length<2)return !!alert('لا يمكن حذف النسخة الوحيدة');if(confirm('حذف النسخة '+S.active+'؟')){delete S.programs[S.active];S.active=Object.keys(S.programs)[0]}}
 else if(e==='orig'){let n='الأصلي',k=2;while(S.programs[n])n='الأصلي '+k++;S.programs[n]=fresh();S.active=n}
 if(P()===prog){let n=D.indexOf(cur);if(n<0||D[n].opt)n=D.findIndex(y=>!y.opt);prog.next=Math.max(0,n)}
 sel=null;save()}
function change(el){const{p,d,i:j}=el.dataset;
 if(p==='active'){S.active=el.value;exp='';sel=null;return}
 if(p==='m'||p==='eq'){pick[p]=el.value;return}
 const day=P().days[d],s=day.ex[j];
 if(p==='move'){if(el.value!=='')P().days[el.value].ex.push(...day.ex.splice(j,1));exp='';return}
 if(p==='rir'){s.rir=clean(el.value)||'1';return}
 const n=Math.round(+el.value);if(n>0){s[p]=n;if(s.hi<s.lo)s[p==='lo'?'hi':'lo']=n}}

addEventListener('pointerdown',e=>{if(e.target.classList.contains('grip')){drag=e.target.closest('.row');e.preventDefault()}});
addEventListener('pointermove',e=>{if(!drag)return;scrollBy(0,e.clientY<70?-14:e.clientY>innerHeight-130?14:0);const o=document.elementFromPoint(e.clientX,e.clientY)?.closest('.row');if(!o||o===drag||o.parentNode!==drag.parentNode)return;
 const down=o.compareDocumentPosition(drag)&2;let n;do{n=down?drag.nextElementSibling:drag.previousElementSibling;drag.parentNode.insertBefore(n,down?drag:drag.nextSibling)}while(n!==o)});
const drop=()=>{if(!drag)return;const list=drag.parentNode,day=P().days[list.dataset.d];day.ex=[...list.children].map(r=>day.ex[r.dataset.i]);drag=null;exp='';save();render()};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
