import {stations,extras} from './content.js';
import {games,buildStats,gameStats,legalMove,transferStats} from './games.js';
import {gameKey,gameLink,gameScreen} from './game-ui.js';
import {drawFigure,figureAlt} from './figures.js';

const root=document.querySelector('main');
const dialog=document.querySelector('#key-dialog');
const storageKey='coastal-maths-checkpoint-v1';
let state;
try {state=JSON.parse(localStorage.getItem(storageKey))||{};} catch {state={};}
state.questions??={};
state.play??={};
state.wins??={};
const core=stations.map(s=>s.questions[0]);
const checkpoint=stations.flatMap(s=>s.questions);
let gameHints=0;
let sourceBoat=null;
const icons={compass:'✧',hash:'#',percent:'%',layers:'▤',shape:'◩',cube:'⬡',bars:'▥',x:'×',arcade:'✦',recap:'✓',practice:'＋'};
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=name=>'<span class="symbol" aria-hidden="true">'+icons[name]+'</span>';
document.querySelector('#brand-icon').innerHTML=icon('compass');
function save(){try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{}}
function record(q){return state.questions[q.id]??={values:[],grade:[],hints:0};}
function status(q){const r=state.questions[q.id];return r?.solved?'Solved':r?.review?'For review':'New';}
function qLink(q){return q.id.startsWith('extra-')?'#extras/'+q.id:'#station/'+q.id;}
function statCount(list){return list.filter(q=>state.questions[q.id]?.solved).length;}
function firstOpen(list){return list.find(q=>status(q)==='New')||list.find(q=>status(q)==='For review');}

