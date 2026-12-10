export const games = [
  {
    id:'lighthouse', kind:'map', title:'Lighthouse Supply Run', topic:'Route puzzle', icon:'arcade', tone:'cyan', time:'5–8 min',
    intro:'Visit the survey station, then deliver exactly 10 crates in a copper-to-silver ratio of 2 : 3.',
    limit:16,
    rows:['..B#..CE','.#..A#..','..D#.F.B','SA.#T...','.#C.F#D.','...B.A..'],
    tokens:{
      A:{name:'Copper', symbol:'●', value:[2,0], label:'2 copper'},
      B:{name:'Silver', symbol:'◆', value:[0,3], label:'3 silver'},
      C:{name:'Mixed sail', symbol:'✦', value:[1,2], label:'1 copper + 2 silver'},
      D:{name:'Mixed anchor', symbol:'✚', value:[1,1], label:'1 copper + 1 silver'}
    },
    hints:[
      'The ratio has 2 + 3 equal parts. Use the 10 crates to find the size of one part, then work out how many crates of each colour to collect.',
      'Try one tile of each cargo type. Two of them are close to the start: the copper tile and the mixed anchor above it and one column right.',
      'From the dock, go right, right, up to collect A and D. Return down to C4, go down to C5 for the mixed sail, then cross the bridge to reach the survey station.'
    ],
    answer:'From A4, go right, right, up, down, down, right, right (bridge), up, right, right, right, up, up, up. B4 gives 2 copper, C3 gives 1 copper + 1 silver, C5 gives 1 copper + 2 silver, and H3 gives 3 silver. E4 is the survey station. The route uses 15 moves including the bridge.'
  },
  {
    id:'dock', kind:'build', title:'Dock Designer', topic:'Build a shape', icon:'shape', tone:'gold', time:'5–8 min',
    intro:'Toggle tiles to create one connected dock with the specified area and perimeter.',
    rounds:[
      {title:'Around the rock', rows:['.....','.....','A.X.E','.....'], area:9, perimeter:16,
        hints:['Aim for a path of tiles first. Join the two fixed pads around the rock using shared sides.','A tile touching two others fills a corner without increasing the perimeter.'],
        answer:'One layout uses all five tiles in row 2, and A3, B3, D3 and E3 in row 3. Nine tiles have 36 sides before joining. Ten shared edges hide 20 sides, leaving a perimeter of 16 m.'},
      {title:'The second harbour', rows:['..X..','.X..E','A..X.','.....','.....'], area:10, perimeter:18,
        hints:['A 10-tile layout has 40 sides before you join them. A perimeter of 18 means 11 shared edges.','Try joining A3 to E2 along row 3 and row 2. Add tiles in pairs to build small blocks and bring the perimeter down.'],
        answer:'One layout is D1, E1, C2, D2, E2, A3, B3, C3, A4 and B4. Its 10 tiles share 11 edges, so the perimeter is 40 − 22 = 18 m.'}
    ]
  },
  {
    id:'balance', kind:'transfer', title:'Cargo Control', topic:'Move the data', icon:'bars', tone:'lavender', time:'5–8 min',
    intro:'Transfer crates between boats to hit the target median and mode. The total cargo stays on the water.',
    rounds:[
      {title:'One clear mode', values:[3,3,8,9,12], median:7, modes:[9], limit:4, locked:[],
        intro:'Get a median of 7 and an only mode of 9 in at most 4 transfers.',
        hints:['Plan a sorted list with 7 in the middle and two 9s. All five counts still need to add to 35.','One target list is 4, 6, 7, 9, 9. Take one from 8 and three from 12.'],
        answer:'Move 1 crate from boat C to boat A and 3 from boat E to boat B. The result is 4, 6, 7, 9, 9. The mean stays at 7.'},
      {title:'Two modes and a locked boat', values:[2,4,6,12,16], median:8, modes:[6,10], limit:8, locked:[2],
        intro:'Get a median of 8 with exactly two modes, 6 and 10. Boat C is locked. You have 8 transfers.',
        hints:['If 6 and 10 are both modes in a list of 5 boats, they must each appear twice. The remaining value must be the median.','Boat C already has 6. Aim for A and B to gain 4 each, by taking 2 from D and 6 from E.'],
        answer:'Move 2 crates from D to A, then 2 from E to A and 4 from E to B. The boats hold 6, 8, 6, 10, 10. In order they are 6, 6, 8, 10, 10. The mean stays at 8.'}
    ]
  }
];

function grid(rows){
  return {cells:rows.join(''),width:rows[0].length};
}
Object.assign(games[0],grid(games[0].rows));
games[0].start=games[0].cells.indexOf('S');
games[0].finish=games[0].cells.indexOf('E');
for(const round of games[1].rounds){
  Object.assign(round,grid(round.rows));
  round.fixed=[round.cells.indexOf('A'),round.cells.indexOf('E')];
}

export function neighbour(width,a,b){
  return Math.abs(a%width-b%width)+Math.abs(Math.floor(a/width)-Math.floor(b/width))===1;
}

export function gameStats(game,path){
  const tokenIndices=[...new Set(path.filter(i=>game.tokens[game.cells[i]]))];
  let copper=0,silver=0;
  for(const i of tokenIndices){
    const [c,s]=game.tokens[game.cells[i]].value;
    copper+=c;
    silver+=s;
  }
  const position=path.at(-1);
  const left=game.limit-path.slice(1).reduce((cost,i)=>cost+(game.cells[i]==='F'?2:1),0);
  const surveyed=path.includes(game.cells.indexOf('T'));
  const goal=copper===4&&silver===6&&surveyed;
  return {position,left,goal,surveyed,copper,silver,won:position===game.finish&&goal,tokenIndices};
}

export function legalMove(game,stats,i){
  return !stats.won&&i>=0&&i<game.cells.length&&game.cells[i]!=='#'
    &&neighbour(game.width,stats.position,i)&&stats.left>=(game.cells[i]==='F'?2:1);
}

export function buildStats(round,selected){
  const tiles=new Set([...round.fixed,...selected]);
  let perimeter=0;
  for(const i of tiles){
    const around=[i-1,i+1,i-round.width,i+round.width];
    perimeter+=4-around.filter(j=>tiles.has(j)&&neighbour(round.width,i,j)).length;
  }
  const visited=new Set([round.fixed[0]]);
  const queue=[round.fixed[0]];
  for(const i of queue){
    for(const j of tiles){
      if(!visited.has(j)&&neighbour(round.width,i,j)){
        visited.add(j);
        queue.push(j);
      }
    }
  }
  const connected=visited.size===tiles.size;
  return {tiles,area:tiles.size,perimeter,connected,won:connected&&tiles.size===round.area&&perimeter===round.perimeter};
}

export function transferStats(round,moves){
  const values=[...round.values];
  for(const [from,to] of moves){
    values[from]--;
    values[to]++;
  }
  const sorted=[...values].sort((a,b)=>a-b);
  const frequencies=new Map();
  for(const n of sorted)frequencies.set(n,(frequencies.get(n)||0)+1);
  const highest=Math.max(...frequencies.values());
  const modes=highest>1?[...frequencies.keys()].filter(n=>frequencies.get(n)===highest):[];
  const total=values.reduce((sum,n)=>sum+n,0);
  const median=sorted[Math.floor(sorted.length/2)];
  const won=median===round.median&&modes.length===round.modes.length&&modes.every((n,i)=>n===round.modes[i]);
  return {values,modes,median,total,mean:total/values.length,won,left:round.limit-moves.length};
}
