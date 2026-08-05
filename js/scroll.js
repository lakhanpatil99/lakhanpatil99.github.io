/**
 * Smooth Scroll (Lenis) + GSAP ScrollTrigger Setup
 * Handles all scroll-based interactions and section triggers.
 */
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class SmoothScroll {
  constructor(onScroll) {
    this.onScroll = onScroll;
    this.lenis = null;
    this.init();
  }

  init() {
    // Initialize Lenis smooth scroll
    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    // Connect Lenis to GSAP ScrollTrigger
    this.lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      this.lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Forward scroll position for Three.js parallax
    this.lenis.on('scroll', ({ scroll }) => {
      if (this.onScroll) this.onScroll(scroll);
    });

    // Anchor link smooth scrolling
    this.setupAnchorLinks();

    // Navbar scroll state
    this.setupNavbar();

    // Back to top button
    this.setupBackToTop();
  }

  setupAnchorLinks() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
          this.lenis.scrollTo(target, { offset: -80, duration: 1.5 });

          // Close mobile menu if open
          const mobileMenu = document.getElementById('mobile-menu');
          const burger = document.getElementById('nav-burger');
          if (mobileMenu?.classList.contains('mobile-menu--open')) {
            mobileMenu.classList.remove('mobile-menu--open');
            burger?.classList.remove('burger--active');
          }
        }
      });
    });
  }

  setupNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top -80px',
      onToggle: ({ isActive }) => {
        navbar.classList.toggle('navbar--scrolled', isActive);
      },
    });
  }

  setupBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    btn.addEventListener('click', () => {
      this.lenis.scrollTo(0, { duration: 2 });
    });
  }

  destroy() {
    this.lenis.destroy();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
}
