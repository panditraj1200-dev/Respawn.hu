// const { Children } = require("react");

const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});

fetch("footer.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("footer").innerHTML = data;
  });

  // add to cart...........>>>>>>
let cart = JSON.parse(localStorage.getItem("cart")) || [];

window.addToCart = function(name, price) {
  price = Number(price);
  

// ADD TO CART
// function addToCart(name, price) {
  // price = Number(price);

  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  // saveCart();
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart 🛒`);
}

// SAVE CART
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}


function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const el = document.getElementById("cart-count");
  if (el) el.innerText = count;
}

updateCartCount();
// UPDATE COUNT
// function updateCartCount() {
  // const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  // const el = document.getElementById("cart-count");
  // if (el) el.innerText = count;
// }

// SHOW CART (cart page ke liye)
function showCart() {
  const container = document.getElementById("cart");
  if (!container) return;

  container.innerHTML = "";

  cart.forEach((item, index) => {
    container.innerHTML += `
      <div>
        <p>${item.name} - ₹${item.price} x ${item.quantity}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });
}


// REMOVE ITEM
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  showCart();
}

// CLEAR CART
function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
  showCart();
}

// ON PAGE LOAD
window.onload = function () {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartCount();
  showCart();
};


  // mobilt responsive...............>>>>>>>..
 const mobileMenu = document.getElementById("mobileMenu");
        const toggleButton = document.querySelector(".toggle");

        // Toggle menu open/close
        function toggleMenu() {
            mobileMenu.classList.toggle("show");
        }

        // Close menu when user clicks outside
        document.addEventListener("click", function (event) {
            const clickedToggleButton = toggleButton.contains(event.target);
            const clickedInsideMenu = mobileMenu.contains(event.target);

            // Agar click menu ya toggle button ke bahar hua hai → menu close karo
            if (!clickedInsideMenu && !clickedToggleButton) {
                mobileMenu.classList.remove("show");
            }
        });

        // Close menu when user scrolls page
        window.addEventListener("scroll", function () {
            mobileMenu.classList.remove("show");
        });

// function pop(){
//     setTimeout(() => {
//         alert("welcome to join and enjoy royal products ");
//     },3000);
// }
// pop()

// Set target date (change as needed)..time
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 3); // 3 days from now

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").innerText = String(days).padStart(2, '0');
  document.getElementById("hours").innerText = String(hours).padStart(2, '0');
  document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
  document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}

// Update every second
setInterval(updateCountdown, 1000);
updateCountdown();

//   products slider

const slider = document.querySelector(".slider");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

next.addEventListener("click", () => {
  slider.scrollBy({
    left: 220,
    behavior: "smooth"
  });
});

prev.addEventListener("click", () => {
  slider.scrollBy({
    left: -220,
    behavior: "smooth"
  });
});
     
    //  product section search bar ..desktop
const searchInput = document.getElementById("search");
const resultsDiv = document.getElementById("results");
const products = [
      "iPhone 14",
      "Samsung Galaxy",
      "Nike Shoes",
      "Adidas T-shirt",
      "ShadowStrikeEliteGamingX",
      "HyperNovaBattleArenaProX"
    ];
    
    searchInput.addEventListener("input", function () {
  const value = this.value.toLowerCase();

  if (value === "") {
    resultsDiv.innerHTML = "";
    return;
  }

  const filtered = products.filter(function (item) {
    return item.toLowerCase().includes(value);
  });

  resultsDiv.innerHTML = filtered.length
    ? filtered.map(function (item) {
        return "<p>" + item + "</p>";
      }).join("")
    : "<p>No results found</p>";
});





function videoandbtn() {
    let video = document.querySelector(".video-cantainer");
    let btn = document.querySelector(".play");

    video.addEventListener("mousemove", function (move) {
        gsap.to(btn, {
            left: move.x -50,
            top: move.y -50

        });
    });

    video.addEventListener("mouseenter", function () {

        gsap.to(btn, {
            scale: 1,
            opacity: 1,
            // duration: 0.1
        });
    });
    video.addEventListener("mouseleave", function () {
        gsap.to(btn, {
            scale: 0,
            opacity: 0,
            // duration: 0.1
        });
    });

   
}
videoandbtn();

function animationh1(){
    gsap.from(".page1 h1",{
    y:30,
    opacity:0,
    delay:0.5,
    duration:0.8,
    stagger:0.3
});
  gsap.from(".page1 .video-cantainer",{
    y:30,
    opacity:0,
    delay:1.5,
    duration:0.8,
    stagger:0.3
});
}
animationh1()

let animate = document.querySelector(".page3");

animate.addEventListener("mousemove",function(dets){
   gsap.to(".cursor", {
        x: dets.clientX,
        y: dets.clientY,
        duration: 0.3,
        ease: "power3.out"
    });
});

animate.addEventListener("mouseenter",function(){
    gsap.to(".cursor",{
        //  opacity: 0,
         scale: 1,
         xPercent: -50,
         yPercent: -50,
         
});     
});

animate.addEventListener("mouseleave",function(){
    gsap.to(".cursor",{
        // opacity: 0,
        scale: 0,
        xPercent: -50,
        yPercent: -50
    }); 
});

// login system............>>>>>>>
 const userSection = document.getElementById("userSection");
const user = JSON.parse(localStorage.getItem("loggedInUser"));

if (user) {
    userSection.innerHTML = `
        <div class="user-menu">
            <i class="ri-user-line user-icon" onclick="toggleDropdown()"></i>

            <div class="dropdown" id="dropdownMenu">
                <p class="user-email">${user.email}</p>
                <a href="#">My Profile</a>
                <a href="#">My Orders</a>
                <button onclick="logout()">Logout</button>
            </div>
        </div>
    `;
} else {
    userSection.innerHTML = `
        <a href="login.html">
            <i class="ri-user-line"></i>
        </a>
    `;
}

window.addEventListener("click", function(e) {
    const menu = document.querySelector(".user-menu");
    const dropdown = document.getElementById("dropdownMenu");

    if (menu && !menu.contains(e.target)) {
        dropdown.classList.remove("show");
    }
});



function toggleDropdown() {
    document.getElementById("dropdownMenu").classList.toggle("show");
}

function logout() {
    localStorage.removeItem("loggedInUser");
    location.reload();
}



// wish list 
// Load wishlist from localStorage.....
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

//  Update header wishlist count
function updateWishlistCount() {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let countEl = document.getElementById("wishlist-count");

  if (!countEl) return;

  if (wishlist.length === 0) {
    countEl.style.display = "none";   //0
  } else {
    countEl.style.display = "inline-block"; //1+
    countEl.innerText = wishlist.length;
  }
}

// Toggle wishlist buttons (main page)
document.querySelectorAll(".wishlist").forEach(btn => {
  btn.addEventListener("click", function () {

    let card = this.closest(".cards");
    let id = card.getAttribute("data-id");

    // check if already in wishlist

    if (wishlist.includes(id)) {

      // remove
      wishlist = wishlist.filter(item => item !== id);
      this.classList.remove("active");
      this.textContent = "♡";

    } else {

      // ✅ add
      wishlist.push(id);
      this.classList.add("active");
      this.textContent = "❤️";
    }

    // save to localStorage
    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    // update header count
    updateWishlistCount();
  });
});

//  On page load: set active hearts
document.querySelectorAll(".cards").forEach(card => {
  let id = card.getAttribute("data-id");
  let btn = card.querySelector(".wishlist");

  if (wishlist.includes(id)) {
    btn.classList.add("active");
    btn.textContent = "❤️";
  }
});

//Initial header count update
updateWishlistCount();






