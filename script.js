let products = ["Shirts", "Pants", "T-shirts", "Jackets", "Shoes", "Hats", "Socks", "Sweaters", "Dresses"];

let searchBox = document.getElementById("searchingBox");
let productList = document.getElementById("productList");
let clearBtn = document.getElementById("clearBtn");

let currentIndex = -1;
let timeout;

// 🔹 SHOW PRODUCTS
function showProducts(list, searchValue = "") {
  productList.innerHTML = "";

  if (list.length === 0) {
    let li = document.createElement("li");
    li.textContent = `No results for "${searchValue}" ❌`;
    productList.appendChild(li);
    return;
  }

  list.forEach(product => {
    let li = document.createElement("li");

    if (searchValue) {
      let regex = new RegExp(`(${searchValue})`, "gi");
      li.innerHTML = product.replace(regex, "<span class='highlight'>$1</span>");
    } else {
      li.textContent = product;
    }

    productList.appendChild(li);
  });
}

// 🔹 HIGHLIGHT ACTIVE ITEM
function updateActive(items) {
  items.forEach(item => item.classList.remove("active"));

  if (items[currentIndex]) {
    items[currentIndex].classList.add("active");
  }
}

// 🔹 INITIAL LOAD
showProducts(products);
clearBtn.style.display = "none"; // 👈 hide on start

// 🔹 INPUT EVENT (DEBOUNCE + FILTER)
searchBox.addEventListener("input", function () {
  let value = searchBox.value.toLowerCase();

  currentIndex = -1;

  clearBtn.style.display = value ? "flex" : "none";

  clearTimeout(timeout);

  timeout = setTimeout(() => {
    let filteredProducts = products.filter(product =>
      product.toLowerCase().includes(value)
    );

    showProducts(filteredProducts, value);
  }, 300);
});

// 🔹 KEYBOARD NAVIGATION
searchBox.addEventListener("keydown", function (e) {
  let items = document.querySelectorAll("#productList li");

  if (e.key === "ArrowDown") {
    currentIndex++;
    if (currentIndex >= items.length) currentIndex = 0;
    updateActive(items);
  }

  if (e.key === "ArrowUp") {
    currentIndex--;
    if (currentIndex < 0) currentIndex = items.length - 1;
    updateActive(items);
  }

  if (e.key === "Enter") {
    if (items[currentIndex]) {
      searchBox.value = items[currentIndex].textContent;
      clearBtn.style.display = "flex";

      showProducts(products);
      currentIndex = -1;
    }
  }
});

// 🔹 CLEAR BUTTON
clearBtn.addEventListener("click", function () {
  searchBox.value = "";
  clearBtn.style.display = "none";
  currentIndex = -1;
  showProducts(products);
});