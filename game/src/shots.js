// Deterministic screenshot scenes: real world, staged positions, fixed steps.
export function stageShot(name,world){
 const s=world.state;
 if(name==='hero'||name==='start'){
  // Paint a dense living half-world around Port Saffron; parchment beyond.
  for(let x=500;x<1580;x+=80)for(let y=500;y<2500;y+=80)world.paint(x,y,150,((x+y)/80)%5===0?1:0);
  s.player.x=1560;s.player.y=1520;s.lantern=0;s.day=.70;
  s.rivals[0].x=1390;s.rivals[0].y=1400;s.rivals[1].x=1330;s.rivals[1].y=1650;s.rivals[2].x=1480;s.rivals[2].y=1720;
  for(let i=0;i<90;i++)world.step(1/30,{x:0,y:0,sprint:false,burst:false});
  return 'title';
 }
 if(name==='atlas'){
  for(let x=300;x<3900;x+=130)for(let y=300;y<2700;y+=130)if(((x+y)/130)%5)world.paint(x,y,170,(x/130+y/130)%4);
  s.quests[0].done=s.quests[1].done=s.quests[4].done=true;s.player.mounted=true;
  for(let i=0;i<60;i++)world.step(1/30,{x:1,y:-.3,sprint:true,burst:false});
  return 'atlas';
 }
 if(name==='quest'){
  for(let x=1600;x<3600;x+=100)for(let y=200;y<1600;y+=100)world.paint(x,y,160,(x+y)%3?3:0);
  s.player.x=3050;s.player.y=900;s.lantern=3;s.quests[0].done=s.quests[1].done=true;
  s.rivals[0].x=3220;s.rivals[0].y=820;
  for(let i=0;i<90;i++)world.step(1/30,{x:.6,y:-.4,sprint:false,burst:true});
  return 'play';
 }
 // night / mount scene
 for(let x=900;x<3300;x+=110)for(let y=500;y<2500;y+=110)world.paint(x,y,175,(x+y)%4);
 s.player.x=2100;s.player.y=900;s.player.mounted=true;s.lantern=2;s.day=.78;
 s.quests.forEach((q,i)=>q.done=i<5);
 for(let i=0;i<90;i++)world.step(1/30,{x:1,y:.25,sprint:true,burst:false});
 return 'play';
}
