import { createStory } from './story-state.js';
import { say, tomaRemembers } from './dialogue.js';

export function stagedStory(name) {
  const state = createStory();
  if (name === 'dialogue') {
    state.talked = true; state.flask = true; state.selected = 'flask'; state.x = 470; state.targetX = 470;
    say(state, 'Toma · ferryman', tomaRemembers(state));
  }
  if (name === 'room') {
    Object.assign(state, { scene: 'room', talked: true, flask: true, oil: true, visited: true, cloth: true, x: 425, targetX: 425 });
    say(state, 'Mira', 'A cloth for the soot. Oil for the wick. Then I can give the sea its star back.');
  }
  if (name === 'finale') {
    Object.assign(state, { talked: true, flask: true, visited: true, cloth: true, clean: true, fueled: true, lit: true, x: 585, targetX: 585 });
    say(state, 'Toma · ferryman', tomaRemembers(state));
  }
  return state;
}
