/**
 * Premium AI Boot Sequence Loader
 * Typed terminal lines, progress bar, and smooth transition to content.
 */
export class Loader {
  constructor(onComplete) {
    this.onComplete = onComplete;
    this.loader = document.getElementById('loader');
    this.lines = this.loader.querySelectorAll('.loader__line');
    this.progressFill = this.loader.querySelector('.loader__progress-fill');
    this.progressText = this.loader.querySelector('.loader__progress-text');
    this.progress = 0;
    this.start();
  }

  start() {
    // Animate terminal lines sequentially
    this.lines.forEach((line, i) => {
      const delay = parseInt(line.dataset.delay, 10) || i * 400;
      setTimeout(() => {
        line.classList.add('loader__line--visible');
      }, delay + 300);
    });

    // Animate progress bar
    this.animateProgress();
  }

  animateProgress() {
    const duration = 2200;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      this.progress = Math.min(100, (elapsed / duration) * 100);
      this.progressFill.style.width = `${this.progress}%`;
      this.progressText.textContent = `${Math.floor(this.progress)}%`;

      if (this.progress < 100) {
        requestAnimationFrame(tick);
      } else {
        this.progressText.textContent = '100%';
        // Small pause before transitioning
        setTimeout(() => this.hide(), 500);
      }
    };

    requestAnimationFrame(tick);
  }

  hide() {
    this.loader.classList.add('loader--hidden');

    // Remove from DOM after transition completes
    setTimeout(() => {
      this.loader.remove();
      if (this.onComplete) this.onComplete();
    }, 800);
  }
}
