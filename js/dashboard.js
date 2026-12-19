document.addEventListener('DOMContentLoaded',()=>{
 const root=document.getElementById('dash');if(!root)return;
 const u=store.get('bryto_session');if(!u){location.href='login.html';return}
 const lessons=c=>modules(c).flatMap(m=>m[1].map(l=>m[0]+': '+l));
 const prog=()=>store.get('bryto_progress',{}),enrolled=()=>store.get('bryto_enrolled',[]);
 const pct=c=>Math.round(((prog()[c.id]||[]).length/lessons(c).length)*100);
 let view='overview',cur=+new URLSearchParams(location.search).get('learn')||0,li=0;
 const items=[['overview','Overview','fa-house'],['learn','My learning','fa-book-open'],['certs','Certificates','fa-award'],['profile','Profile','fa-user']];
 function mine(){return COURSES.filter(c=>enrolled().includes(c.id))}
 function render(){
  const m=mine(),done=m.filter(c=>pct(c)==100);let h='';
  if(view=='overview')h=`<section class="dash-hero"><h1 style="font-size:1.7rem">Welcome, ${u.name.split(' ')[0]}</h1><p>Pick up where you left off.</p></section><div class="grid" style="margin:20px 0"><div class="card"><b>${m.length}</b><p>Enrolled</p></div><div class="card"><b>${done.length}</b><p>Completed</p></div></div><h2>Enrolled courses</h2>${m.length?`<div class="grid">${m.map(c=>`<div class="card"><h3>${c.title}</h3><div class="bar2" style="margin:10px 0"><i style="width:${pct(c)}%"></i></div><p>${pct(c)}% complete</p><button class="btn sm" data-learn="${c.id}">Continue</button></div>`).join('')}</div>`:'<p>You have not enrolled yet. <a href="courses.html" style="color:var(--blue)">Explore courses</a>.</p>'}<h2 style="margin-top:28px">Upcoming lessons</h2><p>${m.length?'Next up: '+lessons(m[0])[(prog()[m[0].id]||[]).length]||'All done':'Enrol to see your schedule.'}</p><h2 style="margin-top:28px">Recent activity</h2><p>${store.get('bryto_activity',[]).slice(-4).reverse().join('<br>')||'No activity yet.'}</p>`;
  if(view=='learn'){const c=COURSES.find(x=>x.id==cur);if(!c||!enrolled().includes(c.id)){h='<h1 style="font-size:1.7rem">My learning</h1>'+(m.length?m.map(c=>`<p><button class="btn o sm" data-learn="${c.id}">${c.title}</button></p>`).join(''):'<p>No courses yet. <a href="courses.html" style="color:var(--blue)">Explore courses</a>.</p>')}
   else{const L=lessons(c),p=prog()[c.id]||[];h=`<h1 style="font-size:1.5rem">${c.title}</h1><div class="bar2" style="margin:10px 0"><i style="width:${pct(c)}%"></i></div><p>${pct(c)}% complete</p><div class="lrn" style="margin-top:14px"><div><div class="video" role="img" aria-label="Video placeholder"><i class="fa fa-circle-play"></i></div><h3 style="margin:12px 0">${L[li]}</h3><button class="btn o sm" id="prev" ${li?'':'disabled'}>Previous</button> <button class="btn sm" id="comp">${p.includes(li)?'Completed':'Mark complete'}</button> <button class="btn o sm" id="next" ${li<L.length-1?'':'disabled'}>Next</button></div><div class="card lessons" style="padding:8px">${L.map((l,k)=>`<button data-li="${k}" class="${k==li?'cur ':''}${p.includes(k)?'done':''}">${l}</button>`).join('')}</div></div>`}}
  if(view=='certs')h='<h1 style="font-size:1.7rem">Certificates</h1>'+(done.length?done.map(c=>`<div class="card" style="margin-top:12px"><h3>Certificate of completion</h3><p>${u.name} completed ${c.title}. (Demo certificate, not accredited.)</p></div>`).join(''):'<p>Complete a course to earn a certificate of completion.</p>');
  if(view=='profile')h=`<h1 style="font-size:1.7rem">Profile settings</h1><form id="pf" style="max-width:420px"><label>Full name<input name="n" value="${u.name}"></label><label>Phone<input name="p" value="${u.phone}"></label><p class="note">Email: ${u.email}</p><button class="btn sm">Save changes</button></form>`;
  document.getElementById('dmain').innerHTML=h;
  document.querySelectorAll('.dside [data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v==view));
 }
 root.innerHTML=`<aside class="dside">${items.map(i=>`<button data-v="${i[0]}"><i class="fa ${i[2]}"></i> ${i[1]}</button>`).join('')}<button id="out"><i class="fa fa-right-from-bracket"></i> Log out</button></aside><main class="dmain" id="dmain"></main>`;
 root.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.v){view=t.dataset.v;render()}
  if(t.dataset.learn){cur=+t.dataset.learn;li=0;view='learn';render()}
  if(t.dataset.li){li=+t.dataset.li;render()}
  if(t.id=='prev'&&li>0){li--;render()}
  if(t.id=='next'){li++;render()}
  if(t.id=='comp'){const p=prog();p[cur]=p[cur]||[];if(!p[cur].includes(li)){p[cur].push(li);store.set('bryto_progress',p);const a=store.get('bryto_activity',[]);a.push('Completed a lesson in '+COURSES.find(c=>c.id==cur).title);store.set('bryto_activity',a);toast('Lesson completed')}render()}
  if(t.id=='out'){localStorage.removeItem('bryto_session');location.href='index.html'}});
 root.addEventListener('submit',e=>{e.preventDefault();const f=e.target;u.name=f.n.value.trim()||u.name;u.phone=f.p.value;store.set('bryto_session',u);toast('Profile saved')});
 if(cur)view='learn';render();
});
