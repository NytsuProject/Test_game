import type { Weapon } from './renderer';
export type AttackKind='light'|'heavy'|'special';
export type Part='Cuernos'|'Coraza'|'Cola';
export type BossPattern='charge'|'sweep'|'claw';
export type PartsHp=Record<Part,number>;
export type AttackResult={hit:boolean;damage:number;partDamage:number;staggerDamage:number;part:Part;broken:boolean;reason?:string};
export const MAX_PART_HP:PartsHp={Cuernos:52,Coraza:78,Cola:58};
export const PLAYER_DODGE_IFRAMES_SECONDS=.48;
export const HEAVY_HITSTOP_SECONDS=.055;
export const PART_BREAK_HITSTOP_SECONDS=.06;
const profiles:Record<Weapon,{light:number;heavy:number;special:number;reach:number;part:number;stagger:number}>={
 Espada:{light:7,heavy:12,special:25,reach:170,part:1,stagger:1.1},Hacha:{light:6,heavy:17,special:32,reach:180,part:1.45,stagger:1.2},Martillo:{light:5,heavy:18,special:28,reach:165,part:1.25,stagger:2.6},Cuchillas:{light:8,heavy:10,special:27,reach:155,part:.8,stagger:.8},Pica:{light:7,heavy:12,special:30,reach:200,part:1,stagger:1},Repetidoras:{light:7,heavy:11,special:25,reach:390,part:.9,stagger:.8},Puños:{light:8,heavy:13,special:29,reach:150,part:.95,stagger:1.7},
};
export function partAnchor(part:Part,bossX:number){return bossX+(part==='Cuernos'?20:part==='Coraza'?-25:-175);}
export function resolveAttack(weapon:Weapon,kind:AttackKind,distance:number,part:Part,partHp:PartsHp):AttackResult{
 const profile=profiles[weapon];if(distance>profile.reach)return{hit:false,damage:0,partDamage:0,staggerDamage:0,part,broken:false,reason:'FUERA DE ALCANCE'};
 if(partHp[part]<=0)return{hit:false,damage:0,partDamage:0,staggerDamage:0,part,broken:false,reason:'PARTE YA ROTA'};
 const heavyMultiplier=kind==='heavy'?1.55:kind==='special'?1.8:1;const damage=Number((profile[kind]*heavyMultiplier).toFixed(1));const partDamage=Number((damage*profile.part*(kind==='heavy'?1.35:1)).toFixed(1));const staggerDamage=Number((damage*profile.stagger*(kind==='heavy'?1.45:1)).toFixed(1));
 return{hit:true,damage,partDamage,staggerDamage,part,broken:partHp[part]-partDamage<=0};
}
export function isDodgePerfect(secondsToImpact:number){return secondsToImpact>=0&&secondsToImpact<=0.22;}
export function bossAttackHits(pattern:BossPattern,playerX:number,bossX=860,playerY=500,bossY=442){const x=playerX-bossX;const depth=Math.abs(playerY-bossY);if(pattern==='charge')return x< -90&&x> -510&&depth<112;if(pattern==='sweep')return x> -240&&x<120&&depth<118;return x> -185&&x<60&&depth<128;}
export function patternForIndex(index:number):BossPattern{return(['charge','sweep','claw'] as const)[((index%3)+3)%3];}
