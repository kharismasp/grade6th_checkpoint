import {buildStats,gameStats,legalMove,transferStats} from './games.js';

const coordinate=(width,i)=>String.fromCharCode(65+i%width)+(1+Math.floor(i/width));

export function gameKey(game,roundIndex){
  return game.id+'/'+roundIndex;
}

export function gameLink(game,roundIndex=0){
  return '#games/'+game.id+(game.rounds?'/'+(roundIndex+1):'');
}

function mapTile(g,s,path,i){
  const cell=g.cells[i],token=g.tokens[cell];
  const current=s.position===i,taken=s.tokenIndices.includes(i);
  const basic={'#':'Rock','.':'Water',S:'Dock',E:'Lighthouse',F:'Bridge, costs 2 moves to enter',T:s.surveyed?'Survey station visited':'Survey station'};
  const symbol={S:'◉',E:'⚑',F:'═',T:'✥'};
  const name=token?token.name+(taken?', picked up':''):basic[cell];
  return `<button type="button" id="tile-${i}" class="tile ${current?'player ':''}${token?'token-'+cell:''} ${taken?'taken':''} ${cell==='#'?'rock':''} ${cell==='F'?'tile-bridge':''} ${cell==='E'?'finish':''} ${cell==='T'?'survey':''}"
       aria-label="${coordinate(g.width,i)}, ${name}${current?', your position':''}" data-tile="${i}" ${legalMove(g,s,i)?'':'aria-disabled="true" tabindex="-1"'}>
       ${current?'<span class="boat" aria-hidden="true">⛵</span>':token?token.symbol:symbol[cell]||(cell==='.'&&path.includes(i)?'<span class="trail-dot" aria-hidden="true"></span>':'')}</button>`;
}

function mapContent(game,session){
  const path=session.path||[game.start];
  const stats=gameStats(game,path);
  const message=stats.won?'Delivery complete. You visited the survey station and arrived with the right crates.':
    stats.left===0?'Out of moves. Undo a step or reset to try a different route.':
    stats.position===game.finish?'Check your cargo and survey stop before ending at the lighthouse.':
    'Tap a neighbouring tile or use the arrow keys. Each pickup counts once.';
  return {
    title:'', goal:game.intro+' You have 16 moves. Entering a bridge costs 2.',
    won:stats.won, undo:path.length>1, message,
    widgets:`<div class="game-stats" aria-live="polite"><span class="move-count"><strong>${stats.left}</strong> moves left</span>
      <span>${stats.copper} copper</span><span>${stats.silver} silver</span>
      <span class="${stats.surveyed?'met':''}">${stats.surveyed?'✓ Survey complete':'Survey stop pending'}</span></div>`,
    board:`<div class="map-board supply-map" style="--cols:${game.width}" tabindex="0" id="board" aria-label="Lighthouse map. Use arrow keys to move.">
       ${[...game.cells].map((_,i)=>mapTile(game,stats,path,i)).join('')}</div>
      <div class="map-caption"><span>◉ Dock</span><span>✥ Survey station</span><span>═ Bridge</span><span>⚑ Lighthouse</span></div>`,
    reference:`<section class="game-reference"><h2>Cargo on each tile</h2><ul class="tile-legend">${Object.entries(game.tokens).map(([k,t])=>
      `<li><span class="legend-token token-${k}">${t.symbol}</span><span><strong>${t.name}</strong><small>${t.label}</small></span></li>`).join('')}</ul></section>`
  };
}

function buildContent(round,session){
  const selected=session.selected||[];
  const stats=buildStats(round,selected);
  const tile=(cell,i)=>{
    const fixed=cell==='A'||cell==='E';
    const used=stats.tiles.has(i);
    const blocked=cell==='X';
    const name=coordinate(round.width,i)+', '+(fixed?'fixed pad':blocked?'rock':used?'dock tile':'empty water');
    return `<button type="button" id="build-${i}" class="build-tile ${used?'built':''} ${fixed?'anchor':''} ${blocked?'obstacle':''}"
      data-build="${i}" aria-label="${name}" ${fixed||blocked?'disabled':'aria-pressed="'+used+'"'}>
      ${fixed?'◉':blocked?'✕':used?'▪':''}</button>`;
  };
  return {
    title:round.title, goal:`Build one connected dock with area ${round.area} m² and perimeter ${round.perimeter} m. Use both fixed pads.`,
    won:stats.won,undo:Boolean(session.history?.length),
    message:stats.won?'Contract complete. Your dock matches both measurements and is connected.':'Tap a water tile to add it. Tap it again to take it away.',
    widgets:`<div class="game-stats" aria-live="polite"><span class="${stats.area===round.area?'met':''}">Area <strong>${stats.area} / ${round.area} m²</strong></span>
      <span class="${stats.perimeter===round.perimeter?'met':''}">Perimeter <strong>${stats.perimeter} / ${round.perimeter} m</strong></span>
      <span class="${stats.connected?'met':''}">${stats.connected?'✓ Connected':'Separate pieces'}</span></div>`,
    board:`<div class="build-board" style="--cols:${round.width}" aria-label="Design grid">${[...round.cells].map(tile).join('')}</div>
      <div class="map-caption"><span>◉ Fixed pad</span><span>✕ Rock</span><span>▪ Your tiles</span></div>`,
    reference:`<section class="game-reference"><h2>Building rules</h2><ul class="game-rules">
      <li>Each tile is <strong>1 m × 1 m</strong>.</li><li>Count only exposed edges, including edges around gaps.</li>
      <li>Dock tiles join through shared sides. Fixed pads count toward the area.</li></ul></section>`
  };
}

