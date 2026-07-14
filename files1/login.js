document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const username = document.getElementById('username');
  const password = document.getElementById('password');
  const usernameError = document.getElementById('usernameError');
  const passwordError = document.getElementById('passwordError');

  let valid = true;

  // Reset errors
  username.classList.remove('input-error');
  password.classList.remove('input-error');
  usernameError.classList.remove('show');
  passwordError.classList.remove('show');

  // Validate username
  if (username.value.trim() === '') {
    username.classList.add('input-error');
    usernameError.classList.add('show');
    valid = false;
  }

  // Validate password
  if (password.value.trim() === '') {
    password.classList.add('input-error');
    passwordError.classList.add('show');
    valid = false;
  }

  // If valid, go to dashboard
  if (valid) {
    window.location.href = 'dashboard.html';
  }
});
