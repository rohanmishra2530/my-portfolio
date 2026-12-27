# Release Line 3D Section — Diagnosis (`DIAGNOSIS.md`)

1. **Short, flat canvas & un-fitted camera**: `ReleaseLineCanvas.tsx` used `h-[240px] sm:h-[300px]` with a fixed camera `[-4, 2.2, 6.2]` and `CameraRig` scrolling `x` from `-4` to `+5`, which squashed the scene and cropped the right-side skyline.
2. **Detached flat ring gates**: Gates were rendered as upright `TorusGeometry` rings at fixed `z = 0` without following the `CatmullRomCurve3` tangent, so they looked detached from the curve.
3. **Overlapping 3D Text**: Tiny `drei` `<Text>` (`fontSize: 0.1`–`0.22`) overlapped between `Release` and `Career Will 10M+` and was hard to read on mobile.
4. **Unscaled, clipped skyline**: Bar heights were hardcoded (`2.2`, `1.5`, `0.9`) without `sqrt(downloads)` scaling and placed at `x = 5.2..8.2` outside the camera frustum.
5. **Clumped particles**: `InstancedRequests` used `offsets[i]` with `((t * 0.25 + offsets[i]) % 1)` where `offsets[i]` ranged `0..2π`, causing particles to clump instead of streaming evenly.
6. **Stray circle / cursor**: `CustomCursor.tsx` renders a fixed `32px` ring on desktop; ensured no stray 3D ring exists near Capture.
7. **See-through navbar**: `Navbar.tsx` used `bg-[var(--surface)]/95` which allowed high-contrast hero text to bleed through slightly; updated to `bg-[#0B0B0C]/90 backdrop-blur-md`.
