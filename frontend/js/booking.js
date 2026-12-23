/**
 * WandarLust - Booking Details & Pricing Calculation Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const type = urlParams.get('type') || 'Hotel';
  const id = parseInt(urlParams.get('id')) || 1;
  const initialDate = urlParams.get('date') || '';
  const initialGuests = parseInt(urlParams.get('guests')) || 2;

  // Retrieve item details
  let item = null;
  if (type === 'Hotel') {
    item = MOCK_DATA.hotels.find(h => h.id === id) || MOCK_DATA.hotels[0];
  } else if (type === 'Package') {
    item = MOCK_DATA.packages.find(p => p.id === id) || MOCK_DATA.packages[0];
  } else if (type === 'Flight') {
    item = MOCK_DATA.flights.find(f => f.id === id) || MOCK_DATA.flights[0];
  } else {
    item = MOCK_DATA.hotels[0];
  }

  // Pre-fill user data if logged in
  const currentUser = WandarAuth.getCurrentUser();
  if (currentUser) {
    if (document.getElementById('customerName')) document.getElementById('customerName').value = currentUser.name || '';
    if (document.getElementById('customerEmail')) document.getElementById('customerEmail').value = currentUser.email || '';
    if (document.getElementById('customerPhone')) document.getElementById('customerPhone').value = currentUser.mobile || '';
  }

  // Set default dates and guests
  const dateInput = document.getElementById('travelDate');
  if (dateInput) {
    if (initialDate) {
      dateInput.value = initialDate;
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 2);
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }
    dateInput.min = new Date().toISOString().split('T')[0];
  }

  const guestsInput = document.getElementById('numTravellers');
  if (guestsInput) {
    guestsInput.value = initialGuests;
  }

  // Populate booking item summary on right card
  renderBookingItemCard(type, item);
  calculatePricing(item);

  // Recalculate when travellers count changes
  if (guestsInput) {
    guestsInput.addEventListener('change', () => calculatePricing(item));
  }

  // Coupon application
  const applyCouponBtn = document.getElementById('applyCouponBtn');
  if (applyCouponBtn) {
    applyCouponBtn.addEventListener('click', () => applyCoupon(item));
  }

  // Form submission to Payment
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => handleProceedToPayment(e, type, item));
  }
});

let appliedDiscount = 0;
let appliedCouponCode = '';

function renderBookingItemCard(type, item) {
  const container = document.getElementById('bookingItemSummary');
  if (!container) return;

  const title = item.name || item.title || `${item.airline} ${item.flightNo}`;
  const location = item.location || item.destination || `${item.fromCity} → ${item.toCity}`;
  const image = item.image || (item.images && item.images[0]) || 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80';
  const rating = item.rating || 4.8;

  container.innerHTML = `
    <div class="d-flex gap-3 mb-3">
      <img src="${image}" alt="${title}" class="rounded-3" style="width: 90px; height: 90px; object-fit: cover;">
      <div>
        <span class="badge bg-primary-subtle text-primary mb-1">${type} Booking</span>
        <h6 class="fw-bold text-dark mb-1">${title}</h6>
        <p class="text-muted small mb-1"><i class="fa-solid fa-location-dot text-danger me-1"></i>${location}</p>
        <span class="badge bg-success small"><i class="fa-solid fa-star me-1"></i>${rating}</span>
      </div>
    </div>
  `;
}

function calculatePricing(item) {
  const travelersInput = document.getElementById('numTravellers');
  const travelers = travelersInput ? Math.max(1, parseInt(travelersInput.value) || 1) : 1;

  const basePricePerPerson = item.price || 4999;
  const baseTotal = basePricePerPerson * travelers;
  const taxes = Math.round(baseTotal * 0.12); // 12% GST
  const convenienceFee = 250;
  const finalTotal = Math.max(0, baseTotal + taxes + convenienceFee - appliedDiscount);

  // Update UI rows
  if (document.getElementById('summaryBasePrice')) {
    document.getElementById('summaryBasePrice').innerText = formatCurrency(basePricePerPerson) + ` × ${travelers}`;
  }
  if (document.getElementById('summaryBaseTotal')) {
    document.getElementById('summaryBaseTotal').innerText = formatCurrency(baseTotal);
  }
  if (document.getElementById('summaryTaxes')) {
    document.getElementById('summaryTaxes').innerText = formatCurrency(taxes);
  }
  if (document.getElementById('summaryConvenience')) {
    document.getElementById('summaryConvenience').innerText = formatCurrency(convenienceFee);
  }
  if (document.getElementById('summaryDiscountRow')) {
    if (appliedDiscount > 0) {
      document.getElementById('summaryDiscountRow').classList.remove('d-none');
      document.getElementById('summaryDiscount').innerText = `- ${formatCurrency(appliedDiscount)}`;
    } else {
      document.getElementById('summaryDiscountRow').classList.add('d-none');
    }
  }
  if (document.getElementById('summaryFinalTotal')) {
    document.getElementById('summaryFinalTotal').innerText = formatCurrency(finalTotal);
  }

  // Save calculated totals into a global object
  window.currentBookingPricing = {
    baseTotal,
    taxes,
    convenienceFee,
    discount: appliedDiscount,
    couponCode: appliedCouponCode,
    finalTotal,
    travelers
  };
}

function applyCoupon(item) {
  const couponInput = document.getElementById('couponCodeInput');
  if (!couponInput) return;

  const code = couponInput.value.trim().toUpperCase();
  if (!code) {
    showToast('Please enter a coupon code', 'warning');
    return;
  }

  if (code === 'WANDAR20') {
    const baseTotal = (item.price || 4999) * (window.currentBookingPricing?.travelers || 1);
    appliedDiscount = Math.min(2000, Math.round(baseTotal * 0.20));
    appliedCouponCode = code;
    showToast(`Coupon WANDAR20 applied! You saved ${formatCurrency(appliedDiscount)}`, 'success');
  } else if (code === 'FIRST500') {
    appliedDiscount = 500;
    appliedCouponCode = code;
    showToast('Coupon FIRST500 applied! Flat ₹500 discount.', 'success');
  } else {
    showToast('Invalid coupon code. Try WANDAR20 or FIRST500', 'error');
    appliedDiscount = 0;
    appliedCouponCode = '';
  }

  calculatePricing(item);
}

function handleProceedToPayment(event, type, item) {
  event.preventDefault();
  const form = event.target;

  const customerName = form.customerName.value.trim();
  const customerEmail = form.customerEmail.value.trim();
  const customerPhone = form.customerPhone.value.trim();
  const address = form.customerAddress ? form.customerAddress.value.trim() : '';
  const travelDate = form.travelDate.value;
  const numTravellers = form.numTravellers.value;
  const specialRequests = form.specialRequests ? form.specialRequests.value.trim() : '';

  if (!customerName || !customerEmail || !customerPhone || !travelDate) {
    showToast('Please fill all mandatory traveler details.', 'error');
    return;
  }

  // Prepare full pending booking object
  const pendingBooking = {
    type,
    itemId: item.id,
    title: item.name || item.title || `${item.airline} ${item.flightNo}`,
    destination: item.city || item.destination || `${item.fromCity} to ${item.toCity}`,
    image: item.image || (item.images && item.images[0]),
    customerName,
    customerEmail,
    customerPhone,
    address,
    travelDate,
    numTravellers,
    specialRequests,
    pricing: window.currentBookingPricing
  };

  sessionStorage.setItem('wandarlust_pending_booking', JSON.stringify(pendingBooking));
  window.location.href = 'payment.html';
}
