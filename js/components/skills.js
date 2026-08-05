/**
 * Skills Section Logic
 * Handles category filtering for skill chips.
 */
import gsap from 'gsap';

export class Skills {
  constructor() {
    this.tabs = document.querySelectorAll('.skills__tab');
    this.chips = document.querySelectorAll('.skill-chip');
    if (!this.tabs.length || !this.chips.length) return;

    this.bindEvents();
  }

  bindEvents() {
    this.tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const category = tab.dataset.category;

        // Update active tab
        this.tabs.forEach((t) => t.classList.remove('skills__tab--active'));
        tab.classList.add('skills__tab--active');

        // Filter chips with animation
        this.filterSkills(category);
      });
    });
  }

  filterSkills(category) {
    const visibleChips = [];
    const hiddenChips = [];

    this.chips.forEach((chip) => {
      if (category === 'all' || chip.dataset.category === category) {
        visibleChips.push(chip);
      } else {
        hiddenChips.push(chip);
      }
    });

    // Hide non-matching
    if (hiddenChips.length) {
      gsap.to(hiddenChips, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        onComplete: () => {
          hiddenChips.forEach((chip) => chip.classList.add('skill-chip--hidden'));
        }
      });
    }

    // Show matching
    if (visibleChips.length) {
      visibleChips.forEach((chip) => {
        chip.classList.remove('skill-chip--hidden');
      });
      
      gsap.fromTo(visibleChips, 
        { opacity: 0, scale: 0.8 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.4, 
          stagger: 0.03,
          ease: 'back.out(1.2)'
        }
      );
    }
  }
}
