import {makeWorld} from './world.js';
import {draw} from './render.js';
import {makeInput} from './input.js';
import {stageShot} from './shots.js';
const canvas=document.getElementById('game'),ctx=canvas.getContext('2d');
const params=new URLSearchParams(location.search);
const world=makeWorld(Number(params.get('seed')||7));
let view='play';
if(params.has('shot'))view=stageShot(params.get('shot'),world);
const input=makeInput(code=>{
 if(code.startsWith('Digit')){const n=Number(code.slice(5))-1;if(n>=0&&n<4)world.state.lantern=n}
 if(code==='KeyM')view=view==='atlas'?'play':'atlas';
});
function resize(){canvas.width=innerWidth;canvas.height=innerHeight}
addEventListener('resize',resize);resize();
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!params.has('shot'))world.step(dt,input.read());
 draw(ctx,canvas.width,canvas.height,world,view);
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
