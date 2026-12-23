/**
 * WandarLust - My Trips Management
 * Displays Upcoming, Completed, and Cancelled Trips with Cancellation and View Ticket Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  loadTrips();

  // Tab filter click listeners
  const tripTabs = document.querySelectorAll('.trips-filter-tab');
  tripTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tripTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterStatus = tab.getAttribute('data-status');
      filterTrips(filterStatus);
    });
  });
});

let allUserTrips = [];

async function loadTrips() {
  try {
    const res = await window.WandarLustAPI.request('/bookings/my-trips');
    if (res.success && res.data) {
      allUserTrips = res.data;
    } else {
      allUserTrips = JSON.parse(localStorage.getItem('wandarlust_my_bookings') || '[]');
    }
  } catch (e) {
    allUserTrips = JSON.parse(localStorage.getItem('wandarlust_my_bookings') || '[]');
  }

  // If empty, initialize realistic sample trips
  if (!allUserTrips || allUserTrips.length === 0) {
    allUserTrips = [
      {
        id: 'WL-784210',
        bookingType: 'Hotel',
        title: 'The Grand Azure Resort & Spa',
        destination: 'Goa',
        travelDate: '2026-11-15',
        guests: 2,
        customerName: 'Aarav Sharma',
        customerEmail: 'aarav@example.com',
        customerPhone: '+91 98765 43210',
        totalAmount: 9998,
        paymentStatus: 'Paid',
        bookingStatus: 'Confirmed',
        createdAt: '2026-10-01'
      },
      {
        id: 'WL-629104',
        bookingType: 'Package',
        title: 'Manali Adventure & Solang Valley',
        destination: 'Manali',
        travelDate: '2026-08-20',
        guests: 2,
        customerName: 'Aarav Sharma',
        customerEmail: 'aarav@example.com',
        customerPhone: '+91 98765 43210',
        totalAmount: 31998,
        paymentStatus: 'Paid',
        bookingStatus: 'Completed',
        createdAt: '2026-08-01'
      },
      {
        id: 'WL-512903',
        bookingType: 'Flight',
        title: 'IndiGo (6E-2041) DEL to GOI',
        destination: 'Goa',
        travelDate: '2026-07-12',
        guests: 1,
        customerName: 'Aarav Sharma',
        customerEmail: 'aarav@example.com',
        customerPhone: '+91 98765 43210',
        totalAmount: 4899,
        paymentStatus: 'Refunded',
        bookingStatus: 'Cancelled',
        createdAt: '2026-06-25'
      }
    ];
    localStorage.setItem('wandarlust_my_bookings', JSON.stringify(allUserTrips));
  }

  renderTripsList(allUserTrips);
}

function filterTrips(status) {
  if (status === 'ALL') {
    renderTripsList(allUserTrips);
  } else {
    const filtered = allUserTrips.filter(t => t.bookingStatus.toUpperCase() === status.toUpperCase());
    renderTripsList(filtered);
  }
}

function renderTripsList(trips) {
  const container = document.getElementById('tripsListContainer');
  if (!container) return;

  if (trips.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5 bg-white rounded-4 border">
        <div class="rounded-circle bg-light d-inline-flex p-4 text-muted mb-3 fs-1">
          <i class="fa-solid fa-suitcase-rolling"></i>
        </div>
        <h5 class="fw-bold text-dark">No Trips Found</h5>
        <p class="text-muted small">You don't have any bookings in this section yet.</p>
        <a href="index.html" class="btn btn-primary rounded-pill px-4 py-2 mt-2">
          <i class="fa-solid fa-compass me-2"></i> Explore Destinations
        </a>
      </div>
    `;
    return;
  }

  container.innerHTML = trips.map(trip => {
    let statusBadge = '<span class="badge bg-success-subtle text-success px-3 py-2 fw-semibold">Confirmed</span>';
    let isUpcoming = trip.bookingStatus === 'Confirmed';

    if (trip.bookingStatus === 'Completed') {
      statusBadge = '<span class="badge bg-primary-subtle text-primary px-3 py-2 fw-semibold">Completed</span>';
    } else if (trip.bookingStatus === 'Cancelled') {
      statusBadge = '<span class="badge bg-danger-subtle text-danger px-3 py-2 fw-semibold">Cancelled</span>';
    }

    let typeIcon = 'fa-hotel text-primary';
    if (trip.bookingType === 'Package') typeIcon = 'fa-umbrella-beach text-success';
    if (trip.bookingType === 'Flight') typeIcon = 'fa-plane-departure text-info';
    if (trip.bookingType === 'Train') typeIcon = 'fa-train text-warning';
    if (trip.bookingType === 'Bus') typeIcon = 'fa-bus text-danger';
    if (trip.bookingType === 'Cab') typeIcon = 'fa-taxi text-warning';

    return `
      <div class="card border-0 shadow-sm rounded-4 mb-3 overflow-hidden">
        <div class="card-body p-4">
          <div class="row align-items-center g-3">
            <div class="col-lg-7">
              <div class="d-flex align-items-center gap-2 mb-2">
                <span class="badge bg-light text-dark border"><i class="fa-solid ${typeIcon} me-1"></i> ${trip.bookingType}</span>
                <span class="text-muted small fw-medium">Booking ID: <strong class="text-dark">${trip.id}</strong></span>
              </div>
              <h5 class="fw-bold text-dark mb-1">${trip.title}</h5>
              <div class="d-flex flex-wrap gap-3 text-muted small mt-2">
                <span><i class="fa-solid fa-location-dot text-danger me-1"></i> ${trip.destination}</span>
                <span><i class="fa-regular fa-calendar text-primary me-1"></i> ${trip.travelDate}</span>
                <span><i class="fa-solid fa-user-group text-secondary me-1"></i> ${trip.guests || 2} Travellers</span>
              </div>
            </div>

            <div class="col-lg-2 text-lg-center">
              <div class="text-muted small">Total Paid</div>
              <div class="fs-4 fw-extrabold text-coral">${formatCurrency(trip.totalAmount)}</div>
              <div class="mt-1">${statusBadge}</div>
            </div>

            <div class="col-lg-3 text-lg-end">
              <div class="d-flex flex-column gap-2">
                <button class="btn btn-outline-primary btn-sm rounded-pill fw-semibold py-2" onclick="viewTripDetails('${trip.id}')">
                  <i class="fa-solid fa-eye me-1"></i> View Voucher
                </button>
                ${isUpcoming ? `
                <button class="btn btn-outline-danger btn-sm rounded-pill fw-semibold py-2" onclick="promptCancelTrip('${trip.id}')">
                  <i class="fa-solid fa-ban me-1"></i> Cancel Booking
                </button>` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function viewTripDetails(tripId) {
  const trip = allUserTrips.find(t => t.id === tripId);
  if (!trip) return;

  const modalBody = document.getElementById('viewTripModalBody');
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="p-3 bg-light rounded-3 mb-3">
        <div class="d-flex justify-content-between align-items-center">
          <div>
            <span class="badge bg-primary me-2">${trip.bookingType}</span>
            <span class="fw-bold text-dark">Ref: ${trip.id}</span>
          </div>
          <span class="badge ${trip.bookingStatus === 'Confirmed' ? 'bg-success' : (trip.bookingStatus === 'Cancelled' ? 'bg-danger' : 'bg-secondary')}">${trip.bookingStatus}</span>
        </div>
        <h5 class="fw-bold text-dark mt-2 mb-1">${trip.title}</h5>
        <div class="text-muted small"><i class="fa-solid fa-location-dot text-danger me-1"></i> ${trip.destination}</div>
      </div>

      <div class="row g-3 mb-3">
        <div class="col-6">
          <small class="text-muted d-block">Travel Date</small>
          <strong>${trip.travelDate}</strong>
        </div>
        <div class="col-6">
          <small class="text-muted d-block">Total Guests</small>
          <strong>${trip.guests || 2}</strong>
        </div>
        <div class="col-6">
          <small class="text-muted d-block">Lead Passenger</small>
          <strong>${trip.customerName || 'N/A'}</strong>
        </div>
        <div class="col-6">
          <small class="text-muted d-block">Total Price</small>
          <strong class="text-coral fs-5">${formatCurrency(trip.totalAmount)}</strong>
        </div>
      </div>

      <div class="border-top pt-3 small text-muted">
        <i class="fa-solid fa-circle-info me-1 text-primary"></i> For any rescheduling assistance, contact WandarLust 24/7 care at 1800-WANDAR.
      </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('viewTripModal'));
    modal.show();
  }
}

let tripToCancel = null;

function promptCancelTrip(tripId) {
  tripToCancel = tripId;
  const modal = new bootstrap.Modal(document.getElementById('cancelTripModal'));
  modal.show();
}

async function confirmCancelTrip() {
  if (!tripToCancel) return;

  try {
    await window.WandarLustAPI.request(`/bookings/cancel/${tripToCancel}`, { method: 'POST' });
  } catch (err) {
    console.warn(err);
  }

  // Update in local state
  const found = allUserTrips.find(t => t.id === tripToCancel);
  if (found) {
    found.bookingStatus = 'Cancelled';
    localStorage.setItem('wandarlust_my_bookings', JSON.stringify(allUserTrips));
  }

  const cancelModalEl = document.getElementById('cancelTripModal');
  const modal = bootstrap.Modal.getInstance(cancelModalEl);
  if (modal) modal.hide();

  showToast(`Booking ${tripToCancel} has been cancelled. Refund initiated!`, 'info');
  renderTripsList(allUserTrips);
  tripToCancel = null;
}
