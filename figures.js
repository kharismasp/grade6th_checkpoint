export function drawFigure(canvas){
  const g=canvas.getContext('2d');
  if(!g) return;
  canvas.width=740;
  canvas.height=352;
  g.scale(2,2);
  const ink='#23364e',edge='#3a5674',pale='#cce6e3',teal='#94c6c1',blue='#a5bad5',violet='#d8d6f3';
  g.lineJoin='round';
  const path=(points,fill)=>{
    g.beginPath();
    points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
    if(fill){g.closePath();g.fillStyle=fill;g.fill();}
    g.strokeStyle=edge;g.lineWidth=1.6;g.stroke();
  };
  const label=(x,y,value)=>{
    g.fillStyle=ink;g.font='600 13px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(value,x,y);
  };
  const box=(x,y,w,h,d,col)=>{
    path([[x,y],[x+d,y-d],[x+w+d,y-d],[x+w,y]],col);
    path([[x+w,y],[x+w+d,y-d],[x+w+d,y+h-d],[x+w,y+h]],teal);
    path([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],pale);
  };
  if(canvas.dataset.figure==='dock'){
    g.beginPath();
    g.moveTo(67,44);g.lineTo(242,44);g.arc(242,95,51,-Math.PI/2,Math.PI/2);
    g.lineTo(67,146);g.closePath();
    g.fillStyle=pale;g.fill();g.strokeStyle=edge;g.lineWidth=1.6;g.stroke();
    g.setLineDash([5,4]);path([[242,44],[242,146]],null);g.setLineDash([]);
    label(153,31,'12 m');label(45,93,'8 m');
  }
  if(canvas.dataset.figure==='paint'){
    box(34,103,103,28,25,blue);
    box(43,73,29,32,13,violet);box(97,73,29,32,13,violet);
    box(206,103,103,28,25,blue);
    box(224,73,29,32,13,violet);box(253,73,29,32,13,violet);
    label(92,151,'Plan A · apart');label(265,151,'Plan B · touching');
  }
}

export const figureAlt={
  dock:'A 12 m by 8 m rectangle with a semicircle joined along an 8 m side. A dashed line marks the shared side.',
  paint:'Two 2 cm cubes on the same 5 by 4 by 2 cm cuboid. Plan A leaves a gap. In Plan B the small cubes touch along one full face.'
};
