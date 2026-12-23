/**
 * WandarLust - Backend Utilities & Helper Functions
 */

// Generate random booking reference (e.g., WL-481920)
function generateBookingReference() {
  const randomSixDigits = Math.floor(100000 + Math.random() * 900000);
  return `WL-${randomSixDigits}`;
}

// Format currency
function formatIndianCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

// Calculate booking price breakdown
function calculateFareBreakdown(basePricePerPerson, numberOfGuests, discountAmount = 0) {
  const baseTotal = basePricePerPerson * numberOfGuests;
  const gstTax = Math.round(baseTotal * 0.12); // 12% GST
  const convenienceFee = 250;
  const finalTotal = Math.max(0, baseTotal + gstTax + convenienceFee - discountAmount);

  return {
    baseTotal,
    gstTax,
    convenienceFee,
    discountAmount,
    finalTotal
  };
}

module.exports = {
  generateBookingReference,
  formatIndianCurrency,
  calculateFareBreakdown
};
