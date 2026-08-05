/**
 * Custom Interactive Cursor
 * Dot + ring that follows mouse with lerp smoothing.
 * Context-aware: grows on interactive elements, hidden on touch.
 */
export class Cursor {
  constructor() {
    this.dot = document.getElementById('cursor-dot');
    this.ring = document.getElementById('cursor-ring');

    if (!this.dot || !this.ring) return;

    // Don't initialize on touch devices
    this.isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (this.isTouch) {
      this.dot.style.display = 'none';
      this.ring.style.display = 'none';
      document.body.style.cursor = 'auto';
      return;
    }

    this.pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    this.target = { x: this.pos.x, y: this.pos.y };
    this.isVisible = false;
    this.isHovering = false;

    this.bindEvents();
    this.render();
  }

  bindEvents() {
    document.addEventListener('mousemove', (e) => {
      this.target.x = e.clientX;
      this.target.y = e.clientY;

      if (!this.isVisible) {
        this.isVisible = true;
        this.dot.classList.remove('cursor--hidden');
        this.ring.classList.remove('cursor--hidden');
      }
    });

    document.addEventListener('mouseleave', () => {
      this.isVisible = false;
      this.dot.classList.add('cursor--hidden');
      this.ring.classList.add('cursor--hidden');
    });

    document.addEventListener('mouseenter', () => {
      this.isVisible = true;
      this.dot.classList.remove('cursor--hidden');
      this.ring.classList.remove('cursor--hidden');
    });

    // Hover effects on interactive elements
    const interactives = document.querySelectorAll(
      'a, button, [data-magnetic], input, textarea, .project-card, .skill-chip, .stat-card'
    );

    interactives.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        this.isHovering = true;
        this.dot.classList.add('cursor--hover');
        this.ring.classList.add('cursor--hover');
      });
      el.addEventListener('mouseleave', () => {
        this.isHovering = false;
        this.dot.classList.remove('cursor--hover');
        this.ring.classList.remove('cursor--hover');
      });
    });
  }

  render() {
    // Lerp positions
    const dotLerp = 0.15;
    const ringLerp = 0.08;

    this.pos.x += (this.target.x - this.pos.x) * dotLerp;
    this.pos.y += (this.target.y - this.pos.y) * dotLerp;

    this.dot.style.left = `${this.pos.x}px`;
    this.dot.style.top = `${this.pos.y}px`;

    // Ring follows slower for trailing effect
    const ringX = this.pos.x + (this.target.x - this.pos.x) * (1 - ringLerp);
    const ringY = this.pos.y + (this.target.y - this.pos.y) * (1 - ringLerp);

    this.ring.style.left = `${this.target.x}px`;
    this.ring.style.top = `${this.target.y}px`;

    requestAnimationFrame(() => this.render());
  }
}
