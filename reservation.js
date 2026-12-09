const reservationForm = document.getElementById("reservation-form");

const reservationDate = document.getElementById("reservation-date");

const getInTime = document.getElementById("get-in-time");

const getOutTime = document.getElementById("get-out-time");

const successMessage = document.getElementById("reservation-success");

const message = document.getElementById("reservation-message");

const newReservation = document.getElementById("new-reservation");


// Prevent past dates
const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

reservationDate.min = `${year}-${month}-${day}`;


// Convert 12-hour time into minutes
function convertTime(time) {

    const parts = time.split(" ");

    const timeParts = parts[0].split(":");

    let hours = Number(timeParts[0]);
    let minutes = Number(timeParts[1]);

    const period = parts[1];

    if (period === "PM" && hours !== 12) {
        hours += 12;
    }

    if (period === "AM" && hours === 12) {
        hours = 0;
    }

    return hours * 60 + minutes;
}


// Reservation Form
reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customer-name").value;

    const phone = document.getElementById("customer-phone").value;

    const date = reservationDate.value;

    const inTime = getInTime.value;

    const outTime = getOutTime.value;

    const guests = document.getElementById("guests").value;

    const request = document.getElementById("special-request").value;


    // Check reservation time
    const startTime = convertTime(inTime);

    const endTime = convertTime(outTime);

    if (endTime <= startTime) {

        alert("Get-out Time must be after Get-in Time!");

        return;
    }


    // Show success message
    message.innerHTML =` 
        Thank you, <strong>${name}</strong>!<br><br>

        Your reservation request has been received.<br><br>

        <strong>Phone:</strong> ${phone}<br>

        <strong>Date:</strong> ${date}<br>

        <strong>Get-in Time:</strong> ${inTime}<br>

        <strong>Get-out Time:</strong> ${outTime}<br>

        <strong>Number of Guests:</strong> ${guests}<br>

        <strong>Special Request:</strong> ${request || "None"}`
    ;


    reservationForm.hidden = true;

    successMessage.hidden = false;

});


// Make Another Reservation
newReservation.addEventListener("click", function() {

    reservationForm.reset();

    reservationForm.hidden = false;

    successMessage.hidden = true;

});