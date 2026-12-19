const COHORT_START='2027-02-02T09:00:00'; // sample intake date: edit before launch
document.addEventListener('DOMContentLoaded',()=>{
 const pre=document.getElementById('code'),pv=document.getElementById('prev');
 if(pre){const L=['<span class="c">// your first day at BRYTO</span>','<span class="k">const</span> learner = {','  name: <span class="s">"You"</span>,','  track: <span class="s">"Full-Stack"</span>,','  goal: <span class="s">"ship real projects"</span>','};','cohort.<span class="f">join</span>(learner);'];
  const plain=L.map(l=>l.replace(/<[^>]+>/g,''));let li=0,ci=0;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const draw=()=>{pre.innerHTML=L.slice(0,li).join('\n')+(li?'\n':'')+(li<L.length?hl(L[li],ci):'')+'<span class="caret"></span>'};
  const hl=(full,n)=>{let out='',cnt=0,i=0;while(i<full.length&&cnt<n){if(full[i]=='<'){const j=full.indexOf('>',i);out+=full.slice(i,j+1);i=j+1}else{out+=full[i++];cnt++}}return out+(cnt>=n?'</span>'.repeat((out.match(/<span/g)||[]).length-(out.match(/<\/span>/g)||[]).length):'')};
  const step=()=>{if(li>=L.length){pv.classList.add('show');setTimeout(()=>{pv.classList.remove('show');li=0;ci=0;step()},4200);return}
   if(ci<plain[li].length){ci++;draw();setTimeout(step,reduce?0:28)}else{li++;ci=0;draw();setTimeout(step,reduce?0:180)}};
  step()}
 const cd=document.getElementById('cd');
 if(cd){const t=()=>{let d=Math.max(0,new Date(COHORT_START)-Date.now())/1000;const v=[d/86400,d/3600%24,d/60%60,d%60].map(x=>String(Math.floor(x)).padStart(2,'0'));cd.querySelectorAll('b').forEach((b,i)=>b.textContent=v[i])};t();setInterval(t,1000)}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,end=+el.dataset.n;let n=0;const s=end/50,i=setInterval(()=>{n+=s;if(n>=end){n=end;clearInterval(i)}el.textContent=Math.round(n).toLocaleString()+(el.dataset.s||'')},30);co.unobserve(el)}),{threshold:.6});
 document.querySelectorAll('[data-n]').forEach(e=>co.observe(e));
});
