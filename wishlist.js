
fetch("footer.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("footer").innerHTML = data;
  });

// 🧠 Step 1: LocalStorage se wishlist lo
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

console.log(wishlist);


// 🧠 Step 2: Dummy product data (IMPORTANT)
let products = [
  {
    id: "1",
    name: "ASUS FHD Gaming Laptop",
    price: "$700",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnN-e8eYQYO7kMoqnVGamgxWuTGmWJtJ_lBA&s"
  },
  {
    id: "2",
    name: "sumsung ",
    price: "$999",
    image: "https://m.media-amazon.com/images/I/711OTIzLOGL._SX679_.jpg"
  },
   {
    id: "3",
    name: "iPhone 14",
    price: "$999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnN-e8eYQYO7kMoqnVGamgxWuTGmWJtJ_lBA&s"
  },
   {
    id: "4",
    name: "nokiya",
    price: "$999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnN-e8eYQYO7kMoqnVGamgxWuTGmWJtJ_lBA&s"
  },
   {
    id: "5",
    name: " 14",
    price: "$999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnN-e8eYQYO7kMoqnVGamgxWuTGmWJtJ_lBA&s"
  },
   {
    id: "6",
    name: "hp",
    price: "$999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnN-e8eYQYO7kMoqnVGamgxWuTGmWJtJ_lBA&s"
  },
   {
    id: "7",
    name: "asus",
    price: "$999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnN-e8eYQYO7kMoqnVGamgxWuTGmWJtJ_lBA&s"
  },
   {
    id: "8",
    name: "mac m4",
    price: "$999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnN-e8eYQYO7kMoqnVGamgxWuTGmWJtJ_lBA&s"
  }
];

// 🧠 Step 3: Container select karo
let container = document.getElementById("wishlistContainer");

// 🧠 Step 4: Filter products (sirf wishlist wale)
let filteredProducts = products.filter(p => wishlist.includes(p.id));

// 🧠 Step 5: Show karo UI me
function displayWishlist() {
  container.innerHTML = "";

  if (filteredProducts.length === 0) {
    container.innerHTML = "<h3>No items in wishlist </h3>";
    return;
  }

  filteredProducts.forEach(product => {
    let div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${product.image}" />
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <button class="remove" data-id="${product.id}">Remove</button>
    `;

    container.appendChild(div);
  });
}

displayWishlist();

// 🧠 Step 6: Remove button logic
container.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove")) {
    let id = e.target.getAttribute("data-id");

    wishlist = wishlist.filter(item => item !== id);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    location.reload(); // refresh
  }
});