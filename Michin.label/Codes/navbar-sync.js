document.addEventListener('DOMContentLoaded', () => {
  const SESSION_KEY = 'michin_active_user';

  let activeUser = null;
  try {
    activeUser = JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    activeUser = null;
  }

  function getInitials(nameStr, fallbackUser = 'M') {
    const clean = String(nameStr || fallbackUser || 'M').trim();
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  }

  document.querySelectorAll('a').forEach((link) => {
    const text = (link.textContent || '').trim().toLowerCase();
    const href = (link.getAttribute('href') || '').trim();
    if (text === 'my profile' || href === 'profile.html' || href === './profile.html') {
      link.setAttribute('href', 'profile.html');
    }
  });

  if (activeUser && activeUser.username) {
    const initials = getInitials(activeUser.name, activeUser.username);

    document.querySelectorAll('[data-user-avatar], .user-avatar, .profile-avatar, #navAvatar').forEach((el) => {
      if (activeUser.profileImg) {
        el.innerHTML = `<img src="${activeUser.profileImg}" alt="${activeUser.name || activeUser.username}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`;
      } else {
        el.textContent = initials;
      }
    });

    document.querySelectorAll('[data-user-name], #navUserName, .dropdown-user-name').forEach((el) => {
      el.textContent = activeUser.name || activeUser.username;
    });

    document.querySelectorAll('[data-user-email], #navUserEmail, .dropdown-user-email').forEach((el) => {
      el.textContent = activeUser.email || '';
    });
  }

  document.querySelectorAll('[data-logout], #logoutBtn, #signOutBtn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem(SESSION_KEY);
      window.location.href = 'auth.html';
    });
  });
});