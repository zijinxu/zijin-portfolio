// Bind the portfolio's own case pages to the published Framer components,
// including the pair Framer appends when the gallery enters the viewport.
(() => {
 const paths = new Map([
  ['beea-bilingual-early-educators-alliance','projects/beea.html'],
  ['folira','projects/pawpath.html'],
  ['folira-copy','projects/rhythm-of-healing.html'],
  ['folira-copy-copy','projects/giftly.html'],
  ['folira-copy-copy-copy','projects/efficiency-house.html'],
  ['feas-future-employability-assurance-system','projects/feas.html'],
  ['visual-work/gallery','projects/visual-work.html'],
  ['visual-work/gallery/boundless','projects/boundless.html'],
  ['visual-work/gallery/schrodingers-people','projects/schrodingers-people.html'],
  ['visual-work/gallery/interstellar-survival-era','projects/interstellar-survival-era.html'],
  ['contact','contact.html']
 ]);
 const match = a => {
  const url = a.getAttribute('href') || '';
  if(a.dataset.caseLink) return a.dataset.caseLink;
  if(a.textContent.trim()==='Contact me')return 'contact.html';
  if(location.protocol==='file:' && (url==='./'||url.startsWith('./#')))return 'index.html'+url.slice(2);
  if(url.startsWith('mailto:') && a.textContent.trim()==='My Resume')return 'assets/resume.pdf';
  if(url.startsWith('https://xu.zijin2001@'))return 'contact.html';
  if(url.startsWith('https://lunisdesign.com'))return 'index.html';
  if(url.startsWith('tel:'))return 'tel:+16264938687';
  const target = url.replace(/^https:\/\/xuzijinnnn\.framer\.website\//,'').replace(/^\.?\//,'').replace(/\/$/,'');
  return paths.get(target);
 };
 const bind = a => {
  const href = match(a);
  if(!href)return;
  a.dataset.caseLink=href;
  if(a.getAttribute('href')!==href)a.setAttribute('href',href);
 };
 const init = () => {
  // The second row of projects arrives after the browser has followed the hash.
  // Keep Visual Work in view until the grid is complete or the visitor takes over.
  const work = document.getElementById('works');
  if(location.hash==='#visual-work' && work && window.ResizeObserver){
    const inputs = new AbortController();
    const stop = () => { sizes.disconnect(); inputs.abort(); };
    const sizes = new ResizeObserver(()=>{
      const visual = document.getElementById('visual-work');
      if(!visual || location.hash!=='#visual-work') return stop();
      if(Math.abs(visual.getBoundingClientRect().top)>1)
        visual.scrollIntoView({block:'start',behavior:'instant'});
      if(document.getElementById('home-eye-path')) stop();
    });
    for(const type of ['wheel','pointerdown','touchstart','keydown','hashchange','pagehide'])
      window.addEventListener(type,stop,{signal:inputs.signal,passive:true});
    sizes.observe(work);
  }
  document.querySelectorAll('a').forEach(bind);
  const watcher = new MutationObserver(records=>{
   for(const r of records){
    if(r.type==='attributes'){bind(r.target);continue}
    for(const n of r.addedNodes)if(n.nodeType===1){
     if(n.matches('a'))bind(n);
     n.querySelectorAll('a').forEach(bind);
    }
   }
  });
  watcher.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
 };
 document.addEventListener('DOMContentLoaded',init,{once:true});
 window.addEventListener('click',e=>{
  const a=e.target.closest('a');
  const contact=!a && e.target.closest('[data-framer-name="Contact me"],p,button,[role="button"]')?.textContent.trim()==='Contact me';
  const dest=a?match(a):contact?'contact.html':null;
  if(!dest)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(e.detail>0 && (e.clientX||e.clientY)) {
    try{sessionStorage.setItem('zijin:cursor-position',JSON.stringify({x:e.clientX,y:e.clientY,time:Date.now()}))}catch{}
  }
  if(e.metaKey||e.ctrlKey||e.shiftKey||dest==='assets/resume.pdf')window.open(dest,'_blank','noopener');
  else location.assign(dest);
 },true);
})();

