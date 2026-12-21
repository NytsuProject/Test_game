# Hunter sprite package

These RGBA sprite sheets and the master reference were supplied by the user in this iteration. The game loads the animation sheets locally from `public/art/hunter/` and samples a directional frame at runtime.

- `hunter_idle.png`: six-frame idle cycle, eight direction rows.
- `hunter_walk.png`: six-frame walk cycle, eight direction rows.
- `hunter_run.png`: six-frame run cycle, eight direction rows.
- `hunter_dodge.png`: six-frame dodge, eight direction rows.
- `hunter_sword_light_1.png`: six-frame sword light attack, eight direction rows.
- `hunter_death.png`: six-frame death sequence, eight direction rows.
- `hunter_master_reference.jpeg`: design/orientation reference; not drawn into the game.
- `atlas.json`: source size, six-by-eight grid, row order, frame rates and foot anchor information.

Frame layout is 6 columns × 8 directional rows. Each source cell measures 224 × 94.5 pixels in the supplied sheet; the Canvas renderer uses the matching fractional source rectangles without mirroring directions. Files are loaded on demand to avoid downloading every animation before it is needed.
