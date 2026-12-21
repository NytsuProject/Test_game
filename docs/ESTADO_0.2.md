# Aether Hunters — auditoría, cambios de combate y validación

## Auditoría de la base

- Rama: `arena/f04e8b12-test-game`, derivada de `2145a883f33bb7e5a5d9146b0829648230f5573c`.
- La base solo contenía el shell de Vite/React y archivos raíz; no había motor alfa, pruebas ni recursos presentes, aunque un README antiguo afirmaba que existían. Por esa razón no hay una alpha previa que migrar.

## Iteración visual/game feel

- Reemplacé el marco con navegación y pie de página por una arena fullscreen (`100vw × 100vh`) con HUD superpuesto.
- Cambié la composición de arena oval cenital a escena lateral 2.5D diurna: isla flotante, ruinas, plano de suelo inferior, grietas de aéter y una figura del jefe de escala mucho mayor que el cazador.
- Ashclaw tiene tres telegrafiados visuales distintos y zonas de impacto espaciales para embestida, barrido y zarpazo.
- Cuernos, coraza y cola tienen salud y puntos de impacto seleccionables; el HUD cambia al romperse una parte.
- Añadí daño blanco, daño de parte dorado, daño de stagger azul, hitstop de 55–60 ms en golpes fuertes/rotura, vibración breve de cámara, destello y estela cian en esquiva, invulnerabilidad por rodar y recompensa de aéter al esquivar perfectamente.
- J/K/Q/R/E/Espacio/1 controlan corte, golpe pesado, especial, Surge, curación canalizada, esquiva y tónico. Tres Aether Vents restauran vida cada uno una vez.
- El render loop del Canvas es independiente del layout React y congela su reloj durante hitstop.

## Verificación actual

| Comprobación | Resultado |
| --- | --- |
| `npm test` | 9/9 pruebas pasan (7 de combate + 2 de contrato de HUD por SSR) |
| `npx tsc --noEmit` | Correcto |
| `npm run build` | Correcto, Vite single-file |
| `npm audit --audit-level=critical` | 0 vulnerabilidades críticas |
| Revisión en navegador, capturas y cacería completa | Pendiente: Chromium no se ejecuta en el entorno por falta de `libnspr4.so` / `libnss3.so`; no se presentan capturas inventadas. |

## Límites restantes

Esta iteración mejora de forma directa la lectura y el feedback del combate, pero no constituye el arte final solicitado: el cazador, Ashclaw y la isla siguen construidos con geometría Canvas procedural y no con secuencias frame-by-frame, atlas, metadatos ni sprites originales. Las siete armas se distinguen por silueta y mecánica de daño, no tienen animaciones completas únicas. Los cinco patrones de la alpha original no estaban en el checkout, por lo que los tres patrones nuevos no garantizan compatibilidad con ellos. La redacción y el balance de hitboxes deben pasar por una cacería completa y QA real de navegador.

Tampoco están presentes ni se han reconstruido desde la base anterior el sistema de guardado v1, progresión completa, escalada/desafío, servicio offline, audio WAV, recursos de forja/equipo ni backend. Las capturas de pantalla quedan pendientes hasta poder ejecutar Chromium con sus bibliotecas nativas.
