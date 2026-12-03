# Delete Button Animation

A lightweight, dependency-free micro-interaction demo built with semantic HTML, CSS animations and vanilla JavaScript.

## Live demo

https://mrchandrayee.github.io/delete-button-animation/

## Run locally

Open `index.html` directly in a modern browser, or start a local server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

No package installation or build step is needed.

## Features

- Two distinct button themes: purple **Delete** and warm neutral **Clear**.
- Animated trash-can lid and dropping label.
- Replay support, including rapid consecutive clicks without stale timers overriding the current animation.
- Accessible button labels, visible keyboard focus and a polite live status message.
- Responsive source-code panels for desktop and mobile.
- Reduced-motion support via `prefers-reduced-motion`.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic demo markup and source highlights |
| `style.css` | Layout, themes, icon and animation styles |
| `app.js` | Replay logic and timer lifecycle |

## Interaction note

This is a visual animation demo only. It does not delete files, records, messages or other real data.

## Tech

HTML5 · CSS3 · Vanilla JavaScript

## License

MIT — see [LICENSE](./LICENSE).
