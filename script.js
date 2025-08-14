const productsData = [
  { name: 'T-shirt', price: 499, img: 'T-shirt.jpg' },
  { name: 'Shirt', price: 799, img: 'shirt.jpg' },
  { name: 'Bag', price: 1299, img: 'bag.jpg' },
  { name: 'Lipstick', price: 299, img: 'lipstick.jpg' },
  { name: 'Cycle', price: 3999, img: 'cycle.jpg' },
  { name: 'Bracelet', price: 199, img: 'bracelet.jpg' },
  { name: 'Mobile', price: 99999, img: 'mobile phone.jpg' },
  { name: 'Smartwatch', price: 4999, img: 'smart watch.jpg' },
];

const productsContainer = document.getElementById('products');
const cartItemsContainer = document.getElementById('cartItems');
let cart = [];

document.getElementById('shopBtn').onclick = () => {
  document.getElementById('intro').style.display = 'none';
  productsContainer.style.display = 'block';
  showProducts();
};

document.getElementById('cartBtn').onclick = () => {
  productsContainer.style.display = 'none';
  document.getElementById('intro').style.display = 'none';
  document.getElementById('orderForm').style.display = 'none';
  document.getElementById('cartSection').style.display = 'block';
  showCart();
};

function showProducts() {
  productsContainer.innerHTML = '';
  productsData.forEach((product, index) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>Price: ₹${product.price}</p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;
    productsContainer.appendChild(div);
  });
}

function addToCart(index) {
  cart.push(productsData[index]);
  document.getElementById('cartCount').innerText = cart.length;
  alert(productsData[index].name + " added to cart!");
}

function showCart() {
  cartItemsContainer.innerHTML = '';
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
    return;
  }
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <h4>${item.name}</h4>
      <p>Price: ₹${item.price}</p>
    `;
    cartItemsContainer.appendChild(div);
  });
}

function showOrderForm() {
  document.getElementById('cartSection').style.display = 'none';
  document.getElementById('orderForm').style.display = 'block';
}

function placeOrder() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const contact = document.getElementById('contact').value;
  const address = document.getElementById('address').value;

  if (!name || !email || !contact || !address) {
    alert("Please fill in all the details.");
    return;
  }

  alert("Order placed successfully!\nThank you for shopping with us, " + name + " 😊");
  cart = [];
  document.getElementById('cartCount').innerText = 0;
  document.getElementById('orderForm').style.display = 'none';
  document.getElementById('intro').style.display = 'block';
}