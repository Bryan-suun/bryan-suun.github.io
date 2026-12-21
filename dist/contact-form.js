// Add the actual Formspree form ID after the owner's email/account is verified.
// Example format only: https://formspree.io/f/<FORM_ID>
// This public endpoint is not a password or API secret.
const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/xnpvgbbn';
(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const submit = document.querySelector('#message-submit');
  const hint = document.querySelector('#form-hint');
  const status = document.querySelector('#form-status');
  const endpoint = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(CONTACT_FORM_ENDPOINT) ? CONTACT_FORM_ENDPOINT : '';
  submit.disabled = false;
  if (endpoint) {
    submit.textContent = 'Send Message';
    hint.textContent = 'Your name, email and message will be delivered privately via Formspree.';
  }
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (!endpoint) {
      const subject = String(data.get('subject')).trim();
      const body = 'Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\n\n'+data.get('message');
      status.textContent = 'Your email app will open if available. Please review and send the draft there. No message has been sent by this website.';
      status.dataset.state = 'info';
      window.location.href = 'mailto:sunpc2012@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
      return;
    }
    submit.disabled = true;
    submit.textContent = 'Sending…';
    status.textContent = '';
    try {
      const response = await fetch(endpoint, {method:'POST', body:data, headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('Delivery failed');
      form.reset();
      status.dataset.state = 'success';
      status.textContent = 'Your message was submitted successfully. Thank you.';
    } catch {
      status.dataset.state = 'error';
      status.textContent = 'Your message could not be submitted. Please try again or contact me directly by email.';
    } finally {
      submit.disabled = false;
      submit.textContent = 'Send Message';
    }
  });
})();
