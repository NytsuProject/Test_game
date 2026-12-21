import type { Weapon } from './renderer';
export type AttackKind='light'|'heavy'|'special';
export type Part='Cuernos'|'Coraza'|'Cola';
export type AttackResult={hit:boolean;damage:number;broken:Part[];reason?:string};
const profiles:Record<Weapon,{light:number;heavy:number;special:number;reach:number}>={
 Espada:{light:4.2,heavy:7,special:13,reach:155},Hacha:{light:3.4,heavy:9,special:14,reach:160},Martillo:{light:3.2,heavy:10,special:13,reach:150},Cuchillas:{light:5.1,heavy:6,special:14,reach:145},Pica:{light:4,heavy:7,special:13,reach:195},Repetidoras:{light:3.8,heavy:6,special:12,reach:355},Puños:{light:4.5,heavy:7,special:13,reach:138},
};
export function resolveAttack(weapon:Weapon,kind:AttackKind,distance:number,bossHp:number,brokenParts:Part[]):AttackResult{
 const profile=profiles[weapon];if(distance>profile.reach)return{hit:false,damage:0,broken:[],reason:'FUERA DE ALCANCE'};
 const vulnerability=brokenParts.includes('Coraza')?1.18:1;const damage=Number((profile[kind]*vulnerability).toFixed(1));const remaining=Math.max(0,bossHp-damage);const broken:Part[]=[];
 if(remaining<=68&&!brokenParts.includes('Cuernos'))broken.push('Cuernos');
 if(remaining<=38&&!brokenParts.includes('Coraza'))broken.push('Coraza');
 if(remaining<=18&&!brokenParts.includes('Cola'))broken.push('Cola');
 return{hit:true,damage,broken};
}
export type BossPattern='charge-windup'|'sweep-windup'|'slam-windup';
export function patternForElapsed(seconds:number):BossPattern{const index=Math.floor(Math.max(0,seconds)/6.2)%3;return(['charge-windup','sweep-windup','slam-windup'] as const)[index];}
export function isDodgePerfect(secondsSinceAttack:number){return secondsSinceAttack>=0&&secondsSinceAttack<=0.42;}
export function hitDuringDanger(pattern:BossPattern,playerX:number,bossX=625){const distance=Math.abs(playerX-bossX);return pattern==='charge-windup'?distance>125:pattern==='slam-windup'?distance<103:distance<145;}
