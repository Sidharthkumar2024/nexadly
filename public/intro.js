// Runs in the head, so the opening is there from the first paint. Not shown for reduced motion,
// for links to a section, on back/forward, or when moving around inside the site.
(()=>{const nav=performance.getEntriesByType('navigation')[0]?.type,inside=document.referrer.startsWith(location.origin+'/')&&nav!=='reload';
if(!location.hash&&!inside&&nav!=='back_forward'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('has-intro');history.scrollRestoration='manual';}})();
