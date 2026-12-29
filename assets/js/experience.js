// The five role descriptions from the published expanded Framer variants.
(() => {
  const jobs = new Map([
    ['Web & Experience Designer','Designed and launched the organization’s website and digital experience, translating its educational mission into a clear brand, information architecture, and accessible online presence.'],
    ['Experience Designer & Marketing Assistant','Designed educational experiences, visual materials, and community outreach initiatives while supporting marketing and communication for early childhood programs.'],
    ['Teaching Assistant','Supported Experience Design courses through student mentoring, project feedback, critique sessions, and design research guidance.'],
    ['Service Experience Designer / Researcher','Conducted user and market research to identify customer needs and service pain points, then developed experience strategies to improve the overall customer journey.'],
    ['Web Experience Designer','Improved digital customer experiences through website design, content organization, and campaign planning, connecting online interactions with in-store customer needs.']
  ]);
  const selector = '#about [data-framer-name="Experience list"]';
  const refresh = () => {
    for (const title of document.querySelectorAll(selector+' h6')) {
      const name = title.textContent.trim(), text = jobs.get(name);
      const heading = title.closest('[data-framer-name="Main wrapper"]');
      const row = heading?.parentElement;
      if (!row || !text) continue;
      row.removeAttribute('tabindex');
      row.removeAttribute('data-highlight');
      row.setAttribute('data-experience','static');
      if (row.querySelector(':scope > .role-description')) continue;
      const p=document.createElement('p');
      p.className='role-description';
      p.textContent=text;
      heading.after(p);
    }
  };
  function mount() {
    const root = document.getElementById('main');
    if(!root) return;
    refresh();
    const observer = new MutationObserver(records=>{
      if(records.some(r=>r.target.closest?.(selector)||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches(selector)||n.querySelector(selector))))) refresh();
    });
    observer.observe(root,{childList:true,subtree:true});
    window.addEventListener('resize',refresh,{passive:true});
  }
  for(const type of ['click','pointerdown','pointerup','keydown']) {
    window.addEventListener(type,e=>{
      if(e.target.closest?.('[data-experience="static"]')) e.stopPropagation();
    },true);
  }
  if(document.readyState==='complete')mount();
  else window.addEventListener('load',mount,{once:true});
})();
