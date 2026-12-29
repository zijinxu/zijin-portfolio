/* Match the Framer pointer between full page loads and each standalone case. */
(() => {
  const root = document.documentElement;
  const framer = !!document.querySelector('meta[name=generator][content^=Framer], [data-framer-hydrate-v2]');
  const fine = matchMedia('(any-pointer:fine)');
  const key = 'zijin:cursor-position';
  let dot, point, active = false;
  function hide() {
    root.classList.remove('dot-active');
    if (dot) dot.hidden = true;
    active = false;
  }
  function paint(x,y) {
    if (!dot) {
      dot = document.createElement('div');
      dot.id = 'case-pointer';
      dot.setAttribute('aria-hidden','true');
      document.body.append(dot);
    }
    dot.style.transform = 'translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)';
    if (!active) {
      active = true;
      dot.hidden = false;
      root.classList.add('dot-active');
    }
  }
  function restore() {
    try {
      const last = JSON.parse(sessionStorage.getItem(key));
      sessionStorage.removeItem(key);
      if (!last || (!last.x && !last.y) || !fine.matches || Date.now()-last.time>10000 ||
          last.x<0 || last.y<0 || last.x>=innerWidth || last.y>=innerHeight) return;
      point=last;
      if(!framer) paint(last.x,last.y);
    } catch {}
  }
  function track(e) {
    if (e.pointerType && e.pointerType !== 'mouse') {point=null;hide();return}
    if (!e.clientX && !e.clientY) return;
    point={x:e.clientX,y:e.clientY};
    if (framer || !fine.matches) return;
    paint(point.x,point.y);
  }
  function remember() {
    if(!point || (!point.x && !point.y)) return;
    try { sessionStorage.setItem(key,JSON.stringify({...point,time:Date.now()})) } catch {}
  }
  window.addEventListener('pointermove',track,{capture:true,passive:true});
  window.addEventListener('pointerdown',e=>{track(e);remember()},{capture:true,passive:true});
  window.addEventListener('pagehide',()=>{if(!framer)remember();hide()});
  window.addEventListener('pageshow',e=>{if(e.persisted)restore()});
  document.documentElement.addEventListener('pointerleave',()=>{point=null;hide()});
  window.addEventListener('blur',hide);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()});
  fine.addEventListener?.('change',hide);
  restore();
  if (framer) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !window.IntersectionObserver || !Element.prototype.animate) return;
  // Sample the homepage spring, with stiffness 400, damping 58 and unit mass.
  const a=(-58+Math.sqrt(58*58-1600))/2, b=-58-a;
  const frames = new Map(), playing = new Map();
  function spring(distance, blur) {
    const key = distance + '/' + blur;
    if (!frames.has(key)) {
      const series = Array.from({length:49},(_,i)=>{
        const t = i/60, rest = i===48 ? 0 : (b*Math.exp(a*t)-a*Math.exp(b*t))/(b-a);
        const frame={opacity:Math.max(.001,1-rest),transform:'translateY('+(distance*rest)+'px)'};
        if(blur) frame.filter='blur('+(2*rest)+'px)';
        return frame;
      });
      frames.set(key,series);
    }
    return frames.get(key);
  }
  const lead = '.st-hero h1, .vw-intro h1, .barhead, .st-hero .one, .vw-intro>p, .st-kicker, .st-hero .back, .vw-intro .back, .vw-index';
  const content = '.st-cover,.st-meta,.projectBrief,.st-sec .st-wrap > :not(.plates,.realScreens),.plates>.plate,.realScreens>figure,.vw-head,.visualStory>:not(.plates),.vw-also>a,.tile,.next,.visual-cover';
  const items=[...document.querySelectorAll(lead+','+content)].filter(el=>!el.parentElement.closest(content));
  const jump=location.hash ? document.getElementById(location.hash.slice(1)) : null;
  function finish(el) {
    const userAnimation=playing.get(el);
    if(userAnimation){userAnimation.cancel();playing.delete(el)}
  }
  function show(el,order) {
    if(reduce.matches || el.matches(':focus-within') || document.hidden) return;
    const heading=el.matches(lead);
    const up=el.matches('.st-kicker,.one,.back,.vw-intro>p,.vw-index');
    const delay=el.matches('.back,.st-kicker,h1,.barhead')?0:el.matches('.st-cover,.one,.vw-intro>p')?100:Math.min(order*70,210);
    const dy=up?-20:heading||el.matches('.st-cover,.studyHead,.chapterLead,.vw-head')?20:30;
    const motion=el.animate(spring(dy,el.matches('h1,.one,.vw-intro>p')),{duration:800,delay,fill:'backwards',easing:'linear'});
    playing.set(el,motion);
    motion.onfinish=()=>playing.delete(el);
  }
  const visualLanding=jump?.classList?.contains("vw-project");
  let initialBatch=true;
  const observer=new IntersectionObserver(entries=>{
    let n=0;
    for(const {target:el,isIntersecting,boundingClientRect:r} of entries) {
      if(!isIntersecting) continue;
      observer.unobserve(el);
      if (r.bottom<1) continue;
      if (jump && initialBatch && !visualLanding && r.top<innerHeight) continue;
      if (jump && el.contains(jump)) continue;
      show(el,n++);
    }
    initialBatch=false;
  },{rootMargin:'0px 0px 36px 0px'});
  const atStart = !jump && scrollY<8;
  items.forEach(el=>{
    if(atStart && el.getBoundingClientRect().top<innerHeight) show(el,0);
    else observer.observe(el);
  });
  document.addEventListener('focusin',e=>{for(const [el] of playing)if(el.contains(e.target))finish(el)});
  const cancel=()=>{for(const [el] of playing)finish(el)};
  window.addEventListener('hashchange',cancel);
  window.addEventListener('pagehide',cancel);
  reduce.addEventListener?.('change',()=>{if(reduce.matches){observer.disconnect();cancel()}});
})();
