export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

export function tomaRemembers(state) {
  if (state.lit) return 'You brought oil, cleared the soot, and gave the sea its star back. Look, Mira. They saw you.';
  if (state.clean && state.fueled) return 'A clean eye and a full belly. Now give our old lantern a spark.';
  if (state.visited) return 'You got inside! My old knees thank you. Cloth for the glass, oil for the reservoir, then a match.';
  if (state.flask) return 'That flask was my mother’s. Fill it at the blue barrel; she’d hate to see it carried empty.';
  return 'The lens is sooty and the oil’s run dry. Take the flask from my crate. The evening ferry needs our light.';
}

export function objective(state) {
  if (state.lit) return 'The harbour has its star. The evening ferry is coming home.';
  if (!state.talked && !state.flask) return 'Find out why the tide lantern has gone dark.';
  if (!state.flask) return 'Find an oil flask in the supply crate.';
  if (!state.oil && !state.fueled) return 'Fill the empty flask at the blue oil barrel.';
  if (!state.visited) return 'Use the brass key on the lantern door.';
  if (!state.clean && !state.cloth) return 'Take the cloth from its hook beside the window.';
  if (!state.clean) return 'Use the lens cloth to clear the great lens.';
  if (!state.fueled) return 'Pour the full oil flask into the reservoir.';
  return 'Strike a match at the great lens. Bring the ferry home.';
}

export function giveHint(state) {
  say(state, 'Mira · a thought', objective(state));
}

export function explainUnreadyLamp(state) {
  if (!state.clean && !state.fueled) {
    return 'The glass is still sooty and the reservoir is empty. The hook has a cloth; the blue barrel has oil.';
  }
  if (!state.clean) return 'The soot would swallow all the light. Use the soft lens cloth on the glass first.';
  return 'A match won’t feed an empty wick. Pour a full oil flask into the reservoir first.';
}
