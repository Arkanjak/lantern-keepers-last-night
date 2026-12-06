// The whole game state in one place: scene, flags, inventory, keeper position.
export const state = {
  scene: 'harbor',
  flags: {
    stormRead: false,
    catFed: false,
    catTalked: false,
    keyTaken: false,
    storeOpen: false,
    lampOiled: false,
    wickTrimmed: false,
    lampLit: false,
    won: false,
  },
  inventory: [],
  selectedItem: null,
  keeperX: 470,
  keeperTargetX: 470,
  pendingHotspot: null,
  hoverHotspot: null,
  focusIndex: -1,
  startedAt: 0,
};

export function resetState() {
  state.scene = 'harbor';
  for (const key of Object.keys(state.flags)) state.flags[key] = false;
  state.inventory = [];
  state.selectedItem = null;
  state.keeperX = 470;
  state.keeperTargetX = 470;
  state.pendingHotspot = null;
  state.hoverHotspot = null;
  state.focusIndex = -1;
}

export function hasItem(id) {
  return state.inventory.includes(id);
}

export function giveItem(id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(id) {
  state.inventory = state.inventory.filter((held) => held !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function walkTo(x, hotspotId) {
  state.keeperTargetX = Math.max(60, Math.min(900, x));
  state.pendingHotspot = hotspotId ?? null;
}
