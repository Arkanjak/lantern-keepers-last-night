// Inventory items and the strip that shows what the keeper carries.
import { state } from './state.js';

export const items = {
  fish: { name: 'Silver fish', glyph: '🐟' },
  'brass-key': { name: 'Brass key', glyph: '🗝️' },
  'oil-can': { name: 'Oil can', glyph: '🛢️' },
  matchbox: { name: 'Matchbox', glyph: '🔥' },
  scissors: { name: 'Scissors', glyph: '✂️' },
};

export function renderInventory(onSelect) {
  const slots = document.getElementById('slots');
  slots.replaceChildren();
  const held = state.inventory;
  const total = Math.max(4, held.length);
  for (let i = 0; i < total; i++) {
    const id = held[i];
    const slot = document.createElement('div');
    if (!id) {
      slot.className = 'slot empty';
      slot.innerHTML = '<span class="glyph">·</span><span class="name">empty</span>';
    } else {
      slot.className = 'slot' + (state.selectedItem === id ? ' selected' : '');
      slot.innerHTML = `<span class="glyph">${items[id].glyph}</span><span class="name">${items[id].name}</span>`;
      slot.title = `Use the ${items[id].name.toLowerCase()}`;
      slot.addEventListener('click', () => onSelect(id));
    }
    slots.appendChild(slot);
  }
}

export function cycleSelection() {
  const held = state.inventory;
  if (held.length === 0) return null;
  const at = held.indexOf(state.selectedItem);
  state.selectedItem = held[(at + 1) % held.length];
  return state.selectedItem;
}
