// Boot: wires state, input, inventory, and the render loop together.
import { state, resetState, giveItem } from './state.js';
import { renderScene } from './render.js';
import { bindInput, stepKeeper } from './input.js';
import { renderInventory } from './inventory.js';
import { showLine, clearDialogue } from './dialogue.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

function refreshInventory() {
  renderInventory((id) => {
    state.selectedItem = state.selectedItem === id ? null : id;
    refreshInventory();
  });
}

function restart() {
  resetState();
  clearDialogue();
  document.getElementById('ending').hidden = true;
  showLine('Keeper', 'Storm glass is falling. Tonight the lamp matters.');
  refreshInventory();
}

// Screenshot states: ?shot=1..4 sets up a real mid-game moment for the maker.
function applyShotState(shot) {
  if (shot === '1') {
    giveItem('fish');
    giveItem('brass-key');
    state.flags.catFed = true;
    state.flags.stormRead = true;
    state.keeperX = 470;
    state.keeperTargetX = 470;
    showLine('Keeper', 'You were sitting on the brass key this whole time, Miso.');
  } else if (shot === '2') {
    state.scene = 'cottage';
    giveItem('oil-can');
    giveItem('matchbox');
    state.flags.storeOpen = true;
    state.keeperX = 480;
    state.keeperTargetX = 480;
    showLine('Keeper', 'Oil can full, matches in pocket. The wick still needs the scissors.');
  } else if (shot === '3') {
    state.scene = 'lantern';
    giveItem('matchbox');
    state.flags.lampOiled = true;
    state.flags.wickTrimmed = true;
    state.keeperX = 400;
    state.keeperTargetX = 400;
    showLine('Keeper', 'Oil in, wick trimmed clean. One match between us and the dark.');
  } else if (shot === '4') {
    state.scene = 'lantern';
    state.flags.lampOiled = true;
    state.flags.wickTrimmed = true;
    state.flags.lampLit = true;
    state.flags.won = true;
    state.keeperX = 400;
    state.keeperTargetX = 400;
    showLine('Keeper', 'And there she is — the ship, turning wide of the reef. Safe.');
    document.getElementById('ending').hidden = false;
  }
}

function frame(t) {
  if (stepKeeper()) refreshInventory();
  renderScene(ctx, t);
  requestAnimationFrame(frame);
}

const shot = new URLSearchParams(location.search).get('shot');
restart();
if (shot) {
  applyShotState(shot);
  refreshInventory();
}
bindInput(canvas, refreshInventory);
document.getElementById('restart').addEventListener('click', restart);
document.getElementById('restart-ending').addEventListener('click', restart);
requestAnimationFrame(frame);
