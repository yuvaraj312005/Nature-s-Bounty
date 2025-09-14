 let isLogin = true;

    function toggleForm() {
      const title = document.getElementById("form-title");
      const btn = document.querySelector("button");
      const toggleText = document.querySelector(".toggle");

      if (isLogin) {
        title.textContent = "Sign Up";
        btn.textContent = "Sign Up";
        toggleText.textContent = "Already have an account? Login";
        isLogin = false;
      } else {
        title.textContent = "Login";
        btn.textContent = "Login";
        toggleText.textContent = "Don’t have an account? Sign up";
        isLogin = true;
      }
    }

    function handleAuth() {
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      if (username === "" || password === "") {
        alert("Please fill in all fields!");
        return;
      }

    
      if (!isLogin) {
        localStorage.setItem("user", JSON.stringify({ username, password }));
        alert("Signup successful! Please login.");
        toggleForm();
        return;
      }

      
      const savedUser = JSON.parse(localStorage.getItem("user"));
      if (savedUser && savedUser.username === username && savedUser.password === password) {
        alert("Login successful!");
        window.location.href = "shop.html"; 
      } else {
        alert("Invalid username or password!");
      }
    }


function loadCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-icon").innerText = "🛒 Cart (" + count + ")";
}
// menu
  function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
  }


function addToCart(id, name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, name, price: parseFloat(price), quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCartCount();
}
function payNow() {
      let cart = getCart();
      let totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      if(totalAmount === 0){
        alert("Your cart is empty!");
        return;
      }

      var options = {
        "key": "rzp_test_1DP5mmOlF5G5ag", // Replace with your Razorpay Key ID
        "amount": totalAmount * 100, // Amount in paise
        "currency": "INR",
        "name": "My Shop",
        "description": "Test Transaction",
        "handler": function (response){
          alert("✅ Payment Successful!\nPayment ID: " + response.razorpay_payment_id);
          localStorage.removeItem("cart"); // clear cart after successful payment
          renderCart();
        },
        "prefill": {
          "name": "Your Name",
          "email": "youremail@example.com",
          "contact": "9999999999"
        },
        "theme": {
          "color": "#3399cc"
        }
      };

      var rzp1 = new Razorpay(options);

      // Handle Payment Failure ❌
      rzp1.on('payment.failed', function (response){
        alert("❌ Payment Failed!\nReason: " + response.error.description);
      });

      rzp1.open();
    }

    // renderCart();

    renderCart();
 


