# How Harbor Watch becomes a puzzle

The diagram follows the event-based path in the research code. The public demo begins with hand-written records and local drawings.

```mermaid
flowchart TD
  A[Story text] --> B[Extract events and roles]
  B --> C[Compose scene descriptions]
  C --> D[Optional image generation]
  A --> E[Prepare and import story package]
  B --> E
  D --> E
  E --> F[Pair action and scene by index]
  E --> G[Build reusable argument cards]
  F --> H[Connect cards to actions]
  G --> H
  H --> I[Submit and compare proposals]
```

## From passage to scene

A separate Python pipeline can extract event records from text with a language model. A trigger identifies the action. Agent and patient list the participants performing and receiving the action. Location and time describe its setting.

| Illustrative field | First sentence | Second sentence |
| --- | --- | --- |
| trigger | raised | lit |
| agent | ["Pip"] | ["Pip"] |
| patient | ["a red flag"] | ["a lantern"] |
| location | the pier | the pier |
| time | dawn | dusk |
| image_index | 0 | 1 |

The event-based generator uses descriptions, participants, objects and setting to compose a scene for each event. Image generation can be skipped. In the [fictional records](../demo/story.js), the actor and location stay constant. The [sunrise and flag](../demo/dawn.svg) give way to a [crescent moon and lantern](../demo/dusk.svg). These original SVGs illustrate the mapping without running either model.

## From scene to graph

An operator prepares a ZIP with `story.txt`, `events.json` and optional raster images under `images/`. The game orders image filenames numerically within their names and links scenes by index. The demo references SVGs directly and skips packaging.

The entire scene appears on an action node. In the reusable-card version, repeated values such as Pip share a card. A player can connect Pip to both actions using **does**, then attach the appropriate object using **acts on**. Place and time use **happens at** and **happens when**.

The full game supports arranging events, connecting arguments, submitting proposals and comparing interpretations in teacher-controlled phases. The single-player adaptation fixes the layout and labels. **Check puzzle** counts exact matches against the two fictional records in memory.
