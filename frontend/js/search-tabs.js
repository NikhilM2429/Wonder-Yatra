/**
 * WandarLust - Booking Search Box Tab Switching & Search Handler
 */

document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.search-tab-item');
  const formPanes = document.querySelectorAll('.search-form-pane');

  if (!tabButtons.length || !formPanes.length) return;

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      // Update active tab buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Show target form pane
      formPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === `tab-${targetTab}`) {
          pane.classList.add('active');
        }
      });
    });
  });

  // Set default dates to today / tomorrow for realistic datepickers
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const formatDate = (d) => d.toISOString().split('T')[0];

  const todayInputs = document.querySelectorAll('.default-today-date');
  todayInputs.forEach(input => input.value = formatDate(today));

  const tomorrowInputs = document.querySelectorAll('.default-tomorrow-date');
  tomorrowInputs.forEach(input => input.value = formatDate(tomorrow));
});

// Search form redirection handlers with query params
function handleFlightSearch(event) {
  event.preventDefault();
  const form = event.target;
  const from = form.fromCity.value;
  const to = form.toCity.value;
  const depDate = form.depDate.value;
  const travelers = form.travelers.value;
  const cabinClass = form.cabinClass.value;

  if (from === to) {
    showToast('Source and Destination cannot be the same city.', 'error');
    return;
  }

  window.location.href = `flights.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${depDate}&travelers=${travelers}&class=${encodeURIComponent(cabinClass)}`;
}

function handleHotelSearch(event) {
  event.preventDefault();
  const form = event.target;
  const city = form.city.value;
  const checkin = form.checkin.value;
  const checkout = form.checkout.value;
  const guests = form.guests.value;
  const rooms = form.rooms.value;

  window.location.href = `hotels.html?city=${encodeURIComponent(city)}&checkin=${checkin}&checkout=${checkout}&guests=${guests}&rooms=${rooms}`;
}

function handleHolidaySearch(event) {
  event.preventDefault();
  const form = event.target;
  const destination = form.destination.value;
  const travelDate = form.travelDate.value;
  const duration = form.duration.value;
  const travelers = form.travelers.value;

  window.location.href = `packages.html?destination=${encodeURIComponent(destination)}&date=${travelDate}&duration=${duration}&travelers=${travelers}`;
}

function handleTrainSearch(event) {
  event.preventDefault();
  const form = event.target;
  const from = form.fromStation.value;
  const to = form.toStation.value;
  const date = form.journeyDate.value;
  const trainClass = form.trainClass.value;

  if (from === to) {
    showToast('Origin and Destination stations cannot be identical.', 'error');
    return;
  }

  window.location.href = `trains.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}&class=${encodeURIComponent(trainClass)}`;
}

function handleBusSearch(event) {
  event.preventDefault();
  const form = event.target;
  const from = form.fromCity.value;
  const to = form.toCity.value;
  const date = form.journeyDate.value;

  if (from === to) {
    showToast('Departure and arrival city cannot be identical.', 'error');
    return;
  }

  window.location.href = `buses.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`;
}

function handleCabSearch(event) {
  event.preventDefault();
  const form = event.target;
  const pickup = form.pickup.value;
  const drop = form.drop.value;
  const date = form.date.value;
  const time = form.time.value;

  window.location.href = `cabs.html?pickup=${encodeURIComponent(pickup)}&drop=${encodeURIComponent(drop)}&date=${date}&time=${time}`;
}
