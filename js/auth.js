document.addEventListener('DOMContentLoaded',()=>{
 const setErr=(f,n,m)=>{const e=f.querySelector(`[data-err="${n}"]`);if(e)e.textContent=m||''};
 document.querySelectorAll('.pw button').forEach(b=>b.addEventListener('click',()=>{const i=b.previousElementSibling;i.type=i.type=='password'?'text':'password';b.setAttribute('aria-label',i.type=='password'?'Show password':'Hide password')}));
 const rf=document.getElementById('registerForm');
 rf&&rf.addEventListener('submit',e=>{e.preventDefault();const v=n=>rf.elements[n].value.trim();let bad=0;
  const chk=(n,ok,m)=>{setErr(rf,n,ok?'':m);if(!ok)bad=1};
  chk('name',v('name').length>=3,'Enter your full name.');chk('email',validEmail(v('email')),'Enter a valid email address.');chk('phone',/^[+\d][\d\s-]{9,14}$/.test(v('phone')),'Enter a valid phone number.');chk('password',rf.elements.password.value.length>=8,'Use at least 8 characters.');chk('confirm',rf.elements.confirm.value===rf.elements.password.value,'Passwords do not match.');
  if(bad)return;const u=store.get('bryto_users',[]);if(u.some(x=>x.email==v('email').toLowerCase())){setErr(rf,'email','This email is already registered.');return}
  u.push({name:v('name'),email:v('email').toLowerCase(),phone:v('phone'),password:rf.elements.password.value});store.set('bryto_users',u);
  rf.insertAdjacentHTML('beforeend','<div class="ok">Demo account created. Redirecting to login...</div>');setTimeout(()=>location.href='login.html',1200)});
 const lf=document.getElementById('loginForm');
 lf&&lf.addEventListener('submit',e=>{e.preventDefault();const em=lf.elements.email.value.trim().toLowerCase(),pw=lf.elements.password.value;setErr(lf,'email',validEmail(em)?'':'Enter a valid email address.');setErr(lf,'password',pw?'':'Enter your password.');if(!validEmail(em)||!pw)return;
  const u=store.get('bryto_users',[]).find(x=>x.email==em&&x.password==pw);if(!u){setErr(lf,'password','Email or password is incorrect. Register first if you are new.');return}
  store.set('bryto_session',{name:u.name,email:u.email,phone:u.phone});toast('Welcome back, '+u.name.split(' ')[0]);setTimeout(()=>location.href='dashboard.html',800)});
 const fp=document.getElementById('forgot');fp&&fp.addEventListener('click',e=>{e.preventDefault();toast('Password reset needs a backend. Not available in this demo.')});
 const cf=document.getElementById('contactForm');
 cf&&cf.addEventListener('submit',e=>{e.preventDefault();let bad=0;['name','email','subject','message'].forEach(n=>{const v=cf.elements[n].value.trim(),ok=n=='email'?validEmail(v):v.length>=(n=='message'?10:2);setErr(cf,n,ok?'':'Please complete this field correctly.');if(!ok)bad=1});
  if(!bad){cf.reset();toast('Demo only: your message was validated but not sent. A backend is needed for delivery.')}});
});
