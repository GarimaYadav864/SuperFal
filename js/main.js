// Testimonials Carousel with Smooth Transition

let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.con');
const totalTestimonials = testimonials.length;
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

// Add CSS for smooth transitions
const style = document.createElement('style');
style.textContent = `
  .con {
    opacity: 1;
    transition: opacity 0.6s ease-in-out, transform 0.6s ease-in-out;
    transform: translateX(0);
  }
  
  .con.hidden {
    opacity: 0;
    transform: translateX(20px);
    position: absolute;
    pointer-events: none;
  }
  
  .con.active {
    opacity: 1;
    transform: translateX(0);
    position: relative;
    pointer-events: auto;
  }
`;
document.head.appendChild(style);

// Initialize - show only first testimonial
function initializeTestimonials() {
  testimonials.forEach((testimonial, index) => {
    if (index === 0) {
      testimonial.classList.add('active');
    } else {
      testimonial.classList.add('hidden');
    }
  });
}

// Show testimonial with smooth transition
function showTestimonial(index) {
  // Hide all testimonials
  testimonials.forEach((testimonial) => {
    testimonial.classList.remove('active');
    testimonial.classList.add('hidden');
  });
  
  // Ensure index is within bounds
  if (index >= totalTestimonials) {
    currentTestimonial = 0;
  } else if (index < 0) {
    currentTestimonial = totalTestimonials - 1;
  } else {
    currentTestimonial = index;
  }
  
  // Show current testimonial
  setTimeout(() => {
    testimonials[currentTestimonial].classList.remove('hidden');
    testimonials[currentTestimonial].classList.add('active');
  }, 50);
}

// Next button event listener
nextBtn.addEventListener('click', () => {
  showTestimonial(currentTestimonial + 1);
});

// Previous button event listener
prevBtn.addEventListener('click', () => {
  showTestimonial(currentTestimonial - 1);
});

// Auto-advance testimonials every 5 seconds
setInterval(() => {
  showTestimonial(currentTestimonial + 1);
}, 5000);

// Initialize on page load
initializeTestimonials();

// ---------------- PRODUCT DATA ----------------

const products = [
    {
        name: "Kashmir Cherry",
        price: 360,
        oldPrice: 500,
        location: "Kashmir",
        image: "images/cherry.jpeg"
    },
    {
        name: "Doodhiya Malda",
        price: 360,
        oldPrice: 560,
        location: "Bihar",
        image: "images/malda.jpeg"
    },
    {
        name: "Gir Kesar",
        price: 520,
        oldPrice: 700,
        location: "Gujarat",
        image: "images/kesar.jpeg"
    }
];

// ---------------- RENDER PRODUCTS ----------------

const productContainer = document.querySelector(".product-container");

    function renderProducts(){

    const searchValue = document.getElementById("searchInput")?.value.toLowerCase() || "";
    const locationValue = document.getElementById("locationFilter")?.value || "all";
    const sortValue = document.getElementById("priceSort")?.value || "default";

    let filteredProducts = [...products];

    // SEARCH
    if(searchValue){
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchValue)
        );
    }

    // FILTER
    if(locationValue !== "all"){
        filteredProducts = filteredProducts.filter(product =>
            product.location === locationValue
        );
    }

    // SORT
    if(sortValue === "low"){
        filteredProducts.sort((a,b) => a.price - b.price);
    } else if(sortValue === "high"){
        filteredProducts.sort((a,b) => b.price - a.price);
    }

    productContainer.innerHTML = "";

    filteredProducts.forEach(product => {

        const discount = Math.round(
            ((product.oldPrice - product.price) / product.oldPrice) * 100
        );

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div>
                <div class="bg">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="loc">
                    <span>${product.location}</span>
                </div>
            </div>

            <div class="content">
                <h2>${product.name}</h2>
                <p>Fresh farm-picked premium quality fruit.</p>
                <p>
                    <b>Rs. ${product.price}</b> 
                    <del>Rs. ${product.oldPrice}</del> 
                    <mark style="background-color: rgb(134 172 39)">
                        ${discount}% OFF
                    </mark>
                </p>
            </div>

            <div class="add-to-cart">
                <button 
                    class="addCartBtn"
                    data-name="${product.name}"
                    data-price="${product.price}"
                >
                    Add to Cart
                </button>
            </div>
        `;

        productContainer.appendChild(card);
    });

    attachCartListeners();
}


// ---------------- CART LOGIC ----------------

 cart = JSON.parse(localStorage.getItem("superphalCart")) || [];

function attachCartListeners(){

    const cartButtons = document.querySelectorAll(".addCartBtn");

    cartButtons.forEach(button => {
        button.addEventListener("click", () => {

            const name = button.getAttribute("data-name");
            const price = parseFloat(button.getAttribute("data-price"));

            let cart = JSON.parse(localStorage.getItem("superphalCart")) || [];

            const existingProduct = cart.find(item => item.name === name);

            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });
            }

            localStorage.setItem("superphalCart", JSON.stringify(cart));
            updateCartCount();
            alert(name + " added to cart!");
        });
    });
}

// ---------------- CART COUNT UPDATE ----------------

const cartCountElement = document.querySelector(".cart-count");

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("superphalCart")) || [];

    let totalItems = 0;
    cart.forEach(item => {
        totalItems += item.quantity;
    });

    cartCountElement.textContent = totalItems;
}
renderProducts();
updateCartCount();

document.getElementById("searchInput")?.addEventListener("input", renderProducts);
document.getElementById("locationFilter")?.addEventListener("change", renderProducts);
document.getElementById("priceSort")?.addEventListener("change", renderProducts);