const bath = document.querySelector<HTMLElement>('.bath')!;
const english = bath.dataset.language === 'en';
const water = bath.querySelector<HTMLElement>('.water')!;
const surface = water.querySelector<HTMLImageElement>('.surface')!;
const canvas = water.querySelector<HTMLCanvasElement>('canvas')!;
const ctx = canvas.getContext('2d');
const button = bath.querySelector<HTMLButtonElement>('.immerse')!;
const save = bath.querySelector<HTMLButtonElement>('.save')!;
const verb = bath.querySelector<HTMLElement>('.verb')!;
const status = bath.querySelector<HTMLElement>('.status')!;
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const {width, height} = canvas;
type Print = {
  dry: HTMLImageElement; blue: HTMLImageElement; mask: HTMLCanvasElement;
  maskContext: CanvasRenderingContext2D; touched: boolean; complete: boolean;
};
const prints = new Map<string,Promise<Print>>();
let current: Print | undefined;
let key = 'gelidium', name = 'Gelidium rostratum';
let revision = 0, pending = 0, immersion = 0, painting = false;
let last: {x:number;y:number} | undefined;
function sheet(w:number,h:number) {
  const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;return sheet;
}
const brush=sheet(192,192);
const tip=brush.getContext('2d')!;
const grain=tip.createImageData(192,192);
for(let y=0;y<192;y++)for(let x=0;x<192;x++){
  const dx=(x-96)/96,dy=(y-96)/96,angle=Math.atan2(dy,dx);
  const rim=.83+.07*Math.sin(angle*7)+.04*Math.sin(angle*13+.3);
  const fade=Math.min(1,Math.max(0,(rim-Math.hypot(dx,dy))*4.5));
  grain.data[(y*192+x)*4+3]=Math.round(255*fade*(.84+.16*Math.random()));
}
tip.putImageData(grain,0,0);
function getPrint(id:string) {
  const cached=prints.get(id);if(cached)return cached;
  const promise=(async()=>{
    const dry=new Image(),blue=new Image();
    dry.src='/oficina-azul/banho/'+id+'-bath.webp';
    blue.src='/oficina-azul/banho/'+id+'-blue.webp';
    await Promise.all([dry.decode(),blue.decode()]);
    const mask=sheet(width,height);
    return {dry,blue,mask,maskContext:mask.getContext('2d')!,touched:false,complete:false};
  })();
  prints.set(id,promise);return promise;
}
function draw() {
  pending=0;if(!ctx||!current)return;
  ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,width,height);
  ctx.drawImage(current.blue,0,0);
  ctx.globalCompositeOperation='destination-in';ctx.drawImage(current.mask,0,0);
  ctx.globalCompositeOperation='source-over';
}
function redraw(){if(!pending)pending=requestAnimationFrame(draw)}
function controls(){
  save.hidden=!current?.touched;
  verb.textContent=current?.complete?(english?'Start again':'Recomeçar'):(english?'Immerse the sheet':'Mergulhar a folha');
}
async function load(id:string,label:string){
  const token=++revision;cancelAnimationFrame(immersion);immersion=0;last=undefined;painting=false;
  button.disabled=true;save.disabled=true;current=undefined;
  try{
    const next=await getPrint(id);if(token!==revision)return;
    key=id;name=label;current=next;surface.src=next.dry.src;surface.alt=label;
    if(pending)cancelAnimationFrame(pending);
    draw();controls();save.disabled=false;button.disabled=false;
    bath.querySelector<HTMLElement>('.commands')!.hidden=false;
    bath.querySelector<HTMLElement>('.guide')!.hidden=false;
    bath.querySelector<HTMLFieldSetElement>('.samples')!.hidden=false;
    const original=document.querySelector<HTMLInputElement>('.choices input[value="'+id+'"]');
    original?.click();
  }catch{
    if(token!==revision)return;
    prints.delete(id);status.textContent=english?'Image unavailable. Choose another specimen.':'Imagem indisponível. Escolha outro espécime.';
  }
}
function coords(event:PointerEvent){
  const r=canvas.getBoundingClientRect(),scale=Math.max(r.width/width,r.height/height);
  const position=matchMedia('(max-width:700px)').matches?.66:.5;
  return {x:(event.clientX-r.left-(r.width-width*scale)*position)/scale,
    y:(event.clientY-r.top-(r.height-height*scale)*.5)/scale};
}
function stroke(event:PointerEvent){
  if(!current||current.complete||immersion||(!painting&&event.pointerType!=='mouse'))return;
  const point=coords(event),from=last??point;
  const distance=Math.hypot(point.x-from.x,point.y-from.y);
  const steps=Math.max(1,Math.ceil(distance/26));
  for(let i=1;i<=steps;i++){
    const t=i/steps,r=event.pointerType==='touch'?108:83;
    current.maskContext.drawImage(brush,from.x+(point.x-from.x)*t-r,from.y+(point.y-from.y)*t-r,r*2,r*2);
  }
  if(!preference.matches){
    bath.style.setProperty('--float',((point.y/height-.5)*7)+'px');
    bath.style.setProperty('--roll',((point.x/width-.5)*1.5)+'deg');
  }
  last=point;current.touched=true;controls();redraw();
}
water.addEventListener('pointerdown',event=>{
  painting=true;last=undefined;stroke(event);
  const rect=water.getBoundingClientRect(),ripple=water.querySelector<HTMLElement>('.ripple')!;
  ripple.style.left=(event.clientX-rect.left)+'px';ripple.style.top=(event.clientY-rect.top)+'px';
  ripple.classList.remove('pulse');void ripple.offsetWidth;ripple.classList.add('pulse');
});
water.addEventListener('pointermove',stroke);
for(const type of ['pointerup','pointerleave','pointercancel'])water.addEventListener(type,()=>{painting=false;last=undefined});
button.addEventListener('click',()=>{
  if(!current||immersion)return;
  const print=current;
  if(print.complete){print.maskContext.clearRect(0,0,width,height);print.touched=false;print.complete=false;controls();redraw();return}
  const start=performance.now(),context=print.maskContext;
  const finish=()=>{context.fillStyle='#fff';context.fillRect(0,0,width,height);print.complete=true;print.touched=true;immersion=0;controls();redraw();status.textContent=english?'Print developed.':'Impressão revelada.'};
  function flood(now:number){
    const t=Math.min(1,(now-start)/1450);
    if(t===1||preference.matches){finish();return}
    print.touched=true;
    const front=height*(1.16*t-.08);
    context.fillStyle='#fff';context.beginPath();context.moveTo(0,0);
    for(let x=0;x<=width;x+=10)context.lineTo(x,front+35*Math.sin(x/160+t*5)+14*Math.sin(x/40+t*3));
    context.lineTo(width,0);context.fill();redraw();immersion=requestAnimationFrame(flood);
  }
  if(preference.matches)finish();else immersion=requestAnimationFrame(flood);
});
save.addEventListener('click',()=>{
  if(!current)return;
  const exported=sheet(width,height+68),ink=exported.getContext('2d')!;
  ink.drawImage(current.dry,0,0);if(pending)cancelAnimationFrame(pending);draw();ink.drawImage(canvas,0,0);
  ink.fillStyle='#141f2d';ink.fillRect(0,height,width,68);
  ink.fillStyle='#f4e9ce';ink.font='italic 28px Georgia';ink.fillText(name,32,height+44);
  ink.font='20px Arial';ink.textAlign='right';ink.fillText('Oficina Azul  ·  Anna Atkins / The Met',width-32,height+42);
  const filename='Oficina-Azul-'+key+'.png';
  exported.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)},'image/png');
});
for(const input of bath.querySelectorAll<HTMLInputElement>('input[name=bath-specimen]')){
  input.addEventListener('change',()=>load(input.value,input.dataset.name!));
}
if(ctx)load(key,name);
