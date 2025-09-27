const moviesList = [
    { movieName: "Flash", price: 7 },
    { movieName: "Spiderman", price: 5 },
    { movieName: "Batman", price: 4 },
  ];
  // DOM refs
const movieSelect = document.getElementById('movieSelect');
const movieNameEl = document.getElementById('movieName');
const moviePriceEl = document.getElementById('moviePrice');
const seatCont = document.getElementById('seatCont');
const numberOfSeatEl = document.getElementById('numberOfSeat');
const totalPriceEl = document.getElementById('totalPrice');
const proceedBtn = document.getElementById('proceedBtn');
const cancelBtn = document.getElementById('cancelBtn');

let currentPrice = moviesList[0].price;
let selectedSeats = [];
// Use moviesList array for displaing the Name in the dropdown menu
moviesList.forEach((m, i) => {
  const opt = document.createElement('option');
  opt.value = i;
  opt.textContent = m.movieName;
  selectMovie.append(opt);
});
selectMovie.value = 0;
selectMovie.addEventListener('change', () => {
  const choice = moviesList[movieSelect.value];
  movieNameEl.textContent = choice.movieName;
  moviePriceEl.textContent = choice.price;
  currentPrice = choice.price;
  updateSummary();
});
//Add eventLister to each unoccupied seat
seatCont.addEventListener('click', e => {
  const tgt = e.target;
  if (!tgt.classList.contains('seat') || tgt.classList.contains('occupied')) return;
  tgt.classList.toggle('selected');
  selectedSeats = Array.from(seatCont.querySelectorAll('.seat.selected'));
  updateSummary();
});

function updateSummary() {
  const count = selectedSeats.length;
  numberOfSeatEl.textContent = count;
  totalPriceEl.textContent = count * currentPrice;

  // Update the holder with a visual element per seat
  selectedSeatsHolder.innerHTML = ''; // clear previous

  if (count === 0) {
    const span = document.createElement('span');
    span.className = 'noSelected';
    span.textContent = 'No Seat Selected';
    selectedSeatsHolder.append(span);
  } else {
    selectedSeats.forEach((seat, i) => {
      const div = document.createElement('div');
      div.className = 'selectedSeat';
      div.textContent = `Seat ${i + 1}`;
      selectedSeatsHolder.append(div);
    });
  }
}
//Add eventLsiter to continue Button
proceedBtn.addEventListener('click', () => {
  if (selectedSeats.length === 0) {
    alert("Oops no seat Selected");
  } else {
    alert("Yayy! Your Seats have been booked");
    selectedSeats.forEach(s => {
      s.classList.remove('selected');
      s.classList.add('occupied');
    });
    selectedSeats = [];
    updateSummary();
  }
});
//Add eventListerner to Cancel Button
cancelBtn.addEventListener('click', () => {
  selectedSeats.forEach(s => s.classList.remove('selected'));
  selectedSeats = [];
  updateSummary();
});