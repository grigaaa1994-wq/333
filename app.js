
/* ══ DATA LAYER ══ */
const DB={
  get e(){return JSON.parse(localStorage.getItem('v4e')||'[]')},
  set e(v){localStorage.setItem('v4e',JSON.stringify(v))},
  get c(){return JSON.parse(localStorage.getItem('v4c')||'[]')},
  set c(v){localStorage.setItem('v4c',JSON.stringify(v))},
  get s(){return JSON.parse(localStorage.getItem('v4s')||'{}')},
  set s(v){localStorage.setItem('v4s',JSON.stringify(v))},
  get ob(){return localStorage.getItem('v4ob')==='1'},
  set ob(v){localStorage.setItem('v4ob',v?'1':'0')},
};

/* ══ STATE ══ */
const A={
  cur:'s-welcome', hist:[], inApp:false,
  pendingType:null, pendingFrom:null,
  selType:null, selInt:null, helpedBy:[],
  editEntryId:null, editContactId:null, selectedDate:null,
  entrySource:null, entryReturnDate:null, highlightEntryId:null,
  calM:new Date().getMonth(), calY:new Date().getFullYear(),
  gStep:0, calmDur:3, calmInt:null,
  breathT:{}, bpTech:null, bpTimer:null, bpPhaseT:null, bpPhase:0, bpCycles:0,
  sndPlaying:null, quietInt:null, retType:null,
  lastAction:null, // {type:'breathing'|'grounding', tech?:'66'}
};

/* ══ BREATH ENGINE ══ */
function startBreath(ms,lId,cId,anim){
  stopBreath(lId);
  const l=document.getElementById(lId),c=document.getElementById(cId);
  if(!l||!c)return;
  l.style.transition='opacity .32s ease';
  c.style.animation=`${anim} ${ms/1000}s ease-in-out infinite`;
  const tick=()=>{l.style.opacity='1';l.textContent='Вдох…';setTimeout(()=>{l.style.opacity='0';setTimeout(()=>{l.textContent='Выдох…';l.style.opacity='1'},330)},ms/2-330)};
  tick();A.breathT[lId]=setInterval(tick,ms);
}
function stopBreath(id){clearInterval(A.breathT[id]);delete A.breathT[id];}

/* ══ BREATHING TECHS ══ */
const TECHS={
  simple:{name:'Простое дыхание',   phases:[{t:'Вдох',d:3},{t:'Выдох',d:5}],           anim:'bf', ms:8000},
  66:    {name:'6 на 6',             phases:[{t:'Вдох',d:6},{t:'Выдох',d:6}],           anim:'b66',ms:12000},
  square:{name:'Квадратное дыхание', phases:[{t:'Вдох',d:4},{t:'Задержка',d:4},{t:'Выдох',d:4},{t:'Задержка',d:4}],anim:'bf',ms:16000},
  478:   {name:'Дыхание 4-7-8',      phases:[{t:'Вдох',d:4},{t:'Задержка',d:7},{t:'Выдох',d:8}],anim:'b478',ms:19000},
};
function startBreathing(key){
  A.bpTech=TECHS[key]||TECHS.simple;A.bpCycles=0;A.bpPhase=0;
  A.lastAction={type:'breathing',tech:key};
  // persist last used technique
  DB.s={...DB.s, lastBreathingTech:key, breathCount:{...((DB.s.breathCount)||{}), [key]:((DB.s.breathCount||{})[key]||0)+1}};
  navigate('s-breathing-player');
}
function initBreathPlayer(){
  const t=A.bpTech;
  document.getElementById('bp-name').textContent=t.name;
  document.getElementById('bp-done').style.display='none';
  document.getElementById('bp-feedback').style.display='none';
  document.getElementById('bp-pause-btn').textContent='⏸ Пауза';
  bpPaused=false;
  document.getElementById('bp-cycles').textContent='Циклов: 0';
  const c=document.getElementById('cbp');
  if(c)c.style.animation=`${t.anim} ${t.ms/1000}s ease-in-out infinite`;
  runPhase();
}
function runPhase(){
  clearTimeout(A.bpPhaseT);
  const p=A.bpTech.phases[A.bpPhase%A.bpTech.phases.length];
  const pe=document.getElementById('bp-phase'),ce=document.getElementById('bp-count');
  if(pe)pe.textContent=p.t;
  let s=p.d;if(ce)ce.textContent=s;
  A.bpTimer=setInterval(()=>{s--;if(ce)ce.textContent=s>0?s:'';if(s<=0){
    clearInterval(A.bpTimer);A.bpPhase++;
    if(A.bpPhase%A.bpTech.phases.length===0){
      A.bpCycles++;
      const el=document.getElementById('bp-cycles');
      if(el)el.textContent=`Циклов: ${A.bpCycles}`;
      if(A.bpCycles>=3){
        document.getElementById('bp-done').style.display='block';
        document.getElementById('bp-feedback').style.display='block';
        // update hint to success message
        const hint=document.getElementById('bp-hint');
        if(hint){hint.style.opacity='0';setTimeout(()=>{hint.textContent='Ты справляешься 💙';hint.style.opacity='1';},400);}
      }
    }
    A.bpPhaseT=setTimeout(runPhase,400);
  }},1000);
}
function stopBreathPlayer(){clearInterval(A.bpTimer);clearTimeout(A.bpPhaseT);goBack();}

/* ══ NAVIGATION ══ */
function navigate(target,push=true){
  if(!document.getElementById(target)||A.cur===target)return;
  if(push)A.hist.push(A.cur);
  const cur=document.getElementById(A.cur),dst=document.getElementById(target);
  if(A.cur==='s-welcome')stopBreath('l1');
  if(A.cur==='s-panic'){stopBreath('l3');stopPanicPresence();}
  if(A.cur==='s-calm-timer'){stopBreath('lc');stopCalmTimer();}
  if(A.cur==='s-breathing-player'){clearInterval(A.bpTimer);clearTimeout(A.bpPhaseT);bpPaused=false;const c=document.getElementById('cbp');if(c)c.style.animationPlayState='running';}
  if(A.cur==='s-stop'){clearInterval(stopInt);}
  if(A.cur==='s-quiet')stopQuietTimer();
  cur.style.transition='opacity .38s ease';cur.style.opacity='0';
  setTimeout(()=>{
    cur.classList.remove('active');
    A.cur=target;
    dst.classList.add('active');
    dst.style.opacity='';
    // trigger entry animation
    dst.classList.remove('anim');void dst.offsetWidth;dst.classList.add('anim');
    onEnter(target);
  },400);
}
function goBack(){
  const p=A.hist.pop();
  if(p){navigate(p,false);return;}
  if(!A.inApp) navigate('s-welcome',false);
  else navigate('s-home',false);
}

const MAIN=['s-home','s-calendar','s-recovery-home','s-progress','s-settings','s-sounds','s-contacts','s-life-mode','s-rec-rules'];
function onEnter(id){
  const isM=MAIN.includes(id);
  const nav=document.getElementById('nav');
  if((isM||A.inApp)&&nav) nav.classList.add('on');
  if(id==='s-welcome'){setTimeout(()=>{document.getElementById('w-txt')?.classList.add('on');document.getElementById('w-hint')?.classList.add('on');},400);startBreath(4500,'l1','c1','bf');}
  if(id==='s-checkin')initCheckin();
  if(id==='s-panic'){startBreath(6000,'l3','c3','bs2');initPanicPresence();}
  if(id==='s-breathing-player')initBreathPlayer();
  if(id==='s-calm-timer')initCalmTimer();
  if(id==='s-home'){A.inApp=true;setNB('home');refreshHome();}
  if(id==='s-recovery-home'){setNB('recovery');renderRecoveryHome();}
  if(id==='s-rec-rules')renderRulesScreen();
  if(id==='s-rec-rule-create'){const t=document.getElementById('rule-title');const n=document.getElementById('rule-note');if(t)t.value='';if(n)n.value='';}
  if(id==='s-today')renderToday();
  if(id==='s-helps')renderHelps();
  if(id==='s-emergency')renderEmergencyPlan();
  if(id==='s-life-mode')initLifeModeScreen();
  if(id==='s-calendar'){setNB('calendar');renderCal();}
  if(id==='s-progress'){setNB('progress');renderProgress();}
  if(id==='s-settings'){setNB('settings');loadSettings();}
  if(id==='s-contacts')renderContacts();
  if(id==='s-sounds')setNB('settings');
  if(id==='s-create-entry')initCreateEntry();
  if(id==='s-add-contact')initContactForm();
  if(id==='s-grounding-step')renderGStep();
  if(id==='s-day-details')renderDD();
  if(id==='s-quiet')initQuiet();
  if(id==='s-stop'){clearInterval(stopInt);initStopTimer();}
  if(id==='s-self-voice')initSelfVoice();
  if(id==='s-return-scenario')initReturnScenario();
  if(id==='s-return-step')initReturnStep();
}

/* ══ ONBOARDING ══ */
function goOb(step){
  // navigate between onboarding screens without pushing history
  const screens={2:'s-ob2',3:'s-ob3',4:'s-ob4'};
  const target=screens[step];
  if(!target)return;
  const cur=document.getElementById(A.cur);
  cur.style.transition='opacity .35s ease';cur.style.opacity='0';
  setTimeout(()=>{cur.classList.remove('active');A.cur=target;document.getElementById(target).classList.add('active');document.getElementById(target).style.opacity='';},360);
}
function completeOnboarding(){DB.ob=true;navigate('s-checkin');}
function skipToApp(){DB.ob=true;navigate('s-home');}

/* ══ CHECKIN ══ */
function initCheckin(){
  document.querySelectorAll('#ci-cards .sc').forEach(c=>{c.classList.remove('in');void c.offsetWidth;c.style.animationDelay=(c.dataset.d||0)+'ms';c.classList.add('in');});
  setTimeout(()=>document.getElementById('ci-hint')?.classList.add('on'),700);
}
function choose(s){
  A.pendingType=s;A.selType=s;A.pendingFrom=s+'_flow';
  navigate({panic:'s-panic',anxiety:'s-anxiety',sadness:'s-sadness',overwhelm:'s-overwhelm',calm:'s-calm'}[s]);
}

/* ══ CALM TIMER ══ */
let cSecs=180;
function startCalm(m){A.calmDur=m;navigate('s-calm-timer');}
function initCalmTimer(){
  cSecs=A.calmDur*60;updCT();
  startBreath(4500,'lc','cc','bf');
  document.getElementById('ct-done').style.display='none';
  A.calmInt=setInterval(()=>{cSecs--;updCT();if(cSecs<=0){clearInterval(A.calmInt);document.getElementById('ct-done').style.display='block';}},1000);
}
function updCT(){const el=document.getElementById('ct-disp');if(el)el.textContent=`${Math.floor(cSecs/60)}:${String(cSecs%60).padStart(2,'0')}`;}
function stopCalmTimer(){clearInterval(A.calmInt);}
function stopCalm(){stopCalmTimer();stopBreath('lc');navigate('s-home');}

