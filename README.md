# Aether Hunters — combate 2.5D a pantalla completa

Prototipo de acción 2D/2.5D con React, TypeScript, Canvas 2D y Vite. Al iniciar, el juego abre directamente la arena: sin cabecera web, navegación, pie de página ni tarjeta de inicio. El HUD queda superpuesto en los bordes del lienzo.

> **Contexto del repositorio:** el checkout base `2145a88` no contenía `src/`, pruebas ni recursos aunque el README anterior describía una alpha. Esta versión es una base jugable nueva en esa estructura disponible; no puede migrar o conservar módulos que no estaban en la rama. Consulta [`docs/ESTADO_0.2.md`](docs/ESTADO_0.2.md) para el alcance y pendientes.

## Ejecutar

Requiere Node.js 20 o superior.

```sh
npm ci
npm run dev
```

Producción:

```sh
npm run build
npm run preview -- --host 0.0.0.0
```

Vite acepta el host del preview de Arena. Las fuentes se empaquetan localmente con Fontsource. El build de producción es un HTML single-file mediante la configuración Vite existente.

## Controles

| Acción | Control |
| --- | --- |
| Moverse y cambiar profundidad | WASD / flechas |
| Corte rápido | J |
| Golpe pesado (consume aguante) | K |
| Habilidad especial | Q |
| Surge | R |
| Esquivar / i-frames | Espacio |
| Tónico | 1 |
| Mantener para curar en un Aether Vent | E |
| Cambiar arma | Tab |
| Pausa | Escape |

También puedes tocar las habilidades del HUD. Selecciona el objetivo rompible pulsando el icono de Cuernos, Coraza o Cola en la barra de Ashclaw. Cada parte tiene salud y un punto de impacto lateral independiente; acércate al ancla indicada. Las armas tienen alcance y daño de parte distintos. Esquivar durante el momento final del telegrafiado evita el golpe y carga aéter.

## Qué incluye

- Canvas 2.5D lateral a pantalla completa: cielo de día, islas flotantes, ruinas, suelo en el tercio inferior, grietas de aéter, vegetación, motas y profundidad por paralaje.
- Ashclaw de gran escala con tres secuencias de aviso, ataque y recuperación: embestida, barrido de cola y zarpazo.
- HUD minimalista de vida/aguante, salud del Behemoth, partes rompibles, carga de arma y habilidades.
- Combate con las siete familias de armas, alcance individual, daño base, daño a partes, stagger, esquiva con invencibilidad, esquiva perfecta, destello cian, impacto con hitstop de 55–60 ms, sacudida de cámara y notificaciones breves de rotura.
- Aether Vents: mantén `E` cerca para recuperar vida; hay tres cargas por cacería.
- Efectos y tonos de arma/impacto originales sintetizados con Web Audio, opcionales desde el botón Sonido.

## Validación

```sh
npm test           # 9 pruebas de combate y contrato HUD fullscreen
npx tsc --noEmit   # TypeScript estricto
npm run build      # producción
npm audit --audit-level=critical
```

Las verificaciones de pruebas, tipos y build pasan; se añadió una comprobación SSR de que la pantalla arranca sin navegación web. Auditoría npm: 0 vulnerabilidades críticas. No se afirma QA visual de navegador ni se incluyen capturas; Chromium no pudo ejecutarse por falta de bibliotecas nativas del entorno. Más detalle en [`docs/ESTADO_0.2.md`](docs/ESTADO_0.2.md).

## Código

- `src/App.tsx` — bucle de combate, inputs, HUD y progresión breve de la cacería.
- `src/game/renderer.ts` — escenario lateral, cazador, Ashclaw, partículas y cifras de daño en Canvas.
- `src/game/combat.ts` — perfiles de armas, daño base/partes/stagger, anclas, patrones e invulnerabilidad.
- `src/game/audio.ts` — efectos sintetizados con Web Audio.
- `src/components/GameViewport.tsx` — Canvas fullscreen y render loop.
- `tests/combat.test.ts` — pruebas automatizadas de combate.

## Pendiente

La presentación de personajes es geometría Canvas procedural, no spritesheets frame-by-frame ni arte final cel-shaded. Quedan por desarrollar las secuencias dibujadas de cada arma y boss, animaciones completas y persistentes de partes, balance/playthrough en navegador, capturas de combate y QA visual/performance a 60 FPS. Tampoco había en el checkout fuente del motor alfa, guardados antiguos, datos de forja/equipo, PWA o recursos que se pudieran recuperar o migrar.
