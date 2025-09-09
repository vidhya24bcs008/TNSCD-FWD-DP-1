const form = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent page refresh
  successMsg.style.display = 'block'; // Show success message
  form.reset(); // Clear form fields
});