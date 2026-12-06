// Dialogue queue: speaker lines shown in the bar under the scene.
const speakerEl = () => document.getElementById('speaker');
const lineEl = () => document.getElementById('line');

let queue = [];
let showing = false;

export function say(speaker, text) {
  queue.push({ speaker, text });
  if (!showing) advanceDialogue();
}

export function sayLines(lines) {
  for (const [speaker, text] of lines) queue.push({ speaker, text });
  if (!showing) advanceDialogue();
}

export function advanceDialogue() {
  const next = queue.shift();
  if (!next) {
    showing = false;
    return false;
  }
  showing = true;
  speakerEl().textContent = next.speaker;
  lineEl().textContent = next.text;
  return true;
}

export function dialogueBusy() {
  return showing || queue.length > 0;
}

export function clearDialogue() {
  queue = [];
  showing = false;
}

export function showLine(speaker, text) {
  queue = [];
  showing = true;
  speakerEl().textContent = speaker;
  lineEl().textContent = text;
}
