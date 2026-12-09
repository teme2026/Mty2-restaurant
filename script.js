// Order Function
function orderFood(foodName) {
alert("Thank you! You selected " + foodName);
}

// Contact Form
document.addEventListener("DOMContentLoaded", function() {

const form = document.getElementById("contactForm");

if (form) {
form.addEventListener("submit", function(event) {
event.preventDefault();

const name = document.getElementById("name").value;  
  const email = document.getElementById("email").value;  
  const message = document.getElementById("message").value;  
    
  alert("Thank you " + name + "! Your message was received.");  
    
  form.reset();  
});

}

});
/* =========================
MTY RESTAURANT SHOPPING CART
========================= */

(() => {

// Store selected foods  
let cart = [];  
const cartItems = document.getElementById("cart-items");  
const cartTotal = document.getElementById("cart-total");  
const emptyCart = document.getElementById("empty-cart");  
const checkoutBtn = document.getElementById("checkout-btn");  
const clearCartBtn = document.getElementById("clear-cart");

// Format price  
function formatPrice(price) {  
    return price.toLocaleString("en-US") + " ETB";  
}  

// Add food to cart  
document.querySelectorAll(".add-cart").forEach(button => {  

    button.addEventListener("click", () => {  

        const name = button.dataset.name;  
        const price = Number(button.dataset.price);  

        // Check whether food already exists  
        const existingFood = cart.find(item => item.name === name);  

        if (existingFood) {  
            existingFood.quantity++;  
        } else {  
            cart.push({  
                name: name,  
                price: price,  
                quantity: 1  
            });  
        }  

        renderCart();  

        button.textContent = "Added ✓";  

        setTimeout(() => {  
            button.textContent = "Add to Cart";  
        }, 800);  

    });  

});  

// Display cart items  
function renderCart() {  

    cartItems.innerHTML = "";  

    let total = 0;  

    cart.forEach((item, index) => {  

        const subtotal = item.price * item.quantity;  

        total += subtotal;  

        const row = document.createElement("div");  
        row.className = "cart-item";  

        const info = document.createElement("div");  

        const name = document.createElement("h4");  
        name.textContent = item.name;  

        const price = document.createElement("p");  
        price.textContent = formatPrice(item.price) + " each";  

        info.append(name, price);  

        const quantityControls = document.createElement("div");  
        quantityControls.className = "quantity-controls";  

        const decrease = document.createElement("button");  
        decrease.textContent = "−";  
        decrease.dataset.action = "decrease";  
        decrease.dataset.index = index;  
        decrease.setAttribute("aria-label", "Decrease quantity");  

        const quantity = document.createElement("span");  
        quantity.textContent = item.quantity;  

        const increase = document.createElement("button");  
        increase.textContent = "+";  
        increase.dataset.action = "increase";  
        increase.dataset.index = index;  
        increase.setAttribute("aria-label", "Increase quantity");  

        quantityControls.append(  
            decrease, quantity, increase  
        );  

        const subtotalText = document.createElement("strong");  
        subtotalText.textContent = formatPrice(subtotal);  

        const remove = document.createElement("button");  
        remove.textContent = "Remove";  
        remove.className = "remove-btn";  
        remove.dataset.action = "remove";  
        remove.dataset.index = index;  

        row.append(  
            info,  
            quantityControls,  
            subtotalText,  
            remove  
        );  

        cartItems.appendChild(row);  

    });  

    cartTotal.textContent = formatPrice(total);  

    emptyCart.style.display =  
        cart.length === 0 ? "block" : "none";
 checkoutBtn.disabled = cart.length === 0;
}  

// Increase, decrease and remove food 
cartItems.addEventListener("click", event => {  
    const button = event.target.closest("button");  

    if (!button) return;  

    const index = Number(button.dataset.index);  
    const action = button.dataset.action;  

    if (!cart[index]) return;  

    if (action === "increase") {  
        cart[index].quantity++;  
    }  

    else if (action === "decrease") {  

        cart[index].quantity--;  

        if (cart[index].quantity <= 0) {  
            cart.splice(index, 1);  
        }  

    }  

    else if (action === "remove") {  
        cart.splice(index, 1);  
    }  

    renderCart();  
      

});  

// Clear all cart items  
clearCartBtn.addEventListener("click", () => {  

    if (cart.length === 0) return;  

    cart = [];  

    renderCart();  

    document.getElementById("checkout-summary").hidden = true;  

});  

// Checkout  
checkoutBtn.addEventListener("click", () => {  

    if (cart.length === 0) return;  

    const summaryItems =  
        document.getElementById("summary-items");  

    const summaryTotal =  
        document.getElementById("summary-total");  

    const summary =  
        document.getElementById("checkout-summary");  

    summaryItems.innerHTML = "";  

    let grandTotal = 0;  

    cart.forEach(item => {  

        const subtotal = item.price * item.quantity;  

        grandTotal += subtotal;  

        const row = document.createElement("div");  
        row.className = "summary-row";  

        const foodName = document.createElement("span");  
        foodName.textContent =  
            item.name + " × " + item.quantity;  

        const foodPrice = document.createElement("strong");  
        foodPrice.textContent = formatPrice(subtotal);  

        row.append(foodName, foodPrice);  

        summaryItems.appendChild(row);  

    });  

    summaryTotal.textContent = formatPrice(grandTotal);  

    summary.hidden = false;  

    summary.scrollIntoView({  
        behavior: "smooth",  
        block: "center"  
    });  

});  

// Close checkout summary  
document.getElementById("close-summary")  
    .addEventListener("click", () => {  

        document.getElementById("checkout-summary").hidden = true;  

    });  

// Search foods  
const searchInput = document.getElementById("food-search");  

searchInput.addEventListener("input", () => {  

    const searchText = searchInput.value.toLowerCase();  

    document.querySelectorAll(".menu-section").forEach(section => {  

        let visibleFoods = 0;  

        section.querySelectorAll(".food").forEach(food => {  

            const name =  
                food.dataset.name.toLowerCase();  

            const description =  
                food.querySelector("p").textContent.toLowerCase();  

            const matches =  
                name.includes(searchText) ||  
                description.includes(searchText);  

            food.style.display = matches ? "" : "none";  

            if (matches) visibleFoods++;  

        });  

        section.style.display =  
            visibleFoods > 0 ? "" : "none";  

    });  

});  

// Initial cart display  
renderCart();//the above has an effect

})();
/* =========================
   MTY RESTAURANT
   MAIN JAVASCRIPT
========================= */