/* ══ QUIET MODE ══ */
function initQuiet(){
  stopQuietTimer();
  document.getElementById('quiet-countdown').textContent='';
}
function startQuietTimer(mins){
  stopQuietTimer();
  if(mins===0){document.getElementById('quiet-countdown').textContent='Таймер выключен — просто побудь здесь';return;}
  let s=mins*60;
  document.getElementById('quiet-countdown').textContent=fmtTime(s);
  A.quietInt=setInterval(()=>{s--;document.getElementById('quiet-countdown').textContent=fmtTime(s);if(s<=0){stopQuietTimer();toast('Время вышло. Как ты?');}},1000);
}
function stopQuietTimer(){clearInterval(A.quietInt);A.quietInt=null;}
function fmtTime(s){return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;}

/* ══ ONE SMALL STEP ══ */
function doneStep(action){
  document.getElementById('step-done-text').textContent=`«${action}» — ты сделал шаг`;
  navigate('s-step-done');
}
/* ══════════════════════════════
   PANIC PRESENCE SYSTEM
══════════════════════════════ */
/* ══════════════════════════════
   PANIC PRESENCE SYSTEM (TIMED)
══════════════════════════════ */
const PRESENCE_MSGS=[
  'Давай просто вдох',    // 0s
  'Я рядом',              // 8s
  'Ты не один',           // 16s
  'Можно не спешить',     // 24s
  'Ничего больше не нужно', // 32s
  'Ты в безопасности',    // 40s
  'Это состояние пройдёт',// 48s
  'Я здесь',              // 56s
];
let panicPresInt=null,panicTimers=[],panicNoCount=0;

function initPanicPresence(){
  // clear everything
  panicTimers.forEach(clearTimeout);panicTimers=[];
  clearInterval(panicPresInt);panicNoCount=0;
  // reset all timed elements
  ['panic-relief','panic-next','panic-sos','panic-thought'].forEach(id=>{
    const el=document.getElementById(id);
    if(el){el.style.display='none';el.style.opacity='0';}
  });
  const el=document.getElementById('p3s');
  if(el){el.style.opacity='0';el.textContent=PRESENCE_MSGS[0];}

  // — 0–2s: only circle, nothing else
  // — 2s: first presence message fades in
  panicTimers.push(setTimeout(()=>{if(el)el.style.opacity='1';},2000));

  // — rotate presence every 8s
  let msgIdx=0;
  panicPresInt=setInterval(()=>{
    if(!el||!document.getElementById('s-panic').classList.contains('active'))return;
    el.style.opacity='0';
    setTimeout(()=>{
      msgIdx=(msgIdx+1)%PRESENCE_MSGS.length;
      el.textContent=PRESENCE_MSGS[msgIdx];
      el.style.opacity='1';
    },500);
  },8000);

  // — 25s: relief check appears (fade in)
  panicTimers.push(setTimeout(()=>{
    if(!document.getElementById('s-panic').classList.contains('active'))return;
    showPanicEl('panic-relief');
  },25000));

  // — 40s: SOS button appears
  panicTimers.push(setTimeout(()=>{
    if(!document.getElementById('s-panic').classList.contains('active'))return;
    showPanicEl('panic-sos');
  },40000));
}

function showPanicEl(id){
  const el=document.getElementById(id);
  if(!el)return;
  el.style.display='block';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.opacity='1';}));
}
function hidePanicEl(id){
  const el=document.getElementById(id);
  if(!el)return;
  el.style.opacity='0';
  setTimeout(()=>{el.style.display='none';},700);
}

function stopPanicPresence(){
  panicTimers.forEach(clearTimeout);panicTimers=[];
  clearInterval(panicPresInt);
}

function panicBranch(val){
  hidePanicEl('panic-relief');
  if(val==='yes'){
    stopPanicPresence();
    // show success message on circle area
    const el=document.getElementById('p3s');
    if(el){el.style.opacity='0';setTimeout(()=>{el.textContent='Ты справился 💙';el.style.opacity='1';},400);}
    // after 2.5s go to success screen
    setTimeout(()=>navigate('s-after-panic'),2500);
  } else {
    panicNoCount++;
    if(panicNoCount===1){
      // first "no" → show one next step, hide relief
      showPanicEl('panic-next');
      // show thought card after another 15s if still on screen
      panicTimers.push(setTimeout(()=>{
        if(document.getElementById('s-panic').classList.contains('active'))showPanicEl('panic-thought');
      },15000));
    } else {
      // second "no" → immediately show thought card + SOS
      showPanicEl('panic-thought');
      showPanicEl('panic-sos');
    }
  }
}

function doneStop(){navigate('s-one-step');}

/* Stop screen timer */
let stopInt=null;
function initStopTimer(){
  clearInterval(stopInt);
  let s=10;
  const ring=document.getElementById('stop-ring');
  const cnt=document.getElementById('stop-count');
  const btn=document.getElementById('stop-done-btn');
  if(!ring)return;
  const circ=2*Math.PI*34; // 213.6
  ring.style.strokeDashoffset='0';
  if(cnt)cnt.textContent=s;
  if(btn){btn.disabled=true;btn.style.opacity='.5';}
  stopInt=setInterval(()=>{
    s--;
    if(cnt)cnt.textContent=s;
    if(ring)ring.style.strokeDashoffset=`${circ*(10-s)/10}`;
    if(s<=0){
      clearInterval(stopInt);
      if(btn){btn.disabled=false;btn.style.opacity='1';}
    }
  },1000);
}

/* Breathing player pause */
let bpPaused=false;
function toggleBpPause(){
  bpPaused=!bpPaused;
  const btn=document.getElementById('bp-pause-btn');
  const cir=document.getElementById('cbp');
  if(bpPaused){
    clearInterval(A.bpTimer);clearTimeout(A.bpPhaseT);
    if(cir)cir.style.animationPlayState='paused';
    if(btn)btn.textContent='▶ Продолжить';
  } else {
    if(cir)cir.style.animationPlayState='running';
    if(btn)btn.textContent='⏸ Пауза';
    runPhase();
  }
}

/* Breathing feedback */
function bpFeedback(val){
  if(val==='yes'){toast('Рады, что помогло 💙');showSave(null);}
  else {
    toast('Можно попробовать заземление или контакты');
    document.getElementById('bp-feedback').style.display='none';
  }
}

/* ══ GROUNDING ══ */
const GSTEPS=[
  {n:5,ico:'👀',t:'Назови 5 вещей, которые ты видишь',h:'Просто смотри вокруг и замечай'},
  {n:4,ico:'✋',t:'Назови 4 вещи, которые ты можешь потрогать',h:'Пол, стул, одежда, поверхность рядом'},
  {n:3,ico:'👂',t:'Назови 3 звука, которые ты слышишь',h:'Тихие звуки тоже считаются'},
  {n:2,ico:'👃',t:'Назови 2 запаха, которые замечаешь',h:'Можно представить приятный запах'},
  {n:1,ico:'💙',t:'Назови 1 ощущение, на которое можешь опереться',h:'Дыхание, тепло, поверхность под ногами'},
];
function startGrounding(){A.gStep=0;A.lastAction={type:'grounding'};navigate('s-grounding-step');}
function renderGStep(){
  const s=GSTEPS[A.gStep];
  document.getElementById('g-prog').innerHTML=GSTEPS.map((_,i)=>`<div class="gd ${i<A.gStep?'done':i===A.gStep?'cur':''}"></div>`).join('');
  document.getElementById('g-content').innerHTML=`<div class="gn">${s.n}</div><div style="font-size:40px">${s.ico}</div><h2 style="font-size:22px;font-weight:700;color:var(--t1);line-height:1.3;max-width:300px">${s.t}</h2><p class="spt">${s.h}</p>`;
  document.getElementById('g-next').textContent=A.gStep<4?'Дальше':'Завершить';
}
function groundingNext(){if(A.gStep<4){A.gStep++;renderGStep();}else navigate('s-grounding-result');}

/* ══ SAVE FLOW ══ */
// type=null means don't pre-set (grounding result case)
// from=string is createdFrom value
function showSave(type, from){
  if(type) A.pendingType=type;
  if(from) A.pendingFrom=from;
  navigate('s-save-prompt');
}
function openCreateEntry(dk, from){
  A.editEntryId=null;
  if(from) A.pendingFrom=from;
  A.selectedDate=dk||todayKey();
  // track source for context-aware save
  A.entrySource=from||'manual';
  A.entryReturnDate=dk||todayKey();
  navigate('s-create-entry');
}
function openEditEntry(id){
  A.editEntryId=id;
  const e=DB.e.find(x=>x.id===id);if(!e)return;
  A.selType=e.type;A.selInt=e.intensity;A.helpedBy=[...(e.helpedBy||[])];A.selectedDate=e.dateKey;
  // edit always returns to day details
  A.entrySource='day_details';
  A.entryReturnDate=e.dateKey;
  navigate('s-create-entry');
}
function initCreateEntry(){
  const isE=!!A.editEntryId;
  document.getElementById('e-title').textContent=isE?'Редактировать запись':'Сохранить состояние';
  // header secondary button label
  const topBtn=document.getElementById('e-save-top');
  const mainBtn=document.getElementById('e-save-btn');
  const label=isE?'Сохранить изменения':(A.entrySource==='calendar'||A.entrySource==='day_details'?'Сохранить запись':'Сохранить');
  if(topBtn) topBtn.textContent=label;
  if(mainBtn) mainBtn.textContent=label;
  document.getElementById('e-del').style.display=isE?'block':'none';
  if(!isE){A.selType=A.pendingType;A.selInt=null;A.helpedBy=[];}
  document.querySelectorAll('#s-create-entry [data-type]').forEach(b=>b.classList.toggle('sel',b.dataset.type===A.selType));
  const dt=isE?new Date(DB.e.find(x=>x.id===A.editEntryId)?.startedAt||Date.now()):new Date();
  document.getElementById('e-date').value=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
  document.getElementById('e-time').value=`${String(dt.getHours()).padStart(2,'0')}:${String(dt.getMinutes()).padStart(2,'0')}`;
  document.querySelectorAll('.ib').forEach(b=>b.classList.toggle('sel',parseInt(b.dataset.val)===A.selInt));
  document.querySelectorAll('.hb').forEach(b=>b.classList.toggle('sel',A.helpedBy.includes(b.dataset.value)));
  const e=isE?DB.e.find(x=>x.id===A.editEntryId):null;
  document.getElementById('e-note').value=e?.note||'';
  updateSaveBtn();
}

