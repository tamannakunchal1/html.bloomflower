// ==========================
// GLOBAL CART COUNTER (shared)
// ==========================
let cartCount = 0;
const cartCountEl = document.getElementById("cart-count");
if (cartCountEl) {
  const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
  cartCount = savedCart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEl.textContent = cartCount;
}

// ==========================
// PRODUCT PAGE LOGIC
// ==========================
if (document.body.classList.contains("products-page")) {
  function addToCart(name, price) {
    cartCount++;
    if (cartCountEl) cartCountEl.textContent = cartCount;
    alert(name + " added to cart!");

    // Save to localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function changeImage(src, mainImageId) {
    document.getElementById(mainImageId).src = src;
  }

  // Expose to global (for inline onclick)
  window.addToCart = addToCart;
  window.changeImage = changeImage;
}

// ==========================
// CART PAGE LOGIC
// ==========================
if (document.body.classList.contains("cart-page")) {
  const cartBody = document.getElementById("cart-body");

  function loadCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartBody.innerHTML = "";
    let grandTotal = 0;

    cart.forEach((item, index) => {
      const total = item.price * item.quantity;
      grandTotal += total;

      const row = `
        <tr>
          <td>${item.name}</td>
          <td>₹${item.price}</td>
          <td><input type="number" min="1" value="${item.quantity}" onchange="updateQuantity(${index}, this.value)"></td>
          <td class="item-total">₹${total}</td>
          <td><button onclick="removeItem(${index})">Remove</button></td>
        </tr>
      `;
      cartBody.innerHTML += row;
    });

    document.getElementById("grand-total").textContent = "₹" + grandTotal;
  }

  function updateQuantity(index, quantity) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].quantity = parseInt(quantity);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
  }

  function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();

    // update header cart count
    const newCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountEl) cartCountEl.textContent = newCount;
  }

  window.updateQuantity = updateQuantity;
  window.removeItem = removeItem;
  loadCart();
}

// ==========================
// ACCOUNT PAGE LOGIC
// ==========================
function toggleForm(formType) {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const title = document.getElementById("formTitle");

  if (formType === "signup") {
    loginForm.classList.remove("active");
    signupForm.classList.add("active");
    title.textContent = "Sign Up";
  } else {
    signupForm.classList.remove("active");
    loginForm.classList.add("active");
    title.textContent = "Login";
  }
}

// ✅ Password rule checker
function isValidPassword(password) {
  const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
  return regex.test(password);
}

// ✅ SIGNUP VALIDATION
function handleSignup() {
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const phone = document.getElementById("signupPhone").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!name || (!email && !phone) || !password) {
    alert("⚠️ All fields must be filled!");
    return;
  }

  if (!isNaN(name)) {
    alert("❌ Name cannot be numeric!");
    return;
  }

  if (email && (!email.includes("@") || !email.includes("."))) {
    alert("❌ Please enter a valid email!");
    return;
  }

  if (phone && (!/^\d{10}$/.test(phone))) {
    alert("❌ Phone number must be 10 digits!");
    return;
  }

  if (!isValidPassword(password)) {
    alert("❌ Password must be at least 8 characters, with one uppercase, one number, and one special character!");
    return;
  }

  alert("✅ Signup successful!");
}

// ✅ LOGIN VALIDATION
function handleLogin() {
  const identifier = document.getElementById("loginIdentifier").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!identifier || !password) {
    alert("⚠️ Please fill in all fields!");
    return;
  }

  // Check if identifier is valid email or 10-digit number
  const isEmail = identifier.includes("@") && identifier.includes(".");
  const isNumber = /^\d{10}$/.test(identifier);

  if (!isEmail && !isNumber) {
    alert("❌ Enter a valid email or 10-digit phone number!");
    return;
  }

  // Validate password rules
  if (!isValidPassword(password)) {
    alert("❌ Password must be at least 8 characters, with one uppercase, one number, and one special character!");
    return;
  }

  alert("✅ Login successful!");
}

// ✅ Forgot password demo
document.getElementById("forgotPassword").addEventListener("click", () => {
  alert("🔑 Password reset link sent to your email (demo only)");
});