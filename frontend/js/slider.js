/**
 * WandarLust - Hero Image Slider
 * Smooth transitions, auto-rotation, controls, responsive text overlay
 */

class HeroSlider {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.slides = this.container.querySelectorAll('.slider-slide');
    this.dotsContainer = this.container.querySelector('.slider-dots');
    this.prevBtn = this.container.querySelector('.slider-btn.prev');
    this.nextBtn = this.container.querySelector('.slider-btn.next');

    this.currentIndex = 0;
    this.intervalTime = options.intervalTime || 4500;
    this.timer = null;
    this.isPaused = false;

    this.init();
  }

  init() {
    if (this.slides.length === 0) return;

    // Create dots if container exists
    if (this.dotsContainer) {
      this.dotsContainer.innerHTML = '';
      this.slides.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.className = `dot ${idx === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => this.goToSlide(idx));
        this.dotsContainer.appendChild(dot);
      });
      this.dots = this.dotsContainer.querySelectorAll('.dot');
    }

    // Attach control buttons
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.prevSlide();
        this.restartTimer();
      });
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.nextSlide();
        this.restartTimer();
      });
    }

    // Pause on hover
    this.container.addEventListener('mouseenter', () => this.isPaused = true);
    this.container.addEventListener('mouseleave', () => this.isPaused = false);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prevSlide();
      if (e.key === 'ArrowRight') this.nextSlide();
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    this.container.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    this.container.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) this.nextSlide();
      if (touchEndX - touchStartX > 50) this.prevSlide();
    }, { passive: true });

    // Start auto timer
    this.startTimer();
  }

  showSlide(index) {
    this.slides.forEach(slide => slide.classList.remove('active'));
    if (this.dots) this.dots.forEach(dot => dot.classList.remove('active'));

    this.slides[index].classList.add('active');
    if (this.dots && this.dots[index]) {
      this.dots[index].classList.add('active');
    }
    this.currentIndex = index;
  }

  nextSlide() {
    const nextIndex = (this.currentIndex + 1) % this.slides.length;
    this.showSlide(nextIndex);
  }

  prevSlide() {
    const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.showSlide(prevIndex);
  }

  goToSlide(index) {
    this.showSlide(index);
    this.restartTimer();
  }

  startTimer() {
    this.timer = setInterval(() => {
      if (!this.isPaused) {
        this.nextSlide();
      }
    }, this.intervalTime);
  }

  restartTimer() {
    clearInterval(this.timer);
    this.startTimer();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new HeroSlider('heroSlider', { intervalTime: 4500 });
});
