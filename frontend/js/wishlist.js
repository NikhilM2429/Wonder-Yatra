/**
 * WandarLust - Wishlist Management Script
 */

document.addEventListener('DOMContentLoaded', () => {
  renderWishlist();

  window.addEventListener('wishlistUpdated', () => {
    renderWishlist();
  });
});

function renderWishlist() {
  const container = document.getElementById('wishlistContainer');
  if (!container) return;

  const savedItems = WishlistManager.getItems();

  if (savedItems.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5 bg-white rounded-4 border">
        <div class="rounded-circle bg-danger-subtle d-inline-flex p-4 text-danger mb-3 fs-1">
          <i class="fa-regular fa-heart"></i>
        </div>
        <h4 class="fw-bold text-dark">Your Wishlist is Empty</h4>
        <p class="text-muted small">Explore dreamy stays and holiday packages and tap the heart icon to save them here.</p>
        <div class="mt-3 d-flex gap-2 justify-content-center">
          <a href="hotels.html" class="btn btn-outline-primary rounded-pill px-4">Browse Hotels</a>
          <a href="packages.html" class="btn btn-primary rounded-pill px-4">Browse Packages</a>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = savedItems.map(item => {
    const isHotel = item.type === 'Hotel';
    const detailLink = isHotel ? `hotel-details.html?id=${item.id}` : `package-details.html?id=${item.id}`;
    const bookLink = `booking.html?type=${item.type}&id=${item.id}`;

    return `
      <div class="col-md-6 col-lg-4">
        <div class="package-card">
          <div class="package-img-wrap position-relative">
            <img src="${item.image || 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80'}" alt="${item.title || item.name}">
            <span class="package-duration-badge">${item.type}</span>
            <button class="package-wishlist-btn active" title="Remove from wishlist" onclick="removeFromWishlist('${item.type}', ${item.id}, event)">
              <i class="fa-solid fa-heart text-danger"></i>
            </button>
          </div>
          <div class="package-body">
            <div class="package-rating">
              <i class="fa-solid fa-star"></i>
              <span>${item.rating || 4.8}</span>
            </div>
            <h5 class="package-title">${item.title || item.name}</h5>
            <p class="package-desc">${item.location || item.destination || 'Top rated destination'}</p>
            <div class="package-footer">
              <div class="package-price">
                <span class="label">Starting From</span>
                <span class="amount">${formatCurrency(item.price)}</span>
              </div>
              <div class="d-flex gap-2">
                <a href="${detailLink}" class="btn btn-sm btn-outline-primary rounded-pill">Details</a>
                <a href="${bookLink}" class="btn btn-sm btn-primary rounded-pill">Book</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function removeFromWishlist(type, id, event) {
  if (event) event.stopPropagation();
  WishlistManager.toggle({ type, id });
  renderWishlist();
}
