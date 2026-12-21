export type Weapon = 'Espada' | 'Hacha' | 'Martillo' | 'Cuchillas' | 'Pica' | 'Repetidoras' | 'Puños';
export type SceneState = { time:number; playerX:number; playerY:number; moving:boolean; action:string; actionAt:number; dodgeAt:number; bossHp:number; playerHp:number; phase:number; attack:string; attackAt:number; horns:boolean; tail:boolean; shell:number; weapon:Weapon; hitAt:number; perfect:boolean; };
const W=960,H=540;
const weapons:Record<Weapon,string>={Espada:'#bce6cb',Hacha:'#e9c56d',Martillo:'#df9a69',Cuchillas:'#87d4b8',Pica:'#8ac6e5',Repetidoras:'#dd9a78',Puños:'#c6a2e8'};
const poly=(c:CanvasRenderingContext2D,p:number[][],fill:string,stroke='#18231d',lw=3)=>{c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='miter';c.stroke();};
const ellipse=(c:CanvasRenderingContext2D,x:number,y:number,rx:number,ry:number,color:string)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();};
function terrain(c:CanvasRenderingContext2D,t:number){
 const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#203733');sky.addColorStop(.46,'#476455');sky.addColorStop(1,'#162c29');c.fillStyle=sky;c.fillRect(0,0,W,H);
 // distant ridges
 poly(c,[[-30,218],[55,145],[112,178],[212,99],[296,177],[382,130],[477,203],[593,119],[677,182],[798,97],[892,173],[1000,127],[1000,355],[-30,355]],'#344d42','#293e37',2);
 for(let i=0;i<9;i++){let x=i*125-20;poly(c,[[x,206],[x+41,154+Math.sin(i)*15],[x+79,211]],i%2?'#526c54':'#60765a','#2f493e',2);}
 // forest silhouettes
 for(let i=0;i<14;i++){const x=i*78-20;const y=225+(i%3)*21;poly(c,[[x,y+60],[x+4,y+18],[x-10,y+23],[x+5,y-1],[x+2,y-14],[x+24,y+6],[x+45,y-5],[x+35,y+28],[x+48,y+37],[x+25,y+35],[x+30,y+60]],i%2?'#203b34':'#29483a','#223c34',2);}
 // arena ellipse and radial stone path
 ellipse(c,480,348,425,160,'#354c3d');ellipse(c,480,350,374,132,'#586a4b');ellipse(c,480,350,334,105,'#64724d');
 c.save();c.translate(480,350);c.scale(1,.48);c.beginPath();c.arc(0,0,306,0,Math.PI*2);c.strokeStyle='#8e865b';c.lineWidth=4;c.setLineDash([8,15]);c.stroke();c.setLineDash([]);c.restore();
 // broken paving stones
 for(let i=0;i<20;i++){let a=i*2.4, r=90+(i%4)*44,x=480+Math.cos(a)*r,y=350+Math.sin(a)*r*.45;poly(c,[[x-13,y-4],[x+1,y-9],[x+14,y-2],[x+8,y+5],[x-9,y+6]],i%2?'#777857':'#85815a','#605f49',1);}
 // plants, flowers, crystal glints
 for(let i=0;i<12;i++){let x=70+i*73,y=308+(i%4)*39;const sway=Math.sin(t*1.3+i)*4;poly(c,[[x,y+12],[x-4+sway,y-5],[x+1,y+4],[x+8+sway,y-12],[x+5,y+10]],'#779266','#435d47',1);ellipse(c,x+12,y-2,3,3,'#d5b66d');}
 for(let i=0;i<4;i++){let x=140+i*232,y=253+(i%2)*35;let pulse=.7+.3*Math.sin(t*2+i);poly(c,[[x-11,y+17],[x-8,y-12],[x,y-27],[x+10,y-8],[x+9,y+17]],`rgba(102,219,194,${pulse*.58})`,'#9ce4c6',2);}
 // torches at camp edge
 for(let i=0;i<2;i++){let x=93+i*774,y=300;poly(c,[[x-5,y+28],[x+6,y+28],[x+3,y-5],[x-2,y-5]],'#6f5139','#382f27',2);ellipse(c,x,y-9,5,9,'#ffae4d');ellipse(c,x,y-11,2,5,'#fff0a2');}
 // sparse drifting embers
 for(let i=0;i<17;i++){let x=(i*79+Math.sin(t*.24+i)*18)%W,y=((i*47-t*(8+i%3)+H*4)%(H-80))+60; c.fillStyle=i%3?'rgba(247,180,93,.48)':'rgba(151,237,208,.4)';c.fillRect(x,y,2,2);}
}
function drawHunter(c:CanvasRenderingContext2D,x:number,y:number,t:number,s:SceneState){
 const elapsed=t-s.actionAt, dodge=t-s.dodgeAt<.34, swing=s.action&&elapsed<.52;const phase=dodge?2: swing?Math.sin(Math.min(1,elapsed/.48)*Math.PI):0;const bob=s.moving?Math.sin(t*12)*3:Math.sin(t*2.5)*1.4;const lean=dodge?-12:swing?phase*8:0;
 c.save();c.translate(x,y+bob);c.rotate(dodge?-.27:0);
 // shadow
 c.save();c.scale(1,.45);ellipse(c,0,7,27,11,'rgba(8,17,15,.43)');c.restore();
 // cape with motion
 poly(c,[[-8,-53],[-22,-48],[-27,-21],[-17,-10],[-2,-20],[3,-43]],'#764738','#352a27',3);
 // legs with individual stride
 let stride=s.moving?Math.sin(t*12)*6:0;
 poly(c,[[-8,-25],[-1,-25],[-1,-7],[-7+stride,-1],[-14+stride,-4]],'#313c39','#1d2825',3);
 poly(c,[[4,-25],[12,-24],[14,-6],[19-stride,-1],[11-stride,0]],'#35413b','#1d2825',3);
 poly(c,[[-15,-3],[-1,-4],[0,1],[-18,2]],'#b38a52','#44392b',2);poly(c,[[8,-3],[21,-3],[24,2],[8,2]],'#bd9250','#44392b',2);
 // torso, shoulder plates, belt
 poly(c,[[-12,-51],[-5,-59],[9,-57],[17,-46],[11,-25],[-10,-25],[-17,-38]],'#496456','#202e29',3);
 poly(c,[[-15,-49],[-22,-47],[-24,-39],[-13,-36],[-7,-44]],'#b79056','#433627',2);
 poly(c,[[9,-53],[18,-51],[21,-43],[12,-39],[6,-45]],'#c3a369','#4d402e',2);
 poly(c,[[-8,-30],[12,-30],[12,-25],[-9,-24]],'#927047','#382f27',2);
 // head, hood, face, hair tuft
 ellipse(c,0,-66,10,11,'#d4b18a');poly(c,[[-11,-68],[-8,-78],[1,-82],[10,-76],[13,-68],[6,-71],[-2,-72]],'#283a34','#1d2825',2);poly(c,[[-8,-78],[-2,-86],[2,-78]],'#b18b55','#483b2b',2);c.fillStyle='#e8d4a8';c.fillRect(2,-68,4,2);
 // weapon hand and distinct silhouettes (animating through shoulder and tip)
 const hx=12+lean,hy=-43-phase*5;ellipse(c,hx,hy,4,4,'#d4b18a');c.strokeStyle='#a98150';c.lineWidth=4;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+lean*.5+6,hy+8);c.stroke();
 c.save();c.translate(hx+lean*.5+6,hy+8);c.rotate(swing?(-.9+phase*2):Math.sin(t*1.8)*.04);c.strokeStyle='#48362a';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(0,-35);c.stroke();
 switch(s.weapon){case 'Espada':poly(c,[[-4,-32],[4,-32],[5,-70],[0,-81],[-5,-70]],'#cbd9cf','#34413a',2);c.strokeStyle='#c6a764';c.lineWidth=3;c.beginPath();c.moveTo(-8,-34);c.lineTo(8,-34);c.stroke();break;
 case 'Hacha':poly(c,[[1,-54],[15,-62],[20,-55],[19,-40],[11,-34],[4,-40]],'#cbb77d','#554b38',2);break;
 case 'Martillo':poly(c,[[-9,-59],[11,-59],[14,-47],[10,-39],[-10,-39],[-13,-47]],'#82928b','#34413a',3);break;
 case 'Cuchillas':poly(c,[[-4,-42],[0,-65],[7,-73],[6,-53],[3,-40]],'#a9e5ce','#345348',2);poly(c,[[2,-38],[12,-48],[18,-49],[11,-39]],'#7bc6a7','#345348',2);c.strokeStyle='#c1a465';c.setLineDash([3,3]);c.beginPath();c.moveTo(0,-38);c.lineTo(13,-58);c.stroke();c.setLineDash([]);break;
 case 'Pica':c.strokeStyle='#b8d8c9';c.lineWidth=3;c.beginPath();c.moveTo(0,-35);c.lineTo(0,-81);c.stroke();poly(c,[[-4,-76],[0,-88],[4,-76]],'#a7e4d1','#31574b',2);break;
 case 'Repetidoras':poly(c,[[-8,-48],[8,-48],[11,-38],[-8,-37]],'#796e59','#363c34',2);c.fillStyle='#ffbd62';c.fillRect(1,-46,3,4);break;
 case 'Puños':poly(c,[[-5,-44],[8,-45],[11,-38],[7,-34],[-7,-36]],'#a787ca','#433b4c',2);ellipse(c,0,-42,3,3,'#d5c3ed');break;}
 c.restore();c.restore();
}
function drawBoss(c:CanvasRenderingContext2D,t:number,s:SceneState){
 let crouch=0,stretch=0,tailRaise=0;
 if(s.attack==='charge-windup'){crouch=10;}if(s.attack==='charge'){stretch=14;}if(s.attack==='sweep-windup'){tailRaise=15;}if(s.attack==='slam-windup'){crouch=-12;}if(s.attack==='slam'){stretch=8;}
 const x=625+stretch,y=316;const bob=Math.sin(t*2.1)*2;const hurt=t-s.hitAt<.16?2:0;
 // warning ring anchored to active move's actual position / timing
 if(s.attack.includes('windup')){let danger=s.attack==='charge-windup'?'CHARGE LINE':s.attack==='sweep-windup'?'TAIL ARC':'SLAM ZONE';c.save();c.globalAlpha=.7+.2*Math.sin(t*10);c.strokeStyle='#ffb45c';c.lineWidth=3;c.setLineDash([9,6]);c.beginPath();if(danger==='CHARGE LINE'){c.moveTo(x-270,y-24);c.lineTo(x-58,y-24);c.stroke();}else{c.ellipse(x-6,y+28,danger==='TAIL ARC'?142:92,52,0,danger==='TAIL ARC'?Math.PI:0,danger==='TAIL ARC'?Math.PI*2:Math.PI*2);c.stroke();}c.setLineDash([]);c.fillStyle='#f1bc76';c.font='bold 11px sans-serif';c.fillText(danger,x-44,y+83);c.restore();}
 c.save();c.translate(x,y+bob);c.scale(s.phase>=2?1.04:1,1);c.translate(0,crouch+hurt);
 // shadow and tail separate anatomy
 c.save();c.scale(1,.42);ellipse(c,-5,42,100,38,'rgba(5,13,12,.55)');c.restore();
 if(s.tail){poly(c,[[-65,-25],[-100,-42],[-126,-66-tailRaise],[-146,-76-tailRaise],[-137,-54-tailRaise],[-117,-31],[-94,-12],[-62,0]],'#674a37','#291f1b',5);poly(c,[[-143,-76-tailRaise],[-155,-89-tailRaise],[-143,-80-tailRaise],[-131,-87-tailRaise],[-137,-72-tailRaise]],'#c78645','#3a2b20',2);}
 // hind limbs, muscular segments, plates
 poly(c,[[-54,4],[-77,15],[-80,42],[-63,50],[-44,24],[-33,11]],'#513b31','#281f1c',4);poly(c,[[40,7],[63,19],[73,43],[56,50],[34,29],[25,13]],'#513b31','#281f1c',4);
 poly(c,[[-81,40],[-58,42],[-51,52],[-83,56],[-91,50]],'#342a25','#211d1a',3);poly(c,[[54,41],[75,42],[89,51],[57,56],[50,51]],'#342a25','#211d1a',3);
 // torso silhouette
 poly(c,[[-74,-24],[-61,-50],[-37,-67],[3,-73],[39,-61],[66,-35],[60,4],[40,24],[-35,22],[-66,7]],s.shell===2?'#745947':'#614738','#2a211e',5);
 // chest plates segmented
 poly(c,[[-49,-39],[-30,-57],[-7,-55],[4,-36],[-14,-21],[-43,-24]],s.shell===2?'#aa8460':'#8c6042','#362820',3);poly(c,[[3,-53],[30,-51],[48,-34],[36,-18],[9,-23]],'#8b6245','#35271f',3);
 // aether cracks glow
 c.strokeStyle=s.phase>=2?'#ff9d46':'#f2a34f';c.lineWidth=3;c.shadowColor='#ff7c38';c.shadowBlur=12;c.beginPath();c.moveTo(-26,-50);c.lineTo(-16,-36);c.lineTo(-26,-24);c.moveTo(17,-48);c.lineTo(7,-36);c.lineTo(18,-26);c.stroke();c.shadowBlur=0;
 // shoulders and forelimbs
 poly(c,[[-59,-38],[-81,-43],[-93,-29],[-78,-12],[-55,-17]],'#79553d','#31231e',4);poly(c,[[48,-41],[69,-43],[81,-26],[68,-9],[45,-17]],'#79553d','#31231e',4);
 poly(c,[[-82,-20],[-98,-4],[-92,17],[-71,18],[-63,-3]],'#4d392f','#251e1b',4);poly(c,[[67,-17],[83,0],[78,19],[58,15],[52,-5]],'#4d392f','#251e1b',4);
 for(let i=0;i<3;i++){poly(c,[[-91+i*7,12],[-87+i*7,12],[-88+i*7,24],[-92+i*7,19]],'#d8b977','#45372a',1);poly(c,[[60+i*7,12],[64+i*7,12],[65+i*7,23],[61+i*7,19]],'#d8b977','#45372a',1);}
 // head and horns (broken anatomical state, no masking)
 poly(c,[[-30,-57],[-22,-78],[-2,-91],[23,-83],[40,-62],[25,-47],[-6,-43]],'#714d38','#2b211d',4);
 if(s.horns){poly(c,[[-18,-78],[-32,-97],[-30,-67],[-18,-62]],'#c5a66e','#453627',3);poly(c,[[22,-80],[37,-98],[31,-67],[19,-63]],'#c5a66e','#453627',3);}else {poly(c,[[-19,-74],[-25,-83],[-22,-68]],'#604437','#392820',2);poly(c,[[20,-75],[26,-82],[23,-67]],'#604437','#392820',2);}
 // eyes and muzzle
 ellipse(c,-7,-66,4,3,'#ffb74c');ellipse(c,20,-65,4,3,'#ffb74c');c.shadowColor='#ff662d';c.shadowBlur=9;ellipse(c,-7,-66,2,2,'#fff3b2');ellipse(c,20,-65,2,2,'#fff3b2');c.shadowBlur=0;
 poly(c,[[-18,-54],[5,-58],[25,-51],[17,-39],[-5,-37]],'#44332b','#2b211d',3);c.strokeStyle='#e7bd77';c.lineWidth=2;c.beginPath();c.moveTo(-8,-43);c.lineTo(4,-46);c.moveTo(8,-43);c.lineTo(17,-46);c.stroke();
 // scars/broken shell crack
 if(s.shell>0){c.strokeStyle='#291e1c';c.lineWidth=3;c.beginPath();c.moveTo(-42,-51);c.lineTo(-35,-40);c.lineTo(-42,-31);c.lineTo(-29,-20);c.stroke();if(s.shell===2){c.fillStyle='#26221d';c.fillRect(-39,-49,12,12);poly(c,[[-49,-59],[-40,-67],[-34,-57],[-40,-48]],'#c89c6a','#4a382a',2);}}
 // breath motes
 for(let i=0;i<5;i++){let q=(t*25+i*29)%70;c.fillStyle=`rgba(255,${130+i*10},63,${1-q/80})`;c.fillRect(-20-q*.55,-54-(i%3)*8-q*.2,3,3);}
 c.restore();
}
export function renderScene(canvas:HTMLCanvasElement,s:SceneState){const ctx=canvas.getContext('2d');if(!ctx)return;canvas.width=W;canvas.height=H;ctx.imageSmoothingEnabled=false;const t=s.time;terrain(ctx,t);
 // atmospheric foreground boughs
 poly(ctx,[[-25,398],[20,361],[74,387],[100,448],[-20,457]],'rgba(20,43,34,.75)','rgba(18,37,31,.8)',2);poly(ctx,[[906,390],[940,355],[985,390],[1004,452],[930,460]],'rgba(23,43,35,.78)','rgba(17,35,30,.8)',2);
 // deterministically animated boss fire, weapon trails and impact sparks
 drawBoss(ctx,t,s);
 if(s.attack==='sweep'&&t-s.attackAt<.42){ctx.save();ctx.globalAlpha=.55*(1-(t-s.attackAt)/.42);ctx.strokeStyle='#ff9d4a';ctx.lineWidth=14;ctx.beginPath();ctx.arc(625,317,151,Math.PI*1.05,Math.PI*1.88);ctx.stroke();ctx.restore();}
 if(s.attack==='slam'&&t-s.attackAt<.45){ctx.save();ctx.globalAlpha=.6*(1-(t-s.attackAt)/.45);ctx.strokeStyle='#ffd17b';ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(625,350,85+(t-s.attackAt)*95,34+(t-s.attackAt)*30,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
 if(s.action&&t-s.actionAt<.32){ctx.save();ctx.globalAlpha=.68*(1-(t-s.actionAt)/.32);ctx.strokeStyle=weapons[s.weapon];ctx.lineWidth=s.weapon==='Martillo'?12:7;ctx.beginPath();let start=s.weapon==='Cuchillas'?-.8:-1.7;ctx.arc(s.playerX+29,s.playerY-42,48,start,start+2.3);ctx.stroke();for(let i=0;i<9;i++){let a=start+i*.29;ctx.fillStyle=i%2?'#ffe0a0':weapons[s.weapon];ctx.fillRect(s.playerX+29+Math.cos(a)*48,s.playerY-42+Math.sin(a)*48,3,3);}ctx.restore();}
 if(t-s.hitAt<.22&&s.hitAt>0){ctx.save();ctx.globalAlpha=.7*(1-(t-s.hitAt)/.22);for(let i=0;i<9;i++){let a=i*2.4;ctx.fillStyle=i%2?'#ffe1a1':'#f58d57';ctx.fillRect(625+Math.cos(a)*35,300+Math.sin(a)*30,4,4);}ctx.restore();}
 drawHunter(ctx,s.playerX,s.playerY,t,s);
 // foreground fireflies
 for(let i=0;i<6;i++){let x=(i*151+t*(6+i%2))%W,y=287+(i%3)*42+Math.sin(t*1.5+i)*8;ctx.fillStyle='rgba(208,239,172,.55)';ctx.fillRect(x,y,2,2);}
 // subtle screen vignette
 const g=ctx.createRadialGradient(480,270,165,480,270,560);g.addColorStop(0,'rgba(5,12,10,0)');g.addColorStop(1,'rgba(5,12,10,.38)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
}
