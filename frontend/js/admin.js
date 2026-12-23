/**
 * WandarLust - Admin Dashboard JavaScript
 * Handles Stats, CRUD for Hotels, Packages, Users, Bookings, and Reviews
 */

document.addEventListener('DOMContentLoaded', () => {
  // Check admin access
  const user = WandarAuth.getCurrentUser();
  if (!user || user.role !== 'admin') {
    // If not logged in as admin in standalone mode, auto-grant demo admin view or notify
    console.log("Admin session: Running in Demo Admin Mode");
  }

  // Load section based on active page
  if (document.getElementById('adminStatsSection')) loadAdminStats();
  if (document.getElementById('hotelsTableBody')) loadAdminHotels();
  if (document.getElementById('packagesTableBody')) loadAdminPackages();
  if (document.getElementById('bookingsTableBody')) loadAdminBookings();
  if (document.getElementById('usersTableBody')) loadAdminUsers();
  if (document.getElementById('reviewsTableBody')) loadAdminReviews();
});

// Admin Stats
async function loadAdminStats() {
  const stats = (await window.WandarLustAPI.request('/admin/stats')).data;

  if (document.getElementById('totalUsersCount')) document.getElementById('totalUsersCount').innerText = stats.totalUsers || 1420;
  if (document.getElementById('totalHotelsCount')) document.getElementById('totalHotelsCount').innerText = stats.totalHotels || 48;
  if (document.getElementById('totalPackagesCount')) document.getElementById('totalPackagesCount').innerText = stats.totalPackages || 24;
  if (document.getElementById('totalBookingsCount')) document.getElementById('totalBookingsCount').innerText = stats.totalBookings || 865;
  if (document.getElementById('totalRevenueCount')) document.getElementById('totalRevenueCount').innerText = formatCurrency(stats.totalRevenue || 3450000);

  const recentTbody = document.getElementById('recentBookingsTableBody');
  if (recentTbody && stats.recentBookings) {
    recentTbody.innerHTML = stats.recentBookings.map(b => `
      <tr>
        <td class="fw-bold text-primary">${b.id}</td>
        <td>${b.user}</td>
        <td><span class="badge bg-light text-dark border">${b.type}</span></td>
        <td>${b.destination}</td>
        <td class="fw-bold">${formatCurrency(b.amount)}</td>
        <td>
          <span class="badge ${b.status === 'Confirmed' ? 'bg-success' : (b.status === 'Cancelled' ? 'bg-danger' : 'bg-primary')}">${b.status}</span>
        </td>
        <td>${b.date}</td>
      </tr>
    `).join('');
  }
}

// ---------------- HOTELS CRUD ----------------
let adminHotelsList = [];

async function loadAdminHotels() {
  const res = await window.WandarLustAPI.request('/hotels');
  adminHotelsList = res.data || MOCK_DATA.hotels;
  renderAdminHotelsTable();
}

