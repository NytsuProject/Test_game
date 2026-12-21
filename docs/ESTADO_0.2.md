# Aether Hunters — auditoría, sprites e iteración isométrica

## Auditoría de la base

- Rama de trabajo: `arena/f04e8b12-test-game`, derivada de `2145a883f33bb7e5a5d9146b0829648230f5573c`.
- El checkout inicial solo tenía el shell React/Vite y archivos raíz; no incluía motor alfa, pruebas o recursos del juego, aunque un README antiguo decía que existían. No había sistema previo que se pudiera migrar.

## Integración de assets adjuntos

- Se incorporaron los siete recursos proporcionados: seis spritesheets RGBA del cazador y `hunter_master_reference.jpeg`.
- Las hojas se muestrean como cuadrícula de seis columnas por ocho filas direccionales, sin espejar sprites. Filas: S, SW, W, NW, N, NE, E y SE. Cada ciclo tiene seis frames; cada hoja se carga localmente de forma diferida cuando se usa.
- `src/game/hunterAtlas.json` es la metadata consumida por el renderizador; `public/art/hunter/atlas.json` y `public/art/hunter/README.md` documentan el paquete y la referencia visual.
- Idle, walk, run, dodge, sword light y death ya se seleccionan por estado/dirección en el Canvas. El ataque de espada usa la hoja de espada subida; no se inventan filas ni rotaciones para completar direcciones.

## Iteración de combate

- Eliminé del gameplay las barras de navegación y el pie web; el canvas y HUD ocupan el viewport.
- Se sustituyó la escena lateral por arena isométrica diurna con suelo en rombo 2:1, ruinas, islas flotantes, grietas cian y profundidad por orden de pies.
- Ashclaw conserva gran escala, tres anticipaciones/ataques y zonas espaciales; partes con HP y ubicaciones de cabeza/coraza/cola seleccionables.
- Añadí cifras de daño por tipo, stagger, hitstop, sacudida de cámara, esquiva con invulnerabilidad, esquiva perfecta y tres Aether Vents de curación.

## Validación

| Comprobación | Resultado |
| --- | --- |
| `npm test` | 11 pruebas de combate, HUD y metadata de sprites |
| `npx tsc --noEmit` | Correcto |
| `npm run build` | Correcto; Vite single-file |
| `npm audit --audit-level=critical` | 0 vulnerabilidades críticas |
| Browser playthrough, screenshots, 60 FPS | Pendiente: Chromium no inicia porque faltan `libnspr4.so` y `libnss3.so`; no se han inventado capturas. |

## Límites restantes

Los adjuntos cubren idle, walk, run, dodge, un ataque ligero de espada y muerte; no incluyen las animaciones de las otras seis armas, ataque pesado, especial ni sprites de Ashclaw. Por eso el Behemoth y la isla continúan siendo Canvas procedural y parte del feedback usa geometría. No están disponibles los sistemas alfa (guardado v1, progresión completa, forja/equipo, escalada, servicio offline o audio WAV); no pueden migrarse desde el checkout inicial. Falta validar todos los fotogramas, anclas y colisiones en una cacería real con Chromium y generar las capturas solicitadas cuando haya un navegador ejecutable.
