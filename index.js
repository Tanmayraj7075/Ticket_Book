document.getElementById("searchFlights").addEventListener("click", () => {
  const from = document.getElementById("fromCity").value;
  const to = document.getElementById("toCity").value;
  const date = document.getElementById("date").value;

  if (!from || !to || !date) {
    alert("Please fill all fields!");
    return;
  }

  // Example: Passing flight details to booking page
  const params = new URLSearchParams({
    airline: "Tanmay Uran", // Example airline
    from: from,
    to: to,
    date: date
  });

  window.location.href = `booking.html?${params.toString()}`;
});