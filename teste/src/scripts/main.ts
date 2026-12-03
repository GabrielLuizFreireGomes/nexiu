import gsap from 'gsap';
import type Lenis from 'lenis';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(s),
];

/* ---------- Smooth scroll ---------- */
let lenis: Lenis | null = null;
/* ---------- Side menu ---------- */
const menu = $('.menu')!;
const menuBtn = $<HTMLButtonElement>('[data-menu-toggle]')!;
const menuLinks = $$<HTMLAnchorElement>('.menu__panel a');
let menuOpen = false;

const menuTl = gsap
  .timeline({
    paused: true,
    onReverseComplete: () => {
      if (!menuOpen) menu.style.visibility = '';
    },
  })
  .to('.menu__overlay', { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0)
  .fromTo('.menu__layer', { xPercent: 101 }, { xPercent: 0, duration: 0.9, ease: 'expo.inOut', stagger: 0.09 }, 0)
  .fromTo(
    '.menu__link-inner',
    { yPercent: 130, rotate: 7 },
    { yPercent: 0, rotate: 0, duration: 1, ease: 'expo.out', stagger: 0.055 },
    0.55,
  )
  .fromTo('.menu__fade', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out' }, 0.7);

function openMenu() {
  menuOpen = true;
  document.documentElement.classList.add('menu-open');
  menuBtn.setAttribute('aria-expanded', 'true');
  menuBtn.setAttribute('aria-label', menuBtn.dataset.closeLabel!);
  menu.removeAttribute('inert');
  menu.style.visibility = 'visible';
  lenis?.stop();
  if (reduce) menuTl.progress(1).pause();
  else menuTl.timeScale(1.6).play();
}
function closeMenu(restoreFocus = true) {
  if (!menuOpen) return;
  if (restoreFocus) menuBtn.focus({ preventScroll: true });
  menuOpen = false;
  document.documentElement.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', menuBtn.dataset.openLabel!);
  menu.setAttribute('inert', '');
  lenis?.start();
  if (reduce) {
    menuTl.progress(0).pause();
    menu.style.visibility = '';
  } else menuTl.timeScale(2).reverse();
}
menuBtn.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
$$('[data-menu-close]').forEach((el) => el.addEventListener('click', () => closeMenu()));
addEventListener('keydown', (event) => {
  if (!menuOpen) return;
  if (event.key === 'Escape') closeMenu();
  if (event.key !== 'Tab') return;

  const controls = [menuBtn, ...menuLinks];
  const active = controls.findIndex((control) => control === document.activeElement);
  const step = event.shiftKey ? -1 : 1;
  const next = (active === -1 ? 0 : (active + step + controls.length) % controls.length);
  event.preventDefault();
  controls[next]?.focus();
});

/* ---------- Anchor links ---------- */
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (a.classList.contains('skip-link') || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    const id = a.getAttribute('href')!;
    const target = id.length > 1 ? $(id) : null;
    if (!target) return;
    e.preventDefault();
    closeMenu(false);
    if (location.hash !== id) history.pushState(null, '', id);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    if (lenis) lenis.scrollTo(target, { duration: .85 });
    else target.scrollIntoView();
  }),
);

/* ---------- Header: esconde ao descer, mostra ao subir ---------- */
const header = $('.header')!;
const wa = $('.wa-float')!;
let lastY = 0;
addEventListener(
  'scroll',
  () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    header.classList.toggle('is-hidden', y > lastY && y > 300);
    wa.classList.toggle('is-visible', y > innerHeight * 0.6);
    lastY = y;
  },
  { passive: true },
);

/* ---------- Botões: ponto de entrada do preenchimento ---------- */
$$('.btn--fill').forEach((b) => {
  const set = (e: MouseEvent) => {
    const r = b.getBoundingClientRect();
    b.style.setProperty('--x', `${e.clientX - r.left}px`);
    b.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  b.addEventListener('mouseenter', set);
  b.addEventListener('mouseleave', set);
});

/* ---------- Efeitos só para mouse ---------- */
if (fine && !reduce) {
  // Magnetic
  $$('[data-magnetic]').forEach((el) => {
    const s = Number(el.dataset.magnetic) || 0.3;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * s);
      yTo((e.clientY - r.top - r.height / 2) * s);
    });
    el.addEventListener('mouseleave', () => {
      xTo(0);
      yTo(0);
    });
  });

  // Cursor
  const cursor = $('.cursor')!;
  const dot = $('.cursor__dot')!;
  const ring = $('.cursor__ring')!;
  const label = $('.cursor__label')!;
  const dx = gsap.quickTo(dot, 'x', { duration: 0.1 });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.1 });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' });
  addEventListener('mousemove', (e) => {
    cursor.classList.add('is-visible');
    dx(e.clientX);
    dy(e.clientY);
    rx(e.clientX);
    ry(e.clientY);
    const t = e.target as HTMLElement;
    const lbl = t.closest<HTMLElement>('[data-cursor]');
    cursor.classList.toggle('is-label', !!lbl);
    if (lbl) label.textContent = lbl.dataset.cursor!;
    cursor.classList.toggle('is-link', !lbl && !!t.closest('a, button'));
    cursor.classList.toggle('is-dark', !!t.closest('.process, .cta, .footer, .menu__panel'));
  });
  document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));

}

/* ---------- Animações de entrada / scroll ---------- */
async function scrollAnimations() {
  if (reduce) return;
  const [{ ScrollTrigger }, { SplitText }] = await Promise.all([
    import('gsap/ScrollTrigger'),
    import('gsap/SplitText'),
  ]);
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.to('.progress', {
    scaleX: 1, ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
  });
  if (fine) {
    const { default: SmoothScroll } = await import('lenis');
    lenis = new SmoothScroll({ lerp: 0.09, wheelMultiplier: 1 });
    if (menuOpen) lenis.stop();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis!.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Títulos: linhas sobem por trás de máscara
  $$('[data-split]').forEach((el) => {
    const split = SplitText.create(el, { type: 'lines,words', mask: 'lines' });
    gsap.from(split.words, {
      yPercent: 115,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.05,
      onComplete: () => split.revert(),
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });

  // Reveal genérico
  $$('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
  });

  // A linha acompanha a leitura do processo sem prender o scroll.
  gsap.to('.process__bar span', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: '.process', start: 'top 75%', end: 'bottom 40%', scrub: true },
  });
  gsap.from('.step', {
    y: 35,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.12,
    scrollTrigger: { trigger: '.process__track', start: 'top 85%' },
  });

  // Footer: logo gigante sobe por trás da máscara
  gsap.from('.footer__word .logo', {
    yPercent: 100,
    duration: 1.4,
    ease: 'expo.out',
    scrollTrigger: { trigger: '.footer__word', start: 'top 90%' },
  });
  ScrollTrigger.refresh();
}

document.fonts.ready.then(scrollAnimations);
