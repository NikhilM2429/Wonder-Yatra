/**
 * WandarLust - Payment Processing & Booking Confirmation
 */

document.addEventListener('DOMContentLoaded', () => {
  // Load pending booking from sessionStorage
  const pendingBookingStr = sessionStorage.getItem('wandarlust_pending_booking');
  let bookingData = null;

  if (pendingBookingStr) {
    bookingData = JSON.parse(pendingBookingStr);
  } else {
    // Demo fallback if user landed directly on payment.html
    bookingData = {
      type: 'Hotel',
      title: 'The Grand Azure Resort & Spa',
      destination: 'Goa',
      customerName: 'Traveler Explorer',
      customerEmail: 'traveler@wandarlust.com',
      customerPhone: '+91 98765 43210',
      travelDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      numTravellers: 2,
      pricing: {
        baseTotal: 9998,
        taxes: 1200,
        convenienceFee: 250,
        discount: 500,
        finalTotal: 10948
      }
    };
  }

  renderPaymentSummary(bookingData);
  setupPaymentTabs();

  // Handle Pay Now button
  const payBtn = document.getElementById('btnPayNow');
  if (payBtn) {
    payBtn.addEventListener('click', () => processPayment(bookingData));
  }
});

let selectedPaymentMethod = 'UPI';

function setupPaymentTabs() {
  const tabs = document.querySelectorAll('.payment-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      selectedPaymentMethod = tab.getAttribute('data-method');

      // Toggle views
      document.querySelectorAll('.payment-pane').forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === `pane-${selectedPaymentMethod}`) {
          pane.classList.add('active');
        }
      });
    });
  });

  // Credit Card auto spacing
  const cardInput = document.getElementById('cardNumberInput');
  if (cardInput) {
    cardInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      val = val.substring(0, 16);
      const parts = [];
      for (let i = 0; i < val.length; i += 4) {
        parts.push(val.substring(i, i + 4));
      }
      e.target.value = parts.join(' ');
    });
  }

  // Expiry date auto slash
  const expInput = document.getElementById('cardExpiryInput');
  if (expInput) {
    expInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      if (val.length >= 2) {
        val = val.substring(0, 2) + '/' + val.substring(2, 4);
      }
      e.target.value = val.substring(0, 5);
    });
  }
}

function renderPaymentSummary(booking) {
  const summaryContainer = document.getElementById('paymentSummaryBox');
  if (!summaryContainer) return;

  const total = booking.pricing?.finalTotal || 10948;

  summaryContainer.innerHTML = `
    <h5 class="fw-bold text-dark mb-3">Order Summary</h5>
    <div class="d-flex justify-content-between mb-2">
      <span class="text-muted">${booking.title}</span>
      <span class="fw-semibold">${formatCurrency(booking.pricing?.baseTotal || 9998)}</span>
    </div>
    <div class="d-flex justify-content-between mb-2">
      <span class="text-muted">Travel Date</span>
      <span class="fw-semibold">${booking.travelDate}</span>
    </div>
    <div class="d-flex justify-content-between mb-2">
      <span class="text-muted">Travellers</span>
      <span class="fw-semibold">${booking.numTravellers} Guest(s)</span>
    </div>
    <div class="d-flex justify-content-between mb-2">
      <span class="text-muted">Taxes & GST (12%)</span>
      <span class="fw-semibold">${formatCurrency(booking.pricing?.taxes || 1200)}</span>
    </div>
    <div class="d-flex justify-content-between mb-2">
      <span class="text-muted">Convenience Fee</span>
      <span class="fw-semibold">${formatCurrency(booking.pricing?.convenienceFee || 250)}</span>
    </div>
    ${booking.pricing?.discount ? `
    <div class="d-flex justify-content-between mb-2 text-success">
      <span>Discount Applied</span>
      <span class="fw-semibold">- ${formatCurrency(booking.pricing.discount)}</span>
    </div>` : ''}
    <hr class="my-3">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <span class="fs-5 fw-bold text-dark">Amount Payable</span>
      <span class="fs-4 fw-extrabold text-coral" id="payableAmount">${formatCurrency(total)}</span>
    </div>
    <div class="p-3 bg-light rounded-3 text-muted small">
      <i class="fa-solid fa-shield-halved text-success me-2"></i>
      Safe & 256-bit encrypted checkout. Instant confirmation receipt.
    </div>
  `;

  // Update button label
  const payBtnText = document.getElementById('payBtnText');
  if (payBtnText) {
    payBtnText.innerText = `Pay ${formatCurrency(total)} & Confirm`;
  }
}

