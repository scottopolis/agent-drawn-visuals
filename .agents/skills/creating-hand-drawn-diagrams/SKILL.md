---
name: creating-hand-drawn-diagrams
description: Turns articles into concise, saved hand-drawn diagram pages using Rough.js and previews them in a browser. Use when asked to visualize an article, create editorial diagrams, extract visual snippets from sections, or make Excalidraw-like article graphics.
compatibility: Uses this repository's Vite app and a local browser for visual review.
argument-hint: "[article text, file path, or URL]"
---

# Creating Hand-Drawn Diagrams

Turn an article into a restrained sequence of editorial snippets and diagrams, save the source, and run the local preview for feedback.

## Workspace

Use the repository root containing this skill as `APP_DIR`.

Before editing:

1. Read `$APP_DIR/AGENTS.md`.
2. Read `$APP_DIR/src/components/HandDrawn.tsx` to understand the available primitives.
3. Read `$APP_DIR/src/Diagram.tsx` to identify the active saved diagram.
4. Do not delete or overwrite an existing saved diagram unless the user explicitly requests it.

## Analyze the article

Accept pasted text, a local file, or a URL. For a URL, retrieve the complete article rather than relying on search excerpts.

1. Identify the article's substantive sections in their original order. Ignore navigation, bylines, advertisements, newsletter prompts, link lists, and other page furniture.
2. Write exactly one short on-screen headline for each retained section. Prefer a punchy excerpt from the article; use a faithful condensation when the original sentence is too long or would duplicate the visual.
3. Preserve the author's meaning and voice. Remove setup, hedging, and repeated context before adding any new wording.
4. Favor a headline that does one of the following:
   - anchors an important example;
   - captures the section's central point;
   - states a memorable rule or contrast;
   - provides the language needed to understand a diagram.
5. Keep headlines brief enough to scan. Prefer a phrase or one short sentence; never copy a paragraph onto the canvas.

Every retained section must have one headline. Do not repeat it as a subheadline or canvas label. A section does not need a diagram when the headline communicates the idea better by itself.

Treat screen space and words as scarce. Every label after the headline must add at least one new, concrete piece of value: a fact, example, consequence, contrast, instruction, or relationship. Category labels that merely unpack words already present in the headline add no value. For example, do not follow “Common issues are too many tools, poor definitions, and unclear instructions” with boxes labeled “Too many tools,” “Poor definitions,” and “Unclear instructions.” Either show useful consequences or examples, or keep the headline alone.

## Choose visuals deliberately

Choose the lightest form that makes the section easier to understand:

- **headline only** when one sentence carries the point;
- **plain sentence** when one supporting detail adds meaningful context;
- **two or three bullets** for distinct rules, examples, or takeaways that do not have a spatial relationship;
- **diagram** only when position, sequence, grouping, flow, or contrast communicates something prose cannot.

When a diagram is warranted, prefer:

- a side-by-side **good / bad** comparison for contrasting behaviors;
- a high-level relationship or flow diagram for an important concept;
- exactly three short points when a section contains a useful set of priorities;
- one prominent phrase or sentence when a single idea deserves emphasis;
- a short sequence for a process or progression.

Shapes are not the default. Use a box or oval only when its boundary communicates an entity, state, group, or containment. Do not put every sentence or bullet in a shape for decoration.

Make labels punchy and information-dense:

- prefer specific nouns, active verbs, concrete examples, and outcomes;
- replace generic category words with evidence when the article provides it;
- cut any word that does not change the reader's understanding;
- never add more copy to compensate for weak copy—rewrite it;
- read the headline followed by every label; if a label contributes no new information, remove or replace it.

Do not illustrate every sentence or repeat the headline in labels. Do not invent claims, examples, or relationships that the article does not support.

Before coding, make a compact section plan containing: section, headline, form (`headline only`, `plain sentence`, `bullets`, or `diagram`), the new value contributed after the headline, and why that form helps. If the “new value” field is empty, use `headline only`. Use the plan to catch repetition, low-information labels, and forced diagrams.

