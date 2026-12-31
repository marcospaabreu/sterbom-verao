(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  let userReduced = false;
  try { userReduced = localStorage.getItem('sterbom-reduced-motion') === 'true'; } catch {}
  const reduceMotion = () => userReduced;
  const products = [
    { id: 'napolitano', name: 'Napolitano', category: 'sorvetes', type: 'SORVETES CLÁSSICOS', meta: 'Clássicos · Pote de 2 litros', image: 'napolitano.png', color: '#f9c5d4', description: 'Um clássico para acompanhar os encontros, a sobremesa de domingo e aquela vontade de uma pausa gostosa. Conheça o Napolitano da linha de sorvetes Ster Bom.' },
    { id: 'chocolates', name: '3 Chocolates', category: 'sorvetes', type: 'SORVETES CLÁSSICOS', meta: 'Clássicos · Pote de 2 litros', image: 'chocolates.png', color: '#e7d3c0', description: 'Para quem sempre escolhe chocolate. O 3 Chocolates faz parte da linha de sorvetes clássicos da Ster Bom e é um convite para deixar a sobremesa ainda mais gostosa.' },
    { id: 'sterkone', name: 'Sterkone Brigadeiro', category: 'casquinhas', type: 'STERKONE', meta: 'Casquinha · Brigadeiro', image: 'sterkone.png', color: '#fce3a0', description: 'Aquela pausa que cabe na mão. Conheça a versão Brigadeiro da linha Sterkone no catálogo oficial da marca.' },
    { id: 'sundae', name: 'Sundae Morango', category: 'sorvetes', type: 'SUNDAE', meta: 'Sundae · Morango', image: 'sundae.png', color: '#f3d8e6', description: 'Um momento só seu, com sabor de morango. O Sundae Ster Bom é uma das opções do catálogo para aproveitar uma pausa no dia.' },
    { id: 'sterlapis', name: 'Ster Lápis Morango', category: 'picoles', type: 'STER LÁPIS', meta: 'Picolé · Morango', image: 'sterlapis.png', color: '#dbe8f7', description: 'Dias de sol combinam com picolé. Explore o Ster Lápis de morango e conheça as outras opções da linha nos canais oficiais.' },
    { id: 'acai', name: 'Açaí Tradicional', category: 'acai', type: 'CREME DE AÇAÍ', meta: 'Creme de açaí · Tradicional', image: 'acai.png', color: '#ddd0f0', description: 'Uma pausa no ritmo que você escolher. Conheça o creme de açaí tradicional Ster Bom e consulte os formatos disponíveis no catálogo oficial.' }
  ];
  const flavors = {
    classico: { id: 'napolitano', backdrop: 'TRIO<br>PERFEITO.', tagline: 'PARA COMPARTILHAR', color: '#f9c5d4', ink: '#b9436538' },
    chocolate: { id: 'chocolates', backdrop: 'MAIS<br>CHOCOLATE.', tagline: 'PARA QUEM AMA CHOCOLATE', color: '#e7d3c0', ink: '#93644638' },
    acai: { id: 'acai', backdrop: 'SEU<br>MOMENTO.', tagline: 'UMA PAUSA NO SEU RITMO', color: '#ddd0f0', ink: '#80619e38' }
  };
  let selectedFlavor = 'classico';
  const dialog = $('#product-dialog');
  let lastProductTrigger = null;
  function openProduct(id, trigger) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    lastProductTrigger = trigger || document.activeElement;
    $('#dialog-image').src = `assets/${product.image}`;
    $('#dialog-image').alt = `${product.name} Ster Bom`;
    $('.dialog-art').style.background = product.color;
    $('#dialog-title').textContent = product.name;
    $('#dialog-category').textContent = product.type;
    $('#dialog-description').textContent = product.description;
    dialog.showModal();
    $('.dialog-close').focus();
  }
  function closeProduct() { dialog.close(); }
  $('.dialog-close').addEventListener('click', closeProduct);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeProduct();
  });
  dialog.addEventListener('close', () => lastProductTrigger?.focus({ preventScroll: true }));
  function renderProducts(filter = 'todos') {
    const selection = products.filter(p => filter === 'todos' || p.category === filter);
    const grid = $('#product-grid');
    grid.innerHTML = selection.map(p => `<button class="product-card" data-product="${p.id}" style="--card-color:${p.color}" aria-label="Conhecer ${p.name}"><span class="product-type">${p.type}</span><span class="product-plus" aria-hidden="true">+</span><span class="product-image"><img src="assets/${p.image}" alt="${p.name} Ster Bom" width="590" height="590" loading="lazy"></span><h3>${p.name}</h3><p class="product-meta">${p.meta}</p><span class="product-discover">Conhecer sabor</span></button>`).join('');
    $('.catalog-count').textContent = `${selection.length} ${selection.length === 1 ? 'favorito para descobrir' : 'favoritos para descobrir'}`;
    $$('[data-product]', grid).forEach(button => button.addEventListener('click', () => openProduct(button.dataset.product, button)));
  }
  renderProducts();
  $$('[data-filter]').forEach(button => button.addEventListener('click', () => {
    $$('[data-filter]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    renderProducts(button.dataset.filter);
  }));
  function selectFlavor(key) {
    if (!flavors[key]) return;
    selectedFlavor = key;
    const flavor = flavors[key];
    const product = products.find(p => p.id === flavor.id);
    const stage = $('#flavor-panel');
    stage.style.background = flavor.color;
    stage.setAttribute('aria-labelledby', `tab-${key}`);
    stage.classList.remove('changing');
    void stage.offsetWidth;
    stage.classList.add('changing');
    $('#flavor-image').src = `assets/${product.image}`;
    $('#flavor-image').alt = `${product.name} Ster Bom`;
    $('#flavor-name').textContent = product.name;
    $('#flavor-category').textContent = product.type;
    $('#flavor-tagline').textContent = flavor.tagline;
    $('#flavor-backdrop').innerHTML = flavor.backdrop;
    $('#flavor-backdrop').style.color = flavor.ink;
    $('#flavor-details').setAttribute('aria-label', `Conhecer ${product.name}`);
    $$('[data-flavor]').forEach(button => { const selected = button.dataset.flavor === key; button.setAttribute('aria-selected', String(selected)); button.tabIndex = selected ? 0 : -1; });
  }
  $$('[data-flavor]').forEach(button => {
    button.addEventListener('click', () => selectFlavor(button.dataset.flavor));
    button.addEventListener('keydown', event => {
      const tabs = $$('[data-flavor]');
      let index = tabs.indexOf(button);
      if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') index = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = tabs.length - 1;
      else return;
      event.preventDefault(); selectFlavor(tabs[index].dataset.flavor); tabs[index].focus();
    });
  });
  $('#flavor-details').addEventListener('click', event => openProduct(flavors[selectedFlavor].id, event.currentTarget));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
  $$('.reveal').forEach(element => observer.observe(element));
  let scrollPending = false;
  function updateScroll() {
    const y = window.scrollY;
    $('#header').classList.toggle('scrolled', y > 65);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $('.page-progress span').style.width = `${max > 0 ? y / max * 100 : 0}%`;
    scrollPending = false;
  }
  window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateScroll); } }, { passive: true });
  updateScroll();
  const menuButton = $('.menu-toggle');
  function closeMenu() { menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Abrir menu'); $('#mobile-menu').hidden = true; }
  menuButton.addEventListener('click', () => { const opening = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(opening)); menuButton.setAttribute('aria-label', opening ? 'Fechar menu' : 'Abrir menu'); $('#mobile-menu').hidden = !opening; });
  $$('#mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeMenu(); stopTour(); } });
  window.addEventListener('resize', () => { if (innerWidth > 800) closeMenu(); });
  function applyMotion() {
    document.documentElement.classList.toggle('reduce-motion', userReduced);
    $('#motion-toggle').textContent = userReduced ? 'Ativar movimento' : 'Reduzir movimento';
    $('#motion-toggle').setAttribute('aria-pressed', String(userReduced));
    if (reduceMotion()) $$('.reveal').forEach(el => el.classList.add('visible'));
  }
  applyMotion();
  $('#motion-toggle').addEventListener('click', () => { userReduced = !userReduced; try { localStorage.setItem('sterbom-reduced-motion', String(userReduced)); } catch {} applyMotion(); });
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  if (finePointer.matches) {
    const art = $('.hero-art');
    const heroImage = $('.hero-image-wrap');
    let parallaxFrame;
    art.addEventListener('pointermove', event => {
      if (reduceMotion()) return;
      cancelAnimationFrame(parallaxFrame);
      parallaxFrame = requestAnimationFrame(() => { const box = art.getBoundingClientRect(); const x = (event.clientX - box.left - box.width / 2) / box.width; const y = (event.clientY - box.top - box.height / 2) / box.height; heroImage.style.transform = `perspective(1200px) translate3d(${x * 30}px,${y * 20}px,24px) rotateX(${-y * 12}deg) rotateY(${x * 14}deg) rotateZ(${x * 5}deg)`; });
    });
    art.addEventListener('pointerleave', () => { cancelAnimationFrame(parallaxFrame); heroImage.style.transform = ''; });
    $$('.magnetic').forEach(button => { button.addEventListener('pointermove', event => { if (reduceMotion()) return; const box = button.getBoundingClientRect(); button.style.transform = `translate(${(event.clientX - box.left - box.width / 2) * .09}px,${(event.clientY - box.top - box.height / 2) * .12}px)`; }); button.addEventListener('pointerleave', () => { button.style.transform = ''; }); });
  }
  let tour = null;
  let tourFrame = null;
  const tourDuration = 42000;
  const scrollToSection = id => { const target = $(id); const top = id === '#inicio' ? 0 : target.getBoundingClientRect().top + scrollY - 88; window.scrollTo({ top, behavior: reduceMotion() ? 'instant' : 'smooth' }); };
  const tourEvents = [
    [0, () => { closeMenu(); if (dialog.open) dialog.close(); selectFlavor('classico'); scrollToSection('#inicio'); }],
    [6200, () => scrollToSection('#descobrir')],
    [10000, () => selectFlavor('chocolate')],
    [13300, () => selectFlavor('acai')],
    [17000, () => scrollToSection('#sabores')],
    [23500, () => scrollToSection('#historia')],
    [30500, () => scrollToSection('#encontrar')],
    [36500, () => { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: reduceMotion() ? 'instant' : 'smooth' }); }]
  ];
  function tickTour(now) {
    if (!tour || tour.paused) return;
    const elapsed = Math.min(tourDuration, now - tour.started + tour.elapsed);
    while (tour.index < tourEvents.length && elapsed >= tourEvents[tour.index][0]) { tourEvents[tour.index][1](); tour.index++; }
    $('#tour-progress').style.width = `${elapsed / tourDuration * 100}%`;
    $('#tour-time').textContent = `00:${String(Math.floor(elapsed / 1000)).padStart(2, '0')} / 00:42`;
    if (elapsed >= tourDuration) { stopTour(); $('#announcer').textContent = 'Passeio concluído. Continue explorando no seu ritmo.'; return; }
    tourFrame = requestAnimationFrame(tickTour);
  }
  function startTour() {
    stopTour();
    tour = { started: performance.now(), elapsed: 0, index: 0, paused: false };
    $('#tour-controls').hidden = false;
    $('#tour-pause').textContent = 'Pausar'; $('#tour-pause').setAttribute('aria-label', 'Pausar passeio');
    $('#announcer').textContent = 'Passeio automático de 42 segundos iniciado. Use Pausar ou Escape para interromper.';
    $('#tour-pause').focus({ preventScroll: true });
    tourFrame = requestAnimationFrame(tickTour);
  }
  function stopTour() { if (tourFrame) cancelAnimationFrame(tourFrame); tourFrame = null; tour = null; $('#tour-controls').hidden = true; }
  $$('[data-start-tour]').forEach(button => button.addEventListener('click', startTour));
  $('#tour-stop').addEventListener('click', stopTour);
  $('#tour-pause').addEventListener('click', () => {
    if (!tour) return;
    if (!tour.paused) { tour.elapsed += performance.now() - tour.started; tour.paused = true; cancelAnimationFrame(tourFrame); $('#tour-pause').textContent = 'Continuar'; $('#tour-pause').setAttribute('aria-label', 'Continuar passeio'); }
    else { tour.paused = false; tour.started = performance.now(); $('#tour-pause').textContent = 'Pausar'; $('#tour-pause').setAttribute('aria-label', 'Pausar passeio'); tourFrame = requestAnimationFrame(tickTour); }
  });
  ['wheel', 'touchstart'].forEach(type => window.addEventListener(type, event => { if (tour && !event.target.closest('#tour-controls')) stopTour(); }, { passive: true }));
  window.addEventListener('keydown', event => { if (tour && ['PageDown','PageUp','Home','End','ArrowDown','ArrowUp'].includes(event.key)) stopTour(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && tour && !tour.paused) $('#tour-pause').click(); });
})();


