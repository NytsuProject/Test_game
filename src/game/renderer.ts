import type { Part } from './combat';
import atlas from './hunterAtlas.json';
export type Weapon='Espada'|'Hacha'|'Martillo'|'Cuchillas'|'Pica'|'Repetidoras'|'Puños';
export type HunterSheet='idle'|'walk'|'run'|'dodge'|'swordLight'|'death';
export type HunterSprites=Partial<Record<HunterSheet,HTMLImageElement>>;
export type Popup={id:number;x:number;y:number;text:string;color:string;born:number};
export type SceneState={time:number;width:number;playerX:number;playerY:number;bossY:number;moving:boolean;running:boolean;locomotionPhase:number;facing:number;action:string;actionAt:number;dodgeAt:number;bossHp:number;playerHp:number;stamina:number;aether:number;phase:number;attack:string;attackAt:number;horns:boolean;tail:boolean;shell:boolean;weapon:Weapon;target:Part;hitAt:number;perfect:boolean;hitstop:boolean;shakeAt:number;parts:Record<Part,number>;popups:Popup[];healProgress:number;ventCharges:number};
const H=720;
const poly=(c:CanvasRenderingContext2D,p:number[][],fill:string,stroke='#253b42',lw=3)=>{c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.stroke();};
const ellipse=(c:CanvasRenderingContext2D,x:number,y:number,rx:number,ry:number,color:string)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();};
const glow=(c:CanvasRenderingContext2D,color:string,blur:number)=>{c.shadowColor=color;c.shadowBlur=blur;};
function drawBackground(c:CanvasRenderingContext2D,w:number,t:number){
 const sky=c.createLinearGradient(0,0,0,555);sky.addColorStop(0,'#55c5f4');sky.addColorStop(.48,'#9ce9f5');sky.addColorStop(1,'#e6f7d5');c.fillStyle=sky;c.fillRect(0,0,w,H);
 // bright sun + feathered day clouds
 glow(c,'#fff2a0',28);ellipse(c,w*.77,111,49,49,'#fff1a5');c.shadowBlur=0;
 for(let i=0;i<5;i++){const x=((i*241-t*10)%(w+200)+w+200)%(w+200)-90,y=86+(i%3)*75;ellipse(c,x,y,46,12,'rgba(255,255,255,.66)');ellipse(c,x+32,y-5,34,15,'rgba(255,255,255,.77)');ellipse(c,x+62,y+1,42,10,'rgba(255,255,255,.62)');}
 // floating islands in layered parallax
 const islands=[{x:w*.16,y:345,s:1.1},{x:w*.53,y:305,s:.82},{x:w*.9,y:355,s:1.2}];for(const a of islands){c.save();c.translate(a.x,a.y);c.scale(a.s,a.s);poly(c,[[-115,-35],[-76,-79],[-24,-97],[28,-70],[82,-81],[125,-34],[75,-22],[59,21],[30,89],[0,133],[-29,56],[-68,27]],'#4b8580','#427076',3);poly(c,[[-113,-36],[-74,-72],[-25,-87],[30,-65],[84,-74],[117,-37],[85,-25],[36,-36],[-14,-23],[-58,-31]],'#62a96f','#3c7863',3);for(let j=0;j<3;j++){poly(c,[[-70+j*55,-33],[-48+j*55,-52],[-25+j*55,-30]],j%2?'#73bb78':'#83c778','#52885f',2);}c.restore();}
 // distant bright ruins
 for(let i=0;i<6;i++){const x=(i*213+53)%w,y=374+(i%2)*25;poly(c,[[x-24,y],[x-23,y-69],[x-13,y-83],[x-3,y-68],[x-2,y],[x+11,y],[x+12,y-45],[x+22,y-54],[x+28,y],[x+36,y+4],[x-31,y+4]],i%2?'#98bca3':'#a9c4b4','#648f84',2);c.fillStyle='#c6dfca';c.fillRect(x-17,y-59,5,14);}
 // far cloud shadows and floating crystal shards
 for(let i=0;i<7;i++){const x=(i*173+t*6)%w,y=270+(i%3)*30;poly(c,[[x,y+17],[x+10,y-13],[x+19,y+3],[x+28,y-21],[x+39,y+17]],'rgba(63,184,196,.55)','#56c6cb',1);}
}
function drawIsland(c:CanvasRenderingContext2D,w:number,t:number){
 const cx=w/2,cy=470,rx=Math.min(w*.45,590),ry=154;
 // Floating isle silhouette, bevel and bright grassy upper plane.
 poly(c,[[cx,cy-ry-25],[cx+rx+20,cy-8],[cx+rx-8,cy+30],[cx+rx*.62,cy+76],[cx+rx*.3,cy+118],[cx,cy+158],[cx-rx*.34,cy+116],[cx-rx*.68,cy+74],[cx-rx-16,cy+25],[cx-rx-8,cy-7]],'#617e71','#476a69',4);
 poly(c,[[cx,cy-ry],[cx+rx,cy],[cx,cy+ry],[cx-rx,cy]],'#91d582','#527d62',4);
 // Isometric tile facets and edge rim: clipped to the 2:1 playable diamond.
 c.save();c.beginPath();c.moveTo(cx,cy-ry);c.lineTo(cx+rx,cy);c.lineTo(cx,cy+ry);c.lineTo(cx-rx,cy);c.closePath();c.clip();
 const tile=58;c.strokeStyle='rgba(51,113,91,.24)';c.lineWidth=1;
 for(let x=cx-rx-260;x<cx+rx+260;x+=tile){c.beginPath();c.moveTo(x,cy-ry-20);c.lineTo(x+ry*2,cy+ry+20);c.stroke();}
 for(let x=cx-rx-260;x<cx+rx+260;x+=tile){c.beginPath();c.moveTo(x,cy-ry-20);c.lineTo(x-ry*2,cy+ry+20);c.stroke();}
 for(let i=0;i<36;i++){const px=(i*137+31)%w,py=355+(i*67)%235;if(Math.abs(px-cx)/rx+Math.abs(py-cy)/ry<.92){poly(c,[[px-18,py],[px,py-6],[px+19,py],[px,py+6]],i%2?'rgba(224,225,148,.5)':'rgba(75,157,102,.34)','rgba(73,135,92,.36)',1);}}
 // Cracked cyan Aether veins trace the floor's isometric perspective.
 for(let i=0;i<8;i++){const px=cx-rx*.72+(i*181%(rx*1.44)),py=cy-82+(i%5)*38,pulse=.5+.5*Math.sin(t*2.1+i);if(Math.abs(px-cx)/rx+Math.abs(py-cy)/ry>.88)continue;c.save();c.globalAlpha=pulse;glow(c,'#54ffff',14);c.strokeStyle='#46e9dc';c.lineWidth=3;c.beginPath();c.moveTo(px-29,py);c.lineTo(px-12,py-6);c.lineTo(px,py+5);c.lineTo(px+12,py-13);c.lineTo(px+31,py-2);c.stroke();c.shadowBlur=0;c.restore();}
 // Shallow rune pools and small stones give readable depth without clutter.
 for(let i=0;i<12;i++){const px=cx-rx*.77+(i*149%(rx*1.54)),py=cy-95+(i*53%190);if(Math.abs(px-cx)/rx+Math.abs(py-cy)/ry>.88)continue;ellipse(c,px,py,7,3,i%2?'#77c1a1':'#90b5a0');}
 c.restore();
 // Isometric border highlight and broken floating-rock fragments.
 c.beginPath();c.moveTo(cx,cy-ry);c.lineTo(cx+rx,cy);c.lineTo(cx,cy+ry);c.lineTo(cx-rx,cy);c.closePath();c.strokeStyle='#d0f39a';c.lineWidth=3;c.stroke();
 for(let i=0;i<10;i++){const px=(i*163+46)%w,py=647+(i%3)*19;poly(c,[[px,py],[px+20,py-10],[px+37,py],[px+26,py+15],[px+8,py+20]],i%2?'#6b897a':'#8b9a79','#526b63',1);}
 // Crisp, gently animated grass tufts.
 for(let i=0;i<24;i++){const px=(i*91+32)%w,py=370+(i*41)%210;if(Math.abs(px-cx)/rx+Math.abs(py-cy)/ry>.9)continue;const sway=Math.sin(t*1.8+i)*3;c.strokeStyle=i%2?'#509c5d':'#6bad63';c.lineWidth=2;c.beginPath();c.moveTo(px,py+8);c.lineTo(px-3+sway,py-2);c.moveTo(px,py+8);c.lineTo(px+4+sway,py-5);c.stroke();}
}
function drawVent(c:CanvasRenderingContext2D,x:number,y:number,t:number,active:boolean,charges:number){if(!charges)return;c.save();const pulse=.7+.3*Math.sin(t*4);c.globalAlpha=pulse;glow(c,'#64ffff',18);c.strokeStyle='#52f4ed';c.lineWidth=3;c.beginPath();c.moveTo(x-28,y);c.lineTo(x-14,y-9);c.lineTo(x-4,y+2);c.lineTo(x+5,y-15);c.lineTo(x+18,y);c.lineTo(x+30,y-6);c.stroke();c.shadowBlur=0;poly(c,[[x-9,y-1],[x,y-20],[x+9,y-1],[x,y+5]],active?'#c8ffff':'#78e8dc','#e4ffff',1);c.restore();if(active){c.fillStyle='#edffff';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText('MANTÉN E',x,y-31);}}
function drawHunterFallback(c:CanvasRenderingContext2D,x:number,y:number,t:number,s:SceneState){
 const dodge=t-s.dodgeAt<.48,elapsed=t-s.actionAt,hit=s.action&&elapsed<.38,phase=hit?Math.sin(Math.min(1,elapsed/.38)*Math.PI):0;const stride=s.moving?Math.sin(t*14)*8:Math.sin(t*2)*1.4;
 c.save();c.translate(x,y);if(dodge){c.rotate(-.2);c.globalAlpha=.72;glow(c,'#7fffff',16);c.strokeStyle='#74ffff';c.lineWidth=5;c.beginPath();c.ellipse(-34,0,35,12,.2,0,Math.PI*2);c.stroke();c.shadowBlur=0;}c.save();c.scale(1,.38);ellipse(c,0,4,34,13,'rgba(24,53,51,.35)');c.restore();
 // cape and boots
 poly(c,[[-10,-73],[-27,-68],[-33,-28],[-22,-7],[-2,-22],[5,-65]],'#d65c48','#703b3a',3);
 poly(c,[[-13,-37],[-3,-37],[-5,-8],[-15+stride*.45,0],[-23+stride*.45,-5]],'#35596a','#203d48',3);poly(c,[[5,-37],[17,-35],[21,-7],[28-stride*.4,0],[17,2]],'#426e7a','#243f49',3);
 poly(c,[[-22,-3],[-5,-5],[-3,2],[-27,3]],'#d7ad57','#6b5841',2);poly(c,[[14,-4],[30,-3],[33,3],[12,3]],'#e2bb5b','#6b5841',2);
 // torso + angular pauldron
 poly(c,[[-16,-76],[-5,-88],[15,-85],[25,-68],[17,-36],[-12,-36],[-22,-58]],'#438376','#1f4c4c',3);
 poly(c,[[-21,-70],[-31,-69],[-35,-55],[-20,-51],[-11,-63]],'#edc96c','#77613e',2);poly(c,[[13,-79],[26,-75],[30,-62],[17,-58],[10,-67]],'#b3ddc4','#416d67',2);poly(c,[[-13,-43],[18,-43],[17,-35],[-14,-35]],'#c09b54','#705739',2);
 // head / hood
 ellipse(c,3,-101,13,14,'#e5b58e');poly(c,[[-11,-103],[-8,-116],[3,-122],[14,-115],[18,-102],[9,-107],[-1,-108]],'#344f54','#20383e',3);poly(c,[[-8,-116],[0,-128],[5,-116]],'#c19d58','#675239',2);c.fillStyle='#f5f0d6';c.fillRect(5,-103,5,2);
 // arm pose and weapon layers
 const hx=19+(hit?phase*8:0),hy=-69-phase*5;ellipse(c,hx,hy,5,5,'#e5b58e');c.strokeStyle='#b77b54';c.lineWidth=6;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+9,hy+13);c.stroke();c.save();c.translate(hx+10,hy+12);c.rotate(hit?-.65+phase*1.25:Math.sin(t*1.6)*.025);c.strokeStyle='#765d3d';c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(0,-45);c.stroke();
 switch(s.weapon){case'Espada':poly(c,[[-5,-42],[5,-42],[6,-89],[0,-101],[-6,-89]],'#e5f7e3','#6d8980',2);break;case'Hacha':poly(c,[[0,-66],[17,-78],[26,-67],[23,-48],[10,-40],[1,-49]],'#f2ce7e','#745b38',3);break;case'Martillo':poly(c,[[-13,-72],[12,-72],[17,-55],[12,-44],[-14,-44],[-19,-56]],'#a8c9c3','#527779',3);break;case'Cuchillas':poly(c,[[-5,-50],[0,-78],[10,-91],[8,-64],[4,-47]],'#8bfff0','#247b82',2);poly(c,[[3,-46],[20,-58],[26,-57],[12,-43]],'#4ed8cf','#247b82',2);break;case'Pica':c.lineWidth=4;c.strokeStyle='#d2f8f1';c.beginPath();c.moveTo(0,-43);c.lineTo(0,-101);c.stroke();poly(c,[[-6,-95],[0,-111],[6,-95]],'#a4fff4','#367e7d',2);break;case'Repetidoras':poly(c,[[-11,-62],[12,-62],[14,-45],[-11,-44]],'#5c6f74','#233d45',3);c.fillStyle='#ffdb73';c.fillRect(0,-59,6,5);break;case'Puños':poly(c,[[-7,-57],[9,-58],[14,-48],[8,-41],[-10,-44]],'#aa82e2','#4e4680',3);glow(c,'#d9b6ff',8);ellipse(c,2,-53,4,4,'#e8d7ff');c.shadowBlur=0;break;}
 c.restore();if(dodge){c.globalAlpha=.75;for(let i=0;i<4;i++){c.fillStyle='rgba(92,255,247,.6)';c.fillRect(-38-i*13,-38+i*7,10,3);}}c.restore();
}
function drawBoss(c:CanvasRenderingContext2D,x:number,y:number,t:number,s:SceneState){
 const windup=s.attack==='charge-windup'||s.attack==='sweep-windup'||s.attack==='claw-windup';const active=s.attack==='charge'||s.attack==='sweep'||s.attack==='claw';const phase=(t-s.attackAt);const crouch=s.attack==='charge-windup'?13:s.attack==='claw-windup'?-18:0;const tailLift=s.attack==='sweep-windup'?22:0;const lunge=s.attack==='charge'?40:0;
 // telegraphs sync to attack window, and sit on the actual hit lane
 if(windup){c.save();const p=.65+.32*Math.sin(t*13);c.globalAlpha=p;glow(c,'#ff623b',22);c.strokeStyle='#ff7748';c.lineWidth=5;c.setLineDash([14,8]);c.beginPath();if(s.attack==='charge-windup'){c.moveTo(x-515,y+42);c.lineTo(x-140,y+42);}else if(s.attack==='sweep-windup'){c.ellipse(x-80,y+54,220,38,0,Math.PI,Math.PI*2);}else{c.ellipse(x-92,y+58,125,42,0,0,Math.PI*2);}c.stroke();c.setLineDash([]);c.shadowBlur=0;c.fillStyle='#fff0cf';c.font='bold 13px Inter, sans-serif';c.textAlign='center';c.fillText(s.attack==='charge-windup'?'EMBESTIDA':s.attack==='sweep-windup'?'BARRIDO DE COLA':'ZARPA DE BRASA',x-210,y+105);c.restore();}
 c.save();c.translate(x-lunge,y);c.scale(1.62,1.62);c.translate(0,crouch);if(windup){glow(c,'#ff5b2d',20);}else if(active){glow(c,'#ff8e3c',13);}
 // dropped tail, hind legs, heavy claws
 if(s.tail){poly(c,[[-78,-78],[-117,-91],[-151,-112-tailLift],[-179,-117-tailLift],[-164,-99-tailLift],[-137,-73],[-102,-55],[-73,-48]],'#794c34','#452f29',4);poly(c,[[-174,-119-tailLift],[-191,-137-tailLift],[-180,-129-tailLift],[-164,-137-tailLift],[-164,-117-tailLift]],'#ecc16d','#765034',2);}
 poly(c,[[-72,-54],[-102,-45],[-109,-13],[-91,3],[-60,-27]],'#654435','#392d27',4);poly(c,[[27,-51],[53,-42],[63,-12],[43,3],[22,-24]],'#664535','#392d27',4);poly(c,[[-104,-9],[-82,-9],[-74,1],[-113,3]],'#343638','#2b3433',2);poly(c,[[45,-9],[68,-7],[78,2],[43,3]],'#343638','#2b3433',2);
 for(let i=0;i<3;i++){poly(c,[[-104+i*8,-1],[-100+i*8,0],[-103+i*8,12],[-108+i*8,7]],'#f2d489','#6c5538',1);poly(c,[[47+i*8,-1],[51+i*8,0],[49+i*8,12],[44+i*8,8]],'#f2d489','#6c5538',1);}
 // broad torso silhouette + plate segmentation
 poly(c,[[-101,-94],[-78,-133],[-42,-150],[14,-151],[67,-126],[89,-91],[77,-51],[43,-35],[-49,-40],[-88,-57]],'#945b3d','#583d32',5);
 poly(c,[[-71,-117],[-40,-139],[-10,-132],[0,-104],[-24,-84],[-64,-90]],'#bc8050','#70472f',4);poly(c,[[-4,-134],[34,-135],[68,-111],[54,-87],[11,-92]],'#b37347','#70472f',4);
 // layered chest scales, aether fissures
 for(let i=0;i<5;i++){const x0=-53+i*25,y0=-104+(i%2)*21;poly(c,[[x0,y0],[x0+13,y0-11],[x0+25,y0+1],[x0+16,y0+13],[x0+2,y0+11]],i%2?'#d59a5a':'#b87748','#75452f',2);}
 c.strokeStyle=windup||s.phase>1?'#ff6939':'#ffd05e';c.lineWidth=4;glow(c,windup?'#ff512e':'#ffb936',15);c.beginPath();c.moveTo(-40,-137);c.lineTo(-29,-115);c.lineTo(-40,-97);c.moveTo(12,-138);c.lineTo(0,-118);c.lineTo(14,-97);c.stroke();c.shadowBlur=0;
 // shoulder and forearms; claw wind-up loads the right shoulder
 poly(c,[[-77,-118],[-109,-124],[-127,-98],[-107,-78],[-78,-86]],'#a9653e','#50372d',4);poly(c,[[62,-118],[92,-121],[110,-94],[91,-72],[64,-85]],'#a9653e','#50372d',4);
 poly(c,[[-112,-92],[-133,-70],[-125,-43],[-95,-48],[-89,-76]],'#754b37','#46342d',4);poly(c,[[94,-88],[119,-66],[106,-41],[80,-45],[76,-72]],'#754b37','#46342d',4);
 // head, actual removable horns, bright eyes and hot muzzle
 poly(c,[[-44,-142],[-37,-171],[-11,-190],[22,-179],[44,-148],[28,-127],[-16,-126]],'#9e6342','#51392e',4);
 if(s.horns){poly(c,[[-28,-171],[-45,-204],[-43,-157],[-27,-151]],'#ecd18e','#76593a',3);poly(c,[[19,-174],[42,-204],[35,-157],[17,-151]],'#ecd18e','#76593a',3);}else{poly(c,[[-29,-166],[-39,-177],[-35,-154]],'#784933','#50372d',2);poly(c,[[21,-166],[31,-178],[27,-153]],'#784933','#50372d',2);}
 ellipse(c,-13,-158,5,4,'#ffda55');ellipse(c,23,-158,5,4,'#ffda55');glow(c,'#ff8138',14);ellipse(c,-13,-158,2.5,2.5,'#fff8cf');ellipse(c,23,-158,2.5,2.5,'#fff8cf');c.shadowBlur=0;poly(c,[[-29,-144],[-5,-151],[27,-143],[15,-126],[-13,-125]],'#443832','#392d27',3);
 // broken armor has a real missing plate aperture
 if(s.shell){poly(c,[[-61,-113],[-38,-126],[-20,-108],[-30,-89],[-56,-92]],'#473b36','#3d3430',2);c.strokeStyle='#ddd4bf';c.lineWidth=2;c.beginPath();c.moveTo(-58,-117);c.lineTo(-43,-111);c.lineTo(-51,-100);c.stroke();}
 // molten sparks localized to the head/chest; deterministic time functions
 for(let i=0;i<6;i++){const q=(t*40+i*31)%85;c.fillStyle=`rgba(255,${105+i*15},43,${1-q/90})`;c.fillRect(-28-q*.42,-120-(i%3)*12-q*.24,3,3);}
 if(active&&phase<.34){glow(c,'#ffac4c',24);ellipse(c,-96,-83,15,8,'#ff9d45');c.shadowBlur=0;}
 c.restore();
}
const SPRITE_GRID=atlas.grid;
const ANIMATION_FRAMES=atlas.sheets as Record<HunterSheet,{file:string;columns?:number;frames:number;frameDuration:number;loop:boolean}>;
export function selectHunterSheet(t:number,s:SceneState):HunterSheet{const elapsed=t-s.actionAt;if(s.playerHp<=0)return'death';if(s.action==='dodge'&&elapsed<.54)return'dodge';if(s.weapon==='Espada'&&s.action==='light'&&elapsed<.51)return'swordLight';return s.moving?s.running?'run':'walk':'idle';}
function drawHunter(c:CanvasRenderingContext2D,x:number,y:number,t:number,s:SceneState,sprites:HunterSprites){
 const sheet=selectHunterSheet(t,s),elapsed=t-s.actionAt;
 const image=sprites[sheet];if(!image){drawHunterFallback(c,x,y,t,s);return;}
 const meta=ANIMATION_FRAMES[sheet];
 // Walk/run use a movement-driven normalized phase so changing direction or
 // speed preserves the current gait instead of restarting on another frame.
 const idleCycleSeconds=.72,idlePhase=((t%idleCycleSeconds)+idleCycleSeconds)%idleCycleSeconds/idleCycleSeconds;
 const phase=sheet==='idle'?idlePhase:s.locomotionPhase;
 const frame=meta.loop?Math.floor(phase*meta.frames):Math.min(meta.frames-1,Math.floor(Math.max(0,elapsed)/meta.frameDuration));
 const columns=meta.columns??SPRITE_GRID.columns,frameWidth=image.naturalWidth/columns,frameHeight=image.naturalHeight/SPRITE_GRID.rows;
 const sx=frame*frameWidth,sy=s.facing*frameHeight,scale=1.42;
 // Keep the complete source cell and a fixed bottom-center pivot. Alpha-trimming
 // made wide weapon/cape silhouettes move the anchor from frame to frame.
 c.save();c.translate(x,y);c.imageSmoothingEnabled=false;c.drawImage(image,sx,sy,frameWidth,frameHeight,-frameWidth*scale/2,-frameHeight*scale,frameWidth*scale,frameHeight*scale);c.restore();
}

