/* "Page not found" caveman animation (404.html). One loop is 8.2 seconds:
   1. 0.0–1.8 s  looks at the two loose cables
   2. 1.8–3.2 s  sparks as the plugs come close
   3. 3.2–4.8 s  pushes the plugs together
   4. 4.8–5.9 s  electric shock
   5. 5.9–6.8 s  thrown up in the air
   6. 6.8–8.2 s  sits dazed, then stands up again
   Clicking the caveman jumps straight to the shock. Offline (sw.js), the text says "No internet connection". With "reduce motion" turned on, he just stands still. */
(function () {
  const LOOP_DURATION = 8.2;
  let startTime = null;
  let timeOffset = 0;

  const $ = id => document.getElementById(id);
  const caveman = $('caveman-character'), cavemanShadow = $('caveman-shadow'), headGroup = $('head-group');
  const armLeft = $('arm-left'), armRight = $('arm-right'), legLeft = $('leg-left'), legRight = $('leg-right');
  const eyesNormal = $('eyes-normal'), eyesShock = $('eyes-shock'), eyesDazed = $('eyes-dazed');
  const mouthNormal = $('mouth-normal'), mouthShock = $('mouth-shock'), shockHair = $('shock-hair');
  const dizzyStars = $('dizzy-stars'), star1 = $('star-1'), star2 = $('star-2'), star3 = $('star-3');
  const shockEffects = $('shock-effects'), shockJaggedRing = $('shock-jagged-ring'), plugSparks = $('plug-sparks');
  const cableLeftPath = $('cable-left-path'), cableRightPath = $('cable-right-path'), plugLeft = $('plug-left'), plugRight = $('plug-right');
  if (!caveman) return;

  /* Shown by the offline copy (sw.js) when there is no internet: say so, offer "Try again",
     and open the page again by itself as soon as the connection is back. */
  if (document.body.dataset.offline === '1') {
    document.title = 'No internet connection';
    const title = document.querySelector('.lost-title'), sub = document.querySelector('.lost-subtitle'), btn = document.querySelector('.home-button');
    if (title) title.textContent = 'No internet connection';
    if (sub) sub.textContent = 'Check your Wi-Fi or mobile data. The page opens again by itself when you are back online.';
    if (btn) { btn.textContent = 'Try again'; btn.setAttribute('href', location.href); btn.addEventListener('click', e => { e.preventDefault(); location.reload(); }); }
    addEventListener('online', () => setTimeout(() => location.reload(), 800));
  }

  const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
  const easeInOut = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  /* the two cables, ending at the plugs */
  function updateCables(lx, ly, lRot, rx, ry, rRot) {
    const lCtrlX = (138 + lx) * 0.5, lCtrlY = Math.max(233, ly + 28);
    cableLeftPath.setAttribute('d', `M 138 233 Q ${lCtrlX.toFixed(1)} ${lCtrlY.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)}`);
    plugLeft.setAttribute('transform', `translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${lRot.toFixed(1)})`);
    const rCtrlX = (412 + rx) * 0.5, rCtrlY = Math.max(233, ry + 28);
    cableRightPath.setAttribute('d', `M 412 233 Q ${rCtrlX.toFixed(1)} ${rCtrlY.toFixed(1)} ${rx.toFixed(1)} ${ry.toFixed(1)}`);
    plugRight.setAttribute('transform', `translate(${rx.toFixed(1)}, ${ry.toFixed(1)}) rotate(${rRot.toFixed(1)})`);
  }

  /* draws the scene at time t (seconds into the loop) */
  function draw(t) {
    let cx = 280, cy = 182, cRot = 0, headX = 0, headY = -32, headRot = 0;
    let armLRot = 24, armRRot = -24, legLRot = 0, legRRot = 0;
    let lx = 250, ly = 198, lRot = 0, rx = 310, ry = 198, rRot = 0;
    let showNormalEyes = 1, showShockEyes = 0, showDazedEyes = 0, showShockHair = 0;
    let showShockEffects = 0, showPlugSparks = 0, showDizzyStars = 0, shadowScale = 1;

    if (t < 1.8) {                       // 1. curious
      const p = easeInOut(t / 1.8);
      cy = 182 + Math.sin(p * Math.PI) * 2;
      headRot = Math.sin(p * Math.PI * 2) * 7;
      armLRot = lerp(35, -8, p); armRRot = lerp(-35, 8, p);
      lx = lerp(246, 266, p); rx = lerp(314, 294, p);
      ly = 196 - Math.sin(p * Math.PI) * 6; ry = 196 - Math.sin(p * Math.PI) * 6;
    } else if (t < 3.2) {                // 2. sparks
      const p = (t - 1.8) / 1.4, pulse = Math.sin(p * Math.PI * 3), dist = 12 - Math.abs(pulse) * 6;
      lx = 280 - dist; rx = 280 + dist; ly = 192; ry = 192;
      armLRot = -12 + pulse * 6; armRRot = 12 - pulse * 6;
      headRot = pulse * 5; headY = -32 + Math.abs(pulse) * 2;
      showPlugSparks = Math.abs(pulse) > 0.45 ? 1 : 0;
      plugSparks.setAttribute('transform', `translate(280, 192) scale(${(0.75 + Math.random() * 0.5).toFixed(2)}) rotate(${(Math.random() * 60).toFixed(0)})`);
    } else if (t < 4.8) {                // 3. pushing the plugs together
      const p = (t - 3.2) / 1.6, vib = p * 2.2 * Math.sin(t * 55);
      cx = 280 + vib; cy = 182 + p * 3; headY = -32 + p * 2;
      armLRot = lerp(-12, -26, easeInOut(p)); armRRot = lerp(12, 26, easeInOut(p));
      lx = lerp(272, 277, easeInOut(p)) + vib; rx = lerp(288, 283, easeInOut(p)) + vib; ly = 190; ry = 190;
      if (p > 0.65 && Math.random() > 0.4) {
        showPlugSparks = 1;
        plugSparks.setAttribute('transform', `translate(280, 190) scale(${(0.9 + Math.random() * 0.4).toFixed(2)})`);
      }
    } else if (t < 5.9) {                // 4. shock
      cx = 280 + (Math.random() - 0.5) * 9; cy = 175 + (Math.random() - 0.5) * 7;
      armLRot = 122 + (Math.random() - 0.5) * 14; armRRot = -122 + (Math.random() - 0.5) * 14;
      legLRot = 34 + (Math.random() - 0.5) * 10; legRRot = -34 + (Math.random() - 0.5) * 10;
      showNormalEyes = 0; showShockEyes = 1; showShockHair = 1; showShockEffects = 1;
      const auraScale = 0.92 + Math.random() * 0.22;
      shockEffects.setAttribute('transform', `translate(${(280 - 280 * auraScale).toFixed(1)}, ${(172 - 172 * auraScale).toFixed(1)}) scale(${auraScale.toFixed(2)})`);
      shockJaggedRing.setAttribute('opacity', (0.45 + Math.random() * 0.45).toFixed(2));
      lx = 248 + (Math.random() - 0.5) * 6; ly = 212; lRot = -25;
      rx = 312 + (Math.random() - 0.5) * 6; ry = 212; rRot = 25;
      shadowScale = 0.85;
    } else if (t < 6.8) {                // 5. thrown up
      const p = (t - 5.9) / 0.9, arc = Math.sin(p * Math.PI);
      cy = 182 - arc * 150; cRot = Math.sin(p * Math.PI * 2) * 14;
      armLRot = 142 + Math.sin(t * 28) * 12; armRRot = -142 - Math.sin(t * 28) * 12;
      legLRot = 42 + Math.cos(t * 24) * 10; legRRot = -42 - Math.cos(t * 24) * 10;
      showNormalEyes = 0; showShockEyes = 1; showShockHair = 1;
      lx = 232; ly = 230; lRot = 12; rx = 328; ry = 230; rRot = -12;
      shadowScale = Math.max(0.25, 1 - arc * 0.72);
    } else {                             // 6. dazed, then up again
      const p = (t - 6.8) / 1.4;
      if (p < 0.65) {
        const slumpP = p / 0.65;
        cy = 202 + Math.sin(slumpP * Math.PI) * 2; headY = -28; headRot = Math.sin(t * 6) * 8;
        armLRot = 40; armRRot = -40; legLRot = 68; legRRot = -68;
        showNormalEyes = 0; showDazedEyes = 1; showDizzyStars = 1;
        const a1 = t * 5, a2 = a1 + 2.1, a3 = a1 + 4.2;
        star1.setAttribute('transform', `translate(${(Math.cos(a1) * 22).toFixed(1)}, ${(-30 + Math.sin(a1) * 6).toFixed(1)})`);
        star2.setAttribute('transform', `translate(${(Math.cos(a2) * 22).toFixed(1)}, ${(-30 + Math.sin(a2) * 6).toFixed(1)})`);
        star3.setAttribute('transform', `translate(${(Math.cos(a3) * 22).toFixed(1)}, ${(-30 + Math.sin(a3) * 6).toFixed(1)})`);
        lx = 232; ly = 230; lRot = 12; rx = 328; ry = 230; rRot = -12;
        shadowScale = 1.15;
      } else {
        const standP = easeInOut((p - 0.65) / 0.35);
        cy = lerp(202, 182, standP); headY = lerp(-28, -32, standP);
        armLRot = lerp(40, 35, standP); armRRot = lerp(-40, -35, standP);
        legLRot = lerp(68, 0, standP); legRRot = lerp(-68, 0, standP);
        lx = lerp(232, 246, standP); ly = lerp(230, 196, standP); lRot = lerp(12, 0, standP);
        rx = lerp(328, 314, standP); ry = lerp(230, 196, standP); rRot = lerp(-12, 0, standP);
        shadowScale = lerp(1.15, 1, standP);
      }
    }

    caveman.setAttribute('transform', `translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${cRot.toFixed(1)})`);
    headGroup.setAttribute('transform', `translate(${headX.toFixed(1)}, ${headY.toFixed(1)}) rotate(${headRot.toFixed(1)})`);
    armLeft.setAttribute('transform', `translate(-19, -8) rotate(${armLRot.toFixed(1)})`);
    armRight.setAttribute('transform', `translate(19, -8) rotate(${armRRot.toFixed(1)})`);
    legLeft.setAttribute('transform', `translate(-10, 20) rotate(${legLRot.toFixed(1)})`);
    legRight.setAttribute('transform', `translate(10, 20) rotate(${legRRot.toFixed(1)})`);
    cavemanShadow.setAttribute('rx', (34 * shadowScale).toFixed(1));
    cavemanShadow.setAttribute('ry', (6 * shadowScale).toFixed(1));
    eyesNormal.setAttribute('opacity', showNormalEyes);
    eyesShock.setAttribute('opacity', showShockEyes);
    eyesDazed.setAttribute('opacity', showDazedEyes);
    mouthNormal.setAttribute('opacity', showShockEyes ? 0 : 1);
    mouthShock.setAttribute('opacity', showShockEyes);
    shockHair.setAttribute('opacity', showShockHair);
    shockEffects.setAttribute('opacity', showShockEffects);
    plugSparks.setAttribute('opacity', showPlugSparks);
    dizzyStars.setAttribute('opacity', showDizzyStars);
    updateCables(lx, ly, lRot, rx, ry, rRot);
  }

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    draw(((timestamp - startTime) / 1000 + timeOffset) % LOOP_DURATION);
    requestAnimationFrame(animate);
  }

  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(1.2); return; }

  // clicking the caveman jumps straight to the shock
  caveman.addEventListener('click', () => { startTime = performance.now(); timeOffset = 4.8; });
  requestAnimationFrame(animate);
})();
