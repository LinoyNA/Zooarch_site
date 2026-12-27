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
// on a phone the sign-up button opens the mail app straight away; on a computer it opens a Gmail draft
if(matchMedia('(pointer:coarse)').matches)for(const a of document.querySelectorAll('.upd .go')){const u=new URL(a.href),g=k=>encodeURIComponent(u.searchParams.get(k)||'');a.href=`mailto:${u.searchParams.get('to')}?subject=${g('su')}&body=${g('body')}`;a.removeAttribute('target')}}