function updateSaveBtn(){
  const dv=document.getElementById('e-date')?.value;
  const tv=document.getElementById('e-time')?.value;
  const note=document.getElementById('e-note')?.value||'';
  const hasInput=!!(dv&&tv)||(A.selType&&A.selType!=='')||note.length>0;
  const btn=document.getElementById('e-save-btn');
  if(btn){btn.disabled=!hasInput;btn.style.opacity=hasInput?'1':'.5';}
}

function scrollToFocused(el){
  setTimeout(()=>{el.scrollIntoView({behavior:'smooth',block:'center'});},320);
}

// wrapper with loading state
function entrySave(){
  const btn=document.getElementById('e-save-btn');
  const topBtn=document.getElementById('e-save-top');
  if(btn){btn.textContent='Сохраняю…';btn.disabled=true;}
  if(topBtn){topBtn.style.opacity='.4';topBtn.style.pointerEvents='none';}
  setTimeout(()=>{
    saveEntry();
    // restore if still on screen (e.g. validation fail)
    if(document.getElementById('s-create-entry').classList.contains('active')){
      if(btn){btn.textContent='Сохранить';btn.disabled=false;}
      if(topBtn){topBtn.style.opacity='1';topBtn.style.pointerEvents='';}
    }
  },300);
}

// selType via dataset
function selType(el){A.selType=el.dataset.type;document.querySelectorAll('#s-create-entry [data-type]').forEach(b=>b.classList.remove('sel'));el.classList.add('sel');}
// selInt via dataset
function selInt(el){A.selInt=parseInt(el.dataset.val);document.querySelectorAll('.ib').forEach(b=>b.classList.remove('sel'));el.classList.add('sel');}
// helped via dataset
function togH(el){
  const v=el.dataset.value;el.classList.toggle('sel');
  A.helpedBy=el.classList.contains('sel')?[...A.helpedBy,v]:A.helpedBy.filter(x=>x!==v);
}

function saveEntry(){
  const dv=document.getElementById('e-date').value,tv=document.getElementById('e-time').value;
  // soft validation: date+time required
  if(!dv||!tv){toast('Укажи дату и время');return;}
  const startedAt=new Date(`${dv}T${tv}`).toISOString();
  const dk=dv;
  const arr=[...DB.e];
  const isE=!!A.editEntryId;
  if(isE){
    const i=arr.findIndex(x=>x.id===A.editEntryId);
    if(i>=0)arr[i]={...arr[i],type:A.selType||'calm',dateKey:dk,startedAt,intensity:A.selInt,helpedBy:[...A.helpedBy],note:document.getElementById('e-note').value,updatedAt:new Date().toISOString()};
  } else {
    const newId=Date.now().toString();
    arr.push({id:newId,type:A.selType||'calm',dateKey:dk,startedAt,intensity:A.selInt,helpedBy:[...A.helpedBy],note:document.getElementById('e-note').value,createdFrom:A.pendingFrom||'manual',wasCrisis:A.selType==='panic',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});
    A.highlightEntryId=newId; // will highlight this card in renderDD
  }
  DB.e=arr;

  const src=A.entrySource||'manual';
  const retDate=A.entryReturnDate||dk;

  // reset state
  A.editEntryId=null;
  A.entrySource=null;
  A.entryReturnDate=null;
  A.pendingFrom=null;

  // context-aware navigation
  if(src==='day_details'||isE){
    // return to day details with fresh render
    A.selectedDate=retDate;
    toast('Изменения сохранены');
    navigate('s-day-details');
  } else if(src==='calendar'||src==='manual'){
    // return to calendar, then open the day
    A.selectedDate=retDate;
    toast('Запись сохранена 📅');
    navigate('s-day-details');
  } else {
    // crisis flow — go home with warm message
    toast('Ты сделал шаг 💙');
    navigate('s-home');
  }
}

function deleteEntry(){
  if(!A.editEntryId)return;
  const retDate=A.entryReturnDate||A.selectedDate;
  DB.e=DB.e.filter(e=>e.id!==A.editEntryId);
  A.editEntryId=null;A.entrySource=null;A.entryReturnDate=null;
  toast('Запись удалена');
  // return to day details, not goBack() which may go somewhere unexpected
  if(retDate){
    A.selectedDate=retDate;
    navigate('s-day-details');
  } else {
    navigate('s-calendar');
  }
}

/* ══ CONTACTS ══ */
function initContactForm(){
  const isE=!!A.editContactId;
  document.getElementById('co-title').textContent=isE?'Редактировать контакт':'Добавить контакт';
  document.getElementById('co-del').style.display=isE?'block':'none';
  const c=isE?DB.c.find(x=>x.id===A.editContactId):null;
  document.getElementById('co-name').value=c?.name||'';
  document.getElementById('co-phone').value=c?.phone||'';
  document.getElementById('co-type').value=c?.messenger||'phone';
  document.getElementById('co-msg').value=c?.message||'Мне сейчас тяжело. Пожалуйста, побудь со мной на связи.';
}
function saveContact(){
  const name=document.getElementById('co-name').value.trim(),phone=document.getElementById('co-phone').value.trim();
  if(!name||!phone){toast('Заполни имя и телефон');return;}
  const c={id:A.editContactId||Date.now().toString(),name,phone,messenger:document.getElementById('co-type').value,message:document.getElementById('co-msg').value};
  const arr=[...DB.c];
  if(A.editContactId){const i=arr.findIndex(x=>x.id===A.editContactId);if(i>=0)arr[i]=c;}else arr.push(c);
  DB.c=arr;A.editContactId=null;toast('Контакт сохранён');navigate('s-contacts');
}
function deleteContact(){DB.c=DB.c.filter(c=>c.id!==A.editContactId);A.editContactId=null;toast('Контакт удалён');navigate('s-contacts');}
function editContact(id){A.editContactId=id;navigate('s-add-contact');}
function renderContacts(){
  const list=document.getElementById('co-list'),empty=document.getElementById('co-empty');
  if(!DB.c.length){list.innerHTML='';empty.style.display='flex';return;}
  empty.style.display='none';
  list.innerHTML=DB.c.map(c=>`
    <div class="ec">
      <div class="ech">
        <div><p style="font-size:16px;font-weight:600;color:var(--t1)">${c.name}</p><p style="font-size:13px;color:var(--t2)">${c.phone}</p></div>
        <div class="ea"><button class="eab" onclick="editContact('${c.id}')">✏️</button></div>
      </div>
      <div style="display:flex;gap:8px">
        <button onclick="window.location.href='tel:${c.phone.replace(/[^+\d]/g,'')}'" style="flex:1;padding:10px;border-radius:12px;background:rgba(168,218,220,.18);border:1px solid var(--tl);font-family:'Nunito',sans-serif;font-size:13px;font-weight:600;color:var(--t1);cursor:pointer">📞 Позвонить</button>
        <button onclick="window.location.href='sms:${c.phone.replace(/[^+\d]/g,'')}?body=${encodeURIComponent(c.message||'')}'" style="flex:1;padding:10px;border-radius:12px;background:var(--sfs);border:1px solid var(--bd);font-family:'Nunito',sans-serif;font-size:13px;font-weight:600;color:var(--t1);cursor:pointer">💬 Написать</button>
      </div>
    </div>`).join('');
}

/* ══ SOUNDS ══ */
function toggleSound(id){
  const was=A.sndPlaying===id;
  ['rain','waves','forest','fire','white'].forEach(s=>{document.getElementById('snd-'+s)?.classList.remove('pl');document.getElementById('btn-'+s).textContent='▶';});
  if(!was){
    A.sndPlaying=id;
    document.getElementById('snd-'+id)?.classList.add('pl');
    document.getElementById('btn-'+id).textContent='⏸';
    DB.s={...DB.s, lastSoundUsed:id};
  } else A.sndPlaying=null;
}

