(() => {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia && window.matchMedia('(max-width: 650px)').matches;
  if (reduce) return;

  const atmosphere = document.createElement('div');
  atmosphere.className = 'v19-atmosphere';
  atmosphere.setAttribute('aria-hidden', 'true');
  const particleCount = mobile ? 9 : 18;
  const bokehCount = mobile ? 4 : 8;
  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('i');
    p.className = 'v19-particle';
    p.style.cssText = `--x:${Math.random()*100}%;--s:${3+Math.random()*5}px;--o:${.18+Math.random()*.32};--d:${16+Math.random()*18}s;--delay:${-Math.random()*28}s;--drift:${-35+Math.random()*70}px`;
    atmosphere.appendChild(p);
  }
  for (let i = 0; i < bokehCount; i++) {
    const b = document.createElement('i');
    b.className = 'v19-bokeh';
    b.style.cssText = `--x:${Math.random()*100}%;--y:${Math.random()*100}%;--s:${34+Math.random()*65}px;--d:${8+Math.random()*9}s;--delay:${-Math.random()*12}s`;
    atmosphere.appendChild(b);
  }
  document.body.appendChild(atmosphere);

  document.querySelectorAll('.v13-names,.v14-feature h2,.v15-date').forEach(el => el.classList.add('v19-shimmer'));

  const images = [...document.querySelectorAll('.v17-ritual-image')];
  let raf = 0;
  const parallax = () => {
    raf = 0;
    if (mobile || document.hidden) return;
    for (const img of images) {
      const rect = img.getBoundingClientRect();
      if (rect.bottom < -100 || rect.top > innerHeight + 100) continue;
      const offset = Math.max(-7, Math.min(7, (rect.top + rect.height/2 - innerHeight/2) * -0.012));
      img.style.transform = `translate3d(0,${offset}px,0) scale(1.025)`;
    }
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(parallax); }, {passive:true});
  addEventListener('resize', () => { if (!raf) raf = requestAnimationFrame(parallax); }, {passive:true});
  parallax();

  const countdown = document.getElementById('countdownGrid');
  if (countdown) {
    const animateDigits = () => countdown.querySelectorAll('.cd-num').forEach(el => {
      if (el.dataset.v19Value === el.textContent) return;
      el.dataset.v19Value = el.textContent;
      el.classList.remove('v19-count-tick');
      void el.offsetWidth;
      el.classList.add('v19-count-tick');
    });
    new MutationObserver(animateDigits).observe(countdown, {subtree:true,childList:true,characterData:true});
    animateDigits();
  }
})();
