# Aether Hunters 0.2 — vertical slice

Aether Hunters es un prototipo web jugable de cacería isométrica, desarrollado con React, TypeScript, Canvas 2D y Vite. Esta revisión añade una dirección visual de fantasía oscura, navegación integrada de juego, siete identidades de arma, contratos de cacería, una arena viva, encuentros con Ashclaw, equipo, forja, maestría, códice y persistencia local básica.

> **Alcance real de esta entrega:** el checkout de partida `2145a88` no contenía `src/`, `public/`, `tests/`, documentación funcional ni recursos del juego. Aunque su README anterior describía una alpha completa, esos módulos no existían en el árbol Git. La implementación actual es, por ello, un vertical slice construido sobre el esqueleto React/Vite presente, no una actualización compatible del motor, datos de guardado o recursos que no estaban disponibles. No se han recreado ni se afirma que se hayan conservado esos sistemas ausentes. El detalle de auditoría y limitaciones está en [`docs/ESTADO_0.2.md`](docs/ESTADO_0.2.md).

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

Vite está configurado para aceptar el host del preview de Arena. Las fuentes de interfaz se empaquetan localmente con Fontsource; no hay dependencia de fuentes remotas durante el juego. El build mantiene la configuración de Vite single-file que ya venía en el proyecto.

## Controles

| Acción | Control |
| --- | --- |
| Moverse en la arena | WASD / flechas |
| Ataque ligero | J |
| Ataque pesado | K |
| Habilidad especial | Q |
| Esquiva | Espacio |
| Ocultar/mostrar HUD | H |
| Regresar a la isla / pausar | Escape |

El daño y alcance se calculan por familia de arma. Repetidoras tiene mayor alcance; las armas cuerpo a cuerpo requieren acercarse a Ashclaw. El botón táctil de la vista permite esquivar y atacar. El navegador debe permitir audio para oír los tonos sintetizados, y se activa desde el control de sonido.

## Sistemas de esta iteración

- Canvas isométrico 2:1 con terreno en capas, vegetación, cristales, antorchas, polvo, brasas y encuadre adaptable sin deformar su relación de aspecto.
- Cazador y Ashclaw compuestos por geometría original dibujada en Canvas, con siete siluetas de arma, estados de carga/ataque, esquiva, fases visuales y cambios persistentes al romper cuernos, coraza y cola.
- Tres patrones de Ashclaw con avisos de zona y comprobación espacial: embestida, barrido y golpe de área.
- Feedback de vida, aguante, partes, objetivo, habilidades, inventario y eventos; sonido procedural Web Audio opcional.
- Pantallas integradas (no diálogos flotantes) de equipo, forja, maestría y códice; guardado local de arma/configuración, bajas y materiales.
- Contratos, materiales y mejoras están representados como prototipo local. No hay backend, servidor de juego ni sincronización entre perfiles.

## Validación

```sh
npm test           # 6 pruebas automatizadas de combate
npx tsc --noEmit   # validación TypeScript estricta
npm run build      # build de producción
```

Resultado de esta revisión: los tres comandos terminan correctamente. El navegador Chromium de Playwright no está instalado en el entorno y su descarga fue bloqueada por la red; no se pudo ejecutar QA visual automatizada ni generar capturas fiables. Véase [`docs/ESTADO_0.2.md`](docs/ESTADO_0.2.md).

## Estructura

- `src/App.tsx` — navegación, estado local, pantallas y HUD.
- `src/game/renderer.ts` — renderizado y animación Canvas 2D.
- `src/game/combat.ts` — perfiles, alcance, daño, roturas, patrones y esquiva.
- `src/game/audio.ts` — señales sintetizadas con Web Audio.
- `src/components/GameViewport.tsx` — viewport y bucle de renderizado.
- `tests/combat.test.ts` — pruebas de alcance, daño, patrones y esquiva.

## Limitaciones conocidas

Esta revisión no incluye los spritesheets dibujados frame-by-frame, atlas con metadatos, modelos animados por 8 direcciones, variantes anatómicas pintadas a mano, animaciones completas de las siete armas, recarga real, lock-on, árbol de guardado/migración, servicio offline, campaña completa, harness de screenshots o auditoría de rendimiento a 60 FPS. La representación del cazador y Ashclaw es geométrica/procedural y es una base de presentación jugable, no arte final pixel-art. Consulta el informe para separar estas limitaciones de las funciones implementadas.
