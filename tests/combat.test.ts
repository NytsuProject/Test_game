import test from 'node:test';
import assert from 'node:assert/strict';
import { bossAttackHits, HEAVY_HITSTOP_SECONDS, isDodgePerfect, MAX_PART_HP, partAnchor, PART_BREAK_HITSTOP_SECONDS, patternForIndex, PLAYER_DODGE_IFRAMES_SECONDS, resolveAttack } from '../src/game/combat';
import type { Weapon } from '../src/game/renderer';

const weapons:Weapon[]=['Espada','Hacha','Martillo','Cuchillas','Pica','Repetidoras','Puños'];
const fullParts=()=>({...MAX_PART_HP});

test('all seven weapon families resolve distinct damage at a valid part hitbox',()=>{
 const results=weapons.map(weapon=>resolveAttack(weapon,'light',70,'Cuernos',fullParts()));
 assert.ok(results.every(result=>result.hit&&result.damage>0&&result.partDamage>0));
 assert.ok(new Set(results.map(result=>result.damage)).size>=4);
});

test('attacks respect reach, and ranged repeaters keep their own range',()=>{
 assert.equal(resolveAttack('Espada','light',260,'Cuernos',fullParts()).hit,false);
 assert.equal(resolveAttack('Repetidoras','light',260,'Cuernos',fullParts()).hit,true);
 assert.equal(resolveAttack('Pica','heavy',210,'Cuernos',fullParts()).hit,false);
});

test('selected body parts have distinct lateral hitbox anchors',()=>{
 const bossX=860;const anchors=[partAnchor('Cuernos',bossX),partAnchor('Coraza',bossX),partAnchor('Cola',bossX)];assert.equal(new Set(anchors).size,3);assert.ok(partAnchor('Cuernos',bossX)>partAnchor('Cola',bossX));
 const horn=resolveAttack('Hacha','heavy',70,'Cuernos',fullParts());const shell=resolveAttack('Hacha','heavy',70,'Coraza',fullParts());assert.equal(horn.part,'Cuernos');assert.equal(shell.part,'Coraza');
});

test('heavy weapon hits deal extra part/stagger damage and break a depleted part',()=>{
 const light=resolveAttack('Hacha','light',70,'Cuernos',fullParts());const heavy=resolveAttack('Hacha','heavy',70,'Cuernos',fullParts());assert.ok(heavy.partDamage>light.partDamage);assert.ok(heavy.staggerDamage>light.staggerDamage);
 const low={...fullParts(),Cuernos:1};assert.equal(resolveAttack('Martillo','heavy',70,'Cuernos',low).broken,true);
});

test('broken parts cannot be damaged again',()=>{
 const depleted={...fullParts(),Cola:0};const result=resolveAttack('Espada','light',40,'Cola',depleted);assert.equal(result.hit,false);assert.equal(result.reason,'PARTE YA ROTA');
});

test('Ashclaw uses three readable patterns in a fixed sequence',()=>{
 assert.deepEqual([patternForIndex(0),patternForIndex(1),patternForIndex(2),patternForIndex(3)],['charge','sweep','claw','charge']);
});

test('boss hit regions and perfect dodge timing are explicit',()=>{
 assert.equal(bossAttackHits('charge',500,860),true);assert.equal(bossAttackHits('charge',780,860),false);assert.equal(bossAttackHits('sweep',700,860),true);assert.equal(bossAttackHits('claw',760,860),true);assert.equal(bossAttackHits('claw',760,860,600,442),false);
 assert.ok(HEAVY_HITSTOP_SECONDS>=.04&&HEAVY_HITSTOP_SECONDS<=.07);assert.ok(PART_BREAK_HITSTOP_SECONDS>=.04&&PART_BREAK_HITSTOP_SECONDS<=.07);assert.equal(PLAYER_DODGE_IFRAMES_SECONDS,.48);assert.equal(isDodgePerfect(.1),true);assert.equal(isDodgePerfect(.3),false);assert.equal(isDodgePerfect(-.1),false);
});
