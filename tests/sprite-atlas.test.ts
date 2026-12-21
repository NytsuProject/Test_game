import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import atlas from '../src/game/hunterAtlas.json';
import type { HunterSheet } from '../src/game/renderer';

test('hunter sheets map authored poses across eight direction rows with per-sheet frame grids',()=>{
 assert.equal(atlas.grid.columns,6);assert.equal(atlas.grid.rows,8);assert.equal(atlas.grid.frameWidth,224);assert.equal(atlas.grid.frameHeight,94.5);
 assert.deepEqual(atlas.directions,['S','SW','W','NW','N','NE','E','SE']);
 assert.equal(atlas.sheets.idle.columns,8);assert.equal(atlas.sheets.idle.frames,3,'idle loops over its three unique poses');
 for(const key of ['walk','run','dodge','swordLight','death'] as HunterSheet[]){assert.equal(atlas.sheets[key].frames,6);assert.ok(atlas.sheets[key].frameDuration>0);}
 assert.ok(atlas.sheets.idle.frameDuration>0);
});

test('user-provided PNG sheets are local, valid RGBA assets and load metadata matches files',()=>{
 for(const sheet of Object.values(atlas.sheets)){const path=resolve('public/art/hunter',sheet.file);assert.ok(existsSync(path),`missing ${sheet.file}`);const header=readFileSync(path).subarray(0,26);assert.equal(header.subarray(1,4).toString(),'PNG');assert.equal(header[25],6,'PNG must retain an RGBA alpha channel');}
});
