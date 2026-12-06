let context;
export function playInteraction(success = true) {
  try {
    context ??= new (window.AudioContext || window.webkitAudioContext)();
    context.resume();
    const tone = context.createOscillator();
    const volume = context.createGain();
    tone.type = 'sine'; tone.frequency.setValueAtTime(success ? 610 : 155, context.currentTime);
    tone.frequency.exponentialRampToValueAtTime(success ? 915 : 110, context.currentTime + 0.14);
    volume.gain.setValueAtTime(0.035, context.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.22);
    tone.connect(volume); volume.connect(context.destination);
    tone.start(); tone.stop(context.currentTime + 0.24);
  } catch { /* Audio is decoration; the story never depends on it. */ }
}
