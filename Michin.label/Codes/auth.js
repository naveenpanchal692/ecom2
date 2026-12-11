document.addEventListener('DOMContentLoaded', () => {
  const SHEET_API_URL = 'https://script.google.com/macros/s/AKfycbwMJ70ttHzpTj23O5MHWWSVlKQ1vbDDFDe0117AddC-WGlZq-Hebr3ULuctrtzn-NPeUg/exec';
  const SESSION_KEY = 'michin_active_user';

  const loginTabBtn = document.getElementById('loginTabBtn');
  const registerTabBtn = document.getElementById('registerTabBtn');
  const updatePassTabBtn = document.getElementById('updatePassTabBtn');

  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const updatePasswordForm = document.getElementById('updatePasswordForm');

  const toRegisterLink = document.getElementById('toRegisterLink');
  const toLoginLink = document.getElementById('toLoginLink');
  const openUpdatePassLink = document.getElementById('openUpdatePassLink');
  const authAlert = document.getElementById('authAlert');

  let activeSession = null;
  try {
    activeSession = JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    activeSession = null;
  }

  const updUsernameInput = document.getElementById('updUsername');
  if (activeSession && activeSession.username && updUsernameInput) {
    updUsernameInput.value = activeSession.username;
    updUsernameInput.readOnly = true;
  }

  function showAlert(message, type = 'error') {
    authAlert.textContent = message;
    authAlert.className = `auth-alert ${type}`;
    authAlert.hidden = false;
  }

  function clearAlert() {
    authAlert.hidden = true;
    authAlert.textContent = '';
  }

  function switchTab(mode) {
    clearAlert();
    const isLogin = mode === 'login';
    const isRegister = mode === 'register';
    const isUpdate = mode === 'update';

    loginTabBtn.classList.toggle('active', isLogin);
    loginTabBtn.setAttribute('aria-selected', String(isLogin));

    registerTabBtn.classList.toggle('active', isRegister);
    registerTabBtn.setAttribute('aria-selected', String(isRegister));

    updatePassTabBtn.classList.toggle('active', isUpdate);
    updatePassTabBtn.setAttribute('aria-selected', String(isUpdate));

    loginForm.hidden = !isLogin;
    registerForm.hidden = !isRegister;
    updatePasswordForm.hidden = !isUpdate;
  }

  loginTabBtn.addEventListener('click', () => switchTab('login'));
  registerTabBtn.addEventListener('click', () => switchTab('register'));
  updatePassTabBtn.addEventListener('click', () => switchTab('update'));
  toRegisterLink.addEventListener('click', () => switchTab('register'));
  toLoginLink.addEventListener('click', () => switchTab('login'));
  openUpdatePassLink.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('update');
  });

  if (window.location.hash === '#register') {
    switchTab('register');
  } else if (window.location.hash === '#update-password') {
    switchTab('update');
  }

  document.querySelectorAll('.toggle-pass-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.getAttribute('data-target'));
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.textContent = isHidden ? 'Hide' : 'Show';
    });
  });

  async function callApi(params) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${SHEET_API_URL}?${query}`);
    return res.json();
  }

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAlert();

    const username = document.getElementById('regUsername').value.trim().toLowerCase();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    const agreed = document.getElementById('agreeTerms').checked;

    if (!username || !name || !email || !password) {
      showAlert('Please fill in all required fields.');
      return;
    }

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      showAlert('Username must be 3-20 chars (lowercase letters, numbers, or _ only).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAlert('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      showAlert('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirm) {
      showAlert('Passwords do not match.');
      return;
    }

    if (!agreed) {
      showAlert('Please accept the Terms of Service & Privacy Policy.');
      return;
    }

    const submitBtn = registerForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating Account...';

    try {
      const data = await callApi({ action: 'register', username, name, email, password });
      if (!data.ok) {
        showAlert(data.error || 'Could not register.');
        return;
      }

      localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
      showAlert(`Account created for @${data.user.username}! Redirecting...`, 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 800);
    } catch {
      showAlert('Network error while connecting to MichinUsers sheet.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Create Account &#8594;';
    }
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAlert();

    const identifier = document.getElementById('loginIdentifier').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    if (!identifier || !password) {
      showAlert('Please enter username/email and password.');
      return;
    }

    const submitBtn = loginForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing In...';

    try {
      const data = await callApi({ action: 'verifyLogin', identifier, password });
      if (!data.ok || !data.user) {
        showAlert(data.error || 'Invalid credentials.');
        return;
      }

      localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
      showAlert(`Welcome back, ${data.user.name} (@${data.user.username})! Redirecting...`, 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 800);
    } catch {
      showAlert('Network error while connecting to MichinUsers sheet.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Sign In &#8594;';
    }
  });

  updatePasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAlert();

    const username = document.getElementById('updUsername').value.trim().toLowerCase();
    const currentPassword = document.getElementById('updCurrentPassword').value;
    const newPassword = document.getElementById('updNewPassword').value;
    const confirmNew = document.getElementById('updConfirmPassword').value;

    if (!username || !currentPassword || !newPassword) {
      showAlert('Please fill in username, current password, and new password.');
      return;
    }

    if (newPassword.length < 6) {
      showAlert('New password must be at least 6 characters.');
      return;
    }

    if (newPassword !== confirmNew) {
      showAlert('New passwords do not match.');
      return;
    }

    const submitBtn = updatePasswordForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Updating...';

    try {
      const data = await callApi({
        action: 'updatePassword',
        username,
        currentPassword,
        newPassword
      });

      if (!data.ok) {
        showAlert(data.error || 'Could not update password.');
        return;
      }

      showAlert(data.message || 'Password updated successfully!', 'success');
      updatePasswordForm.reset();
      if (activeSession && activeSession.username && updUsernameInput) {
        updUsernameInput.value = activeSession.username;
      }
    } catch {
      showAlert('Network error while updating password.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Update Password &#8594;';
    }
  });
});