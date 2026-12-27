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
// e-mail sign-up: sends the address without leaving the page
const f=document.querySelector('.upd form');if(f)f.addEventListener('submit',async e=>{e.preventDefault();const b=f.querySelector('button'),bad=f.querySelector('.bad'),t=b.textContent;b.disabled=true;b.textContent='Sending';bad.textContent='';
 const stop=new AbortController(),clock=setTimeout(()=>stop.abort(),15000);let ok=false;
 try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'},signal:stop.signal});ok=r.ok&&(await r.json()).success===true}catch{}
 clearTimeout(clock);b.disabled=false;b.textContent=t;
 if(ok){const d=f.nextElementSibling;f.hidden=true;d.textContent='Thank you, you are on the list.';d.focus()}
 else bad.innerHTML='That did not go through. Try again, or write to <a href="mailto:na.zooarch@gmail.com?subject=Updates">na.zooarch@gmail.com</a>.'})}
