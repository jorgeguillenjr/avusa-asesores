# Project memory

## Product intent & audience

- Landing page featuring a hero section with a Brooklyn Bridge image as the main visual.
- Audience-facing marketing/display site; content primarily in Spanish.

## Brand personality & voice

- Not yet established; current styling favors a polished, atmospheric seasonal touch (falling snow over the hero image).

## Visual design & UX direction

- Hero section: full-bleed image background (Brooklyn Bridge) with overlaid text and buttons.
- Decorative overlay effects are layered behind text and interactive elements so they don't block reading or clicks (snow uses a lower stacking layer with `pointer-events: none`).
- Effects should be subtle and performant: ~60 snowflakes, varied size/speed/opacity, gentle side-to-side drift; implemented as a standalone JS module plus CSS in the hero stylesheet, consistent with the project's modular code style.
- Responsive behavior matters: effects must work on both desktop and mobile.

## Decisions, constraints & rationale

- Snow effect built as a separate JS module rather than inline, matching existing project module patterns.
- Snow rendered behind text/buttons to preserve readability and interactivity.
- Keep counts modest (~60 flakes) for realistic look and mobile performance.

## Open questions & assumptions

- Assumed the snow is a seasonal/temporary effect; whether it should be togglable or removed later is unknown.
- No `.bolt/prompt` global instructions present; defaults to dev behavior apply.