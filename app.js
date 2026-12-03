(() => {
  'use strict';

  const ANIMATION_MS = 560;
  const RESET_MS = 1600;
  const hint = document.querySelector('#hint');
  const timers = new WeakMap();
  const buttons = [
    { button: document.querySelector('#deleteBtn'), label: 'Delete' },
    { button: document.querySelector('#clearBtn'), label: 'Clear' }
  ].filter(({ button }) => button instanceof HTMLButtonElement);

  function clearButtonTimer(button) {
    const timer = timers.get(button);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timers.delete(button);
    }
  }

  function replay(button, label) {
    // Cancel a previous completion/reset so rapid clicks never race.
    clearButtonTimer(button);
    button.classList.remove('is-deleting', 'is-done');

    // Force a style read so the same CSS keyframe can replay immediately.
    void button.offsetWidth;
    button.classList.add('is-deleting');
    button.setAttribute('aria-label', `Playing ${label} animation`);

    if (hint) {
      hint.textContent = `${label} animation is playing…`;
    }

    const finishTimer = window.setTimeout(() => {
      button.classList.remove('is-deleting');
      button.classList.add('is-done');
      button.setAttribute('aria-label', `${label} animation complete. Replay ${label}`);

      if (hint) {
        hint.textContent = `${label} animation complete. Click again to replay.`;
      }

      const resetTimer = window.setTimeout(() => {
        button.classList.remove('is-done');
        button.setAttribute('aria-label', `Play ${label} button animation`);
        if (hint) {
          hint.textContent = 'Choose either button to preview its animation.';
        }
        timers.delete(button);
      }, RESET_MS);

      timers.set(button, resetTimer);
    }, ANIMATION_MS);

    timers.set(button, finishTimer);
  }

  buttons.forEach(({ button, label }) => {
    button.addEventListener('click', () => replay(button, label));
  });
})();
