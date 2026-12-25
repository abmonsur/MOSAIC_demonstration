# Mosaic · From story to playable graph

Mosaic is an educational game about reading a story and connecting actions to **who did what, where and when**. This standalone showcase follows one fictional story from event records to a puzzle you can solve offline.

![Illustrated UI mockup with Pip and the pier connected to “raised” and a red flag selected](docs/preview.png)

*Illustrated mockup of the public demo. Browser capture was unavailable.*

## Try Harbor Watch

Open [demo/index.html](demo/index.html) locally in a browser. No installation, server, accounts or keys are required. For a standalone build with JavaScript syntax checks, use Node.js 20+ and npm from this directory.

```sh
npm run build
```

Open `dist/index.html` in a browser. The entire `dist/` folder is portable.

> At dawn, Pip raised a red flag on the pier.
>
> At dusk, Pip lit a lantern on the pier.

1. Open **Explore workflow**. Switch between **raised** and **lit** to compare the hand-written event records and local illustrations.
2. Follow the image index. Each scene stays whole on an action card. The role values supply six reusable cards for eight connections.
3. Choose **raised** and **Play this event**. Select **Pip**, then **does**. Drag **a red flag** to **acts on**, or use the same two-click interaction. Connect **the pier** and **dawn**.
4. Switch to **lit**. Reuse Pip and the pier, then connect the lantern and dusk. Choose **Check puzzle**. Select a filled slot to clear it or **Reset** to start over.

## What is implemented

| Component | Technology and scope |
| --- | --- |
| Content preparation | Separate Python research pipeline for model-assisted event extraction, scene descriptions and optional image generation. Preparing and importing the content is a separate step. |
| Game interface | React, TypeScript and Vite for the story reader, graph board, proposal comparison and solution review. |
| Game services | Node.js, Express and TypeScript for requests, JavaScript for ZIP import and scoring, Socket.IO for session updates. JSON persistence by default, with an optional Prisma/PostgreSQL store. |
| Public demo | HTML, CSS, JavaScript and original SVGs. A single player completes two pre-positioned actions with fixed relation labels and local answer checks. |

The full implementation remains private. This adaptation uses **precomputed fictional content** throughout. Its drawings illustrate the intended scene cues. It runs no models and includes no multiplayer service, teacher controls, saved progress or research scoring. It demonstrates the interaction without making claims about learning outcomes.

**Individual contribution** — [Add your verified responsibilities and credit collaborators before sharing.]

[Workflow and data model](docs/workflow.md) · [Recording script](docs/demo-script.md) · Demo video pending