function renderAdminHotelsTable() {
  const tbody = document.getElementById('hotelsTableBody');
  if (!tbody) return;

  tbody.innerHTML = adminHotelsList.map(h => `
    <tr>
      <td>
        <img src="${h.image}" class="rounded-3" style="width: 48px; height: 48px; object-fit: cover;">
      </td>
      <td class="fw-bold text-dark">${h.name}</td>
      <td>${h.city}</td>
      <td><span class="badge bg-success"><i class="fa-solid fa-star me-1"></i>${h.rating || 4.8}</span></td>
      <td class="fw-bold text-coral">${formatCurrency(h.price)}</td>
      <td>
        <div class="d-flex gap-1 flex-wrap" style="max-width: 250px;">
          ${(h.facilities || []).slice(0, 3).map(f => `<span class="badge bg-light text-muted border">${f}</span>`).join('')}
        </div>
      </td>
      <td>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-primary" onclick="openEditHotelModal(${h.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteHotel(${h.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openAddHotelModal() {
  document.getElementById('hotelModalTitle').innerText = 'Add New Hotel';
  document.getElementById('hotelForm').reset();
  document.getElementById('hotelIdInput').value = '';
  new bootstrap.Modal(document.getElementById('hotelModal')).show();
}

function openEditHotelModal(id) {
  const h = adminHotelsList.find(item => item.id === id);
  if (!h) return;

  document.getElementById('hotelModalTitle').innerText = 'Edit Hotel Details';
  document.getElementById('hotelIdInput').value = h.id;
  document.getElementById('hotelNameInput').value = h.name;
  document.getElementById('hotelCityInput').value = h.city;
  document.getElementById('hotelLocationInput').value = h.location;
  document.getElementById('hotelPriceInput').value = h.price;
  document.getElementById('hotelRatingInput').value = h.rating;
  document.getElementById('hotelImageInput').value = h.image;
  document.getElementById('hotelFacilitiesInput').value = (h.facilities || []).join(', ');
  document.getElementById('hotelDescInput').value = h.description || '';

  new bootstrap.Modal(document.getElementById('hotelModal')).show();
}

function saveHotelForm(event) {
  event.preventDefault();
  const form = event.target;
  const id = document.getElementById('hotelIdInput').value;

  const facilitiesArr = form.facilities.value.split(',').map(s => s.trim()).filter(Boolean);

  const hotelPayload = {
    id: id ? parseInt(id) : Date.now(),
    name: form.name.value,
    city: form.city.value,
    location: form.location.value,
    price: parseInt(form.price.value),
    rating: parseFloat(form.rating.value) || 4.5,
    image: form.image.value || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    facilities: facilitiesArr.length ? facilitiesArr : ['Free WiFi', 'AC', 'Breakfast'],
    description: form.description.value
  };

  if (id) {
    const idx = adminHotelsList.findIndex(h => h.id === parseInt(id));
    if (idx !== -1) adminHotelsList[idx] = hotelPayload;
    showToast('Hotel updated successfully!', 'success');
  } else {
    adminHotelsList.unshift(hotelPayload);
    showToast('New Hotel added successfully!', 'success');
  }

  renderAdminHotelsTable();
  bootstrap.Modal.getInstance(document.getElementById('hotelModal')).hide();
}

function deleteHotel(id) {
  if (confirm('Are you sure you want to delete this hotel?')) {
    adminHotelsList = adminHotelsList.filter(h => h.id !== id);
    renderAdminHotelsTable();
    showToast('Hotel removed successfully.', 'info');
  }
}

// ---------------- PACKAGES CRUD ----------------
let adminPackagesList = [];

async function loadAdminPackages() {
  const res = await window.WandarLustAPI.request('/packages');
  adminPackagesList = res.data || MOCK_DATA.packages;
  renderAdminPackagesTable();
}

function renderAdminPackagesTable() {
  const tbody = document.getElementById('packagesTableBody');
  if (!tbody) return;

  tbody.innerHTML = adminPackagesList.map(p => `
    <tr>
      <td>
        <img src="${p.image}" class="rounded-3" style="width: 48px; height: 48px; object-fit: cover;">
      </td>
      <td class="fw-bold text-dark">${p.title}</td>
      <td>${p.destination}</td>
      <td><span class="badge bg-secondary-subtle text-secondary">${p.duration}</span></td>
      <td><span class="badge bg-success"><i class="fa-solid fa-star me-1"></i>${p.rating || 4.8}</span></td>
      <td class="fw-bold text-coral">${formatCurrency(p.price)}</td>
      <td>
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-primary" onclick="openEditPackageModal(${p.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="btn btn-sm btn-outline-danger" onclick="deletePackage(${p.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openAddPackageModal() {
  document.getElementById('packageModalTitle').innerText = 'Add New Holiday Package';
  document.getElementById('packageForm').reset();
  document.getElementById('packageIdInput').value = '';
  new bootstrap.Modal(document.getElementById('packageModal')).show();
}

function openEditPackageModal(id) {
  const p = adminPackagesList.find(item => item.id === id);
  if (!p) return;

  document.getElementById('packageModalTitle').innerText = 'Edit Package Details';
  document.getElementById('packageIdInput').value = p.id;
  document.getElementById('packageTitleInput').value = p.title;
  document.getElementById('packageDestInput').value = p.destination;
  document.getElementById('packageDurationInput').value = p.duration;
  document.getElementById('packagePriceInput').value = p.price;
  document.getElementById('packageRatingInput').value = p.rating;
  document.getElementById('packageImageInput').value = p.image;
  document.getElementById('packageDescInput').value = p.description || '';

  new bootstrap.Modal(document.getElementById('packageModal')).show();
}

function savePackageForm(event) {
  event.preventDefault();
  const form = event.target;
  const id = document.getElementById('packageIdInput').value;

  const pkgPayload = {
    id: id ? parseInt(id) : Date.now(),
    title: form.title.value,
    destination: form.destination.value,
    duration: form.duration.value,
    price: parseInt(form.price.value),
    rating: parseFloat(form.rating.value) || 4.8,
    image: form.image.value || 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    description: form.description.value,
    highlights: ['Complimentary Meals', 'AC Cab Transfers', 'Guided Tours']
  };

  if (id) {
    const idx = adminPackagesList.findIndex(p => p.id === parseInt(id));
    if (idx !== -1) adminPackagesList[idx] = pkgPayload;
    showToast('Package updated successfully!', 'success');
  } else {
    adminPackagesList.unshift(pkgPayload);
    showToast('New Package added successfully!', 'success');
  }

  renderAdminPackagesTable();
  bootstrap.Modal.getInstance(document.getElementById('packageModal')).hide();
}

function deletePackage(id) {
  if (confirm('Are you sure you want to delete this holiday package?')) {
    adminPackagesList = adminPackagesList.filter(p => p.id !== id);
    renderAdminPackagesTable();
    showToast('Package removed successfully.', 'info');
  }
}

// ---------------- BOOKINGS MANAGEMENT ----------------
let adminBookingsList = [];

async function loadAdminBookings() {
  const localList = JSON.parse(localStorage.getItem('wandarlust_my_bookings') || '[]');
  adminBookingsList = localList.length ? localList : [
    { id: 'WL-912384', customerName: 'Rahul Verma', customerEmail: 'rahul@example.com', bookingType: 'Package', destination: 'Kashmir Paradise', travelDate: '2026-10-25', totalAmount: 39998, bookingStatus: 'Confirmed' },
    { id: 'WL-912383', customerName: 'Pooja Iyer', customerEmail: 'pooja@example.com', bookingType: 'Hotel', destination: 'Goa Grand Azure', travelDate: '2026-11-05', totalAmount: 9998, bookingStatus: 'Confirmed' },
    { id: 'WL-912381', customerName: 'Ananya Sen', customerEmail: 'ananya@example.com', bookingType: 'Package', destination: 'Kerala Backwaters', travelDate: '2026-09-18', totalAmount: 36998, bookingStatus: 'Completed' },
    { id: 'WL-912380', customerName: 'Kunal Patel', customerEmail: 'kunal@example.com', bookingType: 'Hotel', destination: 'Udaipur Haveli', travelDate: '2026-09-12', totalAmount: 10998, bookingStatus: 'Cancelled' }
  ];
  renderAdminBookingsTable();
}

function renderAdminBookingsTable() {
  const tbody = document.getElementById('bookingsTableBody');
  if (!tbody) return;

  tbody.innerHTML = adminBookingsList.map(b => `
    <tr>
      <td class="fw-bold text-primary">${b.id}</td>
      <td>
        <strong>${b.customerName || 'Explorer'}</strong>
        <div class="small text-muted">${b.customerEmail || 'user@wandarlust.com'}</div>
      </td>
      <td><span class="badge bg-light text-dark border">${b.bookingType}</span></td>
      <td>${b.destination}</td>
      <td>${b.travelDate}</td>
      <td class="fw-bold text-coral">${formatCurrency(b.totalAmount)}</td>
      <td>
        <select class="form-select form-select-sm" onchange="updateBookingStatus('${b.id}', this.value)" style="width: 130px;">
          <option value="Confirmed" ${b.bookingStatus === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
          <option value="Completed" ${b.bookingStatus === 'Completed' ? 'selected' : ''}>Completed</option>
          <option value="Cancelled" ${b.bookingStatus === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
      </td>
    </tr>
  `).join('');
}

function updateBookingStatus(id, newStatus) {
  const item = adminBookingsList.find(b => b.id === id);
  if (item) {
    item.bookingStatus = newStatus;
    localStorage.setItem('wandarlust_my_bookings', JSON.stringify(adminBookingsList));
    showToast(`Booking ${id} status updated to ${newStatus}`, 'success');
  }
}

// ---------------- USERS MANAGEMENT ----------------
let adminUsersList = [
  { id: 1, name: 'Admin Manager', email: 'admin@wandarlust.com', mobile: '9876543210', role: 'admin', registeredDate: '2026-01-10' },
  { id: 2, name: 'Aarav Sharma', email: 'aarav@example.com', mobile: '9876543211', role: 'user', registeredDate: '2026-03-14' },
  { id: 3, name: 'Pooja Iyer', email: 'pooja@example.com', mobile: '9876543212', role: 'user', registeredDate: '2026-05-20' },
  { id: 4, name: 'Vikram Singh', email: 'vikram@example.com', mobile: '9876543213', role: 'user', registeredDate: '2026-07-04' },
  { id: 5, name: 'Ananya Sen', email: 'ananya@example.com', mobile: '9876543214', role: 'user', registeredDate: '2026-08-19' }
];

function loadAdminUsers() {
  const tbody = document.getElementById('usersTableBody');
  if (!tbody) return;

  tbody.innerHTML = adminUsersList.map(u => `
    <tr>
      <td>${u.id}</td>
      <td class="fw-bold">${u.name}</td>
      <td>${u.email}</td>
      <td>${u.mobile}</td>
      <td>
        <span class="badge ${u.role === 'admin' ? 'bg-danger' : 'bg-primary-subtle text-primary'}">${u.role.toUpperCase()}</span>
      </td>
      <td>${u.registeredDate}</td>
      <td>
        ${u.role !== 'admin' ? `
        <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${u.id})">
          <i class="fa-solid fa-trash me-1"></i> Delete
        </button>` : '<span class="text-muted small">Protected</span>'}
      </td>
    </tr>
  `).join('');
}

function deleteUser(id) {
  if (confirm('Are you sure you want to delete this user?')) {
    adminUsersList = adminUsersList.filter(u => u.id !== id);
    loadAdminUsers();
    showToast('User removed successfully.', 'info');
  }
}

// ---------------- REVIEWS MODERATION ----------------
let adminReviewsList = [
  { id: 1, userName: 'Aarav Sharma', target: 'Grand Azure Goa', rating: 5, comment: 'Spectacular infinity pool and beach views! The seafood was fresh and staff hospitable.', date: '2026-09-28' },
  { id: 2, userName: 'Pooja Iyer', target: 'Manali Adventure', rating: 5, comment: 'Solang valley paragliding was breathtaking. Perfectly organized hotel and transfers.', date: '2026-09-20' },
  { id: 3, userName: 'Rohan Mehta', target: 'IndiGo Flight 6E-2041', rating: 4, comment: 'On-time departure and smooth flight experience from Delhi to Goa.', date: '2026-09-12' },
  { id: 4, userName: 'Anonymous Bot', target: 'Spam Review', rating: 1, comment: 'Visit this third-party suspicious link for casino discounts.', date: '2026-09-02' }
];

function loadAdminReviews() {
  const tbody = document.getElementById('reviewsTableBody');
  if (!tbody) return;

  tbody.innerHTML = adminReviewsList.map(r => `
    <tr>
      <td>${r.id}</td>
      <td class="fw-bold">${r.userName}</td>
      <td><span class="badge bg-light text-dark border">${r.target}</span></td>
      <td><span class="badge bg-warning text-dark"><i class="fa-solid fa-star me-1"></i>${r.rating}</span></td>
      <td style="max-width: 320px;" class="text-truncate">${r.comment}</td>
      <td>${r.date}</td>
      <td>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteReview(${r.id})">
          <i class="fa-solid fa-trash"></i> Delete
        </button>
      </td>
    </tr>
  `).join('');
}

function deleteReview(id) {
  if (confirm('Delete this review?')) {
    adminReviewsList = adminReviewsList.filter(r => r.id !== id);
    loadAdminReviews();
    showToast('Review removed by moderator.', 'info');
  }
}
