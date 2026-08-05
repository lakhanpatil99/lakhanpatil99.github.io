/**
 * GSAP Animation Orchestrator
 * Manages all scroll-triggered animations, reveals, counters,
 * magnetic buttons, 3D tilt, and text splits.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class Animations {
  constructor() {
    this.init();
  }

  init() {
    this.setupSectionReveals();
    this.setupHeroAnimations();
    this.setupCounters();
    this.setupMagneticButtons();
    this.setupTiltCards();
    this.setupProjectGlow();
    this.setupMobileMenu();
    this.setupTimelineAnimations();
    this.setupSkillsAnimations();
  }

  /** ─── Hero entrance animations (called after loader) ─── */
  playHeroEntrance() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to('.hero__badge', {
      opacity: 1,
      y: 0,
      duration: 0.8,
    })
    .to('.hero__name-line', {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.15,
    }, '-=0.4')
    .to('.hero__role', {
      opacity: 1,
      duration: 0.6,
    }, '-=0.5')
    .to('.hero__description', {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, '-=0.3')
    .to('.hero__actions', {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, '-=0.4');
  }

  /** ─── Section-level scroll reveals ─── */
  setupSectionReveals() {
    // Section labels & titles
    gsap.utils.toArray('.section__label').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        x: -30,
        duration: 0.6,
        ease: 'power2.out',
      });
    });

    gsap.utils.toArray('.section__title').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
      });
    });

    gsap.utils.toArray('.section__subtitle').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
        delay: 0.2,
        ease: 'power2.out',
      });
    });

    // About text paragraphs
    gsap.utils.toArray('.about__text').forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        y: 30,
        duration: 0.7,
        delay: i * 0.15,
        ease: 'power2.out',
      });
    });

    // Stat cards staggered
    gsap.from('.stat-card', {
      scrollTrigger: {
        trigger: '.about__stats',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 40,
      scale: 0.95,
      stagger: 0.12,
      duration: 0.7,
      ease: 'power3.out',
    });

    // Project cards
    gsap.from('.project-card', {
      scrollTrigger: {
        trigger: '.projects__grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out',
    });

    // Leadership cards
    gsap.from('.leader-card', {
      scrollTrigger: {
        trigger: '.leadership__grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 40,
      stagger: 0.2,
      duration: 0.7,
      ease: 'power3.out',
    });

    // Education card
    gsap.from('.education__card', {
      scrollTrigger: {
        trigger: '.education__card',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 40,
      scale: 0.98,
      duration: 0.8,
      ease: 'power3.out',
    });

    // Contact links
    gsap.from('.contact-link', {
      scrollTrigger: {
        trigger: '.contact__links',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      x: -30,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
    });

    // Contact form
    gsap.from('.contact__form', {
      scrollTrigger: {
        trigger: '.contact__form',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
    });
  }

  /** ─── Hero text parallax ─── */
  setupHeroAnimations() {
    gsap.to('.hero__container', {
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
      y: -100,
      opacity: 0,
      ease: 'none',
    });

    // Floating elements parallax
    gsap.to('.hero__float--1', {
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      y: -150,
      ease: 'none',
    });
    gsap.to('.hero__float--2', {
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      y: -80,
      ease: 'none',
    });
  }

  /** ─── Animated counters ─── */
  setupCounters() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals, 10) || 0;
      const suffix = el.dataset.suffix || '';

      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () {
              el.textContent = this.targets()[0].val.toFixed(decimals) + suffix;
            },
          });
        },
      });
    });
  }

  /** ─── Magnetic button hover effect ─── */
  setupMagneticButtons() {
    if (window.matchMedia('(hover: none)').matches) return;

    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(el, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.5)',
        });
      });
    });
  }

  /** ─── 3D tilt on cards ─── */
  setupTiltCards() {
    if (window.matchMedia('(hover: none)').matches) return;

    document.querySelectorAll('[data-tilt]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        gsap.to(el, {
          rotateX: y * -8,
          rotateY: x * 8,
          transformPerspective: 800,
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(el, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.6,
          ease: 'power2.out',
        });
      });
    });
  }

  /** ─── Project card glow follows cursor ─── */
  setupProjectGlow() {
    document.querySelectorAll('.project-card').forEach((card) => {
      const glow = card.querySelector('.project-card__glow');
      if (!glow) return;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        glow.style.left = `${e.clientX - rect.left}px`;
        glow.style.top = `${e.clientY - rect.top}px`;
      });
    });
  }

  /** ─── Mobile hamburger menu toggle ─── */
  setupMobileMenu() {
    const burger = document.getElementById('nav-burger');
    const menu = document.getElementById('mobile-menu');
    if (!burger || !menu) return;

    burger.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('mobile-menu--open');
      burger.classList.toggle('burger--active', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
      menu.setAttribute('aria-hidden', !isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('mobile-menu--open');
        burger.classList.remove('burger--active');
        burger.setAttribute('aria-expanded', false);
        menu.setAttribute('aria-hidden', true);
        document.body.style.overflow = '';
      });
    });
  }

  /** ─── Timeline cards staggered reveal ─── */
  setupTimelineAnimations() {
    gsap.utils.toArray('.timeline__item').forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        x: -40,
        duration: 0.8,
        delay: i * 0.15,
        ease: 'power3.out',
      });
    });
  }

  /** ─── Skill chips staggered reveal ─── */
  setupSkillsAnimations() {
    gsap.from('.skill-chip', {
      scrollTrigger: {
        trigger: '.skills__grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 20,
      scale: 0.9,
      stagger: {
        each: 0.04,
        from: 'random',
      },
      duration: 0.5,
      ease: 'power2.out',
    });

    gsap.from('.core-chip', {
      scrollTrigger: {
        trigger: '.skills__core-grid',
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      scale: 0.8,
      stagger: {
        each: 0.05,
        from: 'center',
      },
      duration: 0.4,
      ease: 'back.out(1.5)',
    });
  }
}
