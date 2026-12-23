/**
 * WandarLust - Common UI & Helper Scripts
 */

// Toast notification utility
function showToast(message, type = 'info') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container-custom';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'custom-toast';

  let icon = 'fa-circle-info text-primary';
  let borderColor = '#0284c7';

  if (type === 'success') {
    icon = 'fa-circle-check text-success';
    borderColor = '#10b981';
  } else if (type === 'error' || type === 'danger') {
    icon = 'fa-circle-exclamation text-danger';
    borderColor = '#ef4444';
  } else if (type === 'warning') {
    icon = 'fa-triangle-exclamation text-warning';
    borderColor = '#f59e0b';
  }

  toast.style.borderLeftColor = borderColor;
  toast.innerHTML = `
    <i class="fa-solid ${icon} fs-5"></i>
    <div class="flex-grow-1 text-dark fs-6" style="font-size: 0.9rem;">${message}</div>
    <button type="button" class="btn-close ms-2" style="font-size: 0.75rem;" onclick="this.parentElement.remove()"></button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Format numbers as Indian Rupee
function formatCurrency(amount) {
  if (isNaN(amount)) return '₹0';
  return '₹' + Number(amount).toLocaleString('en-IN');
}

// Wishlist Manager
const WishlistManager = {
  getItems() {
    return JSON.parse(localStorage.getItem('wandarlust_wishlist') || '[]');
  },

  isSaved(type, id) {
    const items = this.getItems();
    return items.some(item => item.type === type && item.id === Number(id));
  },

  toggle(item, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    let items = this.getItems();
    const index = items.findIndex(i => i.type === item.type && i.id === Number(item.id));

    if (index > -1) {
      items.splice(index, 1);
      showToast(`Removed "${item.title || item.name}" from your Wishlist.`, 'info');
    } else {
      items.push(item);
      showToast(`Saved "${item.title || item.name}" to your Wishlist!`, 'success');
    }

    localStorage.setItem('wandarlust_wishlist', JSON.stringify(items));

    // Update heart icon if clicked
    if (event && event.currentTarget) {
      const icon = event.currentTarget.querySelector('i');
      if (icon) {
        if (index > -1) {
          icon.classList.remove('fa-solid', 'text-danger');
          icon.classList.add('fa-regular');
        } else {
          icon.classList.remove('fa-regular');
          icon.classList.add('fa-solid', 'text-danger');
        }
      }
    }

    // Trigger storage event for cross-tab or re-renders
    window.dispatchEvent(new Event('wishlistUpdated'));
    return index === -1; // returns true if now saved
  }
};

// Copy coupon code
function copyCoupon(code) {
  navigator.clipboard.writeText(code).then(() => {
    showToast(`Coupon code <strong>${code}</strong> copied to clipboard!`, 'success');
  }).catch(() => {
    showToast(`Code: ${code}`, 'info');
  });
}

// Smooth scroll to search or element
function scrollToElement(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

// Expose globals
window.showToast = showToast;
window.formatCurrency = formatCurrency;
window.WishlistManager = WishlistManager;
window.copyCoupon = copyCoupon;
window.scrollToElement = scrollToElement;
