import {WORLD,LANTERNS} from './config.js';
import {clamp} from './random.js';
const BIOME=['#79c95f','#2f9e63','#57c4d6','#e08a4e'];
function circle(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function tree(c,x,y,s,h){c.fillStyle='#6b4423';c.fillRect(x-3*s,y,6*s,22*s);
 circle(c,x,y-14*s,24*s,h>.5?'#1f7a45':'#35a852');circle(c,x-16*s,y-2*s,16*s,'#2c9450');circle(c,x+16*s,y-3*s,17*s,'#57bd67');
 circle(c,x-8*s,y-20*s,4*s,'#ffd166');circle(c,x+10*s,y-10*s,4*s,'#ff7b8a')}
function house(c,x,y,s,h){const cols=['#f4e3c1','#ffd9a0','#f7c8c8','#cfe8ff'];
 c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(x,y+24*s,34*s,9*s,0,0,7);c.fill();
 c.fillStyle=cols[Math.floor(h*4)%4];c.fillRect(x-26*s,y-18*s,52*s,42*s);
 c.fillStyle=h>.5?'#b84a39':'#7b4a9e';c.beginPath();c.moveTo(x-34*s,y-16*s);c.lineTo(x,y-46*s);c.lineTo(x+34*s,y-16*s);c.closePath();c.fill();
 c.fillStyle='#5b3a24';c.fillRect(x-7*s,y+2*s,14*s,22*s);c.fillStyle='#ffe98a';c.fillRect(x-20*s,y-8*s,10*s,10*s);c.fillRect(x+11*s,y-8*s,10*s,10*s)}
function ship(c,x,y,s,t){c.save();c.translate(x,y+Math.sin(t+x)*6);c.scale(s,s);
 c.fillStyle='#8a4b2a';c.beginPath();c.moveTo(-55,18);c.lineTo(55,18);c.lineTo(34,38);c.lineTo(-34,38);c.closePath();c.fill();
 c.fillStyle='#e8d9b0';c.beginPath();c.ellipse(0,-28,58,30,0,0,7);c.fill();
 c.fillStyle='#c94f4f';for(let i=-2;i<3;i++)c.fillRect(i*22-6,-56,12,56);
 c.strokeStyle='#5b3a24';c.beginPath();c.moveTo(-30,0);c.lineTo(-24,18);c.moveTo(30,0);c.lineTo(24,18);c.stroke();c.restore()}
function person(c,x,y,s,coat,lantern,t,face=1,mounted=false){
 if(mounted){c.fillStyle='#7fb7e8';c.beginPath();c.ellipse(x,y+26*s,74*s,30*s,0,0,7);c.fill();
  c.beginPath();c.moveTo(x-70*s,y+20*s);c.lineTo(x-118*s,y-16*s+Math.sin(t*4)*8);c.lineTo(x-62*s,y+42*s);c.fill();
  circle(c,x+58*s,y+14*s,7*s,'#123');c.fillStyle='#dff4ff';c.beginPath();c.ellipse(x,y+42*s,52*s,16*s,0,0,7);c.fill()}
 c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(x,y+44*s,30*s,9*s,0,0,7);c.fill();
 c.strokeStyle='#26324a';c.lineWidth=9*s;c.lineCap='round';
 const sw=Math.sin(t*9)*12*s;
 c.beginPath();c.moveTo(x,y+16*s);c.lineTo(x-sw,y+44*s);c.moveTo(x,y+16*s);c.lineTo(x+sw,y+44*s);c.stroke();
 c.fillStyle=coat;c.beginPath();c.moveTo(x-20*s,y+24*s);c.lineTo(x-13*s,y-24*s);c.lineTo(x+15*s,y-24*s);c.lineTo(x+23*s,y+24*s);c.closePath();c.fill();
 c.fillStyle='#f2c49b';circle(c,x,y-38*s,16*s,'#f2c49b');
 c.fillStyle='#31456e';c.beginPath();c.moveTo(x-24*s,y-48*s);c.lineTo(x,y-78*s);c.lineTo(x+25*s,y-48*s);c.closePath();c.fill();
 c.fillRect(x-27*s,y-50*s,54*s,7*s);
 const lx=x+face*52*s,ly=y-8*s+Math.sin(t*3)*4*s;
 c.strokeStyle='#26324a';c.lineWidth=8*s;c.beginPath();c.moveTo(x+face*12*s,y-12*s);c.lineTo(lx,ly-24*s);c.stroke();
 const g=c.createRadialGradient(lx,ly,4,lx,ly,120*s);g.addColorStop(0,lantern.glow);g.addColorStop(.35,lantern.color+'88');g.addColorStop(1,lantern.color+'00');
 c.fillStyle=g;circle(c,lx,ly,120*s,g);
 c.fillStyle='#2b2118';c.fillRect(lx-17*s,ly-28*s,34*s,56*s);
 c.fillStyle=lantern.glow;c.fillRect(lx-12*s,ly-21*s,24*s,42*s);
 c.fillStyle='#fff';circle(c,lx,ly,9*s,'#fff');c.strokeStyle='#2b2118';c.lineWidth=3*s;c.strokeRect(lx-17*s,ly-28*s,34*s,56*s);
 return {lx,ly};
}
export function draw(c,W,H,world,view){
 const s=world.state,p=s.player;
 const camX=clamp(p.x-W/2,0,Math.max(0,WORLD.w-W)),camY=clamp(p.y-H/2,0,Math.max(0,WORLD.h-H));
 const X=x=>x-camX,Y=y=>y-camY;
 // parchment base
 c.fillStyle='#e9d8ab';c.fillRect(0,0,W,H);
 c.strokeStyle='rgba(146,110,55,.20)';c.lineWidth=1;
 for(let x=-(camX%90);x<W;x+=90){c.beginPath();c.moveTo(x,0);c.lineTo(x+30,H);c.stroke()}
 for(let y=-(camY%90);y<H;y+=90){c.beginPath();c.moveTo(0,y);c.lineTo(W,y+18);c.stroke()}
 c.fillStyle='rgba(120,85,35,.35)';c.font='italic 22px Georgia';
 for(let i=0;i<8;i++)c.fillText('~ here be unpainted lands ~',((i*373-camX)%(W+400)+W+400)%(W+400)-200,90+i*105-(camY%105));
 // painted tiles
 const c0=Math.max(0,Math.floor(camX/WORLD.tile)),c1=Math.min(world.cols-1,Math.floor((camX+W)/WORLD.tile));
 const r0=Math.max(0,Math.floor(camY/WORLD.tile)),r1=Math.min(world.rows-1,Math.floor((camY+H)/WORLD.tile));
 for(let j=r0;j<=r1;j++)for(let i=c0;i<=c1;i++){const k=j*world.cols+i;if(!world.painted[k])continue;
  const gx=i*WORLD.tile-camX,gy=j*WORLD.tile-camY;
  const grad=c.createLinearGradient(gx,gy,gx+60,gy+60);
  grad.addColorStop(0,BIOME[world.tint[k]]);grad.addColorStop(1,['#a8dc7a','#63c985','#8fe0e8','#f2b06e'][world.tint[k]]);
  c.fillStyle=grad;c.fillRect(gx-1,gy-1,62,62)}
 // river + route (only where painted nearby: draw then parchment mask handled by alpha circles)
 c.strokeStyle='rgba(46,140,220,.85)';c.lineWidth=34;c.lineCap='round';c.beginPath();
 for(let x=0;x<=WORLD.w;x+=120){const y=1900+Math.sin(x/420)*260;x?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y))}c.stroke();
 c.strokeStyle='rgba(255,244,200,.9)';c.lineWidth=7;c.setLineDash([22,18]);c.beginPath();
 const route=[[1500,1500],[2100,600],[2600,1300],[3300,700]];route.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.stroke();c.setLineDash([]);
 // re-cover unpainted with parchment so split reads
 for(let j=r0;j<=r1;j++)for(let i=c0;i<=c1;i++){if(world.painted[j*world.cols+i])continue;
  c.fillStyle='#e9d8ab';c.fillRect(i*WORLD.tile-camX-1,j*WORLD.tile-camY-1,62,62)}
 c.strokeStyle='rgba(146,110,55,.25)';
 for(let x=-(camX%90);x<W;x+=90){c.beginPath();c.moveTo(x,0);c.lineTo(x+30,H);c.stroke()}
 // glowing paint boundary
 c.strokeStyle=LANTERNS[s.lantern].color;c.lineWidth=5;c.shadowColor=LANTERNS[s.lantern].color;c.shadowBlur=24;
 c.beginPath();c.arc(X(p.x),Y(p.y),300+Math.sin(s.t*2)*10,0,7);c.stroke();c.shadowBlur=0;
 const vis=(x,y,m=120)=>x>camX-m&&x<camX+W+m&&y>camY-m&&y<camY+H+m;
 const isPainted=(x,y)=>{const i=Math.floor(x/WORLD.tile),j=Math.floor(y/WORLD.tile);
  return i>=0&&j>=0&&i<world.cols&&j<world.rows&&world.painted[j*world.cols+i]};
 for(const q of world.rocks)if(vis(q.x,q.y)&&isPainted(q.x,q.y)){c.fillStyle='#8d99a6';c.beginPath();c.moveTo(X(q.x)-24*q.s,Y(q.y)+14*q.s);c.lineTo(X(q.x),Y(q.y)-30*q.s);c.lineTo(X(q.x)+26*q.s,Y(q.y)+14*q.s);c.fill()}
 for(const q of world.trees)if(vis(q.x,q.y)&&isPainted(q.x,q.y))tree(c,X(q.x),Y(q.y),q.s,q.h);
 for(const q of world.houses)if(vis(q.x,q.y)&&isPainted(q.x,q.y))house(c,X(q.x),Y(q.y),q.s,q.h);
 // landmarks
 for(const q of s.quests){if(!vis(q.x,q.y,260)||!isPainted(q.x,q.y))continue;const x=X(q.x),y=Y(q.y);
  if(q.kind==='volcano'){c.fillStyle='#7a4a3a';c.beginPath();c.moveTo(x-130,y+70);c.lineTo(x,y-150);c.lineTo(x+130,y+70);c.fill();
   c.fillStyle='#ff6b35';c.beginPath();c.ellipse(x,y-138,42,16,0,0,7);c.fill()}
  else if(q.kind==='spire'||q.kind==='town'){c.fillStyle='#e8eef7';c.fillRect(x-26,y-170,52,190);
   c.fillStyle='#3867d6';c.beginPath();c.moveTo(x-40,y-168);c.lineTo(x,y-238);c.lineTo(x+40,y-168);c.fill();
   c.fillStyle='#ffd166';c.fillRect(x-8,y-130,16,26)}
  else if(q.kind==='lake'||q.kind==='coast'){c.fillStyle='rgba(70,180,230,.8)';c.beginPath();c.ellipse(x,y,150,62,0,0,7);c.fill()}
  else{c.strokeStyle='#6b4423';c.lineWidth=14;c.beginPath();c.arc(x,y+40,80,Math.PI,0);c.stroke();tree(c,x,y-30,1.8,.7)}
  c.font='bold 21px Georgia';c.textAlign='center';
  c.fillStyle='rgba(30,25,15,.75)';const w=c.measureText(q.name).width+22;c.fillRect(x-w/2,y-292,w,32);
  c.fillStyle=q.done?'#9dffb0':'#fff3cf';c.fillText((q.done?'✓ ':'◆ ')+q.name,x,y-270);c.textAlign='left'}
 for(const q of world.stars)if(!q.taken&&vis(q.x,q.y)&&isPainted(q.x,q.y)){c.fillStyle='#fff3a0';c.save();c.translate(X(q.x),Y(q.y));c.rotate(s.t*2);
  c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5,rr=i%2?7:18;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.fill();c.restore()}
 for(const q of world.creatures)if(vis(q.x,q.y)&&isPainted(q.x,q.y)){const x=X(q.x),y=Y(q.y)+Math.sin(s.t*3+q.h*9)*6;
  c.fillStyle=['#ff9fb2','#a8e6ff','#c3ffb0'][q.kind];c.beginPath();c.ellipse(x,y,26,16,0,0,7);c.fill();
  circle(c,x+20,y-8,11,['#ff9fb2','#a8e6ff','#c3ffb0'][q.kind]);circle(c,x+23,y-10,3,'#123');
  c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(x-4,y-18,20,8,-.5,0,7);c.fill()}
 for(const q of world.ships)if(vis(q.x,q.y,240))ship(c,X(q.x),Y(q.y),q.s,s.t);
 for(const v of s.rivals)if(vis(v.x,v.y,200)){person(c,X(v.x),Y(v.y),.95,v.color,LANTERNS[1],s.t,v.x<p.x?1:-1);
  c.font='bold 17px Georgia';c.textAlign='center';c.fillStyle='#fff';c.strokeStyle='rgba(0,0,0,.6)';
  c.strokeText(v.name,X(v.x),Y(v.y)-92);c.fillText(v.name,X(v.x),Y(v.y)-92);c.textAlign='left'}
 person(c,X(p.x),Y(p.y),1.55,'#173f7a',LANTERNS[s.lantern],s.t,p.face,p.mounted);
 for(const q of world.clouds)if(vis(q.x,q.y,300)){c.fillStyle='rgba(255,255,255,.55)';
  c.beginPath();c.ellipse(X(q.x),Y(q.y),70*q.s,24*q.s,0,0,7);c.ellipse(X(q.x)+50*q.s,Y(q.y)+8,50*q.s,18*q.s,0,0,7);c.fill()}
 // night tint
 const night=Math.max(0,Math.sin((s.day-.72)*6.28))*.38;
 if(night>0){c.fillStyle=`rgba(10,16,60,${night})`;c.fillRect(0,0,W,H)}
 drawHud(c,W,H,world,view);
 if(view==='atlas')drawAtlas(c,W,H,world);
 if(view==='title')drawTitle(c,W,H,s);
}
function panel(c,x,y,w,h){c.fillStyle='rgba(24,20,14,.82)';c.strokeStyle='#d9b36c';c.lineWidth=2;
 c.beginPath();c.roundRect(x,y,w,h,14);c.fill();c.stroke()}
