// Hand-authored subset of the event fields accepted by the game.
const events = [
  {
    paragraph: 'At dawn, Pip raised a red flag on the pier.',
    trigger: 'raised', agent: ['Pip'], patient: ['a red flag'],
    location: 'the pier', time: 'dawn', image_index: 0
  },
  {
    paragraph: 'At dusk, Pip lit a lantern on the pier.',
    trigger: 'lit', agent: ['Pip'], patient: ['a lantern'],
    location: 'the pier', time: 'dusk', image_index: 1
  }
]
const scenes = [
  { file: 'dawn.svg', alt: 'Pip the fox holds a red flag high on the pier at sunrise.' },
  { file: 'dusk.svg', alt: 'Pip lights a golden lantern on the pier under a crescent moon.' }
]
