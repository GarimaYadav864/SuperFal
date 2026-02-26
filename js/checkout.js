let cart = JSON.parse(localStorage.getItem("superphalCart")) || [];

const summaryItems = document.querySelector(".summary-items");
const summaryTotal = document.querySelector(".summary-total");

function renderSummary(){

    if(cart.length === 0){
        summaryItems.innerHTML = "<p>Your cart is empty.</p>";
        summaryTotal.textContent = "";
        return;
    }

    let total = 0;
    summaryItems.innerHTML = "";

    cart.forEach(item => {
        total += item.price * item.quantity;

        summaryItems.innerHTML += `
            <p>${item.name} (x${item.quantity}) - Rs. ${item.price * item.quantity}</p>
        `;
    });

    summaryTotal.textContent = "Total: Rs. " + total;
}

function placeOrder(){
    alert("Order Placed Successfully! 🎉");
    localStorage.removeItem("superphalCart");
    window.location.href = "index.html";
}

renderSummary();
updateCartCount();