/* ══ DATE HELPERS ══ */
function todayKey(){const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function dKey(d){return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}

/* ══ STREAK (fixed) ══ */
function panicStreak(){let c=0;const d=new Date();for(let i=0;i<365;i++){if(DB.e.some(e=>e.dateKey===dKey(d)&&e.type==='panic'))break;c++;d.setDate(d.getDate()-1);}return c;}
function anxStreak(){let c=0;const d=new Date();for(let i=0;i<365;i++){if(DB.e.some(e=>e.dateKey===dKey(d)&&(e.type==='panic'||(e.type==='anxiety'&&(e.intensity==null||e.intensity>=4)))))break;c++;d.setDate(d.getDate()-1);}return c;}

/* ══ STATS ══ */
function statsN(days){const s=new Date();s.setDate(s.getDate()-days);return DB.e.filter(e=>new Date(e.startedAt)>=s).length;}
function lastEntry(){return DB.e.slice().sort((a,b)=>new Date(b.startedAt)-new Date(a.startedAt))[0]||null;}
function lastTxt(e){if(!e)return'—';const d=Math.floor((Date.now()-new Date(e.startedAt))/86400000);return d===0?'сегодня':d===1?'вчера':`${d} дн. назад`;}
function topH(){
  const f={};DB.e.forEach(e=>(e.helpedBy||[]).forEach(h=>f[h]=(f[h]||0)+1));
  const t=Object.entries(f).sort((a,b)=>b[1]-a[1])[0];
  return t?{breathing:'🫁 Дыхание',grounding:'🌿 Заземление',walk:'🚶 Прогулка',music:'🎵 Музыка',talk:'💬 Разговор',nothing:'—'}[t[0]]||t[0]:null;
}
function topType(){
  const f={};DB.e.forEach(e=>f[e.type]=(f[e.type]||0)+1);
  const t=Object.entries(f).sort((a,b)=>b[1]-a[1])[0];
  return t?{panic:'😵 Паника',anxiety:'😰 Тревога',sadness:'😔 Грусть',overwhelm:'😤 Перегруз',calm:'🌿 Спокойствие'}[t[0]]||t[0]:null;
}

/* ══ PERSONALIZATION ══ */
const REPEAT_MAP={breathing:'s-breathing-select',grounding:'s-grounding-intro'};
function repeatLast(){
  if(!A.lastAction) return;
  if(A.lastAction.type==='breathing' && A.lastAction.tech){
    startBreathing(A.lastAction.tech); // launch specific technique directly
  } else if(A.lastAction.type==='grounding'){
    startGrounding();
  } else {
    navigate(REPEAT_MAP[A.lastAction.type]||'s-breathing-select');
  }
}

/* ══════════════════════════════
   RECOMMENDATION ENGINE
══════════════════════════════ */

// Step library
const STEPS=[
  {id:'drink_water',   type:'body',     diff:1, text:'Можно просто выпить воды',               support:'Даже маленькие действия важны',             done:'Ты сделал это 💙'},
  {id:'open_window',   type:'body',     diff:1, text:'Можно открыть окно на минуту',            support:'Свежий воздух помогает телу',               done:'Ты уже делаешь шаги'},
  {id:'just_stand',    type:'body',     diff:1, text:'Можно просто встать',                     support:'Этого достаточно',                          done:'Это достаточно'},
  {id:'make_tea',      type:'body',     diff:1, text:'Можно сделать чай или воду',              support:'Маленькая забота о себе',                   done:'Ты позаботился о себе'},
  {id:'sit_quiet',     type:'calm',     diff:1, text:'Можно посидеть в тишине одну минуту',    support:'Просто немного побыть',                     done:'Это уже помощь себе'},
  {id:'breathe_3',     type:'calm',     diff:1, text:'Можно сделать 3 спокойных вдоха',        support:'Не нужно долго',                            done:'Ты справляешься'},
  {id:'go_balcony',    type:'body',     diff:1, text:'Можно выйти к окну или на балкон',       support:'Даже на чуть-чуть',                         done:'Ты сделал это'},
  {id:'write_someone', type:'social',   diff:2, text:'Можно написать одному человеку',         support:'Не нужно долго, можно просто «привет»',     done:'Ты не один'},
  {id:'go_outside',    type:'body',     diff:2, text:'Можно выйти на улицу на 2 минуты',       support:'Даже на чуть-чуть',                         done:'Это важный шаг'},
  {id:'do_familiar',   type:'body',     diff:2, text:'Можно сделать что-то привычное',         support:'Даже простое',                              done:'Ты возвращаешься к жизни'},
  {id:'stand_at_door', type:'exposure', diff:2, text:'Можно просто постоять у двери',          support:'Не нужно идти дальше',                      done:'Это важный шаг'},
  {id:'small_pleasant',type:'calm',     diff:2, text:'Можно сделать что-то приятное (совсем маленькое)', support:'Даже мелочи важны',              done:'Ты дал себе поддержку'},
  {id:'do_more',       type:'exposure', diff:3, text:'Можно попробовать сделать чуть больше',  support:'Но только если готов',                      done:'Ты двигаешься вперёд'},
];

// Recommendation cards per user type
const REC_CARDS={
  crisis_first:  {lbl:'Сейчас может помочь', val:'Спокойное дыхание',   hint:'В прошлый раз это помогало', cta:'Начать',  action:()=>startBreathing('simple')},
  quiet_seeker:  {lbl:'Сейчас может помочь', val:'Немного тишины',       hint:'Можно просто немного побыть здесь', cta:'Открыть', action:()=>navigate('s-quiet')},
  overwhelmed:   {lbl:'Сейчас может помочь', val:'Один маленький шаг',   hint:'Выбери что-то совсем небольшое', cta:'Сделать', action:()=>navigate('s-life-step')},
  low_energy:    {lbl:'Можно просто',         val:'Побыть в тишине',      hint:'Без давления и без задач', cta:'Открыть', action:()=>navigate('s-quiet')},
  recovery:      {lbl:'Можно сделать',        val:'Один маленький шаг',   hint:'Это мягкий способ начать день', cta:'Сделать', action:()=>navigate('s-life-step')},
};

// Soft footer texts rotation
const FOOTERS=[
  'Сегодня достаточно одного маленького шага',
  'Можно не спешить',
  'Ты уже здесь — этого достаточно',
  'Маленькие шаги — это и есть движение',
];

/* User profile stored in settings */
function getUP(){return DB.s.up||{lastStates:[],preferredActions:[],avoidedActions:[],successHistory:[],currentDiff:1,lastActiveAt:null};}
function saveUP(up){DB.s={...DB.s,up};}

function detectUserType(up){
  const recent=(up.lastStates||[]).slice(-7);
  const panic=recent.filter(s=>s==='panic'||s==='anxiety').length;
  const overwhelm=recent.filter(s=>s==='overwhelm').length;
  const sadness=recent.filter(s=>s==='sadness').length;
  const quiet=(up.preferredActions||[]).includes('quiet');
  if(panic>=3) return 'crisis_first';
  if(quiet&&panic<2) return 'quiet_seeker';
  if(overwhelm>=2) return 'overwhelmed';
  if(sadness>=2||up.lowEnergy) return 'low_energy';
  return 'recovery';
}

function getStepForToday(up){
  const utype=detectUserType(up);
  const diff=up.currentDiff||1;
  const recent=(up.successHistory||[]).slice(-3).map(h=>h.id);
  // filter by difficulty and user type
  let pool=STEPS.filter(s=>s.diff<=diff);
  if(utype==='crisis_first'||utype==='low_energy') pool=pool.filter(s=>s.type!=='exposure'&&s.type!=='social');
  if(utype==='quiet_seeker') pool=pool.filter(s=>s.type==='calm'||s.type==='body');
  // anti-repeat
  const filtered=pool.filter(s=>!recent.includes(s.id));
  const candidates=filtered.length?filtered:pool;
  // prefer what worked
  const bestType=(up.preferredActions||[])[0];
  if(bestType){const pref=candidates.find(s=>s.type===bestType);if(pref)return pref;}
  // rotate by day index
  const di=Math.floor(Date.now()/86400000);
  return candidates[di%candidates.length]||STEPS[0];
}

function adjustDiff(up){
  const recent=(up.successHistory||[]).slice(-5);
  if(!recent.length)return;
  const rate=recent.filter(x=>x.success).length/recent.length;
  if(rate>=0.8&&up.currentDiff<3) up.currentDiff++;
  else if(rate<=0.4&&up.currentDiff>1) up.currentDiff--;
}

function handleReturnAfterPause(up){
  if(!up.lastActiveAt)return;
  const days=Math.floor((Date.now()-up.lastActiveAt)/(864e5));
  if(days>=3) up.currentDiff=1;
}

// Current step for step-of-day action
let A_step=null;

function execPrimaryAction(){
  const up=getUP();
  const utype=detectUserType(up);
  const rec=REC_CARDS[utype]||REC_CARDS.recovery;
  if(rec.action) rec.action();
}

function doStepOfDay(){
  if(!A_step)return;
  const up=getUP();
  up.successHistory=[...( up.successHistory||[]),{id:A_step.id,type:A_step.type,success:true,ts:Date.now()}];
  if(!up.preferredActions.includes(A_step.type)) up.preferredActions.push(A_step.type);
  adjustDiff(up);
  up.lastActiveAt=Date.now();
  saveUP(up);
  // show done message
  const cta=document.getElementById('h-step-cta');
  const val=document.getElementById('h-step-val');
  if(val){val.style.opacity='0';setTimeout(()=>{val.textContent=A_step.done;val.style.opacity='1';val.style.transition='opacity .4s ease';},300);}
  if(cta){cta.textContent='✓ Сделал';cta.disabled=true;cta.style.opacity='.6';}
  toast(A_step.done);
}

function dismissStep(){
  if(!A_step)return;
  const up=getUP();
  up.successHistory=[...(up.successHistory||[]),{id:A_step.id,type:A_step.type,success:false,ts:Date.now()}];
  adjustDiff(up);
  saveUP(up);
  document.getElementById('h-step-day').style.display='none';
}

/* ══ HOME ══ */
function refreshHome(){
  const up=getUP();
  handleReturnAfterPause(up);
  up.lastActiveAt=Date.now();

  // track state log for today
  const lastState=DB.e.slice().sort((a,b)=>new Date(b.startedAt)-new Date(a.startedAt))[0];
  if(lastState&&!(up.lastStates||[]).includes(lastState.type)){
    up.lastStates=[...(up.lastStates||[]),lastState.type].slice(-14);
  }
  saveUP(up);

  const streak=panicStreak();
  const visits=parseInt(localStorage.getItem('v5visits')||'0');
  localStorage.setItem('v5visits',visits+1);

  // GREETING
  const ctx=document.getElementById('h-ctx');
  const days=up.lastActiveAt?Math.floor((Date.now()-up.lastActiveAt)/864e5):0;
  if(days>=3)           ctx.textContent='Рад, что ты здесь';
  else if(!DB.e.length) ctx.textContent='Не обязательно точно';
  else if(streak>=7)    ctx.textContent=`${streak} дней без паники — ты справляешься 💙`;
  else if(streak>=3)    ctx.textContent=`${streak} дня без паники. Ты делаешь это.`;
  else if(visits>=2)    ctx.textContent='Рад тебя видеть снова';
  else                  ctx.textContent='Не обязательно точно';

  const utype=detectUserType(up);

  // PRIMARY RECOMMENDATION CARD
  const rec=REC_CARDS[utype]||REC_CARDS.recovery;
  const pc=document.getElementById('h-primary');
  // Only show if not brand new (no data at all)
  if(DB.e.length||A.lastAction||up.lastStates?.length){
    pc.style.display='flex';
    // Override with lastAction if fresh
    if(A.lastAction){
      const TNMS={simple:'💨 Простое дыхание','66':'🌊 6 на 6',square:'🟦 Квадратное','478':'😴 4-7-8'};
      const name=A.lastAction.type==='breathing'?(TNMS[A.lastAction.tech]||'🫁 Дыхание'):'🌿 Заземление';
      document.getElementById('h-primary-lbl').textContent='В прошлый раз помогло';
      document.getElementById('h-primary-val').textContent=name;
      document.getElementById('h-primary-hint').textContent='Можно повторить прямо сейчас';
      document.getElementById('h-primary-cta').textContent='↺ Повторить';
    } else {
      document.getElementById('h-primary-lbl').textContent=rec.lbl;
      document.getElementById('h-primary-val').textContent=rec.val;
      document.getElementById('h-primary-hint').textContent=rec.hint;
      document.getElementById('h-primary-cta').textContent=rec.cta;
    }
  } else {
    pc.style.display='none';
  }

  // STEP OF DAY
  const step=getStepForToday(up);
  A_step=step;
  const sd=document.getElementById('h-step-day');
  sd.style.display='flex';
  document.getElementById('h-step-val').textContent=step.text;
  document.getElementById('h-step-support').textContent=step.support;
  const cta=document.getElementById('h-step-cta');
  if(cta){cta.textContent='Сделать';cta.disabled=false;cta.style.opacity='1';}

  // INSIGHT
  const insight=generateInsight();
  const iEl=document.getElementById('h-insight');
  if(insight&&DB.e.length>=4){
    iEl.style.display='flex';
    document.getElementById('h-insight-txt').textContent=insight;
  } else iEl.style.display='none';

  // DAILY QUESTION
  initDailyQ();

  // SOFT FOOTER
  const fi=document.getElementById('h-footer');
  const fdi=Math.floor(Date.now()/86400000)%FOOTERS.length;
  if(fi)fi.textContent=FOOTERS[fdi];

  // update today/emergency previews
  const steps=getTodaySteps();
  const prev=document.getElementById('h-today-preview');
  if(prev)prev.textContent=steps[0]?.title||'Один маленький шаг';
  renderEmergencyPlan();
}

/* ══ CALENDAR ══ */
const MRU=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const DC={panic:'#F4C7C3',anxiety:'#F3E3B2',sadness:'#D7D3F0',overwhelm:'#F2D2B6',calm:'#CDEBDF'};
function renderCal(){
  const y=A.calY,m=A.calM;
  document.getElementById('cal-lbl').textContent=`${MRU[m]} ${y}`;
  const dim=new Date(y,m+1,0).getDate();let sd=new Date(y,m,1).getDay();sd=sd===0?6:sd-1;
  const cells=document.getElementById('cal-cells');cells.innerHTML='';
  for(let i=0;i<sd;i++){const c=document.createElement('div');c.className='cc emp';cells.appendChild(c);}
  const tk=todayKey();let ha=false;
  for(let d=1;d<=dim;d++){
    const k=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const de=DB.e.filter(e=>e.dateKey===k);if(de.length)ha=true;
    const cell=document.createElement('div');
    cell.className='cc'+(de.length?' hd':'')+(k===tk?' td':'');
    cell.innerHTML=`<span>${d}</span>`;
    if(de.length){const dw=document.createElement('div');dw.style.cssText='display:flex;gap:2px;margin-top:1px';[...new Set(de.map(e=>e.type))].slice(0,3).forEach(t=>{const dot=document.createElement('div');dot.className='cdot';dot.style.background=DC[t]||'#ccc';dw.appendChild(dot);});cell.appendChild(dw);}
    cell.onclick=()=>openDD(k);
    cells.appendChild(cell);
  }
  document.getElementById('cal-empty').style.display=(!ha&&!DB.e.length)?'flex':'none';
}
function calPrev(){A.calM--;if(A.calM<0){A.calM=11;A.calY--;}renderCal();}
function calNext(){A.calM++;if(A.calM>11){A.calM=0;A.calY++;}renderCal();}

/* ══ DAY DETAILS ══ */
function openDD(dk){A.selectedDate=dk;navigate('s-day-details');}
function renderDD(){
  const k=A.selectedDate,[y,m,d]=k.split('-');
  document.getElementById('dd-date').textContent=k;
  document.getElementById('dd-title').textContent=`${parseInt(d)} ${MRU[parseInt(m)-1]}`;
  const de=DB.e.filter(e=>e.dateKey===k).sort((a,b)=>new Date(a.startedAt)-new Date(b.startedAt));
  const list=document.getElementById('dd-list'),empty=document.getElementById('dd-empty');
  if(!de.length){list.innerHTML='';empty.style.display='flex';return;}
  empty.style.display='none';
  const TL={panic:'😵 Паника',anxiety:'😰 Тревога',sadness:'😔 Грусть',overwhelm:'😤 Перегруз',calm:'🌿 Спокойствие'};
  const HL={breathing:'Дыхание',grounding:'Заземление',walk:'Прогулка',music:'Музыка',talk:'Разговор',nothing:'Ничего'};
  // newest entry gets highlighted
  const newestId=de[de.length-1]?.id;
  const isNew=A.highlightEntryId;
  list.innerHTML=de.map(e=>{
    const time=new Date(e.startedAt).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
    const helped=(e.helpedBy||[]).map(h=>HL[h]||h).join(', ')||'—';
    const isHighlight=isNew&&e.id===A.highlightEntryId;
    return`<div class="ec${isHighlight?' new':''}">
      <div class="ech">
        <div style="display:flex;align-items:center;gap:8px"><span style="font-size:16px;font-weight:600;color:var(--t1)">${TL[e.type]||e.type}</span>${e.intensity?`<span style="font-size:12px;background:var(--sfs);padding:2px 8px;border-radius:8px;color:var(--t2)">сила ${e.intensity}/5</span>`:''}</div>
        <div class="ea"><button class="eab" onclick="openEditEntry('${e.id}')">✏️</button><button class="eab del" onclick="qdel('${e.id}')">🗑</button></div>
      </div>
      <p style="font-size:12px;color:var(--t3)">${time}</p>
      ${e.helpedBy?.length?`<p style="font-size:13px;color:var(--t2)">Помогло: ${helped}</p>`:''}
      ${e.note?`<p style="font-size:13px;color:var(--t2);font-style:italic">"${e.note}"</p>`:''}
    </div>`;
  }).join('');
  // clear highlight after render
  A.highlightEntryId=null;
}
function qdel(id){DB.e=DB.e.filter(e=>e.id!==id);toast('Запись удалена');renderDD();}

/* ══ PROGRESS ══ */
function renderProgress(){
  const empty=document.getElementById('p-empty'),data=document.getElementById('p-data');
  if(!DB.e.length){empty.style.display='flex';data.style.display='none';return;}
  empty.style.display='none';data.style.display='flex';
  document.getElementById('p-ps').textContent=panicStreak();
  document.getElementById('p-as').textContent=anxStreak();
  document.getElementById('p-w').textContent=statsN(7);
  document.getElementById('p-m').textContent=statsN(30);
  document.getElementById('p-last').textContent=lastTxt(lastEntry());
  document.getElementById('p-helped').textContent=topH()||'—';
  document.getElementById('p-top').textContent=topType()||'—';
}

/* ══ SETTINGS ══ */
function loadSettings(){const s=DB.s;document.getElementById('st-rem').checked=!!s.reminders;document.getElementById('st-hap').checked=s.haptics!==false;document.getElementById('st-rm').checked=!!s.motion;document.getElementById('st-snd').checked=!!s.sounds;}
function saveSt(k,v){DB.s={...DB.s,[k]:v};if(k==='motion')applyRM(v);}
function applyRM(on){
  document.body.classList.toggle('rm',on);
  DB.s={...DB.s,motion:on};
  // pause/resume ambient blobs
  ['amb-blob1','amb-blob2'].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.style.animationPlayState=on?'paused':'running';
  });
}

