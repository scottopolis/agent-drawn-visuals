# Hand-drawn diagram app

A minimal Vite, React, and TypeScript app for building calm, static diagrams from reusable SVG components. [Rough.js](https://roughjs.com/) gives shapes and connectors a hand-drawn stroke. The visual system uses Excalidraw's legible [Excalifont](https://plus.excalidraw.com/excalifont), unfilled black and white styling, concise labels, generous whitespace, and orthogonal connectors that never intersect shapes.

## Run it

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check a production build:

```bash
npm run build
npm run preview
```

## Ask an agent to make a visual

Give the agent the idea, relationships, and essential labels. The repository's `AGENTS.md` tells it how to preserve the minimal visual system.

Prompt pattern:

> Create a diagram that communicates [main idea]. Show [essential elements] and their relationships, including [important branch or loop]. Keep only necessary labels, leave generous space inside every shape, preserve the monochrome visual system, and run the build when done.

For the best result, mention:

- the main idea the diagram should communicate
- the nodes or steps and their order
- any branches, loops, or groups
- essential labels and emphasis
- any relationship that must be visually prominent

Saved diagram pages live in `src/diagrams/`. The small `src/Diagram.tsx` re-export selects the page shown by the development server, reusable SVG primitives live in `src/components/HandDrawn.tsx`, and approved image exports belong in `exports/`.
