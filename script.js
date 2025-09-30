document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault(); // prevent form submission

  // Clear previous messages
  document.getElementById('nameError').textContent = '';
  document.getElementById('emailError').textContent = '';
  document.getElementById('messageError').textContent = '';
  document.getElementById('successMessage').textContent = '';

  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  let isValid = true;

  // Name validation
  if (name === '') {
    document.getElementById('nameError').textContent = 'Please enter your name.';
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    document.getElementById('emailError').textContent = 'Please enter your email.';
    isValid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById('emailError').textContent = 'Please enter a valid email.';
    isValid = false;
  }

  // Message validation
  if (message === '') {
    document.getElementById('messageError').textContent = 'Please enter your message.';
    isValid = false;
  }

  // Success
  if (isValid) {
    document.getElementById('successMessage').textContent = 'Your message has been submitted successfully!';
    document.getElementById('contactForm').reset(); // clear form
  }
});
