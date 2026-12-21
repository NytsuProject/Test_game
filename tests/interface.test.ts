import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../src/App';

test('combat starts as a full-screen game HUD without a web shell or title card',()=>{
 const html=renderToStaticMarkup(React.createElement(App));
 assert.match(html,/<main class="combat-root">/);
 assert.match(html,/game-canvas/);
 assert.match(html,/boss-hud/);
 assert.match(html,/hunter-hud/);
 assert.doesNotMatch(html,/main-nav|bottomline|screen-heading|ARSENAL|INICIAR CACERÍA|modal-backdrop/);
});

test('minimal HUD exposes part targeting, Aether skills, dodge, tonic and vent prompts',()=>{
 const html=renderToStaticMarkup(React.createElement(App));
 for(const label of ['CUERNOS','CORAZA','COLA','CARGA AÉTER','ESQUIVA','TÓNICO','VENT'])assert.ok(html.includes(label),`missing HUD affordance: ${label}`);
});
