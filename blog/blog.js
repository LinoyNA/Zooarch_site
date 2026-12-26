// the skeleton walks as the page scrolls; everything else is plain HTML
{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let q=0;
const step=()=>{q=0;for(const w of document.querySelectorAll('.walk')){if(!w.offsetParent)continue;const p=Math.min(1,scrollY/innerHeight),d=w.classList.contains('flip')?1:-1;w.style.transform=`translate3d(${(p*-26).toFixed(2)*1}vw,0,0)`.replace(/\((-?[\d.]+)vw/,(m,v)=>`(${d<0?v:-v}vw`)}};
if(!calm){addEventListener('scroll',()=>{q||(q=requestAnimationFrame(step))},{passive:true});step()}
// on a phone the order button opens the mail app straight away; on a computer it opens a Gmail draft
if(matchMedia('(pointer:coarse)').matches)for(const a of document.querySelectorAll('.cta-btn')){const u=new URL(a.href);if(u.hostname!=='mail.google.com')continue;const g=k=>encodeURIComponent(u.searchParams.get(k)||'');a.href=`mailto:${u.searchParams.get('to')}?subject=${g('su')}&body=${g('body')}`;a.removeAttribute('target')}}
