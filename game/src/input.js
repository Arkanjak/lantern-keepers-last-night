// Mouse and keyboard input: hover verbs, click-to-walk, Tab cycling.
import { state, walkTo } from './state.js';
import { hotspotAt, currentHotspots } from './scenes.js';
import { advanceDialogue, dialogueBusy } from './dialogue.js';
import { cycleSelection, items } from './inventory.js';
import { useHotspot } from './puzzles.js';

export function bindInput(canvas, refreshInventory) {
  const chip = document.getElementById('verb-chip');

  function toSceneCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function showChip(hotspot, px, py) {
    if (!hotspot) {
      chip.hidden = true;
      return;
    }
    const held = state.selectedItem;
    chip.textContent = held
      ? `Use ${items[held].name.toLowerCase()} on: ${hotspot.label}`
      : hotspot.label;
    chip.style.left = `${Math.min(px + 14, 760)}px`;
    chip.style.top = `${Math.max(py - 34, 6)}px`;
    chip.hidden = false;
  }

  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = toSceneCoords(event);
    state.hoverHotspot = hotspotAt(state.scene, x, y);
    showChip(state.hoverHotspot, x, y);
  });

  canvas.addEventListener('click', (event) => {
    if (dialogueBusy() && advanceDialogue()) return;
    const { x, y } = toSceneCoords(event);
    const hotspot = hotspotAt(state.scene, x, y);
    if (hotspot) {
      walkTo(hotspot.walkX, hotspot.id);
    } else {
      walkTo(x, null);
    }
  });

  document.getElementById('dialogue').addEventListener('click', () => {
    advanceDialogue();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const list = currentHotspots(state.scene);
      state.focusIndex = (state.focusIndex + 1) % list.length;
      state.hoverHotspot = list[state.focusIndex];
      showChip(state.hoverHotspot, state.hoverHotspot.x + 20, state.hoverHotspot.y);
    } else if (event.key === 'Enter') {
      if (dialogueBusy() && advanceDialogue()) return;
      if (state.hoverHotspot) walkTo(state.hoverHotspot.walkX, state.hoverHotspot.id);
    } else if (event.key === 'Escape') {
      state.selectedItem = null;
      state.hoverHotspot = null;
      chip.hidden = true;
      refreshInventory();
    } else if (event.key === 'i' || event.key === 'I') {
      cycleSelection();
      refreshInventory();
    } else if (event.key === 'ArrowLeft') {
      walkTo(state.keeperX - 60, null);
    } else if (event.key === 'ArrowRight') {
      walkTo(state.keeperX + 60, null);
    }
  });
}

export function stepKeeper() {
  const dx = state.keeperTargetX - state.keeperX;
  if (Math.abs(dx) <= 2) {
    state.keeperX = state.keeperTargetX;
    if (state.pendingHotspot) {
      const id = state.pendingHotspot;
      state.pendingHotspot = null;
      useHotspot(id);
      return true;
    }
    return false;
  }
  state.keeperX += Math.sign(dx) * Math.min(4, Math.abs(dx));
  return false;
}
