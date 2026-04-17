// ================================================
//  The Spark Bacolod — Accounting for Non-Accountants
//  Waitlist Landing Page — script.js
//
//  Link in your HTML just before </body>:
//  <script src="script.js"></script>
// ================================================

function handleSubmit() {
  const name  = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!name) {
    alert('Please enter your name.');
    return;
  }

  if (!email || !email.includes('@')) {
    alert('Please enter a valid email address.');
    return;
  }

  // Hide the form, show the success message
  document.getElementById('form-content').style.display = 'none';
  document.getElementById('success-state').style.display = 'block';
}
