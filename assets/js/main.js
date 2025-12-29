const products = [
  {
    id: 1,
    name: "Gramophone",
    price: 112.00,
    image: "./assets/images/13-360x360.jpg",
    quantity: 0,
    category: "historical"
  },
  {
    id: 6,
    name: "Show Piece",
    price: 98.00,
    image: "./assets/images/8-360x360.jpg",
    quantity: 0,
    category: "kettle"
  },
  {
    id: 4,
    name: "Blackbeard Gun",
    price: 112.00,
    image: "./assets/images/3-360x360.jpg",
    quantity: 0,
    category: "historical"
  },
  {
    id: 3,
    name: "Chair",
    price: 1202.00,
    image: "./assets/images/15-360x360.jpg",
    quantity: 0,
    category: "crafts"
  },
];

const cart = JSON.parse(localStorage.getItem("cart")) || [];

let productDiv = document.querySelector('.products');
let cartLength = document.querySelector('.cart-length');

cartLength.innerText = cart.length;

const addToCart = (idx) => {
  // console.log(products[idx]);
  const product = products[idx];

  const existingProduct = cart.find(item => item.id === product.id);

  if (existingProduct) {
    // console.log(existingProduct)
    existingProduct.quantity += 1;
    Swal.fire({
      icon: "info",
      title: "Quantity Updated",
      toast: true,
      position: "top",
      background: "#111",
      color: "#fff",
      showConfirmButton: false,
      timer: 1500
    });
  } else {
    product.quantity = 1;
    cart.push(product);
    Swal.fire({
      icon: "success",
      title: "Added to Cart",
      toast: true,
      position: "top",
      showConfirmButton: false,
      timer: 1800,
      background: "#111",
      color: "#fff",
      timerProgressBar: true
    });
  }

  cartLength.innerText = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
};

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

document.addEventListener("DOMContentLoaded", () => {
  // console.log(productDiv)
  products.map((product, idx) => {
    productDiv.innerHTML += ` 
      <div class="col-lg-3 col-md-4 col-sm-6 col-12 product-item pt-lg-0 pt-4">
          <div class="product-thumb">
              <div class="image">
                  <img src="${product.image}" class="img-fluid w-100">
              </div>
              <div class="thumb-desc mt-4">
                  <div class="caption text-center">
                      <div class="product-title">
                          <h4>${product.name}</h4>
                      </div>
                      <div class="product-price">
                          <span class="price">$${product.price}</span>
                      </div>
                      <div class="toggle-btn">
                        <button class="add-to-cart mt-3" onclick="addToCart(${idx})">
                            ADD TO CART
                        </button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    `
  })

  

  handleAccordion();
  window.addEventListener("resize", handleAccordion);
});