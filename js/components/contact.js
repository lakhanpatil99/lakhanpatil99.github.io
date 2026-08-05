/**
 * Contact Section Logic
 * Handles form validation and submission simulation.
 */
export class Contact {
  constructor() {
    this.form = document.getElementById('contact-form');
    this.successMsg = document.getElementById('form-success');
    if (!this.form) return;

    this.bindEvents();
  }

  bindEvents() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (this.validateForm()) {
        this.submitForm();
      }
    });
  }

  validateForm() {
    let isValid = true;
    const inputs = this.form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        // Simple shake animation for invalid fields
        input.parentElement.animate([
          { transform: 'translateX(0)' },
          { transform: 'translateX(-5px)' },
          { transform: 'translateX(5px)' },
          { transform: 'translateX(0)' }
        ], { duration: 300 });
      }
    });
    
    return isValid;
  }

  submitForm() {
    const btn = document.getElementById('form-submit');
    const originalText = btn.innerHTML;
    
    // Loading state
    btn.innerHTML = '<span>Sending...</span>';
    btn.style.opacity = '0.7';
    btn.style.pointerEvents = 'none';

    // Simulate API call
    setTimeout(() => {
      this.successMsg.classList.add('form-success--visible');
      this.form.reset();
      
      // Reset button
      btn.innerHTML = originalText;
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';

      // Hide success message after 5 seconds
      setTimeout(() => {
        this.successMsg.classList.remove('form-success--visible');
      }, 5000);
    }, 1500);
  }
}
