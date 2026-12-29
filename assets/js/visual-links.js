// Keep the original Framer pages together. Only leave this group for portfolio links.
(() => {
  const base = new URL('../../', document.currentScript.src);
  const old = { '#boundless':'boundless', '#schrodinger':'schrodingers-people', '#interstellar':'interstellar-survival-era' };
  if (/\/visual-work(\.html)?$/.test(location.pathname) && old[location.hash]) {
    location.replace(new URL('projects/' + old[location.hash] + '.html', base));
    return;
  }
  function link(a) {
    const raw = a.getAttribute('href');
    if (!raw) return;
    if (raw.startsWith('tel:')) return 'tel:+16264938687';
    if (raw.startsWith('https://xu.zijin2001@')) return 'contact.html';
    if (raw.startsWith('https://lunisdesign.com')) return 'index.html';
    const url = new URL(raw,location.href);
    if (url.origin!==location.origin && url.hostname!=='xuzijinnnn.framer.website') return;
    if (/\/contact(\.html)?\/?$/.test(url.pathname)) return 'contact.html';
    if (url.pathname==='/' || url.pathname===base.pathname || /\/index.html$/.test(url.pathname))
      return 'index.html'+url.hash;
    if (/^#(works|services|about|visual-work)$/.test(url.hash)) return 'index.html'+url.hash;
  }
  const fix = a => {
    const dest=link(a);
    if (!dest) return;
    const target=new URL(dest,base).href;
    if (a.href!==target) a.href=target;
  };
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('a').forEach(fix);
    new MutationObserver(records=>{
      for (const r of records) {
        if (r.type==='attributes') {if (r.target.matches('a')) fix(r.target); continue}
        for (const el of r.addedNodes) if(el.nodeType===1){
          if(el.matches('a')) fix(el);
          el.querySelectorAll('a').forEach(fix);
        }
      }
    }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
  },{once:true});
  window.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a) return;
    const dest=link(a);
    if(!dest) return;
    fix(a);
    e.stopImmediatePropagation();
    if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button!==0) return;
    e.preventDefault();
    location.assign(new URL(dest,base));
  },true);
})();
