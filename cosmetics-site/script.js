async function loadCSV() {
  const response = await fetch('products.csv');
  const data = await response.text();
  const rows = data.split('\n').slice(1);
  const container = document.getElementById('product-list');
  if (!container) return;

  rows.forEach(row => {
    const cols = row.split(',');
    if (cols.length < 6) return;
    const [id, name, category, price, image, description] = cols;
    const div = document.createElement('div');
    div.classList.add('product');
    div.innerHTML = `
      <img src="images/${image.trim()}" alt="${name}">
      <h3>${name}</h3>
      <p>${description}</p>
      <p><strong>₹${price}</strong></p>
      <button onclick="addToCart('${name}', ${price})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

function displayCart() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('total-price');
  if (!container) return;

  container.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('product');
    div.innerHTML = `<h3>${item.name}</h3><p>₹${item.price}</p>`;
    container.appendChild(div);
    total += item.price;
  });

  totalEl.textContent = `Total: ₹${total}`;
}

window.onload = () => {
  loadCSV();
  displayCart();
};