// Order Function
function orderFood(foodName) {
    alert("Thank you! You selected " + foodName);
}


// Wait until HTML is loaded
document.addEventListener("DOMContentLoaded", function() {

    /* =========================
       CONTACT FORM
    ========================= */

   const form = document.getElementById("contactForm");

    if (form) {

        form.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("name").value;

            alert(
                "Thank you " + name +
                "! Your message was received."
            );

            form.reset();

        });

    }
 /* =========================
       RESTAURANT SHOPPING CART
    ========================= */

   const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const emptyCart = document.getElementById("empty-cart");
    const checkoutBtn = document.getElementById("checkout-btn");
    const clearCartBtn = document.getElementById("clear-cart");
    //const cartCount = document.getElementById("cart-count");

    // Run cart code only on the menu page
    if (
        cartItems &&
        cartTotal &&
        emptyCart &&
        checkoutBtn &&
        clearCartBtn
    ) {

        // Restore saved cart
        let cart = JSON.parse(
            localStorage.getItem("mtyCart") || "[]"
        );


        // Format price
        function formatPrice(price) {

            return Number(price).toLocaleString("en-US") + " ETB";

        }


        // Save cart to localStorage
        function saveCart() {

            localStorage.setItem(
                "mtyCart",
                JSON.stringify(cart)
            );

        }


        // Display cart items
        function renderCart() {

            cartItems.innerHTML = "";

            let total = 0;

            cart.forEach((item, index) => {

                const subtotal = item.price * item.quantity;

                total += subtotal;

                const row = document.createElement("div");
                row.className = "cart-item";


                // Food information
                const info = document.createElement("div");

                const name = document.createElement("h4");
                name.textContent = item.name;

                const price = document.createElement("p");
                price.textContent =
                    formatPrice(item.price) + " each";

                info.append(name, price);


                // Quantity controls
                const quantityControls =
                    document.createElement("div");

                quantityControls.className = "quantity-controls";


                const decrease = document.createElement("button");

                decrease.textContent = "−";
                decrease.dataset.action = "decrease";
                decrease.dataset.index = index;


                const quantity = document.createElement("span");

                quantity.textContent = item.quantity;


                const increase = document.createElement("button");

                increase.textContent = "+";
                increase.dataset.action = "increase";
                increase.dataset.index = index;


                quantityControls.append(
                    decrease,
                    quantity,
                    increase
                );


                // Subtotal
                const subtotalText =
                    document.createElement("strong");

                subtotalText.textContent =
                    formatPrice(subtotal);


                // Remove button
                const remove = document.createElement("button");

                remove.textContent = "Remove";
                remove.className = "remove-btn";
                remove.dataset.action = "remove";
                remove.dataset.index = index;


                row.append(
                    info,
                    quantityControls,
                    subtotalText,
                    remove
                );

                cartItems.appendChild(row);

            });


            // Update total
            cartTotal.textContent = formatPrice(total);


            // Show empty cart message
            emptyCart.style.display =
                cart.length === 0 ? "block" : "none";


            // Disable checkout if cart is empty
            checkoutBtn.disabled = cart.length === 0;


            // Save every cart change
            saveCart();

        }


        /* =========================
           ADD TO CART
        ========================= */

        document.querySelectorAll(".add-cart").forEach(button => {

            button.addEventListener("click", () => {
 const name = button.dataset.name;

                const price = Number(button.dataset.price);


                // Check existing food
                const existingFood = cart.find(
                    item => item.name === name
                );


                if (existingFood) {

                    existingFood.quantity++;

                } else {

                    cart.push({

                        name: name,
                        price: price,
                        quantity: 1

                    });

                }


                renderCart();

                button.textContent = "Added ✓";

                setTimeout(() => {

                    button.textContent = "Add to Cart";

                }, 800);

            });

        });


        /* =========================
           INCREASE / DECREASE /
           REMOVE FOOD
        ========================= */

        cartItems.addEventListener("click", event => {

            const button = event.target.closest("button");

            if (!button) return;


            const index = Number(button.dataset.index);

            const action = button.dataset.action;


            if (!cart[index]) return;


            if (action === "increase") {

                cart[index].quantity++;

            }

            else if (action === "decrease") {

                cart[index].quantity--;

                if (cart[index].quantity <= 0) {

                    cart.splice(index, 1);

                }

            }

            else if (action === "remove") {

                cart.splice(index, 1);

            }


            renderCart();

        });


        /* =========================
           CLEAR CART
        ========================= */

       clearCartBtn.addEventListener("click", () => {

            if (cart.length === 0) return;


            cart = [];

            renderCart();

        });


        /* =========================
           CHECKOUT
        ========================= */

       checkoutBtn.addEventListener("click", () => {

            if (cart.length === 0) {

                alert("Your cart is empty!");

                return;

            }


            // Save cart before going to payment
            saveCart();


            // Open payment page
            window.location.href = "payment.html";

        });


        /* =========================
           SEARCH FOODS
        ========================= */

        const searchInput =
            document.getElementById("food-search");


        if (searchInput) {

            searchInput.addEventListener("input", () => {

                const searchText =
                    searchInput.value.toLowerCase();


                document.querySelectorAll(".menu-section")
                    .forEach(section => {

                        let visibleFoods = 0;


                        section.querySelectorAll(".food")
                            .forEach(food => {

                                const name =
                                    (food.dataset.name || "")
                                    .toLowerCase();


                                const description =
                                    (food.querySelector("p")?.textContent || "")
                                    .toLowerCase();


                                const matches =
                                    name.includes(searchText) ||
                                    description.includes(searchText);


                                food.style.display =
                                    matches ? "" : "none";


                                if (matches) visibleFoods++;

                            });


                        section.style.display =
                            visibleFoods > 0 ? "" : "none";

                    });

            });

        }


        // Initial cart display
        renderCart();
                        }
                        });