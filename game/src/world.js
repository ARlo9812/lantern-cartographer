import {WORLD,LANDMARKS,RIVALS} from './config.js';
import {rng,clamp,dist} from './random.js';
export function makeWorld(seed=7){
 const r=rng(seed),cols=Math.ceil(WORLD.w/WORLD.tile),rows=Math.ceil(WORLD.h/WORLD.tile);
 const painted=new Uint8Array(cols*rows),tint=new Uint8Array(cols*rows);
 const trees=[],houses=[],rocks=[],creatures=[],stars=[],ships=[],clouds=[];
 for(let i=0;i<900;i++)trees.push({x:r()*WORLD.w,y:r()*WORLD.h,s:.7+r()*1.1,h:r()});
 for(let i=0;i<260;i++)rocks.push({x:r()*WORLD.w,y:r()*WORLD.h,s:.6+r()*1.4});
 for(let i=0;i<70;i++){const a=r()*6.28,d=r()*420;houses.push({x:1500+Math.cos(a)*d,y:1500+Math.sin(a)*d*.7,s:.8+r()*.7,h:r()})}
 for(let i=0;i<46;i++)creatures.push({x:r()*WORLD.w,y:r()*WORLD.h,vx:(r()-.5)*30,vy:(r()-.5)*20,h:r(),kind:i%3});
 for(let i=0;i<90;i++)stars.push({x:r()*WORLD.w,y:r()*WORLD.h,taken:false});
 for(let i=0;i<14;i++)ships.push({x:r()*WORLD.w,y:r()*WORLD.h*.7,s:.7+r(),vx:8+r()*14});
 for(let i=0;i<50;i++)clouds.push({x:r()*WORLD.w,y:r()*WORLD.h,s:1+r()*2,vx:5+r()*10});
 const state={t:0,player:{x:1500,y:1500,vx:0,vy:0,face:1,mounted:false},lantern:0,ink:60,paintedCount:0,
  quests:LANDMARKS.map(l=>({...l,done:false})),rivals:RIVALS.map(v=>({...v,tx:v.x,ty:v.y,score:0})),
  message:'Your lantern paints the world into existence',won:false,day:.32};
 function paint(x,y,radius,idx){let n=0;const c0=Math.max(0,Math.floor((x-radius)/WORLD.tile)),c1=Math.min(cols-1,Math.floor((x+radius)/WORLD.tile));
  const r0=Math.max(0,Math.floor((y-radius)/WORLD.tile)),r1=Math.min(rows-1,Math.floor((y+radius)/WORLD.tile));
  for(let j=r0;j<=r1;j++)for(let i=c0;i<=c1;i++){const cx=i*WORLD.tile+30,cy=j*WORLD.tile+30;
   if(Math.hypot(cx-x,cy-y)<radius&&!painted[j*cols+i]){painted[j*cols+i]=1;tint[j*cols+i]=idx;n++}}
  state.paintedCount+=n;return n}
 paint(state.player.x,state.player.y,520,0);
 function step(dt,input){
  state.t+=dt;state.day=(state.day+dt/240)%1;
  const p=state.player,sp=input.sprint?(p.mounted?430:300):185;
  p.vx=input.x*sp;p.vy=input.y*sp;if(input.x)p.face=Math.sign(input.x);
  p.x=clamp(p.x+p.vx*dt,60,WORLD.w-60);p.y=clamp(p.y+p.vy*dt,60,WORLD.h-60);
  const gained=paint(p.x,p.y,input.burst&&state.ink>0?430:300,state.lantern);
  if(input.burst&&state.ink>0)state.ink=Math.max(0,state.ink-dt*18);
  state.ink=Math.min(100,state.ink+dt*2+gained*.01);
  for(const s of stars)if(!s.taken&&dist(p,s)<55){s.taken=true;state.ink=Math.min(100,state.ink+18);state.message='Ink star gathered — lantern refilled'}
  for(const q of state.quests)if(!q.done&&dist(p,q)<150){q.done=true;state.message='Quest complete: '+q.quest;
    if(q.kind==='roost'){p.mounted=true;state.message='Skywhale befriended! Hold Shift to soar'}
    if(state.quests.every(v=>v.done))state.won=true}
  for(const v of state.rivals){if(dist(v,{x:v.tx,y:v.ty})<40){v.tx=clamp(v.x+(r()-.5)*900,100,WORLD.w-100);v.ty=clamp(v.y+(r()-.5)*700,100,WORLD.h-100)}
   const a=Math.atan2(v.ty-v.y,v.tx-v.x);v.x+=Math.cos(a)*95*dt;v.y+=Math.sin(a)*95*dt;v.score+=paint(v.x,v.y,190,1)/100}
  for(const c of creatures){c.x+=c.vx*dt;c.y+=Math.sin(state.t+c.h*9)*12*dt;if(c.x<0||c.x>WORLD.w)c.vx*=-1}
  for(const s of ships){s.x+=s.vx*dt;if(s.x>WORLD.w+200)s.x=-200}
  for(const c of clouds){c.x+=c.vx*dt;if(c.x>WORLD.w+300)c.x=-300}
 }
 return {state,painted,tint,cols,rows,trees,houses,rocks,creatures,stars,ships,clouds,step,paint};
}
