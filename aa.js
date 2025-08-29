 // Contact form functionality
 document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('contactResponse').classList.remove('hidden');
    this.reset();
  });

  // Login functionality (demo only)
  document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    if (email === "user@snowbank.com" && password === "password123") {
      alert("Login successful! Welcome back.");
      document.getElementById('loginError').classList.add('hidden');
    } else {
      document.getElementById('loginError').classList.remove('hidden');
    }
  });

  // Register functionality
  document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    if (password !== confirmPassword) {
      document.getElementById('registerError').classList.remove('hidden');
      document.getElementById('registerSuccess').classList.add('hidden');
    } else {
      document.getElementById('registerError').classList.add('hidden');
      document.getElementById('registerSuccess').classList.remove('hidden');
      this.reset();
    }
  });