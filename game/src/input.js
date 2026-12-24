export function makeInput(onKey){
 const keys=new Set();
 addEventListener('keydown',e=>{keys.add(e.code);onKey(e.code);if(e.code==='Space')e.preventDefault()});
 addEventListener('keyup',e=>keys.delete(e.code));
 return {read(){return{
  x:(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0),
  y:(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-(keys.has('KeyW')||keys.has('ArrowUp')?1:0),
  sprint:keys.has('ShiftLeft')||keys.has('ShiftRight'),burst:keys.has('Space')}}};
}
