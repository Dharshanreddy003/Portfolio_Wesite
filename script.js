// Smooth scrolling with sticky header offset
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const id = anchor.getAttribute('href').substring(1);
    const target = document.getElementById(id);
    const offset = document.querySelector('.header').offsetHeight;
    const position = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: position, behavior: 'smooth' });
  });
});

// Simple contact form message
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const message = e.target.message.value.trim();
  if (!name || !email || !message) {
    alert('Please fill all fields before submitting.');
    return;
  }
  alert(`Thanks, ${name}! Your message has been received.`);
  e.target.reset();
});
