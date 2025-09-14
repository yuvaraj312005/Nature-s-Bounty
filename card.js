let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function saveCart() {
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    }

    function updateQuantity(index, change) {
      cart[index].quantity += change;
      if (cart[index].quantity <= 0) {
        cart.splice(index, 1); // remove if 0
      }
      saveCart();
    }

    function removeItem(index) {
      cart.splice(index, 1);
      saveCart();
    }

    function renderCart() {
      let cartItems = document.getElementById("cart-items");
      cartItems.innerHTML = "";
      let total = 0;

      cart.forEach((item, index) => {
        let subtotal = item.price * item.quantity;
        total += subtotal;

        let row = document.createElement("tr");
        row.innerHTML = `
          <td>${item.name}</td>
          <td>₹${item.price}</td>
          <td>
            <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
            ${item.quantity}
            <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
          </td>
          <td>₹${subtotal}</td>
          <td><button class="remove-btn" onclick="removeItem(${index})">Remove</button></td>
        `;
        cartItems.appendChild(row);
      });

      document.getElementById("cart-total").innerText = total;
    }

    // First time convert simple cart → with quantity
    cart = cart.map(item => ({ ...item, quantity: item.quantity || 1 }));
    saveCart();


    renderCart();
    document.getElementById("pay-button").onclick = function(e){
    var options = {
        "key": "rzp_test_1DP5mmOlF5G5ag", // Razorpay Key
        "amount":  1000,      // ₹500 in paise
        "currency": "INR",
        "name": "Fresh Fruits",
        "description": "Order Payment",
        "handler": function (response){
            alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
              localStorage.removeItem("cart"); 
               renderCart();

        },
        "theme": {
            "color": "#3399cc"
        }
    };
    var rzp1 = new Razorpay(options);
    rzp1.open();
    e.preventDefault();
}