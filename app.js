(() => {
  'use strict';
  const ANIMATION_MS = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 40 : 560;
  const RESET_MS = 1450;
  const hint = document.querySelector('#hint');
  const timers = new WeakMap();
  let latestInteraction = 0;
  const buttons = [
    { button: document.querySelector('#deleteBtn'), label: 'Delete' },
    { button: document.querySelector('#clearBtn'), label: 'Clear' }
  ].filter(({ button }) => button instanceof HTMLButtonElement);

  function clearTimers(button) {
    const pending = timers.get(button);
    if (!pending) return;
    window.clearTimeout(pending.finish);
    window.clearTimeout(pending.reset);
    timers.delete(button);
  }

  function announce(message, interactionId) {
    if (hint && interactionId === latestInteraction) hint.textContent = message;
  }

  function replay(button, label) {
    clearTimers(button);
    const interactionId = ++latestInteraction;
    button.classList.remove('is-deleting', 'is-done');
    void button.offsetWidth;
    button.classList.add('is-deleting');
    button.setAttribute('aria-label', `Playing ${label} animation`);
    announce(`${label} animation is playing…`, interactionId);

    const pending = { finish: null, reset: null };
    pending.finish = window.setTimeout(() => {
      button.classList.remove('is-deleting');
      button.classList.add('is-done');
      button.setAttribute('aria-label', `${label} animation complete. Replay ${label}`);
      announce(`${label} animation complete. Click again to replay.`, interactionId);
      pending.reset = window.setTimeout(() => {
        button.classList.remove('is-done');
        button.setAttribute('aria-label', `Play ${label} button animation`);
        announce('Click Delete or Clear to replay the animation.', interactionId);
        timers.delete(button);
      }, RESET_MS);
    }, ANIMATION_MS);
    timers.set(button, pending);
  }

  buttons.forEach(({ button, label }) => button.addEventListener('click', () => replay(button, label)));
})();
