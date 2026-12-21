# Aether Hunters — cacería isométrica fullscreen

Prototipo de acción 2D isométrico con React, TypeScript, Canvas 2D y Vite. Arranca directamente en la arena a pantalla completa, con el HUD integrado en el borde del juego.

> **Contexto del repositorio:** el checkout base `2145a88` no contenía `src/`, pruebas ni recursos aunque un README anterior describía una alpha. Esta entrega parte del shell React/Vite disponible; no puede migrar módulos ni partidas que no estaban en la rama. El informe está en [`docs/ESTADO_0.2.md`](docs/ESTADO_0.2.md).

## Ejecutar

Requiere Node.js 20 o superior.

```sh
npm ci
npm run dev
```

Producción: `npm run build` y después `npm run preview -- --host 0.0.0.0`. Las fuentes y sprites son locales; Vite genera el HTML single-file.

## Controles

| Acción | Control |
| --- | --- |
| Moverse en ocho direcciones / cambiar profundidad | WASD / flechas |
| Correr | Mantener Shift mientras te mueves |
| Corte rápido | J |
| Golpe pesado (consume aguante) | K |
| Habilidad especial / Surge | Q / R |
| Esquiva con i-frames | Espacio |
| Tónico | 1 |
| Mantener para curar en un Aether Vent | E |
| Cambiar familia de arma | Tab |
| Pausa | Escape |

Selecciona Cuernos, Coraza o Cola pulsando su ficha en el HUD. Muévete por la arena para alinear el golpe con el punto de la parte marcada; el juego usa ocho orientaciones y no espeja el sprite para inventar direcciones.

## Arte de cazador incorporado

Los PNG RGBA y la referencia maestra fueron adjuntados por el usuario y ahora se incluyen en `public/art/hunter/`. El motor carga bajo demanda las hojas de idle, walk, run, dodge, sword light y death; cada una tiene seis fotogramas por dirección y ocho filas (S, SW, W, NW, N, NE, E, SE). `src/game/hunterAtlas.json` y `public/art/hunter/atlas.json` describen la cuadrícula fuente 6×8, celdas 224×94.5, pivot inferior-centro y velocidades. La referencia `hunter_master_reference.jpeg` documenta la silueta y el orden de direcciones.

## Combate y mundo

- Escenario isométrico de día sobre isla flotante: plano de suelo en diamante, baldosas 2:1, acantilados, ruinas, cristales y grietas cian de Aéter.
- HUD fullscreen minimalista: vida/aguante del cazador, salud y stagger del Behemoth, estado de las partes y medidor aéter.
- Ashclaw conserva escala dominante, tres anticipaciones/ataques (embestida, barrido y zarpazo) y zonas de peligro.
- Combate con siete perfiles de arma, daño base blanco, daño a parte dorado y stagger azul; roturas persistentes, hitstop de 55–60 ms, vibración de cámara y esquiva perfecta con recompensa de Aéter.
- Tres Aether Vents curativos por encuentro. Efectos sintetizados opcionales con Web Audio.

## Validación

```sh
npm test
npx tsc --noEmit
npm run build
npm audit --audit-level=critical
```

Pruebas, tipos y build pasan; la auditoría crítica no reporta vulnerabilidades. No se afirma una cacería QA ni capturas: Chromium no pudo ejecutarse en este entorno por ausencia de las bibliotecas nativas `libnspr4.so` y `libnss3.so`. El informe completo y pendientes está en [`docs/ESTADO_0.2.md`](docs/ESTADO_0.2.md).

## Limitaciones

El cazador ahora usa los spritesheets entregados para las seis animaciones listadas; no se recibieron hojas de animación de las otras seis familias de arma ni de Ashclaw. El Behemoth, escenario y algunos efectos siguen dibujados proceduralmente en Canvas. Animaciones de combate por arma, validación visual en navegador, capturas de pantalla y QA a 60 FPS siguen pendientes. Tampoco existía motor alfa o guardado anterior que se pudiera mantener o migrar.
