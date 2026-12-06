// Puzzle logic: what happens when the keeper uses a hotspot, with or without an item.
import { state, hasItem, giveItem, removeItem } from './state.js';
import { say, sayLines } from './dialogue.js';
import { blip, chime } from './audio.js';

export function useHotspot(id) {
  const f = state.flags;
  const held = state.selectedItem;
  state.selectedItem = null;

  if (id === 'storm-glass') {
    f.stormRead = true;
    sayLines([
      ['Keeper', 'The storm glass is falling fast. A ship is due past the reef tonight.'],
      ['Keeper', 'No lamp, no ship. Oil, a trimmed wick, and a match — in that order.'],
    ]);
    return;
  }

  if (id === 'fish-bucket') {
    if (hasItem('fish') || f.catFed) {
      say('Keeper', 'One fish is plenty. The rest are tomorrow\'s problem.');
    } else {
      giveItem('fish');
      blip(660);
      say('Keeper', 'A silver fish, still cold from the sea. Miso will have opinions about this.');
    }
    return;
  }

  if (id === 'miso') {
    if (held === 'fish' && !f.catFed) {
      f.catFed = true;
      removeItem('fish');
      giveItem('brass-key');
      chime();
      sayLines([
        ['Miso', 'Mrrp.'],
        ['Keeper', 'There you go. Oh — you were sitting on the brass key this whole time.'],
        ['Keeper', 'The oil store key. Thank you, Miso.'],
      ]);
      return;
    }
    if (f.catFed) {
      sayLines([
        ['Miso', 'Purr.'],
        ['Keeper', 'Yes, I remember too. You ate, I got the key. A fair treaty.'],
      ]);
      return;
    }
    f.catTalked = true;
    sayLines([
      ['Miso', 'Mrrrow.'],
      ['Keeper', 'You are sitting on something, and we both know it. A fish might move you.'],
    ]);
    return;
  }

  if (id === 'cottage-door') {
    state.scene = 'cottage';
    state.keeperX = 830;
    state.keeperTargetX = 830;
    say('Keeper', 'Home. Matches and scissors on the table, oil locked away as always.');
    return;
  }

  if (id === 'tower-path') {
    state.scene = 'lantern';
    state.keeperX = 820;
    state.keeperTargetX = 820;
    say('Keeper', 'Up we go. Mind the third step; it complains.');
    return;
  }

  if (id === 'table') {
    const took = [];
    if (!hasItem('matchbox') && !f.lampLit) { giveItem('matchbox'); took.push('matchbox'); }
    if (!hasItem('scissors') && !f.wickTrimmed) { giveItem('scissors'); took.push('scissors'); }
    if (took.length > 0) {
      blip(520);
      say('Keeper', `Taken: ${took.join(' and ')}. The wick will need trimming before any flame.`);
    } else {
      say('Keeper', 'Tea gone cold, logbook open. Nothing else here tonight.');
    }
    return;
  }

  if (id === 'oil-store') {
    if (f.storeOpen) {
      if (!hasItem('oil-can') && !f.lampOiled) {
        giveItem('oil-can');
        blip(520);
        say('Keeper', 'One full oil can. Heavy as a promise.');
      } else {
        say('Keeper', 'Empty shelves and the smell of paraffin.');
      }
      return;
    }
    if (held === 'brass-key' || hasItem('brass-key')) {
      f.storeOpen = true;
      giveItem('oil-can');
      chime();
      sayLines([
        ['Keeper', 'The brass key turns like it remembers me.'],
        ['Keeper', 'Oil can, full. Now up to the lamp.'],
      ]);
    } else {
      say('Keeper', 'Locked. The brass key lives... somewhere. Miso knows. Miso always knows.');
    }
    return;
  }

  if (id === 'window') {
    say('Keeper', 'Whitecaps already. The ship will need every yard of that beam.');
    return;
  }

  if (id === 'cottage-exit') {
    state.scene = 'harbor';
    state.keeperX = 770;
    state.keeperTargetX = 770;
    say('Keeper', 'Back into the wind.');
    return;
  }

  if (id === 'great-lamp') {
    if (f.lampLit) {
      say('Keeper', 'Burning steady. She will see the reef in time.');
      return;
    }
    if (held === 'oil-can' || (hasItem('oil-can') && !f.lampOiled)) {
      f.lampOiled = true;
      removeItem('oil-can');
      blip(440);
      say('Keeper', 'Oil poured, reservoir full. Now the wick — it is ragged as a flag.');
      return;
    }
    if (!f.lampOiled) {
      say('Keeper', 'Dry as a bone. Oil first, from the store downstairs.');
      return;
    }
    if (held === 'scissors' || (hasItem('scissors') && !f.wickTrimmed)) {
      f.wickTrimmed = true;
      removeItem('scissors');
      blip(700);
      say('Keeper', 'Snip. A clean edge burns even and bright.');
      return;
    }
    if (!f.wickTrimmed) {
      say('Keeper', 'Light that ragged wick and it will smoke the lens black. Scissors, from the cottage table.');
      return;
    }
    if (held === 'matchbox' || hasItem('matchbox')) {
      f.lampLit = true;
      f.won = true;
      removeItem('matchbox');
      chime();
      sayLines([
        ['Keeper', 'There. Burn, old friend.'],
        ['Keeper', 'And there she is — the ship, turning wide of the reef. Safe.'],
      ]);
      document.getElementById('ending').hidden = false;
      return;
    }
    say('Keeper', 'Oil in, wick trimmed. All I need now is a flame. The matchbox, from the table.');
    return;
  }

  if (id === 'lens') {
    say('Keeper', f.lampLit ? 'The lens throws the beam a mile out to sea.' : 'Clean glass, waiting for something to magnify.');
    return;
  }

  if (id === 'logbook') {
    sayLines([
      ['Logbook', '"Wind rising. Ship expected before midnight. Lamp must burn."'],
      ['Keeper', 'Same as every night. That is the job.'],
    ]);
    return;
  }

  if (id === 'lantern-exit') {
    state.scene = 'harbor';
    state.keeperX = 150;
    state.keeperTargetX = 150;
    say('Keeper', 'Down the tower steps, into the salt air.');
    return;
  }
}
