# Aether Hunters

Una alpha **jugable para navegador** de cacería de monstruos isométrica, en español. Combate en tiempo real contra Ashclaw, siete armas con comportamientos diferentes, equipo, células, fabricación, maestría, puntuación y dificultad creciente.

Esta entrega utiliza **React, TypeScript, Canvas 2D y Vite**. No es un proyecto Godot ni incluye un ejecutable nativo de Windows. Es una adaptación web funcional del alcance solicitado, no una implementación completa de todos los sistemas de Dauntless 1.14.7. Las diferencias y limitaciones están documentadas en `docs/ESTADO_ALPHA.md`.

## Ejecutar

Requiere Node.js 20 o superior.

1. Ejecuta `npm install`.
2. Ejecuta `npm run dev`.
3. Abre la dirección local que muestra Vite, normalmente `http://localhost:5173`.
4. Elige tu arma y pulsa **Iniciar cacería**. También puedes explorar primero o visitar el campamento.

No se necesitan cuentas, claves de API, un servidor de juego ni recursos externos. El sonido empieza desactivado: utiliza el icono de altavoz para activarlo.

## Producción y Offline

- `npm run build` genera la distribución en `dist/`.
- `npm run preview -- --port 4173` permite probar esa distribución.
- Sirve `dist/` desde un servidor estático. No abras `index.html` mediante `file://`.
- Después de una primera carga completa, el service worker conserva el juego y sus recursos para recargar y jugar sin conexión. Requiere HTTPS o localhost. La caché offline no se activa en el servidor de desarrollo.
- La partida se guarda en el navegador mediante `localStorage`, clave `aether-hunters-save-v1`.
- Configuración permite exportar e importar una copia JSON y comenzar una partida nueva con confirmación.
- Se guardan equipo, materiales, mejoras, maestría, récords, niveles desbloqueados y controles. No se guarda un combate a mitad de ejecución.

## Controles Rápidos

| Acción                               | Teclado / ratón                               |
| ------------------------------------ | --------------------------------------------- |
| Movimiento                           | WASD o flechas                                |
| Ataque ligero                        | J o clic izquierdo; mantener encadena ataques |
| Ataque pesado                        | K o clic derecho; mantener carga el hacha     |
| Esquiva                              | Espacio                                       |
| Especial del arma                    | Q                                             |
| Poción                               | 1                                             |
| Linterna                             | F                                             |
| Omnicelda                            | V                                             |
| Recargar / almacenar energía de pica | R                                             |
| Interactuar / recolectar             | E                                             |
| Pausa                                | Esc                                           |

Los controles se pueden reasignar. En pantallas táctiles aparecen un joystick y botones; las habilidades inferiores también son pulsables. Hay soporte de mando estándar mediante Gamepad API. Consulta `docs/CONTROLES.md`.

## Bucle de Juego

1. Selecciona cacería, desafío o escalada y el nivel desbloqueado.
2. Prepara un arma, afinidad, cuatro piezas de armadura, tres células, linterna y omnicelda.
3. Explora el claro, recoge recursos y combate. Selecciona una parte en el panel derecho para priorizarla.
4. Evita las anticipaciones. Interrumpe la embestida con ataques compatibles. Aprovecha derribos y heridas.
5. Entrega automáticamente las recompensas al terminar. Las partes rotas también se conservan al ser derrotado.
6. Regresa al campamento para fabricar y mejorar. O permanece en la isla y comienza otro encuentro.
7. Las victorias desbloquean niveles más exigentes. La maestría desbloquea modificaciones con ventajas y penalizaciones reales.

## Organización

| Ruta                      | Responsabilidad                                                  |
| ------------------------- | ---------------------------------------------------------------- |
| `src/App.tsx`             | Aplicación, navegación, persistencia y conexión del juego        |
| `src/game/types.ts`       | Contratos de estado, equipo y combate                            |
| `src/game/data.ts`        | Armas, elementos, células, armaduras, materiales y configuración |
| `src/game/engine.ts`      | Simulación, acciones, estados, botín y encuentros                |
| `src/game/combat.ts`      | Daño, partes, heridas, esquiva e invulnerabilidad                |
| `src/game/weapons.ts`     | Identidad y ataques de las siete categorías                      |
| `src/game/boss.ts`        | Máquina de estados, fases, patrones y anticipaciones de Ashclaw  |
| `src/game/progression.ts` | Builds, recetas, mejoras, maestría y guardado validado           |
| `src/game/renderer.ts`    | Proyección 2:1, sprites, cámara, profundidad y efectos           |
| `src/game/audio.ts`       | Efectos WAV y música procedural mediante Web Audio               |
| `src/hooks/useGame.ts`    | Bucle de animación y entradas de teclado, ratón, táctil y mando  |
| `src/components/`         | HUD, panel de cacería y menús funcionales                        |
| `public/art/`             | Entornos optimizados, sprites transparentes y atlas de animación |
| `public/audio/`           | Once efectos originales en WAV                                   |
| `assets/source/`          | Fuentes gráficas originales generadas para este proyecto         |
| `scripts/prepare-art.py`  | Preparación reproducible de sprites, atlas y sonidos             |
| `public/sw.js`            | Caché offline de producción                                      |
| `tests/`                  | Pruebas de sistemas y agente de cacería por entradas             |
| `scripts/browser-*.mjs`   | Validación de interfaz, combate, entradas y offline en Chromium  |

El arte es original, generado para este proyecto y procesado en sprites pixel art. No se utilizan recursos gráficos ni sonoros de Dauntless. Los atlas contienen poses derivadas del sprite y dos orientaciones; no son animaciones dibujadas en ocho direcciones. Los iconos de armas y la marca son SVG propios. Inter y Cinzel se distribuyen localmente con Fontsource; los iconos de interfaz utilizan Lucide.

## Validar

- Sistemas: `npx tsx --test tests/systems.test.ts`
- Tipos: `npx tsc --noEmit`
- Compilación: `npm run build`
- Preparar navegador de pruebas: `npx playwright install --with-deps chromium`
- Con el servidor de desarrollo activo: `node scripts/browser-smoke.mjs`
- Cacería completa con eventos reales: `node scripts/browser-playthrough.mjs`
- Teclado reasignado, sonido, mando virtual, táctil y reinicio: `node scripts/browser-inputs.mjs`
- Con producción en el puerto 4173: `node scripts/browser-offline.mjs`

Los scripts generan capturas e informes en `test-results/`. El acceso de lectura al estado para pruebas solo existe en desarrollo con `?test`; no está disponible en producción. El agente de cacería no cambia la vida del jugador o del jefe, ni fuerza una victoria.

Para regenerar el arte procesado y los WAV, instala Pillow en un entorno de Python y ejecuta `python scripts/prepare-art.py`.

Consulta el registro de comprobaciones ejecutadas en `docs/VALIDACION.md`.
