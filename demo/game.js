const byId = id => document.getElementById(id)
const roles = ['agent', 'patient', 'location', 'time']
const relations = ['does', 'acts on', 'happens at', 'happens when']
const values = event => roles.map(role => String(event[role]))
const library = [...new Set(events.flatMap(values))].sort()
let current = 0
let selected = ''
let answers = []
let checking = false

function view(workflow) {
  byId('workflow').hidden = !workflow
  byId('library').hidden = byId('board').hidden = workflow
  byId('play').setAttribute('aria-pressed', !workflow)
  byId('explore').setAttribute('aria-pressed', workflow)
}

function reset() {
  current = 0
  answers = events.map(() => roles.map(() => ''))
  selected = ''
  checking = false
  view(false)
  render()
}

function place(index, value) {
  if (!library.includes(value) && value !== '') return
  if (!value && !answers[current][index]) {
    byId('status').textContent = 'Choose a card first, then select a slot.'
    return
  }
  answers[current][index] = value
  selected = ''
  checking = false
  render()
}

const tabs = events.map((event, index) => {
  const line = document.createElement('p')
  line.textContent = event.paragraph
  byId('story').append(line)
  const button = document.createElement('button')
  button.innerHTML = '<img alt="" src="' + scenes[event.image_index].file + '">' + event.trigger + '<span></span>'
  button.onclick = () => {
    current = index
    selected = ''
    render()
  }
  byId('actions').append(button)
  return button
})

const cards = library.map(value => {
  const button = document.createElement('button')
  button.textContent = value
  button.draggable = true
  button.ondragstart = e => e.dataTransfer.setData('text/plain', value)
  button.onclick = () => {
    selected = selected === value ? '' : value
    checking = false
    render()
  }
  byId('cards').append(button)
  return button
})

const slots = roles.map((role, i) => {
  const button = document.createElement('button')
  button.onclick = () => place(i, selected)
  button.ondragover = e => e.preventDefault()
  button.ondrop = e => {
    e.preventDefault()
    place(i, e.dataTransfer.getData('text/plain'))
  }
  byId('graph').append(button)
  return button
})

function render() {
  const event = events[current]
  const scene = scenes[event.image_index]
  tabs.forEach((button, i) => {
    button.setAttribute('aria-pressed', i === current)
    button.querySelector('span').textContent = answers[i].filter(Boolean).length + '/4'
    byId('story').children[i].classList.toggle('active', i === current)
  })
  cards.forEach(button => button.setAttribute('aria-pressed', selected === button.textContent))
  const image = '<img src="' + scene.file + '" alt="' + scene.alt + '">'
  byId('action').innerHTML = image + '<small>ACTION</small><strong>' + event.trigger + '</strong>'
  slots.forEach((button, i) => {
    const value = answers[current][i]
    const match = value === values(event)[i]
    const flag = checking && value ? (match ? '✓ ' : '× ') : ''
    button.className = roleClass(i, value, match)
    button.innerHTML = '<small>' + relations[i] + '</small>' + flag + (value || '+ Add card')
  })
  const count = answers.flat().filter(Boolean).length
  const correct = answers.flat().filter((v,i) => v === events.flatMap(values)[i]).length
  byId('progress').textContent = count + ' / 8 connected'
  let message = 'Select a card, then a slot. You can also drag cards.'
  if (count) message = 'Click a filled slot to clear it, or choose a card to replace it.'
  if (answers[current].every(Boolean) && count < 8) message = 'Four connected. Choose the other action to continue.'
  if (selected) message = 'Choose a slot for “' + selected + '”.'
  if (checking) message = correct === 8 ? 'All 8 connections match the story!' :
    correct + ' of 8 correct. Check both actions for empty slots or × marks.'
  byId('status').textContent = message
  trace(event, scene, image)
}

function roleClass(i, value, match) {
  const result = checking && value && !match ? 'wrong' : ''
  return [roles[i], value ? 'filled' : '', selected ? 'ready' : '', result].join(' ')
}

function trace(event, scene, image) {
  byId('fields').innerHTML = ['trigger', ...roles, 'image_index'].map(key =>
    '<dt>' + key + '</dt><dd>' + JSON.stringify(event[key]) + '</dd>').join('')
  byId('art').src = scene.file
  byId('art').alt = scene.alt
  byId('description').textContent = 'A separate pipeline uses the action, participants, objects, place and time to guide image generation. This hand-drawn example shows the same cues. ' + scene.alt
  byId('pieces').innerHTML = '<b>' + image + event.trigger + '</b>' +
    values(event).map(value => '<span>' + value + '</span>').join('')
}
byId('play').onclick = byId('try').onclick = () => view(false)
byId('explore').onclick = () => view(true)
byId('reset').onclick = reset
byId('check').onclick = () => {
  checking = true
  selected = ''
  render()
}
reset()
