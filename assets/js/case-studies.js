(() => {
 const links=[...document.querySelectorAll('.chapters a')];
 if(!links.length)return;
 const nav=links[0].parentElement;
 function mark(){
  const active=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<nav.offsetHeight+65).pop()||links[0];
  if(active.hasAttribute('aria-current'))return;
  links.forEach(a=>a.removeAttribute('aria-current'));active.setAttribute('aria-current','location');
  if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=active.offsetLeft-60;
 }
 addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
})();

/* Worked examples use the original mockup and a fixed 50-minute walk. */
(() => {
 const $=s=>document.querySelector(s);
 const range=$('#price');
 if(range){
  const update=()=>{
   const cost=Number(range.value);
   $('#priceValue').textContent='$'+cost;
   range.setAttribute('aria-valuetext','$'+cost);
   $('#budgetStatus').textContent=cost<30?'$'+(30-cost)+' below the recipient’s minimum.':cost>80?'$'+(cost-80)+' above the recipient’s maximum.':'Within this recipient’s range. Category and comfort still need a separate check.';
  };
  range.addEventListener('input',update);
  $('.budgetDemo .restore').onclick=()=>{range.value=45;update()};update();
 }
 const start=$('#startWalk');
 if(start){
  const update=()=>{
   const minutes=Number(start.value),am=60-minutes,pm=50-am;
   const first='10:'+minutes,last='11:'+String(pm).padStart(2,'0');
   $('#walkFrom').textContent=first+' · Start';$('#walkTo').textContent=last+' · End';
   $('.walkBand').style.setProperty('--am',am*2+'%');
   $('.walkBand span').textContent=am+' min';$('.walkBand b').textContent=pm+' min';
   $('#walkAm').textContent=am*2+'% morning';$('#walkPm').textContent=pm*2+'% noon';
   $('.walkControl output').textContent=first;start.setAttribute('aria-valuetext',first);
   $('#walkStatus').textContent=am===pm?'An even split. The proposed rule leaves this rating unassigned.':am>pm?'Morning gets the rating. '+am+' of 50 minutes fall before 11:00.':'Noon gets the rating. '+pm+' of 50 minutes fall after 11:00.';
   const rows=document.querySelectorAll('#time-example tbody tr');
   [[first,'11:00',am,am*2+'%'],['11:00',last,pm,pm*2+'%']].forEach((row,i)=>row.forEach((text,j)=>rows[i].cells[j+1].textContent=text));
  };
  start.addEventListener('input',update);
  $('.walkClock .restore').onclick=()=>{start.value=40;update()};update();
 }
})();
(() => {
 const group=document.querySelector('.typeCompare');
 if(!group)return;
 const labels=[...group.querySelectorAll('.typeSample span')];
 function measure(){
  const widths=labels.map(node=>Math.round(node.getBoundingClientRect().width));
  const high=Math.max(...widths),low=Math.min(...widths);
  group.style.setProperty('--longest',high+'px');
  labels.forEach((label,i)=>{
   label.parentElement.parentElement.classList.toggle('long',widths[i]===high);
   label.parentElement.nextElementSibling.textContent=widths[i]+' px';
  });
  document.querySelector('.measured').textContent='The longest label takes '+(high-low)+' px more space than the shortest.';
 }
 measure();document.fonts.ready.then(measure);addEventListener('resize',measure);
})();
