const params = new URLSearchParams(window.location.search);
document.getElementById("airline").textContent = params.get("airline");
document.getElementById("from").textContent = params.get("from");
document.getElementById("to").textContent = params.get("to");
document.getElementById("date").textContent = params.get("date");

const numPassengersSelect = document.getElementById("numPassengers");
const passengerDetailsDiv = document.getElementById("passengerDetails");

// Ticket prices
const ticketPrices = {
  Adult: 2500,
  Child: 1500,
  Senior: 2000
};

// Generate dynamic passenger input fields
function generatePassengerFields(count) {
  passengerDetailsDiv.innerHTML = "";
  for (let i = 1; i <= count; i++) {
    const div = document.createElement("div");
    div.classList.add("passenger");
    div.innerHTML = `
      <h4>Passenger ${i}</h4>
      <label for="name${i}">Full Name:</label>
      <input type="text" id="name${i}" required>

      <label for="age${i}">Age:</label>
      <input type="number" id="age${i}" required>

      <label for="gender${i}">Gender:</label>
      <select id="gender${i}" required>
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      <label for="type${i}">Passenger Type:</label>
      <select id="type${i}" required>
        <option value="">Select Type</option>
        <option value="Adult">Adult (12+)</option>
        <option value="Child">Child (2-11)</option>
        <option value="Senior">Senior (60+)</option>
      </select>
    `;
    passengerDetailsDiv.appendChild(div);
  }
}

// Initialize with 1 passenger
generatePassengerFields(1);

// Update fields on passenger count change
numPassengersSelect.addEventListener("change", () => {
  generatePassengerFields(parseInt(numPassengersSelect.value));
});

// Confirm Booking
document.getElementById("confirmBooking").addEventListener("click", () => {
  const passengerCount = parseInt(numPassengersSelect.value);
  let passengers = [];
  let totalFare = 0;

  for (let i = 1; i <= passengerCount; i++) {
    const name = document.getElementById(`name${i}`).value;
    const age = document.getElementById(`age${i}`).value;
    const gender = document.getElementById(`gender${i}`).value;
    const type = document.getElementById(`type${i}`).value;

    if (!name || !age || !gender || !type) {
      alert(`Please fill details for passenger ${i}`);
      return;
    }

    passengers.push(`${name} (${age}, ${gender}, ${type})`);
    totalFare += ticketPrices[type];
  }

  const queryParams = new URLSearchParams({
    airline: params.get("airline"),
    from: params.get("from"),
    to: params.get("to"),
    date: params.get("date"),
    passengers: passengers.join("|"),
    totalFare: totalFare
  });

  window.location.href = `ticket.html?${queryParams.toString()}`;
});