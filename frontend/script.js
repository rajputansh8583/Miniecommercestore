let cart = [];

fetch("http://localhost:5000/api/products")
  .then(response => {
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return response.json();
  })
  .then(products => {
    console.log("Products from backend:", products); // DEBUG

    const productsDiv = document.getElementById("products");

    if (products.length === 0) {
      productsDiv.innerHTML = "<p>No products available</p>";
      return;
    }

    products.forEach(product => {
      const div = document.createElement("div");
      div.innerHTML = `
        <h3>${product.name}</h3>
        <p>Price: ₹${product.price}</p>
        <p>${product.description}</p>
        <button onclick="addToCart('${product.name}')">Add to Cart</button>
        <hr/>
      `;
      productsDiv.appendChild(div);
    });
  })
  .catch(error => {
    console.error("Error:", error);
  });

function addToCart(name) {
  cart.push(name);
  renderCart();
}

function renderCart() {
  const cartList = document.getElementById("cart");
  cartList.innerHTML = "";

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    cartList.appendChild(li);
  });
}

function checkout() {
  alert("Checkout successful (no payment)");
  cart = [];
  renderCart();
}
