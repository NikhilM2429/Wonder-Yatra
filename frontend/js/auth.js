/**
 * WandarLust - Authentication & Session Management
 */

const WandarAuth = {
  getCurrentUser() {
    const userStr = localStorage.getItem('wandarlust_user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isLoggedIn() {
    return !!localStorage.getItem('wandarlust_token');
  },

  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.role === 'admin';
  },

  setSession(token, user) {
    localStorage.setItem('wandarlust_token', token);
    localStorage.setItem('wandarlust_user', JSON.stringify(user));
  },

  logout() {
    localStorage.removeItem('wandarlust_token');
    localStorage.removeItem('wandarlust_user');
    if (window.showToast) {
      window.showToast('You have been logged out successfully.', 'info');
    }
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 400);
  },

  async login(email, password) {
    const res = await window.WandarLustAPI.request('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    if (res.success && res.token) {
      this.setSession(res.token, res.user);
      return res;
    }
    throw new Error(res.message || 'Invalid email or password');
  },

  async register(data) {
    const res = await window.WandarLustAPI.request('/users/register', {
      method: 'POST',
      body: JSON.stringify(data)
    });

    if (res.success && res.token) {
      this.setSession(res.token, res.user);
      return res;
    }
    throw new Error(res.message || 'Registration failed');
  },

  // Update navbar on any page to show user profile or login buttons
  renderNavbarAuth() {
    const authContainer = document.getElementById('navbarAuthArea');
    if (!authContainer) return;

    const user = this.getCurrentUser();

    if (user) {
      const firstLetter = (user.name || 'U').charAt(0).toUpperCase();
      const isAdminUser = user.role === 'admin';

      authContainer.innerHTML = `
        <div class="dropdown">
          <div class="user-menu-btn" data-bs-toggle="dropdown" aria-expanded="false" role="button">
            <div class="user-avatar">${firstLetter}</div>
            <span class="d-none d-md-inline fw-semibold text-dark fs-6 ms-1">${user.name.split(' ')[0]}</span>
            <i class="fa-solid fa-chevron-down text-muted fs-7 ms-1"></i>
          </div>
          <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0 py-2" style="border-radius: 12px; min-width: 210px;">
            <li class="px-3 py-2 border-bottom">
              <div class="fw-bold text-dark">${user.name}</div>
              <small class="text-muted">${user.email}</small>
              ${isAdminUser ? '<div class="badge bg-danger mt-1">Admin Access</div>' : '<div class="badge bg-success-subtle text-success mt-1">Traveler</div>'}
            </li>
            <li><a class="dropdown-item py-2" href="my-trips.html"><i class="fa-solid fa-suitcase-rolling text-primary me-2"></i> My Trips</a></li>
            <li><a class="dropdown-item py-2" href="wishlist.html"><i class="fa-solid fa-heart text-danger me-2"></i> Saved Wishlist</a></li>
            ${isAdminUser ? '<li><a class="dropdown-item py-2 fw-semibold text-primary" href="admin/index.html"><i class="fa-solid fa-gauge-high text-primary me-2"></i> Admin Dashboard</a></li>' : ''}
            <li><hr class="dropdown-divider my-1"></li>
            <li><a class="dropdown-item py-2 text-danger" href="javascript:void(0)" onclick="WandarAuth.logout()"><i class="fa-solid fa-right-from-bracket me-2"></i> Log Out</a></li>
          </ul>
        </div>
      `;
    } else {
      authContainer.innerHTML = `
        <div class="auth-buttons-container">
          <a href="login.html" class="btn-nav-login">
            <i class="fa-regular fa-user"></i> Login
          </a>
          <a href="register.html" class="btn-nav-register">
            <i class="fa-solid fa-user-plus"></i> Register
          </a>
        </div>
      `;
    }
  }
};

window.WandarAuth = WandarAuth;

// Auto-run on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  WandarAuth.renderNavbarAuth();
});