## Build and save

Create one page for the article:

1. Derive a short kebab-case slug from the article title.
2. Save the implementation as `$APP_DIR/src/diagrams/<slug>.tsx` and export a component named `Diagram`.
3. If that path already exists, preserve it and use a clear version suffix unless the user asked to replace it.
4. Update `$APP_DIR/src/Diagram.tsx` to contain only:

   ```tsx
   // Select the saved diagram shown by the development server.
   export { Diagram } from './diagrams/<slug>'
   ```

The saved TSX file is the durable, editable source. Keeping old files in `src/diagrams/` allows the user to reactivate them by changing the re-export.

## Composition rules

- Preserve the app's monochrome, unfilled Rough.js style and locally hosted Excalifont.
- Use the existing `Canvas`, `Box`, `Oval`, `Arrow`, and `Text` primitives.
- Use a short, simple article title centered on its own opening slide. The title slide contains only the title—no subheadline, tagline, description, or introductory copy—and uses the app's `article-header` class.
- Put each retained article section on one slide using the app's `article-section` class. Start it with one short, simple, centered headline. Do not add a section subheadline, subtitle, kicker, or repeated summary beneath it.
- Keep one text size and use weight, spacing, and placement for hierarchy.
- Plain sentences and bullet lists may sit directly on the canvas without enclosing shapes.
- When bullets appear beneath a centered headline, center the bullet-list wrapper beneath the headline while keeping the bullets themselves left-aligned. Do not anchor the list to the canvas's left edge.
- Give every label generous internal padding. Shapes contain short text only—no icons or decoration.
- Keep canvases borderless and fit each section's complete content comfortably within its slide. Let the app shell own full-screen sizing, scroll snapping, and keyboard navigation; do not add fixed viewport heights, minimum heights, or spacer margins in the saved diagram source.
- Use straight orthogonal connectors with rounded elbows.
- Arrows must never intersect, cross through, or overlap a shape. Route them through open space and terminate at or just outside shape boundaries.
- Keep connectors away from all text and verify that rough stroke variation does not intrude into neighboring shapes.
- Prefer fewer elements. If removing an element preserves the idea, remove it.

## Verify and request feedback

1. Run `npm run build` in `APP_DIR` and fix all errors.
2. Check whether the app is already available at `http://127.0.0.1:5173/`.
3. If it is not running, start `npm run dev -- --host 127.0.0.1` in `APP_DIR` as a background process. Leave it running for the user.
4. Open or capture the rendered page in a browser. Verify:
   - the opening slide has one simple centered title and no subheadline;
   - every following slide has exactly one centered headline and no subheadline;
   - chosen visuals match the article rather than embellishing it;
   - every sentence, bullet, and shape label adds information not already stated by its headline;
   - shapes communicate a real boundary or relationship rather than merely decorating text;
   - text is readable and comfortably padded;
   - down-arrow and right-arrow navigation each advance exactly one slide and the destination snaps fully into place;
   - each slide's complete content fits at representative desktop and mobile viewport sizes without clipping;
   - no arrow touches or crosses a shape or text;
   - no content is clipped, crowded, or needlessly repeated.
5. Give the user the preview URL and briefly identify the editorial choices that most need their feedback. Treat the first render as a draft and revise from their response.

## Export after approval

The saved TSX file is always the primary artifact. Once the user approves the browser draft or asks for an image:

1. Create `$APP_DIR/exports/` if needed.
2. Capture the complete rendered article page to `$APP_DIR/exports/<slug>.png` using available browser screenshot tooling.
3. Crop to the page content without cutting off Rough.js strokes.
4. Inspect the exported PNG before reporting it as complete.
5. Keep both the TSX source and PNG; never replace the source with a raster-only artifact.

Report the saved source path, export path when created, build result, and active preview URL.
