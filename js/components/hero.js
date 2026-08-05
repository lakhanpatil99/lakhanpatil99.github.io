/**
 * Hero Section Logic
 * Handles the dynamic role typing animation.
 */
export class Hero {
  constructor() {
    this.roleElement = document.getElementById('role-text');
    if (!this.roleElement) return;

    this.roles = [
      'Software Engineer',
      'AI Engineer',
      'Android Developer',
      'Developer',
      'Gen AI Engineer',
      'Agentic AI Developer',
      'System Designer'
    ];
    this.roleIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.typeSpeed = 100;
    this.deleteSpeed = 50;
    this.delayBetween = 2000;

    this.type();
  }

  type() {
    const currentRole = this.roles[this.roleIndex];

    if (this.isDeleting) {
      this.roleElement.textContent = currentRole.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.roleElement.textContent = currentRole.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    let speed = this.isDeleting ? this.deleteSpeed : this.typeSpeed;

    // Add randomness to typing speed for realistic effect
    if (!this.isDeleting) {
      speed += Math.random() * 50;
    }

    if (!this.isDeleting && this.charIndex === currentRole.length) {
      // Pause at end of word
      speed = this.delayBetween;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      speed = 500;
    }

    setTimeout(() => this.type(), speed);
  }
}
