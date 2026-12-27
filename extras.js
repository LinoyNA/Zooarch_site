// Google Analytics loads only after the visitor accepts. The choice stays on the visitor's device.
{const ID='G-SHNM9NC6ZZ',KEY='zk-cookies';let box=null;
const get=()=>{try{return localStorage.getItem(KEY)}catch{return null}},set=v=>{try{localStorage.setItem(KEY,v)}catch{}};
const load=()=>{if(window.gtag)return;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',ID);
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s)};
const wipe=()=>{for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(!/^_g(a|id|at)/.test(n))continue;for(const d of['',location.hostname,'.'+location.hostname.replace(/^www\./,'')])document.cookie=`${n}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${d?';domain='+d:''}`}};
const ask=()=>{if(box)return;box=document.createElement('div');box.className='ck';box.setAttribute('role','region');box.setAttribute('aria-label','Cookies');
 box.innerHTML='<p>May we use Google Analytics cookies to see which pages people read? The site works either way. <a href="/privacy.html">Privacy</a></p><div><button type="button" data-v="no">Decline</button><button type="button" data-v="yes">Accept</button></div>';
 box.addEventListener('click',e=>{const v=e.target.dataset?.v;if(!v)return;const had=!!window.gtag;set(v);box.remove();box=null;if(v==='yes')load();else{wipe();if(had)location.reload()}});document.body.append(box)};
const c=get();if(c==='yes')load();else if(c!=='no')ask();
document.addEventListener('click',e=>{if(e.target.closest?.('[data-cookies]'))ask()});
// e-mail sign-up with the activity book as a gift. "mailer" in /shop.json is the Google script that emails the book; while it is empty, sign-ups go to the author through Web3Forms.
const GIFT='/gift/zooarch-activity-book.pdf',SEEN='zk-gift',here=k=>{try{return+localStorage.getItem(k)||0}catch{return 0}},keep=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const post=async(u,o)=>{const s=new AbortController(),t=setTimeout(()=>s.abort(),25000);try{const r=await fetch(u,{method:'POST',signal:s.signal,...o});return r.ok&&(await r.json()).success===true}catch{return false}finally{clearTimeout(t)}};
const join=(f,done)=>f.addEventListener('submit',async e=>{e.preventDefault();const b=f.querySelector('[type=submit]'),bad=f.querySelector('.bad'),t=b.textContent,data=new FormData(f);b.disabled=true;b.textContent='Sending';bad.textContent='';
 let mailed=false;try{const m=(await fetch('/shop.json',{cache:'no-cache'}).then(r=>r.json())).mailer;if(m&&!data.get('botcheck'))mailed=await post(m,{body:JSON.stringify({do:'gift',email:data.get('email')})})}catch{}
 const ok=mailed||await post('https://api.web3forms.com/submit',{body:data,headers:{Accept:'application/json'}});b.disabled=false;b.textContent=t;
 if(!ok){bad.innerHTML='That did not go through. Try again, or write to <a href="mailto:na.zooarch@gmail.com?subject=Updates">na.zooarch@gmail.com</a>.';return}
 keep(SEEN,Date.now()+31536e7);f.hidden=true;done.innerHTML=(mailed?'Thank you! The activity book is on its way to your email.':'Thank you! Here is your activity book.')+' <a class="get" href="'+GIFT+'" download>Download it now</a>';done.focus({preventScroll:true})});
const f=document.querySelector('.upd form');if(f){join(f,f.nextElementSibling);
 // the gift bubble: once, after some reading, never on top of the cookie question or the sign-up area
 if(Date.now()>here(SEEN)){const t0=Date.now(),near=()=>{const r=f.closest('.upd').getBoundingClientRect();return r.top<innerHeight&&r.bottom>0};let g=null;
  const close=()=>{keep(SEEN,Date.now()+2592e6);g?.remove();removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};
  const show=()=>{g=document.createElement('aside');g.className='gift';g.setAttribute('aria-label','Free activity book');
   g.innerHTML='<button type="button" class="gx" aria-label="Close">×</button><img src="/images/activity-book.webp" width="360" height="300" alt=""><div><h3>A gift for young diggers</h3><p>Sign up for news and get a printable activity book, free.</p></div><form><label for="gm">Your email</label><input id="gm" type="email" name="email" autocomplete="email" required><button type="submit">Get the activity book</button><input type="hidden" name="access_key" value="'+f.elements.access_key.value+'"><input type="hidden" name="subject" value="'+f.elements.subject.value+'"><input type="checkbox" name="botcheck" style="display:none" tabindex="-1" aria-hidden="true"><p class="bad" role="alert"></p><p class="fine">For adults: kids, please ask a parent. Leave at any time. <a href="/privacy.html">Privacy</a></p></form><p class="done" role="status" tabindex="-1"></p>';
   document.body.append(g);join(g.querySelector('form'),g.querySelector('.done'));g.querySelector('.gx').addEventListener('click',close);addEventListener('keydown',esc)};
  const tick=setInterval(()=>{if(Date.now()<here(SEEN))return clearInterval(tick);if(Date.now()-t0>12000&&scrollY>innerHeight*.8&&!box&&!near()&&!document.hidden){clearInterval(tick);show()}},1000);
  addEventListener('scroll',()=>{if(g)g.classList.toggle('off',near()&&!g.contains(document.activeElement))},{passive:true})}}}