/* ══ NAVBAR ══ */
const NM={home:'s-home',calendar:'s-calendar',recovery:'s-recovery-home',progress:'s-progress',settings:'s-settings'};
function navTo(k){setNB(k);navigate(NM[k]);}
function setNB(k){document.querySelectorAll('.nb').forEach(b=>b.classList.remove('active'));document.getElementById('nb-'+k)?.classList.add('active');}

/* ══ TOAST ══ */
let tT;
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2400);}

/* ══════════════════════════════
   SELF VOICE (P0)
══════════════════════════════ */
const SV={
  get rec(){return JSON.parse(localStorage.getItem('v5voice')||'null')},
  set rec(v){localStorage.setItem('v5voice',JSON.stringify(v))},
};
let svRecording=false, svTimer=null, svSecs=0, svStream=null, svChunks=[], svMR=null, svBlob=null, svAudio=null;

function initSelfVoice(){
  const r=SV.rec;
  const pb=document.getElementById('sv-play-block');
  const rb=document.getElementById('sv-record-block');
  if(r){
    pb.style.display='flex';
    document.getElementById('sv-rec-title').textContent='Твоё сообщение';
    document.getElementById('sv-rec-date').textContent=r.date||'';
    // show record block below with label "Записать новое"
    document.getElementById('sv-rec-btn').textContent='🎤 Записать новое';
  } else {
    pb.style.display='none';
    document.getElementById('sv-rec-btn').textContent='🎤 Начать запись';
  }
  document.getElementById('sv-save-btn').style.display='none';
  document.getElementById('sv-timer').textContent='';
  document.getElementById('sv-status').textContent=r?'Запиши новое сообщение':'Нажми, чтобы записать';
}

async function toggleRecord(){
  if(svRecording){
    // stop
    svMR?.stop();
    clearInterval(svTimer);
    svRecording=false;
    document.getElementById('sv-rec-btn').textContent='🎤 Начать запись';
    document.getElementById('sv-status').textContent='Готово! Прослушай или сохрани';
    document.getElementById('sv-save-btn').style.display='block';
    document.getElementById('sv-icon').textContent='✅';
  } else {
    // start — try Web API, fallback to simulated
    try {
      svStream=await navigator.mediaDevices.getUserMedia({audio:true});
      svChunks=[];svSecs=0;
      svMR=new MediaRecorder(svStream);
      svMR.ondataavailable=e=>svChunks.push(e.data);
      svMR.onstop=()=>{
        svBlob=new Blob(svChunks,{type:'audio/webm'});
        svStream.getTracks().forEach(t=>t.stop());
      };
      svMR.start();
      svRecording=true;
      document.getElementById('sv-icon').innerHTML='<span class="rec-dot"></span>';
      document.getElementById('sv-status').textContent='Говори…';
      document.getElementById('sv-rec-btn').textContent='⏹ Остановить';
      svTimer=setInterval(()=>{svSecs++;document.getElementById('sv-timer').textContent=`${Math.floor(svSecs/60)}:${String(svSecs%60).padStart(2,'0')}`;},1000);
    } catch(e){
      // No mic permission — simulate recording
      svSecs=0;svBlob=null;svRecording=true;
      document.getElementById('sv-icon').innerHTML='<span class="rec-dot"></span>';
      document.getElementById('sv-status').textContent='Запись… (симуляция)';
      document.getElementById('sv-rec-btn').textContent='⏹ Остановить';
      svTimer=setInterval(()=>{svSecs++;document.getElementById('sv-timer').textContent=`${Math.floor(svSecs/60)}:${String(svSecs%60).padStart(2,'0')}`;},1000);
    }
  }
}

function saveVoice(){
  const date=new Date().toLocaleDateString('ru',{day:'numeric',month:'long'});
  // store blob as base64 if available, else store placeholder
  if(svBlob){
    const reader=new FileReader();
    reader.onload=()=>{SV.rec={date,dur:svSecs,data:reader.result};toast('Сообщение сохранено 🎤');initSelfVoice();};
    reader.readAsDataURL(svBlob);
  } else {
    SV.rec={date,dur:svSecs,data:null};
    toast('Сообщение сохранено (симуляция)');
    initSelfVoice();
  }
}

function playVoice(){
  const r=SV.rec;
  if(!r?.data){toast('Запись недоступна в браузере');return;}
  if(svAudio){svAudio.pause();svAudio=null;document.getElementById('sv-play-btn').textContent='▶';return;}
  svAudio=new Audio(r.data);
  svAudio.play();
  document.getElementById('sv-play-btn').textContent='⏸';
  svAudio.onended=()=>{svAudio=null;document.getElementById('sv-play-btn').textContent='▶';};
}

function deleteVoice(){
  if(!confirm('Удалить запись?'))return;
  SV.rec=null;svAudio=null;toast('Запись удалена');initSelfVoice();
}

