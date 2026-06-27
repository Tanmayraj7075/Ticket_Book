const params = new URLSearchParams(window.location.search);
document.getElementById("ticketId").textContent = "TK" + Math.floor(Math.random() * 1000000);

document.getElementById("ticketAirline").textContent = params.get("airline");
document.getElementById("ticketFrom").textContent = params.get("from");
document.getElementById("ticketTo").textContent = params.get("to");
document.getElementById("ticketDate").textContent = params.get("date");

const passengers = params.get("passengers") ? params.get("passengers").split("|") : [];
document.getElementById("ticketPassengers").innerHTML = passengers.join("<br>");

// Display total fare
document.getElementById("ticketFare").textContent = params.get("totalFare");