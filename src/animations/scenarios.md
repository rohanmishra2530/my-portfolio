# Animation Scenarios & Storyboard

## 1. `<HeroProgrammaticVideo />` (10-second looping GSAP master timeline)

- **Scene 1 (0.0s – 2.0s)**: `#speech-bubble` ("Can we just add this?") pops in with a spring scale. `#backlog-card-1` flies into the backlog column.
- **Scene 2 (2.0s – 4.5s)**: Six `#backlog-card-*` elements slide into `#kanban-columns` (`Now`, `Next`, `Later`) and re-sort with a spring ease.
- **Scene 3 (4.5s – 7.0s)**: The `Now` cards travel along `#roadmap-ribbon` through **Build**, **Test** (`#checklist` ticks appear = UAT), and **Release**.
- **Scene 4 (7.0s – 9.0s)**: `#rocket` launches off the end of the ribbon; `#phone-mockup` lights up with app UI; `#bar-chart` and `#line-chart` rise.
- **Scene 5 (9.0s – 10.0s)**: Everything settles into a clean frame with the caption `"From request to release."`, then loops back.

### Accessibility & Performance
- Respects `prefers-reduced-motion`: renders a clean static poster frame with all elements visible.
- Pauses automatically when scrolled off-screen (`IntersectionObserver`) or when the user clicks Pause.
- `aria-hidden="true"` on the SVG canvas, with a real text summary right beside/below it.