/* ══════════════════════════════
   RETURN TO LIFE (adaptive)
══════════════════════════════ */
const SCENARIOS={
  panic:{
    title:'Чего ты сейчас избегаешь?',
    opts:['Кафе / еда вне дома','Транспорт','Магазин','Выход из дома'],
    steps:{
      'Кафе / еда вне дома':['Можно просто подумать о том, чтобы сходить в кафе','Можно подойти к кафе и постоять рядом','Можно заглянуть внутрь на несколько секунд','Можно зайти и сразу выйти','Можно зайти и постоять немного внутри','Можно сесть на минуту','Можно заказать воду'],
      'Транспорт':['Можно просто представить поездку','Можно подойти к остановке','Можно постоять рядом с транспортом','Можно зайти и сразу выйти','Можно проехать одну остановку'],
      'Магазин':['Можно просто подойти к магазину','Можно зайти на 30 секунд','Можно пройти один ряд','Можно купить одну вещь','Можно остаться дольше'],
      'Выход из дома':['Можно просто открыть дверь','Можно выйти на лестничную площадку','Можно выйти на улицу на 1 минуту','Можно пройтись вокруг дома'],
    }
  },
  anxiety:{
    title:'Чего ты сейчас избегаешь?',
    opts:['Общение / сообщения','Рабочие задачи','Звонок'],
    steps:{
      'Общение / сообщения':['Можно открыть чат и просто посмотреть','Можно написать одно слово','Можно ответить коротко','Можно отправить голосовое'],
      'Рабочие задачи':['Можно просто открыть задачу','Можно посмотреть на неё 1 минуту','Можно сделать очень маленькую часть','Можно остановиться после этого'],
      'Звонок':['Можно просто найти номер','Можно написать вместо звонка','Можно позвонить и сказать одну фразу','Можно договориться о времени звонка'],
    }
  },
  sadness:{
    title:'Что сейчас особенно сложно?',
    opts:['Начать утро','Базовые действия','Выйти из дома'],
    steps:{
      'Начать утро':['Можно просто открыть глаза','Можно сесть на кровати','Можно поставить ноги на пол','Можно встать на минуту'],
      'Базовые действия':['Можно умыться','Можно налить себе воды','Можно съесть что-то небольшое','Можно одеться удобно'],
      'Выйти из дома':['Можно открыть окно','Можно выйти на балкон','Можно выйти на улицу на 2 минуты','Можно пройтись немного'],
    }
  },
  dereal:{
    title:'Что сейчас сложнее?',
    opts:['Контакт с телом','Контакт с окружением'],
    steps:{
      'Контакт с телом':['Можно посмотреть на свои руки','Можно потрогать предмет рядом','Можно почувствовать ноги на полу','Можно сделать один медленный вдох'],
      'Контакт с окружением':['Можно назвать 3 вещи вокруг','Можно найти 5 цветов вокруг','Можно прислушаться к звукам','Можно потрогать что-то мягкое'],
    }
  }
};

// Adaptive system state
const RET={
  get st(){return JSON.parse(localStorage.getItem('v5ret')||'{"level":2,"done":0,"hard":0,"skip":0,"scenario":null,"stepIdx":0,"steps":[]}')},
  set st(v){localStorage.setItem('v5ret',JSON.stringify(v))},
};

let comSelType=null;
function startReturn(type){A.retType=type;navigate('s-return-scenario');}

function initReturnScenario(){
  const sc=SCENARIOS[A.retType];
  if(!sc)return;
  document.getElementById('rs-title').textContent=sc.title;
  const opts=document.getElementById('rs-options');
  opts.innerHTML=sc.opts.map(o=>`<button class="step-opt" onclick="pickScenario('${o.replace(/'/g,"\\'")}')">  ${o}</button>`).join('');
}

function pickScenario(name){
  const st=RET.st;
  const sc=SCENARIOS[A.retType];
  const steps=sc?.steps[name]||[name];
  // adaptive: start at level-based index
  const lvl=Math.max(0,Math.min(2,st.level-1));
  const startIdx=Math.floor(steps.length*lvl/3);
  st.scenario=name;st.steps=steps;st.stepIdx=startIdx;
  RET.st=st;
  navigate('s-return-step');
}

function pickCustomScenario(){
  const v=document.getElementById('rs-custom').value.trim();
  if(!v){toast('Напиши ситуацию');return;}
  const steps=['Можно просто подумать об этом','Можно сделать один очень маленький шаг','Можно попробовать чуть больше'];
  const st=RET.st;st.scenario=v;st.steps=steps;st.stepIdx=0;RET.st=st;
  navigate('s-return-step');
}

function initReturnStep(){
  const st=RET.st;
  const steps=st.steps||[];
  const idx=Math.min(st.stepIdx,steps.length-1);
  document.getElementById('rs-step-text').textContent=steps[idx]||'Можно просто попробовать';
  // progress dots
  const prog=document.getElementById('rs-prog');
  prog.innerHTML=steps.map((_,i)=>`<div style="width:${i===idx?10:7}px;height:${i===idx?10:7}px;border-radius:50%;background:${i<=idx?'var(--tl)':'var(--bd)'}"></div>`).join('');
}

function returnDone(){
  const st=RET.st;st.done++;
  if(st.done%3===0&&st.level<3)st.level++;
  RET.st=st;
  document.getElementById('rr-icon').textContent='💙';
  document.getElementById('rr-title').textContent='Ты сделал шаг';
  document.getElementById('rr-sub').textContent='Это уже движение вперёд';
  document.getElementById('rr-note').textContent='Ты справился лучше, чем кажется';
  const nb=document.getElementById('rr-next-btn');
  nb.style.display=st.stepIdx+1<st.steps.length?'block':'none';
  navigate('s-return-result');
}

function returnSkip(){
  const st=RET.st;st.skip++;
  if(st.stepIdx+1<st.steps.length){st.stepIdx++;RET.st=st;initReturnStep();}
  else{navigate('s-home');}
}

function returnHard(){
  const st=RET.st;st.hard++;
  if(st.hard%3===0&&st.level>1)st.level--;
  // go to easier step
  if(st.stepIdx>0){st.stepIdx--;RET.st=st;initReturnStep();}
  else{
    document.getElementById('rr-icon').textContent='🤍';
    document.getElementById('rr-title').textContent='Ничего страшного';
    document.getElementById('rr-sub').textContent='Можно попробовать позже';
    document.getElementById('rr-note').textContent='Сам факт того, что ты здесь — это уже шаг';
    document.getElementById('rr-next-btn').style.display='none';
    RET.st=st;navigate('s-return-result');
  }
}

function returnNextStep(){
  const st=RET.st;
  if(st.stepIdx+1<st.steps.length){st.stepIdx++;RET.st=st;navigate('s-return-step');}
  else navigate('s-home');
}

function returnFeedback(val){
  // collect data silently; adjust step complexity
  const st=RET.st;
  if(val==='no'){if(st.stepIdx>0)st.stepIdx--;if(st.level>1)st.level--;}
  if(val==='yes'){if(st.done%2===0&&st.level<3)st.level++;}
  RET.st=st;
  toast(val==='yes'?'Рады, что помогло 💙':val==='bit'?'Это уже кое-что 🤍':'Запомним, подберём другое');
}

/* ══════════════════════════════
   COMMUNITY (P1)
══════════════════════════════ */
const COM={
  get posts(){return JSON.parse(localStorage.getItem('v5posts')||'[]')},
  set posts(v){localStorage.setItem('v5posts',JSON.stringify(v))},
};
const TYPE_EMOJI={panic:'😵',anxiety:'😰',sadness:'😔',overwhelm:'😤'};
const TYPE_NAME={panic:'Паника',anxiety:'Тревога',sadness:'Грусть',overwhelm:'Перегруз'};
let comFilter='all';

function filterCom(f){
  comFilter=f;
  ['all','panic','anxiety','sadness'].forEach(k=>{
    const b=document.getElementById('cf-'+k);
    if(b)b.style.borderColor=k===f?'var(--tl)':'var(--bd)';
  });
  renderCommunity();
}

function renderCommunity(){
  const feed=document.getElementById('com-feed');
  const empty=document.getElementById('com-empty');
  const posts=COM.posts.filter(p=>p.privacy==='public'&&(comFilter==='all'||p.type===comFilter));
  if(!posts.length){feed.innerHTML='';empty.style.display='flex';return;}
  empty.style.display='none';
  feed.innerHTML=posts.slice().reverse().map(p=>`
    <div style="background:var(--sf);border:1px solid var(--bd);border-radius:var(--rc);padding:16px 18px;display:flex;flex-direction:column;gap:8px">
      <div style="display:flex;align-items:center;gap:8px">
        <span style="font-size:20px">${TYPE_EMOJI[p.type]||'💙'}</span>
        <span style="font-size:14px;font-weight:600;color:var(--t2)">${TYPE_NAME[p.type]||p.type}</span>
        <span style="font-size:12px;color:var(--t3);margin-left:auto">${p.date}</span>
      </div>
      ${p.text?`<p style="font-size:14px;color:var(--t1);line-height:1.5">${p.text}</p>`:''}
      ${p.helped?`<p style="font-size:13px;color:var(--tl);font-weight:600">💙 Помогло: ${p.helped}</p>`:''}
      <button onclick="reactPost('${p.id}')" style="align-self:flex-start;padding:6px 14px;border-radius:20px;border:1px solid var(--bd);background:${p.myReact?'rgba(168,218,220,.2)':'var(--sf)'};font-family:'Nunito',sans-serif;font-size:13px;font-weight:600;color:${p.myReact?'var(--tl)':'var(--t3)'};cursor:pointer">
        💙 Мне откликнулось ${p.reactions>0?p.reactions:''}
      </button>
    </div>`).join('');
}

function reactPost(id){
  const posts=COM.posts;
  const p=posts.find(x=>x.id===id);
  if(!p)return;
  p.myReact=!p.myReact;
  p.reactions=(p.reactions||0)+(p.myReact?1:-1);
  COM.posts=posts;renderCommunity();
}

function selComType(el){
  comSelType=el.dataset.type;
  document.querySelectorAll('#s-community-post [data-type]').forEach(b=>b.classList.remove('sel'));
  el.classList.add('sel');
}

function publishPost(){
  const text=document.getElementById('com-text').value.trim();
  const helped=document.getElementById('com-helped').value.trim();
  const privacy=document.querySelector('input[name="com-priv"]:checked')?.value||'private';
  if(!comSelType){toast('Выбери тип состояния');return;}
  const post={
    id:Date.now().toString(),
    type:comSelType,text,helped,privacy,
    date:new Date().toLocaleDateString('ru',{day:'numeric',month:'long'}),
    reactions:0,myReact:false,
  };
  COM.posts=[...COM.posts,post];
  comSelType=null;
  toast(privacy==='public'?'Опубликовано анонимно 💙':'Сохранено для себя');
  navigate('s-community');
}

/* ══════════════════════════════
   STEP OF DAY (home card)
══════════════════════════════ */
/* ══════════════════════════════
   LIFE MODE
══════════════════════════════ */

