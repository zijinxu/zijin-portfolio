// Keep the Framer form and animation handlers intact. Only fix link destinations.
(() => {
  const email = 'mailto:xuzijin2001@gmail.com';
  function bind(link) {
    const href = link.getAttribute('href') || '';
    let url;
    if (href.startsWith('mailto:') || href.startsWith('https://xu.zijin2001@')) url = email;
    else if (href.startsWith('tel:')) url = 'tel:+16264938687';
    else if (href === './' || href === '/' || href.startsWith('https://lunisdesign.com')) url = 'index.html';
    else if (/^\.?\/#(works|services|about)$/.test(href)) url = 'index.html' + href.slice(href.indexOf('#'));
    else if (href === './contact' || href === '/contact') url = 'contact.html';
    if (url && url !== href) link.setAttribute('href', url);
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a').forEach(bind);
    new MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'attributes' && r.target.matches('a')) bind(r.target);
        for (const node of r.addedNodes) if(node.nodeType === 1) {
          if (node.matches('a')) bind(node);
          node.querySelectorAll('a').forEach(bind);
        }
      }
    }).observe(document.body, {childList:true,subtree:true,attributes:true,attributeFilter:['href']});
  }, {once:true});
  // Load the local homepage so its own case-study links remain active.
  window.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    bind(a);
    const dest = a.getAttribute('href') || '';
    if (/^(?:index\.html(?:#.*)?|contact\.html|mailto:.*|tel:.*)$/.test(dest)) {
      e.stopImmediatePropagation();
    }
  }, true);
})();
