// ================= IMPORT COMPONENTS =================
import { navbar } from "../components/navbar/navbar.js";
document.querySelector(".navbar").innerHTML = navbar();

import { footer } from "../components/footer/footer.js";
document.querySelector(".footer-div").innerHTML = footer();

// ================= PAGE LINKING =================
document.querySelector("#navbar-kfc-logo").onclick = () => {
  location.href = "../index.html";
};
document.querySelector("#navbar-menu").onclick = () => {
  location.href = "../pages/menu.html";
};
document.querySelector("#navbar-man-icon").onclick = () => {
  location.href = "../pages/signup.html";
};
document.querySelector("#navbar-account").onclick = () => {
  location.href = "../pages/profile.html";
};
document.querySelector("#navbar-cart-bucket").onclick = () => {
  location.href = "../pages/cart.html";
};
document.querySelector(".cart-count").onclick = () => {
  location.href = "../pages/cart.html";
};

// ================= GOOGLE SHEET CONFIG =================
const SHEET_ID = "1ol6lS8Eb7LY5O4Yx3APfuIRViu5yl9rM_Ua6LMyo4nc";
const SHEET_NAME = "Menu";
const SHEET_URL = `https://opensheet.elk.sh/${SHEET_ID}/${SHEET_NAME}`;

// ================= GLOBAL STORAGE =================
window.onload = () => {
  localStorage.setItem("all-data", JSON.stringify([]));
  fetchMenuFromSheet();
};

// ================= FETCH MENU =================
async function fetchMenuFromSheet() {
  try {
    let res = await fetch(SHEET_URL);
    let data = await res.json();

    // Only ACTIVE items
    let activeItems = data.filter(item => {
  return String(item.Active).toLowerCase() === "true";
});


    // Save for filter/search
    localStorage.setItem("all-data", JSON.stringify(activeItems));

    updateCartUI();
    displayByCategory(activeItems);
  } catch (err) {
    console.error("Sheet fetch error:", err);
  }
}

// ================= DISPLAY CATEGORY-WISE =================
function displayByCategory(data) {
  const categories = [
    "CHICKEN",
    "NEW",
    "WRAP",
    "BURGERS",
    "SANDWICH",
    "DRINKS"
  ];

  categories.forEach(cat => {
    let container = document.querySelector(`#${cat} .card_container`);
    if (!container) return;

    container.innerHTML = "";

    data
      .filter(item => item["Category Name"].toUpperCase() === cat)
      .forEach(item => {
        container.append(createCard(item));
      });
  });
}

// ================= CREATE MENU CARD =================
function createCard(item) {
  let card = document.createElement("div");
  card.className = "card";

  // 🔧 SAFE FIELD MAPPING
  let name = item["Name"] || item["name"] || "Item Name";
  let image =
    item["Image URL"] ||
    item["Image Formula"] ||
    "https://via.placeholder.com/300x200?text=Zingerhut";
  let price = item["Price"] || 0;
  let category = item["Category Name"] || "";

  let ele = {
    id: item["Item ID"],
    title: name,
    price: "₹" + price,
    Image: image,
    category: category,
    qty: 1
  };

  card.innerHTML = `
    <div class="card_img">
      <img src="${ele.Image}" alt="${ele.title}">
    </div>

    <div class="card_details">
      <div class="card_details_title">${ele.title}</div>
      <div>
        <span class="price">₹${price}</span>
      </div>
    </div>

    <div class="card_btn_div">
      <button class="btn_addtoCart">Add To Cart</button>
    </div>
  `;

  card.querySelector(".card_img").onclick = () => addToDetails(ele);
  card.querySelector(".btn_addtoCart").onclick = () => AddToCart(ele);

  return card;
}


// ================= CART FUNCTIONS =================
function AddToCart(ele) {
  let cart = JSON.parse(localStorage.getItem("cart-data")) || [];
  cart.push(ele);
  localStorage.setItem("cart-data", JSON.stringify(cart));
  updateCartUI();
  alert("Item added to cart");
}

function addToDetails(ele) {
  localStorage.setItem("product-details", JSON.stringify([ele]));
  location.href = "details-page.html";
}

function updateCartUI() {
  let cartData = JSON.parse(localStorage.getItem("cart-data")) || [];
  document.querySelector(".cart-count").innerHTML = cartData.length;
  document.querySelector("#navbar-price").innerHTML =
    "₹" + cartTotal(cartData);
}

function cartTotal(dataArr) {
  let total = dataArr.reduce((acc, ele) => {
    let price = Number(ele.price.replace("₹", ""));
    return acc + price * ele.qty;
  }, 0);
  return total.toFixed(2);
}

// ================= SORT =================
document.querySelector("#sortby-price").addEventListener("change", () => {
  let value = document.querySelector("#sortby-price").value;
  let data = JSON.parse(localStorage.getItem("all-data")) || [];

  if (value === "l2h") {
    data.sort((a, b) => a.Price - b.Price);
  } else if (value === "h2l") {
    data.sort((a, b) => b.Price - a.Price);
  }

  displayByCategory(data);
});

// ================= SEARCH =================
document.querySelector("#btn-search").addEventListener("click", () => {
  let query = document.querySelector("#search-value").value.toLowerCase();
  let data = JSON.parse(localStorage.getItem("all-data")) || [];

  let results = data.filter(item =>
    item.Name.toLowerCase().includes(query)
  );

  showSearchResults(results, query);
});

function showSearchResults(data, query) {
  document.querySelector("#clear-search").style.display = "inline-block";
  document.querySelector(".query-results").innerHTML =
    `<h2>Found ${data.length} results for "${query}"</h2>`;

  let div = document.querySelector("#query-div");
  div.innerHTML = "";
  div.className = "card_container";

  data.forEach(item => {
    div.append(createCard(item));
  });
}

// ================= CLEAR SEARCH =================
document.querySelector("#clear-search").addEventListener("click", () => {
  location.reload();
});