// Daily questions (one per day, rotating)
const DAILY_QS=[
  {q:'Что сегодня было самым тяжёлым?',     opts:['Усталость','Тревога','Одиночество','Тело']},
  {q:'Что немного помогло сегодня?',          opts:['Воздух','Движение','Разговор','Тишина']},
  {q:'Как сейчас твоё тело?',                opts:['Напряжённо','Устало','Норм','Легко']},
  {q:'Что хочется сделать для себя сейчас?', opts:['Отдохнуть','Подышать','Выйти','Ничего']},
  {q:'Был ли сегодня момент спокойствия?',   opts:['Да','Кажется, нет','Не заметил']},
];

function initDailyQ(){
  const todayK=todayKey();
  const lastQ=localStorage.getItem('v5dq-date');
  const dailyEl=document.getElementById('h-daily');
  if(!dailyEl)return;
  if(lastQ!==todayK){
    const qi=Math.floor(Date.now()/86400000)%DAILY_QS.length;
    const q=DAILY_QS[qi];
    document.getElementById('h-daily-q').textContent=q.q;
    document.getElementById('h-daily-btns').innerHTML=q.opts.map(o=>`<button onclick="answerDaily('${o}')" style="padding:7px 14px;border-radius:var(--rch);border:1px solid var(--bd);background:var(--sf);font-family:'Nunito',sans-serif;font-size:13px;font-weight:600;color:var(--t2);cursor:pointer;transition:background .15s,border-color .15s">${o}</button>`).join('');
    dailyEl.style.display='flex';
  } else dailyEl.style.display='none';
}

function answerDaily(ans){
  localStorage.setItem('v5dq-date',todayKey());
  localStorage.setItem('v5dq-ans',ans);
  const dailyEl=document.getElementById('h-daily');
  if(dailyEl){
    dailyEl.style.opacity='0';
    dailyEl.style.transition='opacity .4s ease';
    setTimeout(()=>{
      dailyEl.innerHTML=`<p class="p-card-ttl">Спасибо</p><p class="p-card-val" style="font-size:15px;font-weight:400">Ты ответил: ${ans}</p><p class="p-card-hint">Это уже забота о себе</p>`;
      dailyEl.style.opacity='1';
    },400);
  }
}

function generateInsight(){
  const e=DB.e;
  if(e.length<4)return null;
  // find most common state
  const f={};e.forEach(x=>f[x.type]=(f[x.type]||0)+1);
  const top=Object.entries(f).sort((a,b)=>b[1]-a[1])[0];
  const TL={panic:'паника',anxiety:'тревога',sadness:'грусть',overwhelm:'стресс',calm:'спокойствие'};
  const helped=topH();
  if(helped&&top)return `Ты чаще сталкиваешься с ${TL[top[0]]||top[0]}. ${helped} — это то, что помогает тебе.`;
  if(top)return `Чаще всего ты отмечаешь ${TL[top[0]]||top[0]}. Ты уже знаешь, как с этим работать.`;
  return null;
}

function lifeStepDone(action){
  const el=document.getElementById('ls-done-text');
  if(el)el.textContent=`«${action}» — это уже важно`;
  navigate('s-life-step-done');
}

function initLifeModeScreen(){
  // repeat card
  const lmr=document.getElementById('lm-repeat');
  const lmrt=document.getElementById('lm-repeat-txt');
  const TECH_N={simple:'💨 Простое дыхание','66':'🌊 6 на 6',square:'🟦 Квадратное','478':'😴 4-7-8'};
  if(A.lastAction&&lmr&&lmrt){
    lmr.style.display='flex';
    lmrt.textContent=A.lastAction.type==='breathing'
      ?`Снова: ${TECH_N[A.lastAction.tech]||'Дыхание'}`
      :'Снова: Заземление';
  } else if(lmr) lmr.style.display='none';
  // insight
  const insight=generateInsight();
  const iEl=document.getElementById('lm-insight');
  const iTxt=document.getElementById('lm-insight-txt');
  if(insight&&iEl&&iTxt){iEl.style.display='block';iTxt.textContent=insight;}
  else if(iEl) iEl.style.display='none';
}

function refreshStepOfDay(){
  const st=RET.st;
  const steps=st.steps||[];
  const card=document.getElementById('h-step-day');
  if(steps.length&&st.stepIdx<steps.length){
    card.style.display='flex';
    document.getElementById('h-step-val').textContent=steps[st.stepIdx];
  } else {
    card.style.display='none';
  }
}

/* ══════════════════════════════
   TODAY / HELPS / EMERGENCY
══════════════════════════════ */

const TODAY_POOL=[
  {id:'drink_water', ico:'💧', title:'Выпить воды',                   hint:'Это поможет телу немного расслабиться',     type:'body'},
  {id:'open_window', ico:'🌿', title:'Открыть окно',                  hint:'Свежий воздух может сделать чуть легче',    type:'body'},
  {id:'walk_2min',   ico:'🚶', title:'Выйти на 2 минуты',             hint:'Даже маленькое движение уже важно',         type:'step'},
  {id:'text_someone',ico:'📱', title:'Написать кому-то',              hint:'Не обязательно долго',                      type:'social'},
  {id:'sit_quiet',   ico:'🤍', title:'Посидеть в тишине минуту',      hint:'Можно просто немного побыть',               type:'quiet'},
  {id:'make_tea',    ico:'☕', title:'Сделать чай или воду',           hint:'Маленькая забота о себе',                   type:'body'},
  {id:'just_stand',  ico:'🧍', title:'Просто встать',                 hint:'Этого достаточно',                          type:'body'},
  {id:'wash_face',   ico:'💦', title:'Умыться',                       hint:'Приятное ощущение здесь и сейчас',          type:'body'},
];

function getSuccessStats(){return JSON.parse(localStorage.getItem('v5ss')||'{}');}
function saveSuccessStats(s){localStorage.setItem('v5ss',JSON.stringify(s));}
function markSuccess(type){const s=getSuccessStats();s[type]=(s[type]||0)+1;saveSuccessStats(s);}

function getTodaySteps(){
  const today=todayKey();
  const savedDate=localStorage.getItem('v5tsd');
  const savedData=localStorage.getItem('v5ts');
  if(savedDate===today&&savedData) return JSON.parse(savedData);
  const shuffled=[...TODAY_POOL].sort(()=>Math.random()-.5).slice(0,3);
  localStorage.setItem('v5tsd',today);
  localStorage.setItem('v5ts',JSON.stringify(shuffled));
  return shuffled;
}

function renderToday(){
  const wrap=document.getElementById('today-list');
  if(!wrap)return;
  const steps=getTodaySteps();
  const done=JSON.parse(localStorage.getItem('v5td-done')||'[]');
  wrap.innerHTML=steps.map(s=>{
    const isDone=done.includes(s.id);
    return`<div class="ac" style="${isDone?'opacity:.5;pointer-events:none':''}" onclick="completeTodayStep('${s.id}','${s.type}','${s.title.replace(/'/g,"\\'")}')">
      <span class="aci">${isDone?'✅':s.ico}</span>
      <div class="acb">
        <span class="act">${s.title}${isDone?' — сделано':''}</span>
        <span class="acd">${s.hint}</span>
      </div>
    </div>`;
  }).join('');
  // update home preview
  const prev=document.getElementById('h-today-preview');
  if(prev) prev.textContent=steps[0]?.title||'Один маленький шаг';
}

function completeTodayStep(id,type,title){
  markSuccess(type);
  const done=JSON.parse(localStorage.getItem('v5td-done')||'[]');
  if(!done.includes(id)){done.push(id);localStorage.setItem('v5td-done',JSON.stringify(done));}
  // reset done list each new day
  if(localStorage.getItem('v5tsd')!==todayKey()) localStorage.removeItem('v5td-done');
  toast(`${title} — ты сделал это 💙`);
  renderToday();
}

function renderHelps(){
  const statsWrap=document.getElementById('helps-stats');
  const hintsWrap=document.getElementById('helps-hints');
  if(!statsWrap||!hintsWrap)return;
  const stats=getSuccessStats();
  // also pull from entries helpedBy
  const eStats={};
  DB.e.forEach(e=>(e.helpedBy||[]).forEach(h=>{eStats[h]=(eStats[h]||0)+1;}));
  const items=[
    {key:'breathing', ekey:'breathing', label:'Дыхание помогло',           ico:'🫁'},
    {key:'quiet',     ekey:'grounding', label:'Заземление помогло',         ico:'🌿'},
    {key:'step',      ekey:'walk',      label:'Маленький шаг помог',        ico:'🪜'},
    {key:'body',      ekey:'music',     label:'Музыка помогала',            ico:'🎵'},
    {key:'social',    ekey:'talk',      label:'Разговор помогал',           ico:'💬'},
  ];
  const combined=items.map(i=>({...i,count:(stats[i.key]||0)+(eStats[i.ekey]||0)})).filter(i=>i.count>0);

  if(combined.length){
    statsWrap.innerHTML=combined.map(i=>`<div class="scard hi"><span class="snum">${i.count}</span><span class="slbl">${i.label}</span></div>`).join('');
    const best=combined.sort((a,b)=>b.count-a.count)[0];
    hintsWrap.innerHTML=`<div class="p-card"><p class="p-card-val">${best.ico} Тебе уже помогало: ${best.label.replace(' помогло','').replace(' помогал','').replace(' помогала','')}</p><p class="p-card-hint">Можно повторить прямо сейчас</p></div>`;
    // update home preview
    const hp=document.getElementById('h-helps-sub');
    if(hp) hp.textContent=`${best.ico} Чаще всего помогает: ${best.label.split(' ')[0].toLowerCase()} →`;
  } else {
    statsWrap.innerHTML='';
    hintsWrap.innerHTML=`<div class="es"><span class="ei">🌿</span><p class="spt">Здесь появятся вещи, которые помогают именно тебе</p></div>`;
  }
}

function getEmergencyPlan(){return JSON.parse(localStorage.getItem('v5ep')||'{}');}

function renderEmergencyPlan(){
  const p=getEmergencyPlan();
  const f=v=>document.getElementById(v);
  if(f('ep-step1'))  f('ep-step1').value=p.step1||'';
  if(f('ep-step2'))  f('ep-step2').value=p.step2||'';
  if(f('ep-contact'))f('ep-contact').value=p.contact||'';
  if(f('ep-message'))f('ep-message').value=p.message||'';
  // preview
  const prev=document.getElementById('ep-preview');
  const ptxt=document.getElementById('ep-preview-txt');
  if(p.step1&&prev&&ptxt){
    prev.style.display='block';
    ptxt.innerHTML=[
      p.step1?`1. ${p.step1}`:'',
      p.step2?`2. ${p.step2}`:'',
      p.contact?`Написать: ${p.contact}`:'',
      p.message?`«${p.message}»`:'',
    ].filter(Boolean).join('<br>');
  }
  // update home card
  const ep=document.getElementById('h-ep-preview');
  const es=document.getElementById('h-ep-sub');
  if(p.step1&&ep){ep.textContent=p.step1;if(es)es.textContent='Первый шаг: '+p.step1+' →';}
}