export function renderScene(canvas:HTMLCanvasElement,s:SceneState,sprites:HunterSprites={}){const c=canvas.getContext('2d');if(!c)return;const dpr=Math.max(1,Math.min(2,window.devicePixelRatio||1)),rect=canvas.getBoundingClientRect();const pixelW=Math.max(1,Math.round(rect.width*dpr)),pixelH=Math.max(1,Math.round(rect.height*dpr));if(canvas.width!==pixelW||canvas.height!==pixelH){canvas.width=pixelW;canvas.height=pixelH;}c.imageSmoothingEnabled=false;const scale=pixelH/H,w=pixelW/scale,t=s.time;let shakeX=0,shakeY=0;if(t-s.shakeAt<.24&&s.shakeAt>0){const elapsed=t-s.shakeAt,amp=(1-elapsed/.24)*5;shakeX=Math.sin(elapsed*85)*amp;shakeY=Math.cos(elapsed*72)*amp*.45;}c.setTransform(scale,0,0,scale,shakeX*scale,shakeY*scale);
 drawBackground(c,w,t);drawIsland(c,w,t);const bossX=w*.68,bossFloor=s.bossY,playerFloor=s.playerY,ventY=510;
 const vents=[w*.13,w*.5,w*.87];vents.forEach(x=>drawVent(c,x,ventY,t,s.healProgress>0&&Math.hypot(s.playerX-x,s.playerY-ventY)<82,s.ventCharges));
 // Ground contact shadows and entity painter's order follow the isometric foot depth.
 const entities=[{y:bossFloor,draw:()=>{ellipse(c,bossX,bossFloor+3,157,22,'rgba(40,65,53,.25)');drawBoss(c,bossX,bossFloor,t,s)}},{y:playerFloor,draw:()=>{ellipse(c,s.playerX,playerFloor+2,35,10,'rgba(37,66,58,.27)');drawHunter(c,s.playerX,playerFloor,t,s,sprites)}}].sort((a,b)=>a.y-b.y);entities.forEach(e=>e.draw());
 // colored damage numbers: white base, gold part, blue-violet stagger
 for(const p of s.popups){const age=t-p.born;if(age<1.05){c.save();c.globalAlpha=Math.max(0,1-age/1.05);c.textAlign='center';c.font='900 18px Inter, sans-serif';c.lineWidth=4;c.strokeStyle='#17323bbd';c.strokeText(p.text,p.x,p.y-age*47);c.fillStyle=p.color;c.fillText(p.text,p.x,p.y-age*47);c.restore();}}
 // slash arcs and turquoise impact runes
 const actionAge=t-s.actionAt;if(s.action&&actionAge>=0&&actionAge<.34){c.save();c.globalAlpha=1-actionAge/.34;glow(c,'#4dfff4',18);c.strokeStyle=s.weapon==='Martillo'?'#ffe093':'#73fff0';c.lineWidth=s.weapon==='Martillo'?13:8;c.beginPath();c.ellipse(s.playerX+76,playerFloor-82,74,47,-.12,-1.2+actionAge*2,1.1+actionAge*2);c.stroke();for(let i=0;i<8;i++){const a=-1+i*.34+actionAge*3;c.fillStyle=i%2?'#e9ffff':'#64fff1';c.fillRect(s.playerX+76+Math.cos(a)*74,playerFloor-82+Math.sin(a)*47,4,4);}c.shadowBlur=0;c.restore();}
 if(s.perfect){c.save();c.globalAlpha=.24+.17*Math.sin(t*35);c.fillStyle='#a8ffff';c.fillRect(0,0,w,H);c.strokeStyle='#e6ffff';c.lineWidth=6;c.strokeRect(9,9,w-18,H-18);c.restore();}
 // low-occupancy ember sparks spawned around attack impact only
 if(t-s.hitAt<.22&&s.hitAt>0){c.save();c.globalAlpha=1-(t-s.hitAt)/.22;for(let i=0;i<12;i++){const a=i*2.4;c.fillStyle=i%2?'#fff0ae':'#64fff4';c.fillRect(bossX-150+Math.cos(a)*29,bossFloor-132+Math.sin(a)*24,4,4);}c.restore();}
}
