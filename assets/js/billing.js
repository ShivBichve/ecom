const cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartLength = document.querySelector('.cart-length');
const checkoutBtn = document.querySelector(".checkout-btn");

console.log(checkoutBtn)

cartLength.innerText = cart.length;

function renderBilling() {
  const billingItems = document.getElementById("billing-items");
  const grandTotalEl = document.getElementById("grand-total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  billingItems.innerHTML = "";

  let grandTotal = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    grandTotal += subtotal;

    billingItems.innerHTML += `
      <div class="billing-item">
        <div class="product-info">
          <img src="${item.image}" alt="${item.name}">
          <span>${item.name}</span>
        </div>

        <!-- <span>${item.category}</span> -->

        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${index}, -1)">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
        </div>

        <span>$${item.price}</span>
        <span>$${subtotal.toFixed(2)}</span>

        <span class="remove-btn" onclick="removeItem(${index})">✕</span>
      </div>
    `;
  });

  grandTotalEl.textContent = `$${grandTotal.toFixed(2)}`;
}

function changeQty(index, delta) {
  // let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart[index].quantity += delta;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderBilling();
}

function removeItem(index) {
  // let cart = JSON.parse(localStorage.getItem("cart")) || [];
  Swal.fire({
    title: "Remove item?",
    text: "This product will be removed from your cart.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, remove it",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#d33",
    background: "#111",
    color: "#fff"
  }).then((result) => {
    if (result.isConfirmed) {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderBilling();

      Swal.fire({
        icon: "success",
        title: "Removed",
        text: "Item removed from cart",
        toast: true,
        position: "top",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
        background: "#111",
        color: "#fff"
      });
    }
  });
}

function handleAccordion() {
    const footerSections = document.querySelectorAll(".footer-content.accordion-item");

  footerSections.forEach(section => {
    const button = section.querySelector(".footer-toggle");
    const collapse = section.querySelector(".accordion-collapse");

    if (window.innerWidth <= 992) {
      // Mobile: enable accordion
      button.setAttribute("data-bs-toggle", "collapse");
      collapse.classList.remove("show");
    } else {
      // Desktop: disable accordion & keep open
      button.removeAttribute("data-bs-toggle");
      collapse.classList.add("show");
    }
  });
  }

checkoutBtn.addEventListener("click", () => {
  localStorage.removeItem("cart");
  cartLength.innerText = 0;
  Swal.fire({
    icon: "success",
    title: "Thank You!",
    text: "Your order was placed successfully.",
    background: "#111",
    color: "#fff",
    confirmButtonText: "Continue Shopping",
    allowOutsideClick: false
  });
  renderBilling();
});

document.addEventListener("DOMContentLoaded", () => {
  renderBilling();
  
  handleAccordion();
  window.addEventListener("resize", handleAccordion);
});