function saveEmergencyPlan(){
  const plan={
    step1:   document.getElementById('ep-step1')?.value.trim()||'',
    step2:   document.getElementById('ep-step2')?.value.trim()||'',
    contact: document.getElementById('ep-contact')?.value.trim()||'',
    message: document.getElementById('ep-message')?.value.trim()||'',
  };
  localStorage.setItem('v5ep',JSON.stringify(plan));
  toast('План сохранён 💙');
  navigate('s-home');
}

function fillEmergencyDefaults(){
  document.getElementById('ep-step1').value='Подышать';
  document.getElementById('ep-step2').value='Открыть окно';
  document.getElementById('ep-contact').value='Написать близкому человеку';
  document.getElementById('ep-message').value='Это состояние пройдёт. Я не один.';
}

/* ══════════════════════════════
   RECOVERY SYSTEM
══════════════════════════════ */

const REC_STEPS=[
  {id:'r1', cat:'anxiety',     title:'Сделать 3 медленных выдоха',          desc:'Это может немного разгрузить тело'},
  {id:'r2', cat:'body',        title:'Выпить воды',                          desc:'Маленькая забота о теле'},
  {id:'r3', cat:'body',        title:'Открыть окно на минуту',               desc:'Свежий воздух помогает'},
  {id:'r4', cat:'depression',  title:'Встать и пройтись 2 минуты',           desc:'Движение меняет состояние'},
  {id:'r5', cat:'sleep',       title:'Лечь без телефона за 20 минут',        desc:'Сигнал телу: скоро сон'},
  {id:'r6', cat:'anxiety',     title:'Записать одну тревожную мысль',        desc:'Вынести мысль из головы — это помогает'},
  {id:'r7', cat:'body',        title:'Умыться холодной водой',               desc:'Возвращает в тело'},
  {id:'r8', cat:'depression',  title:'Написать одному человеку «привет»',    desc:'Контакт с миром важен'},
  {id:'r9', cat:'anxiety',     title:'Убрать один источник шума на 5 минут', desc:'Меньше стимулов — меньше напряжения'},
  {id:'r10',cat:'body',        title:'Выйти к окну и посмотреть вокруг',    desc:'Смотреть наружу — это заземление'},
];

function getRProgress(){return JSON.parse(localStorage.getItem('v5rp')||'{"completedSteps":0,"panic":0,"anxiety":0,"depression":0,"sleep":0,"derealization":0}')}
function saveRProgress(p){localStorage.setItem('v5rp',JSON.stringify(p));}
function getUserRules(){
  try{return JSON.parse(localStorage.getItem('v5rules')||'[]');}
  catch(e){return [];}
}
function saveUserRules(r){localStorage.setItem('v5rules',JSON.stringify(r));}

function getRecTodayStep(){
  const today=todayKey();
  const savedDate=localStorage.getItem('v5rtd');
  const savedStep=localStorage.getItem('v5rts');
  if(savedDate===today&&savedStep){
    try{return JSON.parse(savedStep);}catch(e){}
  }
  // pick: prefer quick user rules, else library
  const rules=getUserRules().filter(r=>r.category==='quick');
  let step;
  if(rules.length){
    const r=rules[Math.floor(Math.random()*rules.length)];
    step={id:'rule_'+r.id,title:r.title,desc:r.note||'Твой личный способ',cat:'user',completed:false};
  } else {
    const skipped=JSON.parse(localStorage.getItem('v5rskip')||'[]');
    const pool=REC_STEPS.filter(s=>!skipped.includes(s.id));
    const src=pool.length?pool:REC_STEPS;
    const di=Math.floor(Date.now()/86400000);
    step={...src[di%src.length],completed:false};
  }
  localStorage.setItem('v5rtd',today);
  localStorage.setItem('v5rts',JSON.stringify(step));
  return step;
}

function renderRecoveryHome(){
  const step=getRecTodayStep();
  const titleEl=document.getElementById('rec-step-title');
  const descEl=document.getElementById('rec-step-desc');
  const doneBtn=document.getElementById('rec-do-btn');
  const doneMsg=document.getElementById('rec-done-msg');
  if(titleEl)titleEl.textContent=step.title;
  if(descEl)descEl.textContent=step.desc;
  if(step.completed){
    if(doneBtn){doneBtn.textContent='✓ Сделано';doneBtn.disabled=true;doneBtn.style.opacity='.6';}
    if(doneMsg)doneMsg.style.display='block';
  } else {
    if(doneBtn){doneBtn.textContent='Попробовать';doneBtn.disabled=false;doneBtn.style.opacity='1';}
    if(doneMsg)doneMsg.style.display='none';
  }
  // progress line
  const p=getRProgress();
  const pb=document.getElementById('rec-progress-block');
  const pt=document.getElementById('rec-progress-txt');
  if(p.completedSteps>0&&pb&&pt){
    pb.style.display='block';
    pt.textContent=`Ты уже сделал ${p.completedSteps} ${p.completedSteps===1?'шаг':p.completedSteps<5?'шага':'шагов'} 💙`;
  }
  // show user rules top pick in card if exists
  renderRulesScreen();
}

function recDoStep(){
  const step=getRecTodayStep();
  step.completed=true;
  localStorage.setItem('v5rts',JSON.stringify(step));
  // update progress
  const p=getRProgress();
  p.completedSteps=(p.completedSteps||0)+1;
  if(step.cat&&step.cat!=='user') p[step.cat]=(p[step.cat]||0)+1;
  saveRProgress(p);
  markSuccess('step');
  const doneBtn=document.getElementById('rec-do-btn');
  const doneMsg=document.getElementById('rec-done-msg');
  if(doneBtn){doneBtn.textContent='✓ Сделано';doneBtn.disabled=true;doneBtn.style.opacity='.6';}
  if(doneMsg)doneMsg.style.display='block';
  toast('Это уже шаг 💙');
}

function recSkipStep(){
  const step=getRecTodayStep();
  const skipped=JSON.parse(localStorage.getItem('v5rskip')||'[]');
  if(!skipped.includes(step.id)) skipped.push(step.id);
  if(skipped.length>6) skipped.shift();
  localStorage.setItem('v5rskip',JSON.stringify(skipped));
  localStorage.removeItem('v5rtd');
  renderRecoveryHome();
  toast('Можно вернуться позже');
}

function recDirectionStep(cat, action){
  const p=getRProgress();
  p.completedSteps=(p.completedSteps||0)+1;
  p[cat]=(p[cat]||0)+1;
  saveRProgress(p);
  markSuccess('step');
  toast('Ты сделал шаг 💙');
}

// Rules CRUD
function renderRulesScreen(){
  const rules=getUserRules().sort((a,b)=>(b.timesUsed||0)-(a.timesUsed||0));
  const list=document.getElementById('rules-list');
  const empty=document.getElementById('rules-empty');
  if(!list)return;
  if(!rules.length){
    list.innerHTML='';
    if(empty)empty.style.display='flex';
    return;
  }
  if(empty)empty.style.display='none';
  const CAT_LABELS={quick:'⚡ Быстрое',body:'🧍 Тело',outdoor:'🚶 Выйти',calm:'🤍 Успокоение',social:'💬 Люди',sleep:'🌙 Сон',other:'— Другое'};
  list.innerHTML=rules.map(r=>`
    <div class="ec">
      <div class="ech">
        <div style="display:flex;flex-direction:column;gap:2px">
          <span style="font-size:16px;font-weight:600;color:var(--t1)">${r.title}</span>
          ${r.note?`<span style="font-size:13px;color:var(--t2)">${r.note}</span>`:''}
          <span style="font-size:11px;color:var(--t3)">${CAT_LABELS[r.category]||r.category}${r.timesUsed>0?' · использовано '+r.timesUsed+' раз':''}</span>
        </div>
        <div class="ea">
          <button class="eab del" onclick="deleteRule('${r.id}')">🗑</button>
        </div>
      </div>
      <button onclick="useRule('${r.id}')" style="width:100%;padding:10px 0;border:none;border-radius:var(--rc);background:var(--tl);color:#fff;font-family:'Nunito',sans-serif;font-size:14px;font-weight:700;cursor:pointer;margin-top:4px">Сделать</button>
    </div>`).join('');
}

function useRule(id){
  const rules=getUserRules();
  const r=rules.find(x=>x.id===id);
  if(!r)return;
  r.timesUsed=(r.timesUsed||0)+1;
  saveUserRules(rules);
  const p=getRProgress();
  p.completedSteps=(p.completedSteps||0)+1;
  saveRProgress(p);
  markSuccess('step');
  renderRulesScreen();
  toast(`${r.title} — хороший шаг 💙`);
}

function deleteRule(id){
  saveUserRules(getUserRules().filter(r=>r.id!==id));
  renderRulesScreen();
  toast('Способ удалён');
}

function fillRuleTemplate(text){
  const el=document.getElementById('rule-title');
  if(el){el.value=text;el.focus();}
}

function saveRule(){
  const title=document.getElementById('rule-title')?.value.trim();
  if(!title){toast('Напиши хотя бы один свой способ');return;}
  const note=document.getElementById('rule-note')?.value.trim()||'';
  const cat=document.getElementById('rule-category')?.value||'other';
  const rules=getUserRules();
  rules.push({id:Date.now().toString(),title,note,category:cat,timesUsed:0,createdAt:new Date().toISOString()});
  saveUserRules(rules);
  toast('Способ сохранён 💙');
  navigate('s-rec-rules');
}

/* ══ PRIVACY ══ */
function acceptPrivacy(){
  localStorage.setItem('privacyAccepted','true');
  document.getElementById('privacy-accept-block').style.display='none';
  // after accepting, go to onboarding or home
  if(!DB.ob) navigate('s-welcome');
  else navigate('s-home');
}

/* ══ BOOT ══ */
(function(){
  if(DB.s.motion)document.body.classList.add('rm');
  if(DB.s.lastBreathingTech){A.lastAction={type:'breathing',tech:DB.s.lastBreathingTech};}

  if(DB.ob){
    // returning user → home
    document.getElementById('s-welcome').classList.remove('active');
    A.cur='s-home';A.inApp=true;
    document.getElementById('s-home').classList.add('active');
    document.getElementById('nav').classList.add('on');
    setNB('home');refreshHome();
  } else {
    // new user → welcome with breathing
    A.cur='s-welcome';
    setTimeout(()=>{
      document.getElementById('w-txt')?.classList.add('on');
      document.getElementById('w-hint')?.classList.add('on');
    },400);
    startBreath(4500,'l1','c1','bf');
  }
})();
