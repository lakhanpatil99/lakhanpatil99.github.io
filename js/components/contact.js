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
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const message = document.getElementById('form-message').value;
    const btn = document.getElementById('form-submit');
    const originalText = btn.innerHTML;
    
    // Loading feedback
    btn.innerHTML = '<span>Sending...</span>';
    btn.style.opacity = '0.7';

    // Since there's no backend, trigger a mailto link
    const mailtoUrl = `mailto:lakhannpatil2211@gmail.com?subject=Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent("From: " + email + "\n\n" + message)}`;
    
    setTimeout(() => {
      window.location.href = mailtoUrl;
      
      this.successMsg.classList.add('form-success--active');
      this.form.reset();
      
      btn.innerHTML = originalText;
      btn.style.opacity = '1';

      setTimeout(() => {
        this.successMsg.classList.remove('form-success--active');
      }, 3000);
    }, 500);
  }
}
