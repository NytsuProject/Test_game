import test from 'node:test';
import assert from 'node:assert/strict';
import { hitDuringDanger, isDodgePerfect, patternForElapsed, resolveAttack } from '../src/game/combat';
import type { Weapon } from '../src/game/renderer';

const weapons:Weapon[]=['Espada','Hacha','Martillo','Cuchillas','Pica','Repetidoras','Puños'];

test('all seven weapon families have a working close-range hit and distinct role data',()=>{
 const results=weapons.map(weapon=>resolveAttack(weapon,'light',80,100,[]));
 assert.ok(results.every(result=>result.hit&&result.damage>0));
 assert.ok(new Set(results.map(result=>result.damage)).size>=5);
});

test('melee attacks respect reach; repeaters keep their ranged identity',()=>{
 assert.equal(resolveAttack('Espada','light',260,100,[]).hit,false);
 assert.equal(resolveAttack('Repetidoras','light',260,100,[]).hit,true);
 assert.equal(resolveAttack('Pica','heavy',210,100,[]).hit,false);
});

test('part breaks happen at deterministic remaining-health thresholds and persist',()=>{
 const horns=resolveAttack('Hacha','heavy',70,74,[]);
 assert.ok(horns.broken.includes('Cuernos'));
 const shell=resolveAttack('Martillo','heavy',70,40,['Cuernos']);
 assert.ok(shell.broken.includes('Coraza'));
 const tail=resolveAttack('Espada','special',70,20,['Cuernos','Coraza']);
 assert.ok(tail.broken.includes('Cola'));
 assert.deepEqual(resolveAttack('Espada','light',70,20,['Cuernos','Coraza','Cola']).broken,[]);
});

test('cracked carapace gives a modest, testable damage vulnerability',()=>{
 const clean=resolveAttack('Espada','light',70,100,[]);
 const exposed=resolveAttack('Espada','light',70,100,['Coraza']);
 assert.ok(exposed.damage>clean.damage);
});

test('Ashclaw telegraphs rotate across three authored patterns',()=>{
 assert.equal(patternForElapsed(0),'charge-windup');
 assert.equal(patternForElapsed(6.2),'sweep-windup');
 assert.equal(patternForElapsed(12.4),'slam-windup');
 assert.equal(patternForElapsed(18.6),'charge-windup');
});

test('dodge timing and danger zones are evaluated independently',()=>{
 assert.equal(isDodgePerfect(.2),true);
 assert.equal(isDodgePerfect(.5),false);
 assert.equal(hitDuringDanger('charge-windup',400),true);
 assert.equal(hitDuringDanger('charge-windup',560),false);
 assert.equal(hitDuringDanger('slam-windup',600),true);
 assert.equal(hitDuringDanger('slam-windup',760),false);
});