function drawHud(c,W,H,world,view){const s=world.state;
 panel(c,18,16,470,118);c.fillStyle='#ffe9a8';c.font='bold 30px Georgia';c.fillText('LANTERN CARTOGRAPHER',38,54);
 c.fillStyle='#fff';c.font='18px Georgia';
 const done=s.quests.filter(q=>q.done).length;
 c.fillText(`Atlas painted ${Math.round(s.paintedCount/(world.cols*world.rows)*100)}%   Quests ${done}/${s.quests.length}   Ink ${Math.round(s.ink)}`,38,84);
 c.fillText(s.message.slice(0,58),38,112);
 // lantern swatches
 LANTERNS.forEach((l,i)=>{const x=18+i*62,y=H-74;panel(c,x,y,54,54);circle(c,x+27,y+24,15,l.color);
  c.fillStyle='#fff';c.font='bold 15px Georgia';c.textAlign='center';c.fillText(String(i+1),x+27,y+48);c.textAlign='left'});
 panel(c,W-430,H-74,412,54);c.fillStyle='#fff';c.font='16px Georgia';
 c.fillText('WASD move · Shift ride · Space burst · M atlas',W-412,H-40);
 // minimap
 panel(c,W-218,16,200,150);const mx=W-206,my=28,mw=176,mh=112;
 c.fillStyle='#e9d8ab';c.fillRect(mx,my,mw,mh);
 for(let j=0;j<world.rows;j+=2)for(let i=0;i<world.cols;i+=2)if(world.painted[j*world.cols+i]){
  c.fillStyle=BIOME[world.tint[j*world.cols+i]];c.fillRect(mx+i/world.cols*mw,my+j/world.rows*mh,5,5)}
 c.fillStyle='#ff3355';circle(c,mx+s.player.x/WORLD.w*mw,my+s.player.y/WORLD.h*mh,5,'#ff3355');
 c.fillStyle='#ffe9a8';c.font='bold 15px Georgia';c.fillText('ATLAS',mx,my+mh+20);
 if(s.won){panel(c,W/2-320,H/2-80,640,150);c.fillStyle='#ffe9a8';c.font='bold 42px Georgia';c.textAlign='center';
  c.fillText('THE ATLAS IS COMPLETE',W/2,H/2-10);c.fillStyle='#fff';c.font='20px Georgia';
  c.fillText('Every landmark painted into existence.',W/2,H/2+34);c.textAlign='left'}
}
function drawAtlas(c,W,H,world){const s=world.state;panel(c,70,60,W-140,H-120);
 c.fillStyle='#ffe9a8';c.font='bold 40px Georgia';c.fillText('THE LIVING ATLAS',110,122);
 const mx=110,my=150,mw=W-520,mh=H-300;c.fillStyle='#e9d8ab';c.fillRect(mx,my,mw,mh);
 for(let j=0;j<world.rows;j++)for(let i=0;i<world.cols;i++)if(world.painted[j*world.cols+i]){
  c.fillStyle=BIOME[world.tint[j*world.cols+i]];c.fillRect(mx+i/world.cols*mw,my+j/world.rows*mh,mw/world.cols+1,mh/world.rows+1)}
 for(const q of s.quests){const x=mx+q.x/WORLD.w*mw,y=my+q.y/WORLD.h*mh;
  circle(c,x,y,9,q.done?'#35d07f':'#ff3355');c.fillStyle='#2b2118';c.font='bold 16px Georgia';c.fillText(q.name,x+14,y+5)}
 circle(c,mx+s.player.x/WORLD.w*mw,my+s.player.y/WORLD.h*mh,10,'#173f7a');
 const qx=mx+mw+36;c.fillStyle='#ffe9a8';c.font='bold 26px Georgia';c.fillText('QUESTS',qx,my+24);
 c.font='18px Georgia';s.quests.forEach((q,i)=>{c.fillStyle=q.done?'#9dffb0':'#fff';
  c.fillText((q.done?'✓ ':'◆ ')+q.name,qx,my+66+i*58);c.fillStyle='#d8c9a0';c.font='15px Georgia';
  c.fillText(q.quest,qx+22,my+88+i*58);c.font='18px Georgia'});
 c.fillStyle='#fff';c.font='18px Georgia';c.fillText('Lantern colours unlock biomes: 1 meadow · 2 forest · 3 coast · 4 ember',110,H-92)}
function drawTitle(c,W,H,s){panel(c,W/2-430,28,860,150);
 c.fillStyle='#ffe9a8';c.font='bold 58px Georgia';c.textAlign='center';c.fillText('LANTERN CARTOGRAPHER',W/2,96);
 c.fillStyle='#fff';c.font='italic 25px Georgia';
 c.fillText('Your lantern paints the world into existence —',W/2,136);
 c.fillText('unlit land stays blank parchment.',W/2,166);c.textAlign='left'}
