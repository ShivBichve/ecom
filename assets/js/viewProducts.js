const historicalProducts = [
  { 
    id: 1,
    name: "Gramophone", 
    price: 112, 
    image: "./assets/images/13-360x360.jpg",
    quantity: 0,
    category: "historical" 
  },
  { 
    id: 2,
    name: "Antique Radio", 
    price: 110, 
    image: "./assets/images/1-360x360.jpg",
    quantity: 0,
    category: "historical"
  },
  { 
    id: 8,
    name: "Bell Telephone", 
    price: 98, 
    image: "./assets/images/2-360x360.jpg",
    quantity: 0,
    category: "historical" 
  },
  { 
    id: 4,
    name: "Blackbeard Gun", 
    price: 122, 
    image: "./assets/images/3-360x360.jpg",
    quantity: 0,
    category: "historical" 
  },
];

const craftsProducts = [
  { 
    id: 3, 
    name: "Chair", 
    price: 122, 
    image: "./assets/images/2-390x390.jpg", 
    quantity: 0,
    category: "crafts" 
  },
  { 
    id: 7, 
    name: "Table", 
    price: 116, 
    image: "./assets/images/14-360x360.jpg", 
    quantity: 0,
    category: "crafts" 
  }
];

const kettleProducts = [
  { 
    id: 5, 
    name: "Pot", 
    price: 122, 
    image: "./assets/images/11-360x360.jpg", 
    quantity: 0,
    category: "kettle"
  },
  { 
    id: 6, 
    name: "Show Piece", 
    price: 98, 
    image: "./assets/images/8-360x360.jpg", 
    quantity: 0,
    category: "kettle" 
  },
];

// ALL PRODUCTS (combine)
const allProducts = [
  ...historicalProducts,
  ...craftsProducts,
  ...kettleProducts
];

const cart = JSON.parse(localStorage.getItem("cart")) || [];

let products = document.querySelector('.products');
let cartLength = document.querySelector('.cart-length');

cartLength.innerText = cart.length;

const addToCart = (idx) => {
  console.log(allProducts[idx]);
  const product = allProducts[idx];

  const existingProduct = cart.find(item => item.id === product.id);

  if (existingProduct) {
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

function renderProducts(type) {
  let productsToRender = [];

  switch (type) {
    case "historical":
      productsToRender = historicalProducts;
      break;
    case "crafts":
      productsToRender = craftsProducts;
      break;
    case "kettle":
      productsToRender = kettleProducts;
      break;
    default:
      productsToRender = allProducts;
  }

//   console.log(productsToRender)

  products.innerHTML = "";

  productsToRender.forEach((product, idx) => {
    products.innerHTML += `
      <div class="col-lg-3 col-md-4 col-sm-6 col-12 product-item mt-5">
        <div class="product-thumb">
            <div class="image">
                <img src="${product.image}" alt="${product.name}" class="img-fluid w-100">
            </div>
            <div class="thumb-desc mt-4">
                <div class="caption text-center">
                    <div class="product-title">
                        <h4>${product.name}</h4>
                    </div>
                    <div class="product-price">
                        <span class="price">$${product.price}</span>
                    </div>
                    <button class="add-to-cart mt-3" onclick="addToCart(${idx})">
                        ADD TO CART
                    </button>
                </div>
            </div>
        </div>
    </div>
    `;
  });
}


document.addEventListener("DOMContentLoaded", () => {
    renderProducts("all");
    
    handleAccordion();
    window.addEventListener("resize", handleAccordion);
});

document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
  });
});