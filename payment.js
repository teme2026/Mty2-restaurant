// MTY RESTAURANT DEMO PAYMENT SYSTEM

const orderItems = document.getElementById("payment-items");
const totalElement = document.getElementById("payment-total");
const paymentForm = document.getElementById("payment-form");

const successSection = document.getElementById("payment-success");
const successMessage = document.getElementById("success-message");

const paymentLayout = document.querySelector(".payment-layout");

// Get cart data from localStorage
let cart = JSON.parse(localStorage.getItem("mtyCart")) || [];

// Display order items
function displayOrder() {

    orderItems.innerHTML = "";

    if (cart.length === 0) {
        orderItems.innerHTML =
            "<p>Your cart is empty. Please add some meals.</p>";

        totalElement.textContent = "0 ETB";
        paymentForm.hidden = true;
        return;
    }

    let total = 0;

    cart.forEach(function(item) {

        const quantity = Number(item.quantity) || 1;
        const price = Number(item.price) || 0;
        const subtotal = price * quantity;

        total += subtotal;

        const itemElement = document.createElement("div");

        itemElement.className = "payment-item";

        const itemName = document.createElement("span");
        itemName.textContent =
            '${item.name} × ${quantity}';

        const itemPrice = document.createElement("strong");
        itemPrice.textContent =
            subtotal.toLocaleString("en-US") + " ETB";

        itemElement.appendChild(itemName);
        itemElement.appendChild(itemPrice);

        orderItems.appendChild(itemElement);

    });

    totalElement.textContent =
        total.toLocaleString("en-US") + " ETB";
}

// Confirm order
paymentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const selectedPayment =
        document.querySelector('input[name="payment"]:checked');

    if (!selectedPayment) {
        alert("Please select a payment method.");
        return;
    }

    const paymentMethod = selectedPayment.value;

    const orderNumber =
        "MTY-" + Date.now().toString().slice(-6);

    successMessage.textContent =
        `Your order number is ${orderNumber}.
        Payment method: ${paymentMethod}.
        Your order has been successfully confirmed.`;

    paymentLayout.hidden = true;
    successSection.hidden = false;

    // Clear cart after confirmation
    localStorage.removeItem("mtyCart");

});

// Show order when page opens
displayOrder();