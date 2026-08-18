# Hand-drawn diagram app

This repository renders static, hand-drawn-style diagrams in React and SVG. It is intentionally not an interactive editor.

## When asked to create or change a visual

1. Translate the request into the smallest visual that communicates the idea. Prefer a few meaningful nodes over explanatory copy.
2. Save each diagram as `src/diagrams/<slug>.tsx`. Keep `src/Diagram.tsx` as a small re-export selecting the saved diagram shown by the development server; do not overwrite unrelated saved diagrams.
3. Reuse the Rough.js-backed primitives in `src/components/HandDrawn.tsx`; add a primitive only when the requested structure cannot be expressed clearly without it.
4. Keep the style calm and monochrome: locally hosted Excalifont, one text size, white backgrounds, transparent shapes, and black text and strokes. Do not add fills unless explicitly requested.
5. Give text generous space inside shapes. A node should normally contain only a short text label—no icons, illustrations, decorations, or cramped descriptions.
6. Use borderless canvases, comfortable outer whitespace, and straight orthogonal arrows with rounded elbows. Arrows must never intersect, cross through, or overlap a shape; route each connector through open space and stop its endpoints at shape boundaries. Prevent overlaps between labels, lines, and arrowheads as well.
7. Use weight and placement, rather than size or color, for hierarchy. Remove any text that does not help explain the relationship between elements.
8. Do not add editing controls, state management, diagramming dependencies, or interaction unless explicitly requested.
9. Run `npm run build` after every change and visually inspect the result.

## Primitive examples

```tsx
<Box x={80} y={120} width={260} height={140} />
<Oval cx={600} cy={300} rx={120} ry={80} />
<Arrow from={[340, 190]} to={[470, 260]} bend={20} />
<Text x={210} y={190} weight={700}>A short label</Text>
```

Coordinate pairs use `[x, y]`; the origin is the canvas's top-left corner. Arrows use straight orthogonal segments with rounded elbows. `bend` shifts the middle segment to improve routing and may be positive or negative.

Approved image exports belong in `exports/`. Keep the TSX source as the primary editable artifact.
