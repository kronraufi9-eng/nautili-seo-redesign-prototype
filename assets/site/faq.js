/* Shared FAQ behaviour: one click toggles, the answer slides open; fires 'faq:resize' while it animates */
(function(){document.querySelectorAll('.nfaq .qa button').forEach(b=>{b.addEventListener('click',()=>{const q=b.closest('.qa'),o=!q.classList.contains('open');q.classList.toggle('open',o);b.setAttribute('aria-expanded',o);
  const t0=performance.now();(function tick(t){document.dispatchEvent(new CustomEvent('faq:resize'));if(t-t0<700)requestAnimationFrame(tick)})(t0)})})})();
