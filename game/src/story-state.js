import { say, tomaRemembers, explainUnreadyLamp } from './dialogue.js';

export function createStory() {
  return {
    scene: 'jetty', x: 520, targetX: 520, facing: 1, moving: false,
    talked: false, flask: false, oil: false, visited: false,
    cloth: false, clean: false, fueled: false, lit: false,
    selected: null, pending: null, hover: null, time: 0,
    dialogue: { speaker: 'Mira', text: 'One little light. A whole sea of people counting on it.' },
  };
}

export function inventoryItems(state) {
  const items = [{ id: 'key', name: 'Brass key' }, { id: 'matches', name: 'Matchbox' }];
  if (state.flask) items.push({ id: 'flask', name: state.oil ? 'Full oil flask' : 'Empty flask' });
  if (state.cloth) items.push({ id: 'cloth', name: 'Lens cloth' });
  return items;
}

export function interact(state, id) {
  const item = state.selected;
  if (item) return useItem(state, item, id);
  if (id === 'toma') {
    state.talked = true; say(state, 'Toma · ferryman', tomaRemembers(state));
  } else if (id === 'crate') {
    if (state.flask) say(state, 'Mira', 'Only rope and a very opinionated crab left. I have the flask.');
    else { state.flask = true; say(state, 'Mira', 'An empty oil flask. There’s a little wave scratched into the brass.'); }
  } else if (id === 'barrel') {
    say(state, 'Mira', state.flask ? 'Good lamp oil. I should use my flask here.' : 'Lamp oil! I need something to carry it in.');
  } else if (id === 'door') {
    if (state.visited) enterRoom(state);
    else say(state, 'Mira', 'Locked. Master left me the brass key for exactly this sort of evening.');
  } else if (id === 'cloth') {
    if (state.cloth) say(state, 'Mira', 'The hook’s empty. The cloth is safely in my pocket.');
    else { state.cloth = true; say(state, 'Mira', 'Soft linen. A little soot never frightened a good cloth.'); }
  } else if (id === 'lens') {
    say(state, 'Mira', state.clean ? 'Clear as a raindrop. The wick sits just beneath the glass.' : 'The lens is wearing a coat of soot. It needs a soft cloth.');
  } else if (id === 'reservoir') {
    say(state, 'Mira', state.fueled ? 'The reservoir is full. It smells like a promise.' : 'Empty. There’s a flask-sized funnel on top.');
  } else if (id === 'stairs') {
    state.scene = 'jetty'; state.x = 900; state.targetX = 900;
    say(state, 'Mira', 'Back to the salt air. Toma will still be waiting.');
  }
  return false;
}

function enterRoom(state) {
  state.visited = true; state.scene = 'room'; state.x = 420; state.targetX = 420;
  say(state, 'Mira', 'Here’s the heart of it. Clean glass, a full reservoir, then a spark.');
}

export function useItem(state, item, id) {
  if (item === 'key' && id === 'door') {
    state.selected = null; enterRoom(state); return true;
  }
  if (item === 'flask' && id === 'barrel') {
    if (state.oil) say(state, 'Mira', 'Already full to the little wave. Not a drop more.');
    else { state.oil = true; say(state, 'Mira', 'Filled to the little wave. Enough oil to guide a ferry home.'); }
    state.selected = null; return true;
  }
  if (item === 'cloth' && id === 'lens') {
    state.clean = true; state.selected = null;
    say(state, 'Mira', 'There. The last grey cloud, wiped away. Now the glass can hold a star.'); return true;
  }
  if (item === 'flask' && id === 'reservoir') {
    if (state.fueled) say(state, 'Mira', 'The reservoir is full already. Waste no oil, Master says.');
    else if (!state.oil) say(state, 'Mira', 'The flask is empty. The blue barrel on the jetty has lamp oil.');
    else {
      state.fueled = true; state.oil = false; state.selected = null;
      say(state, 'Mira', 'A slow pour, without a spill. The wick is drinking it in.');
    }
    return true;
  }
  if (item === 'matches' && id === 'lens') {
    if (!state.clean || !state.fueled) {
      say(state, 'Mira', explainUnreadyLamp(state)); return false;
    }
    state.lit = true; state.scene = 'jetty'; state.x = 585; state.targetX = 585; state.selected = null;
    say(state, 'Toma · ferryman', tomaRemembers(state)); return true;
  }
  const refusals = {
    key: 'This key opens the lantern door. It has no talent for anything else.',
    matches: 'A harbour of wooden boats is no place for a wandering match. The wick is upstairs.',
    flask: state.oil ? 'Precious lamp oil. Only the reservoir gets a drink.' : 'An empty flask can only offer air. The blue barrel has better things.',
    cloth: 'This is lens linen. I’d rather not introduce it to fish, tar, or Toma’s beard.',
  };
  if (id === 'toma') say(state, 'Toma · ferryman', item === 'flask' ? 'Keep it, little keeper. That flask has one more crossing in it.' : 'Your pockets have the answer, Mira. I’m only here for moral support. And the boat.');
  else say(state, 'Mira', refusals[item]);
  return false;
}