function stationCard(s,i){
  const [main,...optional]=s.questions;
  const complete=status(main)==='Solved';
  return `<a class="route-card tone-${s.tone}" href="${qLink(main)}">
    <div class="route-top"><span class="route-icon">${icon(s.icon)}</span><span class="route-time">${s.time} min</span></div>
    <div><span class="station-n">STATION ${String(i+1).padStart(2,'0')}</span><h3>${s.title}</h3><p>${s.topic}</p></div>
    ${complete?`<span class="card-status">✓ Core solved${statCount(optional)?' · '+statCount(optional)+' optional solved':''}</span>`:''}
  </a>`;
}
function home(){
  const next=firstOpen(core), count=statCount(core);
  const active=Object.keys(state.questions).some(id=>core.some(q=>q.id===id) && (state.questions[id].values.some(v=>v!==undefined&&v!==null&&v!=='') || state.questions[id].review));
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-art" aria-hidden="true"></div>
    <div class="hero-content"><span class="eyebrow">CAMBRIDGE GRADE 6</span>
      <h1 id="hero-title">Maths<br>Checkpoint<span>.</span></h1>
      <p>Matthew’s final session. Seven short stops, a few good puzzles, and three bonus games.</p>
      <div class="hero-actions"><a class="button primary" href="${next?qLink(next):'#recap'}">${!next?'Open recap':active?'Continue checkpoint':'Start checkpoint'}</a><a class="button ghost" href="#games">Explore bonus games</a></div>
    </div>
  </section>
  <section class="route-section" aria-labelledby="route-title">
    <div class="section-head"><div><h2 id="route-title">The checkpoint route</h2><p>60 minutes with recap · One core puzzle at each stop, plus an optional stretch.</p></div>
    <div class="progress-area"><div><span>Core progress</span><strong>${count} / ${core.length} solved</strong></div><progress value="${count}" max="${core.length}" aria-label="Core questions solved"></progress></div></div>
    <div class="route-grid">${stations.map(stationCard).join('')}
      <a href="#recap" class="route-card tone-gold finish-card"><div class="route-top"><span class="route-icon">${icon('recap')}</span><span class="route-time">5 min</span></div>
      <div><span class="station-n">WRAP-UP</span><h3>Final Recap</h3><p>Look back at a strategy that worked.</p></div></a>
    </div>
  </section>
  <div class="quick-links"><a href="#games"><span class="route-icon tone-cyan">${icon('arcade')}</span><span><strong>Bonus games</strong><small>Route, building and data puzzles</small></span></a>
  <a href="#extras"><span class="route-icon tone-gold">${icon('practice')}</span><span><strong>Extra practice</strong><small>Eight problems for a faster run</small></span></a></div>`;
}

function partMarkup(q,p,i){
  const r=record(q), checked=r.grade[i];
  const feedback = checked===true?'<span class="part-mark good">✓ Correct</span>':checked===false?'<span class="part-mark again">Try this part again</span>':'';
  const options=p.options?.map((label,j)=>`<label class="choice ${String(r.values[i])===String(j)?'selected':''}"><input data-part="${i}" type="radio" name="part-${i}" value="${j}" ${String(r.values[i])===String(j)?'checked':''}><span>${label}</span></label>`).join('');
  if(options) return `<fieldset class="answer-part"><legend>${p.prompt}</legend><div class="choices">${options}</div><div class="mark-row">${feedback}</div></fieldset>`;
  return `<div class="answer-part"><label class="answer-label" for="part-${i}">${p.prompt}</label>
  <div class="input-line"><input id="part-${i}" data-part="${i}" type="text" inputmode="decimal" autocomplete="off" value="${esc(r.values[i])}" placeholder="Your answer">${p.unit?`<span class="unit">${p.unit}</span>`:''}${feedback}</div></div>`;
}

function sideMenu(station,q){
  if(!station) return `<aside class="side-panel"><h2>Extra practice</h2><p>Choose any problem.</p>
  <div class="extra-index">${extras.map((item,i)=>`<a href="${qLink(item)}" aria-label="${item.title}, ${status(item)}" class="${item===q?'current':''}">${i+1}${status(item)==='Solved'?'<i>✓</i>':''}</a>`).join('')}</div></aside>`;
  return `<aside class="side-panel"><h2>Checkpoint route</h2><div class="mini-route">${stations.map((s,i)=>`
    <a class="${s===station?'current':''}" href="${qLink(s.questions[0])}"${s===station?' aria-current="true"':''}>
    <span class="mini-number">${i+1}</span><span>${s.title}</span><small>${status(s.questions[0])==='Solved'?'✓':''}</small></a>`).join('')}</div>
    <a class="recap-link" href="#recap">Final recap</a>
  </aside>`;
}

function question(q, station){
  const r=record(q);
  const [main,stretch,guided]=station?.questions||[];
  const i=station?stations.indexOf(station):extras.indexOf(q);
  const next=station?core[i+1]:extras[i+1];
  const previous=station?(q===main?core[i-1]:main):extras[i-1];
  const label=station?(next?'Next station':'Final recap'):(next?'Next question':'Extra practice');
  const stage=station?(q===guided?'Guided practice':q===stretch?'Optional stretch':'Core puzzle'):(i+1)+' of '+extras.length;
  return `<div class="screen-head"><a class="back-link" href="${station?'#home':'#extras'}">${station?'Checkpoint route':'All extra problems'}</a></div>
  <div class="activity-layout">
  <article class="activity question-paper tone-${station?.tone||'gold'}">
    <header class="activity-head"><div><span class="eyebrow">${station?.title||q.topic} <span class="quiet">·</span> ${stage}</span><h1>${q.title}</h1></div>
    <span class="question-state ${status(q)==='Solved'?'solved':''}" data-question-state>${status(q)==='New'?'':status(q)}</span></header>
    <p class="stem">${q.stem}</p>
    ${q.visual?`<figure class="diagram"><canvas data-figure="${q.visual}" role="img" aria-label="${figureAlt[q.visual]}"></canvas></figure>`:''}
    ${q.values?`<ul class="data-strip" aria-label="${q.valueLabel||'Data values'}">${q.values.map(v=>`<li>${v}</li>`).join('')}</ul>`:''}
    <form id="answers" data-id="${q.id}" novalidate>
      ${q.parts.map((p,i)=>partMarkup(q,p,i)).join('')}
      <div class="answer-actions"><button class="button primary" type="submit">Check answer</button>
      <button class="button subtle" id="hint-button" data-action="hint" type="button" ${r.hints>=q.hints.length?'disabled':''}>${r.hints?'Next hint':'Show hint'}</button></div>
      <p class="feedback" role="status" id="answer-feedback">${r.message||''}</p>
    </form>
    ${r.hints?`<div class="hint-panel"><strong>${r.hints===1?'First hint':'Hints'}</strong><ol>${q.hints.slice(0,r.hints).map(h=>`<li>${h}</li>`).join('')}</ol></div>`:''}
    <details class="solution"><summary>Worked solution</summary><p>${q.solution}</p></details>
    <div class="question-nav"><div>${previous?`<a class="text-button" href="${qLink(previous)}">Previous</a>`:''}
      ${!r.solved?`<button class="text-button" type="button" id="review-button" data-action="review">${r.review?'Remove review mark':'Mark for review'}</button>`:''}</div>
      <div>${guided&&q!==guided?`<a class="button subtle" href="${qLink(guided)}">Try guided practice</a>`:''}
      ${stretch&&q!==stretch?`<a class="button subtle" href="${qLink(stretch)}">Try the stretch</a>`:''}
      <a class="button outline" href="${next?qLink(next):station?'#recap':'#extras'}">${label}</a></div>
    </div>
  </article>${sideMenu(station,q)}
  </div>`;
}

function recap(){
  const count=statCount(core), reviewed=checkpoint.filter(q=>status(q)==='For review');
  return `<div class="screen-head"><a class="back-link" href="#home">Checkpoint route</a></div>
  <section class="page-intro"><span class="eyebrow">5 MIN WRAP-UP</span><h1>Final Recap</h1><p>Pick one problem and explain the move that helped.</p></section>
  <div class="recap-grid">
    <section class="dark-panel"><h2>Your route</h2><p>${count} of ${core.length} core puzzles solved. ${statCount(checkpoint.filter(q=>!core.includes(q)))} optional puzzles solved.</p>
    <div class="recap-list">${stations.map(s=>`<a href="${qLink(s.questions[0])}"><span>${s.title}</span><strong>${status(s.questions[0])==='Solved'?'Core solved':'Core puzzle'}</strong></a>`).join('')}</div></section>
    <section class="dark-panel"><h2>One strategy to keep</h2><p>What would you do first if you met a problem like this again?</p>
    <label class="visually-hidden" for="reflection">Write a short reflection</label><textarea id="reflection" rows="3" placeholder="Next time I’ll start by…">${esc(state.reflection||'')}</textarea>
    ${reviewed.length?`<h3>Marked for review</h3><ul class="review-list">${reviewed.map(q=>`<li><a href="${qLink(q)}">${q.title}</a></li>`).join('')}</ul>`:''}
    <a class="button primary" href="#games">Play a bonus game</a></section>
  </div>`;
}

function gameList(){
  return `<div class="screen-head"><a class="back-link" href="#home">Checkpoint route</a></div>
  <section class="page-intro"><span class="eyebrow">OPTIONAL PLAY</span><h1>Bonus Games</h1><p>Choose a route puzzle, a building challenge or a game about moving data.</p></section>
  <div class="game-cards">${games.map(g=>`<a href="${gameLink(g)}" class="route-card tone-${g.tone}">
     <div class="route-top"><span class="route-icon">${icon(g.icon)}</span><span class="route-time">${(g.rounds||[g]).every((_,i)=>state.wins[gameKey(g,i)])?'✓ Cleared':g.time}</span></div>
     <div><span class="station-n">${g.topic}</span><h3>${g.title}</h3><p>${g.intro}</p></div>
     <span class="card-cta">Play game</span></a>`).join('')}</div>`;
}

function extraList(){
  return `<div class="screen-head"><a class="back-link" href="#home">Checkpoint route</a></div>
  <section class="page-intro"><span class="eyebrow">OPTIONAL CHALLENGES</span><h1>Extra Practice</h1><p>Finished early? Try any of these eight problems.</p></section>
  <div class="extra-grid">${extras.map((q,i)=>`<a href="${qLink(q)}" class="extra-card"><span class="extra-num">${i+1}</span>
    <span><strong>${q.title}</strong><small>${q.topic}</small></span><span class="extra-state">${status(q)==='New'?'Open problem':status(q)}</span></a>`).join('')}</div>`;
}

function route(){
  const [page,id,roundNumber]=location.hash.slice(1).split('/');
  if(page==='station'){
    const q=checkpoint.find(item=>item.id===id||item.id.replace('-reason-','-')===id);
    const station=stations.find(s=>s.questions.includes(q));
    if(station) return {page,q,station};
  }
  if(page==='extras') return {page,q:extras.find(q=>q.id===id)};
  if(page==='games'){
    const g=games.find(g=>g.id===id);
    const requested=Number(roundNumber)-1;
    const index=g?.rounds?.[requested]?requested:0;
    return {page,g,index};
  }
  return {page:page==='recap'?page:'home'};
}
function render(focus){
  const {page,q,station,g,index}=route();
  root.innerHTML=q?question(q,station):g?gameScreen(g,index,state.play[gameKey(g,index)]||{},sourceBoat,gameHints,state.wins):page==='games'?gameList():page==='extras'?extraList():page==='recap'?recap():home();
  root.dataset.page=page;
  const active=['home','station','recap'].includes(page)?'checkpoint':page;
  document.querySelectorAll('[data-nav]').forEach(link=>{
    if(link.dataset.nav===active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  root.querySelectorAll('canvas[data-figure]').forEach(drawFigure);
  if(focus) document.getElementById(focus)?.focus({preventScroll:true});
}
function showKey(){
  const answerKey=(q,i)=>`<details><summary>${i+1}. ${q.title}</summary>
    <p>${q.stem}</p><ol>${q.parts.map(p=>`<li>${p.prompt} <strong>${p.options?p.options[p.correct]:p.value+(p.unit?' '+p.unit:'')}</strong></li>`).join('')}</ol><p>${q.solution}</p></details>`;
  dialog.innerHTML=`<div class="key-head"><h2 id="key-title">Teacher Key</h2><form method="dialog"><button class="button outline" autofocus>Close</button></form></div>
    <div class="key-body"><h3>60-minute pacing</h3><p>Seven core puzzles across 55 minutes, then 5 minutes for recap. Use the stretch at a station when there’s time.</p>
    <ul class="pacing">${stations.map(s=>`<li><a href="${qLink(s.questions[0])}">${s.title}</a><strong>${s.time} min</strong></li>`).join('')}</ul>
    ${stations.map(s=>`<section class="key-group"><h3>${s.title}</h3>${s.questions.map(answerKey).join('')}</section>`).join('')}
    <section class="key-group"><h3>Bonus games · sample solutions</h3>${games.flatMap(g=>g.rounds?g.rounds.map(r=>[g.title+' · '+r.title,r.answer]):[[g.title,g.answer]]).map(([title,answer])=>`<details><summary>${title}</summary><p>${answer}</p></details>`).join('')}</section>
    <section class="key-group"><h3>Extra practice</h3>${extras.map(answerKey).join('')}</section></div>`;
  dialog.showModal();
}

function numeric(raw){
  let value=String(raw??'').trim().replace(/[−–]/g,'-');
  if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(value))value=value.replaceAll(',','');
  if(/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)) return Number(value);
  const fraction=value.match(/^([+-]?\d+)\s*\/\s*(\d+)$/);
  return fraction&&Number(fraction[2])!==0?Number(fraction[1])/Number(fraction[2]):NaN;
}
function updateInput(event){
  if(event.target.id==='reflection'){state.reflection=event.target.value;save();return;}
  const {q}=route();
  if(!q||!event.target.matches('[data-part]')) return;
  const i=Number(event.target.dataset.part), r=record(q);
  if(r.values[i]===event.target.value) return;
  r.values[i]=event.target.value;
  r.grade[i]=null;
  r.message='';
  event.target.closest('.answer-part').querySelector('.part-mark')?.remove();
  document.querySelector('#answer-feedback').textContent='';
  if(q.parts[i].options){
    event.target.closest('.choices').querySelectorAll('.choice').forEach(choice=>choice.classList.toggle('selected',choice.contains(event.target)));
  }
  save();
}
root.addEventListener('input',updateInput);
root.addEventListener('change',updateInput);
root.addEventListener('submit',event=>{
  if(event.target.id!=='answers')return;
  event.preventDefault();
  const {q}=route();
  const r=record(q);
  const empty=p=>p===undefined||p===null||String(p).trim()==='';
  r.grade=q.parts.map((p,i)=>{
    const raw=r.values[i];
    if(empty(raw))return null;
    return p.options ? String(p.correct)===String(raw) : Math.abs(numeric(raw)-p.value)<1e-9;
  });
  if(r.grade.every(x=>x===true)){
    r.solved=true;
    r.review=false;
    r.message='All parts correct.';
  } else if(r.grade.every(x=>x===null)) r.message='Enter an answer to check your thinking.';
  else if(r.grade.includes(null))r.message='Check the feedback, then try the remaining parts.';
  else r.message='Take another look at the marked parts. A hint is available above.';
  save();
  render();
  const feedback=document.querySelector('#answer-feedback');
  feedback.tabIndex=-1;
  feedback.focus({preventScroll:true});
});

function savePlay(g,index,session,won,focus){
  const key=gameKey(g,index);
  state.play[key]=session;
  if(won)state.wins[key]=true;
  save();
  render(focus);
}

function play(g,index,target){
  const key=gameKey(g,index);
  const session=state.play[key]||{};
  const round=g.rounds?.[index];
  const action=target.dataset.gameAction;
  if(action==='hint'){
    const limit=(round?.hints||g.hints).length;
    gameHints=Math.min(gameHints+1,limit);
    render(gameHints===limit?'game-hints':'game-hint');
    return;
  }
  if(action==='reset'){
    sourceBoat=null;
    savePlay(g,index,{},false,'game-reset');
    return;
  }
  if(g.kind==='map'){
    const path=session.path||[g.start];
    const to=Number(target.dataset.tile);
    if(action==='undo'&&path.length>1){
      savePlay(g,index,{path:path.slice(0,-1)},false,'board');
    }else if(legalMove(g,gameStats(g,path),to)){
      const step=[...path,to];
      savePlay(g,index,{path:step},gameStats(g,step).won,'board');
    }
    return;
  }
  if(g.kind==='build'){
    const selected=session.selected||[];
    const history=session.history||[];
    if(action==='undo'&&history.length){
      savePlay(g,index,{selected:history.at(-1),history:history.slice(0,-1)},false,'game-feedback');
    }else if(target.hasAttribute('data-build')){
      const i=Number(target.dataset.build);
      if(round.cells[i]!=='.')return;
      const next=selected.includes(i)?selected.filter(n=>n!==i):[...selected,i];
      savePlay(g,index,{selected:next,history:[...history,selected]},buildStats(round,next).won,'build-'+i);
    }
    return;
  }
  const moves=session.moves||[];
  if(action==='undo'&&moves.length){
    sourceBoat=null;
    savePlay(g,index,{moves:moves.slice(0,-1)},false,'game-feedback');
  }else if(target.hasAttribute('data-transfer')){
    const i=Number(target.dataset.transfer);
    const result=transferStats(round,moves);
    if(round.locked.includes(i)||result.left===0||result.won)return;
    if(sourceBoat===null||sourceBoat===i){
      sourceBoat=sourceBoat===i?null:i;
      render('transfer-'+i);
      return;
    }
    if(!result.values[sourceBoat])return;
    const next=[...moves,[sourceBoat,i]];
    sourceBoat=null;
    const checked=transferStats(round,next);
    savePlay(g,index,{moves:next},checked.won,checked.won||checked.left===0?'game-feedback':'transfer-'+i);
  }
}

document.addEventListener('click',event=>{
  if(event.target.closest('.skip')){
    event.preventDefault();
    root.focus();
    root.scrollIntoView();
    return;
  }
  const key=event.target.closest('[data-key]');
  if(key){showKey();return;}
  if(dialog.open&&event.target.closest('a[href^="#"]'))dialog.close();
  const target=event.target.closest('button[data-action],button[data-game-action],button[data-tile],button[data-build],button[data-transfer]');
  if(!target)return;
  const {q,g,index}=route();
  const action=target.dataset.action;
  if(q&&action==='hint'){
    const r=record(q);
    r.hints=Math.min(r.hints+1,q.hints.length);
    save(); render('hint-button');
    if(r.hints===q.hints.length){
      const panel=document.querySelector('.hint-panel'); panel.tabIndex=-1; panel.focus({preventScroll:true});
    }
  }
  if(q&&action==='review'){
    const r=record(q);r.review=!r.review;save();render('review-button');
  }
  if(g)play(g,index,target);
});
root.addEventListener('keydown',event=>{
  if(!event.target.closest('#board'))return;
  const {g}=route();
  const offsets={ArrowUp:-g.width,ArrowDown:g.width,ArrowLeft:-1,ArrowRight:1};
  if(!Object.hasOwn(offsets,event.key))return;
  event.preventDefault();
  const path=state.play[gameKey(g,0)]?.path||[g.start];
  const to=path.at(-1)+offsets[event.key];
  if(legalMove(g,gameStats(g,path),to)){
    const step=[...path,to];
    savePlay(g,0,{path:step},gameStats(g,step).won,'board');
  }
});
window.addEventListener('hashchange',()=>{
  gameHints=0;
  sourceBoat=null;
  render();
  root.focus({preventScroll:true});
  window.scrollTo(0,0);
});
render();