(() => {
  const root = document.documentElement;
  const intro = document.querySelector('.summer-intro');
  if (location.hash || scrollY || root.classList.contains('reduce-motion')) return;

  function finishIntro() {
    root.classList.remove('loading-summer');
    intro.removeEventListener('animationend', finishIntro);
  }
  root.classList.add('loading-summer');
  intro.addEventListener('animationend', finishIntro);
  window.setTimeout(finishIntro, 2100);
  window.addEventListener('scroll', finishIntro, { once: true, passive: true });
  document.querySelector('[data-start-tour]').addEventListener('click', finishIntro, { once: true });
})();

(() => {
  const finale = document.querySelector('.footer-big');
  const words = finale.textContent.trim().split(/\s+/);
  finale.replaceChildren(...words.map((word, index) => {
    const span = document.createElement('span');
    span.textContent = word;
    span.style.setProperty('--delay', index * 95 + 'ms');
    return span;
  }).flatMap((span, index) => index ? [' ', span] : [span]));
  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .12) {
        entry.target.classList.add('on-stage');
      } else if (!entry.isIntersecting) {
        entry.target.classList.remove('on-stage');
      }
    }
  }, {threshold: [0, .12]});
  document.querySelectorAll('.story-illustration, .footer-maker, .footer-big, .reseller-card')
    .forEach(element => entrance.observe(element));
})();
