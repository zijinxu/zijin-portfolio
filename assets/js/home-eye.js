// Join the Framer gallery after hydration. Framer still owns its paginated rows.
(() => {
  const art = document.getElementById('home-eye-art');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const touchLayout = matchMedia('(max-width:1199.98px)');
  let card, reveal, frame, loaderWatch, fallbackTimer;
  let queued = false, fallback = false;

  function makeCard(source) {
    const link = source.cloneNode(false);
    link.id = 'home-eye-path';
    link.href = link.dataset.caseLink = 'projects/eye-path.html';
    link.setAttribute('aria-label', 'Eye Path — Game / Interaction Design');
    const sample = source.querySelector('[data-framer-cursor]');
    if (!sample) return;
    const container = sample.cloneNode(true);
    link.append(container);
    const info = container.querySelector('[data-framer-name="Info"]');
    const overlay = container.querySelector('[data-framer-name="Overlay"]');
    const photo = container.querySelector('[data-framer-background-image-wrapper]');
    if (!info || !overlay || !photo) return;
    const cover = photo.parentElement;
    container.removeAttribute('style');
    container.classList.add('eye-entrance');
    info.querySelector('h5').textContent = 'Eye Path';
    info.querySelector('p').textContent = 'Game / Interaction Design';
    overlay.querySelector('h6').textContent = 'Could you pass a secret shape to a teammate using only your eyes? Fifteen viewers put the idea to the test.';
    overlay.style.removeProperty('opacity');
    cover.style.removeProperty('transform');
    cover.style.aspectRatio = '4 / 3';
    cover.classList.add('eye-zoom');
    photo.classList.add('tile', 'eye-path');
    photo.replaceChildren(art.content.cloneNode(true));
    for (const el of container.querySelectorAll('[id]:not(#home-eye-lid)')) el.removeAttribute('id');
    frame = container.firstElementChild;
    frame.setAttribute('rk22p_pli', 'Dec 2026');
    const image = photo.querySelector('img');
    const still = document.createElement('canvas');
    still.width = still.height = 540;
    still.setAttribute('aria-hidden', 'true');
    function motionPreference() {
      if (!reduce.matches) {
        still.remove();
        image.hidden = false;
        return;
      }
      show();
      if (!image.naturalWidth) return;
      still.getContext('2d').drawImage(image, 0, 0, 540, 540);
      image.hidden = true;
      image.after(still);
    }
    image.addEventListener('load', () => {
      link.classList.add('eye-playing');
      motionPreference();
    });
    reduce.addEventListener('change', motionPreference);
    link.addEventListener('focus', show);
    return link;
  }

  function variant() {
    if (!frame) return;
    frame.setAttribute('data-framer-name', touchLayout.matches ? 'Touch Device' : 'Default');
    frame.classList.toggle('framer-v-8avdq8', !touchLayout.matches);
    frame.classList.toggle('framer-v-1tu7hrm', touchLayout.matches);
  }

  function show() {
    reveal?.disconnect();
    if (!card || card.classList.contains('eye-visible')) return;
    // Start both halves on entry. Browsers may suspend an off-screen GIF
    // while a CSS animation keeps ticking.
    const dot = card.querySelector('[data-motion-src]');
    dot.src = dot.dataset.motionSrc;
    card.classList.add('eye-visible');
  }

  function mount() {
    queued = false;
    const template = document.querySelector('#works a:not(#home-eye-path) [data-framer-name="Info"]')?.closest('a');
    if (!template) return;
    const grid = template.parentElement;
    const entries = grid.querySelectorAll(':scope > a:not(#home-eye-path)');
    // Wait for Framer to finish rendering its own cards before moving any nodes.
    // If the remote collection is unavailable, keep the local project reachable.
    if (entries.length < 6 && !fallback) {
      if (!loaderWatch) {
        const loader = grid.querySelector('.framer-8f4rrb-container') || entries[entries.length - 1];
        const failOpen = () => { fallback = true; queue(); };
        if (!window.IntersectionObserver) fallbackTimer = setTimeout(failOpen, 3500);
        else {
          loaderWatch = new IntersectionObserver(records => {
            if (!records.some(entry => entry.isIntersecting)) return;
            loaderWatch.disconnect();
            fallbackTimer = setTimeout(failOpen, 3500);
          });
          loaderWatch.observe(loader);
        }
      }
      return;
    }
    clearTimeout(fallbackTimer);
    loaderWatch?.disconnect();
    if (!card) {
      card = makeCard(template);
      if (!card) return;
      variant();
      if (reduce.matches || !window.IntersectionObserver) show();
      else {
        reveal = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.5) show();
          }
        }, {threshold: 0.5});
        reveal.observe(card);
      }
    }
    // Swap Eye Path and Giftly in the DOM so keyboard and reading order agree.
    const giftly = grid.querySelector(':scope > a:is([href="./folira-copy-copy"],[href$="/giftly.html"])');
    const neighbors = Array.from(entries).filter(a => a !== giftly);
    const end = neighbors.at(-1);
    const next = neighbors[3] || giftly;
    if (next && next.previousElementSibling !== card) next.before(card);
    else if (!next && end && end.nextElementSibling !== card) end.after(card);
    if (giftly && next !== giftly && end.nextElementSibling !== giftly) end.after(giftly);
  }

  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(mount);
  }
  touchLayout.addEventListener('change', variant);
  function start() {
    const work = document.getElementById('works');
    if (!work) return;
    new MutationObserver(queue).observe(work.parentElement, {childList:true, subtree:true});
    queue();
  }
  start();
})();