async function processPayment(booking) {
  // Simple validation based on selected method
  if (selectedPaymentMethod === 'CARD') {
    const cardNum = document.getElementById('cardNumberInput')?.value.replace(/\s/g, '');
    const cardExp = document.getElementById('cardExpiryInput')?.value;
    const cardCvv = document.getElementById('cardCvvInput')?.value;
    if (!cardNum || cardNum.length < 15 || !cardExp || !cardCvv || cardCvv.length < 3) {
      showToast('Please enter valid credit/debit card credentials.', 'error');
      return;
    }
  } else if (selectedPaymentMethod === 'UPI') {
    const upiId = document.getElementById('upiIdInput')?.value;
    const isScanMode = document.getElementById('qrCodeOption')?.checked;
    if (!isScanMode && (!upiId || !upiId.includes('@'))) {
      showToast('Please enter a valid UPI Virtual ID (e.g. name@okhdfcbank)', 'error');
      return;
    }
  }

  // Show processing loader modal
  const modalEl = document.getElementById('paymentProcessingModal');
  let processingModal = null;
  if (modalEl) {
    processingModal = new bootstrap.Modal(modalEl, { backdrop: 'static', keyboard: false });
    processingModal.show();
  }

  // Simulate payment processing delay (1.8s)
  await new Promise(res => setTimeout(res, 1800));

  // Generate Booking ID
  const bookingId = 'WL-' + Math.floor(100000 + Math.random() * 900000);
  const totalAmount = booking.pricing?.finalTotal || 10948;

  // Final booking payload
  const finalBooking = {
    id: bookingId,
    bookingType: booking.type || 'Hotel',
    title: booking.title,
    destination: booking.destination,
    travelDate: booking.travelDate,
    guests: booking.numTravellers,
    customerName: booking.customerName,
    customerEmail: booking.customerEmail,
    customerPhone: booking.customerPhone,
    totalAmount: totalAmount,
    paymentMethod: selectedPaymentMethod,
    paymentStatus: 'Paid',
    bookingStatus: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  // Save to backend or local storage
  try {
    await window.WandarLustAPI.request('/bookings', {
      method: 'POST',
      body: JSON.stringify(finalBooking)
    });
  } catch (err) {
    console.error('Save booking failed, using local storage:', err);
  }

  // Save in local list
  const existingBookings = JSON.parse(localStorage.getItem('wandarlust_my_bookings') || '[]');
  existingBookings.unshift(finalBooking);
  localStorage.setItem('wandarlust_my_bookings', JSON.stringify(existingBookings));

  // Hide processing modal
  if (processingModal) {
    processingModal.hide();
  }

  // Remove pending booking
  sessionStorage.removeItem('wandarlust_pending_booking');

  // Render Confirmation Voucher
  renderBookingSuccess(finalBooking);
}

function renderBookingSuccess(booking) {
  // Hide payment interface
  const checkoutContainer = document.getElementById('checkoutContainer');
  if (checkoutContainer) checkoutContainer.classList.add('d-none');

  // Show confirmation container
  const confirmContainer = document.getElementById('confirmationContainer');
  if (confirmContainer) {
    confirmContainer.classList.remove('d-none');
    confirmContainer.scrollIntoView({ behavior: 'smooth' });

    confirmContainer.innerHTML = `
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="text-center mb-4">
            <div class="d-inline-flex align-items-center justify-content-center rounded-circle bg-success text-white mb-3" style="width: 76px; height: 76px; font-size: 2.2rem; box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4);">
              <i class="fa-solid fa-check"></i>
            </div>
            <h2 class="fw-bold text-dark mb-1">Booking Confirmed! 🎉</h2>
            <p class="text-muted">Thank you, <strong>${booking.customerName}</strong>! Your booking is successfully placed.</p>
          </div>

          <!-- Boarding Pass / Ticket Card -->
          <div class="ticket-voucher-card mb-4" id="printableTicket">
            <div class="ticket-header">
              <div class="d-flex align-items-center gap-3">
                <div class="brand-icon-wrapper" style="width: 38px; height: 38px; font-size: 1.1rem;">
                  <i class="fa-solid fa-plane-departure"></i>
                </div>
                <div>
                  <h5 class="fw-bold mb-0 text-white">Wandar<span class="text-coral">Lust</span> Voucher</h5>
                  <small style="opacity: 0.85;">Planning for You, Memories for Life</small>
                </div>
              </div>
              <div class="text-end">
                <span class="badge bg-success px-3 py-2 fs-6">CONFIRMED</span>
              </div>
            </div>

            <div class="ticket-body">
              <div class="row g-3 mb-4">
                <div class="col-sm-6 col-md-3">
                  <small class="text-muted d-block text-uppercase fw-semibold" style="font-size: 0.72rem;">Booking Reference</small>
                  <strong class="fs-5 text-primary">${booking.id}</strong>
                </div>
                <div class="col-sm-6 col-md-3">
                  <small class="text-muted d-block text-uppercase fw-semibold" style="font-size: 0.72rem;">Travel Date</small>
                  <strong class="fs-6 text-dark">${booking.travelDate}</strong>
                </div>
                <div class="col-sm-6 col-md-3">
                  <small class="text-muted d-block text-uppercase fw-semibold" style="font-size: 0.72rem;">Guests / Travellers</small>
                  <strong class="fs-6 text-dark">${booking.guests} Guest(s)</strong>
                </div>
                <div class="col-sm-6 col-md-3">
                  <small class="text-muted d-block text-uppercase fw-semibold" style="font-size: 0.72rem;">Amount Paid</small>
                  <strong class="fs-5 text-coral">${formatCurrency(booking.totalAmount)}</strong>
                </div>
              </div>

              <div class="p-3 bg-light rounded-3 mb-4">
                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2">
                  <div>
                    <span class="badge bg-primary-subtle text-primary mb-1">${booking.bookingType}</span>
                    <h5 class="fw-bold mb-1 text-dark">${booking.title}</h5>
                    <p class="text-muted small mb-0"><i class="fa-solid fa-location-dot text-danger me-1"></i> Destination: ${booking.destination}</p>
                  </div>
                  <div class="text-md-end">
                    <small class="text-muted d-block">Payment Method</small>
                    <span class="badge bg-secondary-subtle text-secondary fw-bold">${booking.paymentMethod}</span>
                  </div>
                </div>
              </div>

              <div class="row g-3 border-top pt-3">
                <div class="col-md-6">
                  <small class="text-muted d-block">Lead Passenger</small>
                  <strong class="text-dark">${booking.customerName}</strong>
                  <div class="small text-muted">${booking.customerEmail} | ${booking.customerPhone}</div>
                </div>
                <div class="col-md-6 text-md-end">
                  <small class="text-muted d-block">Assistance & Support</small>
                  <span class="text-dark fw-semibold"><i class="fa-solid fa-headset text-primary me-1"></i> 24/7 Helpline: +91 1800-WANDAR</span>
                </div>
              </div>
            </div>

            <!-- Ticket notch decoration -->
            <div class="ticket-perforation">
              <div class="ticket-notch-left"></div>
              <div class="ticket-notch-right"></div>
            </div>

            <div class="bg-light px-4 py-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
              <small class="text-muted"><i class="fa-solid fa-qrcode me-1"></i> Scan QR at hotel/airport counter for swift check-in.</small>
              <span class="font-monospace small text-muted">WL-SECURE-HASH-${Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="d-flex gap-3 justify-content-center flex-wrap">
            <button class="btn btn-outline-primary px-4 py-2 rounded-pill fw-semibold" onclick="window.print()">
              <i class="fa-solid fa-print me-2"></i> Print / Download Voucher
            </button>
            <a href="my-trips.html" class="btn btn-primary px-4 py-2 rounded-pill fw-semibold">
              <i class="fa-solid fa-suitcase-rolling me-2"></i> View My Trips
            </a>
            <a href="index.html" class="btn btn-outline-secondary px-4 py-2 rounded-pill fw-semibold">
              <i class="fa-solid fa-house me-2"></i> Back to Home
            </a>
          </div>
        </div>
      </div>
    `;
  }
}
