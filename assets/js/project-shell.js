(() => {
  const nav = document.querySelector('.folio-nav');
  const menu = nav.querySelector('.folio-menu');
  function toggle(open) {
    nav.classList.toggle('is-open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open ? 'Close menu' : 'Open menu');
  }
  menu.addEventListener('click',() => toggle(!nav.classList.contains('is-open')));
  document.addEventListener('click',e => {
    if(nav.classList.contains('is-open') && (!nav.contains(e.target) || e.target.closest('a'))) toggle(false);
  });
  document.addEventListener('focusin',e => {
    if(nav.classList.contains('is-open') && !nav.contains(e.target)) toggle(false);
  });
  document.addEventListener('keydown',e => {
    if(e.key === 'Escape' && nav.classList.contains('is-open')) {
      toggle(false);
      menu.focus({preventScroll:true});
    }
  });
  matchMedia('(width < 810px)').addEventListener('change',() => toggle(false));
  window.addEventListener('pageshow',() => toggle(false));

  // Match the same damped spring used by the homepage's contact link.
  const link = document.querySelector('.folio-action a');
  if(!window.IntersectionObserver || !link.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    if(!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const a=(-58+Math.sqrt(58*58-1600))/2, b=-58-a;
    link.animate(Array.from({length:49},(_,i) => {
      const t=i/60, rest=i===48 ? 0 : (b*Math.exp(a*t)-a*Math.exp(b*t))/(b-a);
      return {opacity:1-rest,transform:'translateX('+(-24*rest)+'px)'};
    }),{duration:800,easing:'linear'});
  });
  observer.observe(link);
})();
