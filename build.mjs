import { mkdir, copyFile } from 'node:fs/promises'
await mkdir('dist', { recursive: true })
for (const file of ['index.html', 'style.css', 'game.js', 'story.js', 'dawn.svg', 'dusk.svg']) {
  await copyFile('demo/' + file, 'dist/' + file)
}
