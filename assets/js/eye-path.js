(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  function bind(frame) {
    const img = frame.querySelector('img');
    const btn = frame.querySelector('[data-stop]');
    const original = img.getAttribute('src');
    const poster = document.createElement('canvas');
    poster.width = Number(img.getAttribute('width'));
    poster.height = Number(img.getAttribute('height'));
    poster.setAttribute('aria-hidden', 'true');
    const art = frame.closest('.ep-cover');
    poster.hidden = true;
    img.after(poster);
    // On narrow screens two matching views of the same source show three paths each.
    let copy, stillCopy;
    if (frame.closest('.ep-traces')) {
      const first = document.createElement('div');
      first.className = 'ep-strip';
      frame.prepend(first);
      first.append(img, poster);
      const second = document.createElement('div');
      second.className = 'ep-strip';
      second.setAttribute('aria-hidden', 'true');
      copy = img.cloneNode(false);
      copy.alt = '';
      stillCopy = poster.cloneNode(false);
      second.append(copy, stillCopy);
      first.after(second);
    }
    let stopped = false;
    function still() {
      if (!stopped || !img.naturalWidth) return;
      // The first frame of the original chart GIF contains the complete data.
      poster.getContext('2d').drawImage(img, 0, 0, poster.width, poster.height);
      if (copy) {
        stillCopy.getContext('2d').drawImage(poster, 0, 0);
        copy.hidden = true;
        stillCopy.hidden = false;
      }
      poster.hidden = false;
      img.style.visibility = 'hidden';
      img.style.position = 'absolute';
      img.style.inset = '0';
      img.style.width = '1px';
      img.style.height = '1px';
    }
    function set(stop) {
      stopped = stop;
      frame.classList.toggle('is-still', stop);
      art?.classList.toggle('is-still', stop);
      if (btn) {
        const label = stop ? 'Play animation' : 'Stop animation';
        btn.setAttribute('aria-label', label);
        btn.title = label;
      }
      if (stop) still();
      else {
        img.removeAttribute('style');
        poster.hidden = true;
        // Start the native GIF from frame one, including from a local ZIP.
        img.src = original + '?play=' + Date.now();
        if (copy) {
          stillCopy.hidden = true;
          copy.hidden = false;
          copy.src = img.src;
        }
      }
    }
    img.addEventListener('load', still);
    btn?.addEventListener('click', () => set(!stopped));
    frame.querySelector('[data-replay]')?.addEventListener('click', () => set(false));
    if (reduce.matches) set(true);
    reduce.addEventListener('change', e => set(e.matches));
  }
  document.querySelectorAll('.ep-motion, .tile.eye-path .ep-path').forEach(bind);
  const quiz = document.querySelector('.ep-quiz');
  if (!quiz) return;
  const options = [...quiz.querySelectorAll('[data-choice]')];
  const result = quiz.querySelector('.ep-result');
  for (const button of options) button.addEventListener('click', () => {
    for (const other of options) {
      other.setAttribute('aria-pressed', String(other === button));
      other.classList.toggle('answer', other.dataset.choice === '0');
    }
    result.classList.add('answered');
    result.textContent = button.dataset.choice === '0'
      ? 'Correct. The performer followed a dot around a circle.'
      : 'The target was a circle. Replay the clip and follow the turns.';
  });
})();