function modeLabel(modes){
  return modes.length?modes.join(' & '):'none';
}

function transferContent(round,session,source){
  const stats=transferStats(round,session.moves||[]);
  const max=Math.max(16,...stats.values);
  const message=stats.won?'Cargo balanced. Both statistics match and the mean is unchanged.':
    stats.left===0?'Out of transfers. Undo a move or reset to test another plan.':
    Number.isInteger(source)?`Boat ${String.fromCharCode(65+source)} selected. Tap a different boat to send it one crate.`:
      'Tap a boat to pick where one crate comes from.';
  const boat=(value,i)=>{
    const name=String.fromCharCode(65+i),locked=round.locked.includes(i);
    const selected=source===i,disabled=locked||stats.left===0||stats.won||(!Number.isInteger(source)&&value===0);
    return `<button type="button" id="transfer-${i}" class="ship-column ${selected?'source':''}" aria-pressed="${selected}"
      aria-label="Boat ${name}, ${value} crates${locked?', locked':''}" data-transfer="${i}" ${disabled?'disabled':''}>
      <span class="crate-well"><span class="crate-fill" style="--height:${value/max*100}%"></span><strong>${value}</strong></span>
      <span class="boat-name">Boat ${name}</span>${locked?'<small>Locked</small>':''}</button>`;
  };
  return {
    title:round.title,goal:round.intro,won:stats.won,undo:Boolean(session.moves?.length),message,
    widgets:`<div class="game-stats" aria-live="polite"><span class="move-count"><strong>${stats.left}</strong> transfers left</span>
      <span class="${stats.median===round.median?'met':''}">Median <strong>${stats.median}</strong></span>
      <span class="${stats.modes.join()===round.modes.join()?'met':''}">Mode <strong>${modeLabel(stats.modes)}</strong></span></div>`,
    board:`<div class="ships" aria-label="Boats holding crates">${stats.values.map(boat).join('')}</div>`,
    reference:`<section class="game-reference"><h2>Target data</h2><ul class="game-rules">
      <li>Median <strong>${round.median}</strong></li><li>${round.modes.length===1?'Only mode':'Exactly two modes'} <strong>${modeLabel(round.modes)}</strong></li>
      <li>Total <strong>${stats.total} crates</strong> · Mean <strong>${stats.mean}</strong></li></ul></section>`
  };
}

export function gameScreen(g,index,session,source,hints,wins){
  const round=g.rounds?.[index];
  const data=g.kind==='map'?mapContent(g,session):g.kind==='build'?buildContent(round,session):transferContent(round,session,source);
  const hintList=round?.hints||g.hints;
  const next=g.rounds?.[index+1];
  return `<div class="screen-head"><a class="back-link" href="#games">All bonus games</a></div>
  <section class="page-intro game-intro"><span class="eyebrow">${g.topic}</span><h1>${g.title}</h1><p>${data.goal}</p></section>
  ${round?`<nav class="round-tabs" aria-label="Game rounds">${g.rounds.map((r,i)=>`<a class="button ghost" href="${gameLink(g,i)}" ${index===i?'aria-current="page"':''}>${wins[gameKey(g,i)]?'✓ ':''}${i+1}. ${r.title}</a>`).join('')}</nav>`:''}
  <div class="game-layout">
    <section class="map-panel">
      ${data.widgets}${data.board}
      <p class="game-message ${data.won?'won':''}" role="status" id="game-feedback" tabindex="-1">${data.message}</p>
      <div class="map-controls"><button type="button" class="button ghost" id="game-undo" data-game-action="undo" ${data.undo?'':'disabled'}>Undo</button>
      <button type="button" class="button ghost" id="game-reset" data-game-action="reset">Reset ${round?'round':'map'}</button>
      <button type="button" class="button ghost" id="game-hint" data-game-action="hint" ${hints>=hintList.length?'disabled':''}>${hints?'Next hint':'Show hint'}</button></div>
    </section>
    <aside class="map-side">${data.reference}
      ${hints?`<div class="game-reference game-hint" tabindex="-1" id="game-hints"><strong>${hints>1?'Hints':'First hint'}</strong><ol>${hintList.slice(0,hints).map(h=>`<li>${h}</li>`).join('')}</ol></div>`:''}
      ${data.won?`<a class="button primary" href="${next?gameLink(g,index+1):'#games'}">${next?'Next round':'All bonus games'}</a>`:''}
    </aside>
  </div>`;
}
