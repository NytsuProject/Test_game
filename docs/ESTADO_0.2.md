# Aether Hunters 0.2 — auditoría, validación y límites

## Auditoría del checkout y línea base

- Rama trabajada: `arena/f04e8b12-test-game`, base `2145a883f33bb7e5a5d9146b0829648230f5573c`.
- El árbol de archivos en la base contenía únicamente `README.md`, `index.html`, `package.json`, `package-lock.json`, `tsconfig.json` y `vite.config.ts` (además de `.git`). No había código de juego, pruebas, sprites, atlas, audio, persistencia o pantallas pese a que el README afirmaba que estaban.
- Línea base: `npm run build` fallaba con `vite: not found`, porque las dependencias no estaban instaladas. No existía script de pruebas. Tras `npm ci`, el build se pudo ejecutar sobre la nueva implementación.
- No se encontró la supuesta alpha en el repositorio; no había un motor previo que pudiera conservarse, ni formato de guardado antiguo que migrar. El guardado implementado usa una nueva clave local (`aether-hunters-v02`), sin promesa de compatibilidad con la clave v1 mencionada en el README anterior.

## Trabajo realizado

- Se creó un vertical slice React/TypeScript con Canvas 2D, siete familias de armas, navegación de pantalla integrada, cacería de Ashclaw, HUD y pantallas para equipo, forja, maestría y códice.
- Se implementaron controles de movimiento, ataques ligeros/pesados/especiales, esquiva con ventana perfecta, consumo de aguante, alcances por arma, patrones telegráficos, zonas de peligro, daño al cazador, ruptura persistente de partes y una secuencia de final de cacería.
- Se añadieron pantallas de forja/maestría/códice y guardado local limitado a algunos datos de configuración y progreso.
- El renderizador dibuja escenario y personajes por geometría Canvas original, con capas y movimiento determinista según tiempo. El audio usa tonos sintetizados opcionales de Web Audio; no se incorporaron muestras grabadas.
- Se añadieron pruebas de dominio y reglas de servidor de desarrollo compatibles con el host de preview.

## Comprobaciones

| Comprobación | Resultado |
| --- | --- |
| `npm test` | 6/6 pruebas superadas |
| `npx tsc --noEmit` | Correcto |
| `npm run build` | Correcto; Vite single-file genera `dist/index.html` |
| `npm audit --audit-level=critical` | 0 vulnerabilidades; se actualizó Vite a 7.3.8 para corregir una alerta crítica del baseline. |
| Smoke visual / recorrido en navegador | No ejecutado: Playwright no pudo descargar Chromium desde `cdn.playwright.dev`; el paquete alternativo inicia pero faltan bibliotecas nativas `libnspr4.so` y `libnss3.so`. |
| Capturas de pantalla | Pendientes; no se generaron capturas falsas ni mockups presentados como ejecución real. |
| Rendimiento medido a 60 FPS / cacería completa | No verificado en navegador. |

## Pendiente para cumplir la especificación de producción

La petición original supera ampliamente el contenido que estaba realmente en la rama. La implementación aquí no debe confundirse con haber completado esos requisitos. Faltan, entre otros:

1. Spritesheets originales con secuencias de poses dibujadas, atlas y metadatos; animación de ocho direcciones; fotogramas de locomoción y transiciones con pies anclados.
2. Animación frame-by-frame por arma con sus movimientos particulares (carga y retorno del hacha, cadenas, disparos/recargas, mantra, etc.). Las armas actuales se dibujan como siluetas geométricas Canvas.
3. Animaciones completas de los cinco patrones y todas las reacciones/fases de Ashclaw. Los avisos y ataques del slice son básicos, no equivalen a una IA de boss de producción.
4. Modelos anatómicos ilustrados con heridas y fragmentos individuales. El renderizado adapta la silueta y el estado de partes; no son sprites anatómicos alternativos dibujados.
5. Lock-on y combate de precisión completo, buffer de combo, hitstop, colisión/armas sincronizadas fotograma a fotograma y balance integral.
6. Sistemas de progresión, equipamiento, crafteo, desafío/escalada, maestría, materiales y guardado v1 de la alpha mencionada en el README anterior. Ninguno existía en la base disponible.
7. WAV/muestras originales, ambiente, mezcla y sincronía de audio. Los efectos incluidos son síntesis sencilla opcional.
8. Recursos separados `public/art/`, herramienta `prepare-art.py`, PWA/service worker, migración de guardados, QA Playwright, capturas de pantallas y build probado en navegador offline.
9. Evidencia visual capturada de locomoción, ataque, esquiva, especiales y fases del jefe. Requiere navegador de pruebas disponible.

## Nota de entrega

No se borró ni se reemplazó código de juego anterior: ese código no estaba en el árbol. El resultado es útil como primera base visual/jugable, pero requiere recuperar el repositorio de la alpha (si existe fuera de esta rama) para efectuar una actualización real y mantener compatibilidad con sus sistemas guardados y su motor.
