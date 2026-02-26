let cart = JSON.parse(localStorage.getItem("superphalCart")) || [];

const cartContainer = document.querySelector(".cart-container");
const totalElement = document.querySelector(".cart-total");

function renderCart() {

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<h3 style='text-align:center;'>Your cart is empty 🥲</h3>";
        totalElement.textContent = "";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: Rs. ${item.price}</p>
            <div class="qty-controls">
    <button onclick="decreaseQty(${index})">−</button>
    <span>${item.quantity}</span>
    <button onclick="increaseQty(${index})">+</button>
</div>

<p>Subtotal: Rs. ${item.price * item.quantity}</p>

<button onclick="removeItem(${index})">Remove</button>
            <hr>
        `;

        cartContainer.appendChild(div);
    });

    totalElement.textContent = "Total Amount: Rs. " + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("superphalCart", JSON.stringify(cart));
    renderCart();
}

renderCart();

function increaseQty(index){
    cart[index].quantity += 1;
    localStorage.setItem("superphalCart", JSON.stringify(cart));
    renderCart();
}

function decreaseQty(index){
    if(cart[index].quantity > 1){
        cart[index].quantity -= 1;
    } else {
        cart.splice(index,1);
    }

    localStorage.setItem("superphalCart", JSON.stringify(cart));
    renderCart();
}