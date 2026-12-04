// Task 1: total of a list of items
function total(items) {
  let sum = 0;
  for (const item of items) {
    sum += item.price * item.quantity;
  }
  return sum;
}

// Task 2: products, including one that is out of stock
const products = [
  { name: "Lahori black tea 450 g", price: 890, inStock: true },
  { name: "Zaiqa biryani masala", price: 250, inStock: true },
  { name: "Basmati rice 5 kg", price: 1900, inStock: true },
  { name: "Cooking oil 3 L", price: 1000, inStock: false },   // out of stock
];

const list = document.getElementById("product-list");

for (const product of products) {
  const card = document.createElement("li");
  card.className = "product-card";

  card.innerHTML = `
    <h3>${product.name}</h3>
    <p>Rs. ${product.price.toLocaleString()}</p>
  `;

  if (!product.inStock) {
    const note = document.createElement("p");
    note.textContent = "Out of stock";
    note.className = "out-of-stock";
    card.appendChild(note);
  }

  list.appendChild(card);
}

// Task 3: log the products under Rs 1,000
const cheap = products.filter((product) => product.price < 1000);
console.log(cheap);

// Check task 1
console.log(total([{ price: 120, quantity: 3 }, { price: 50, quantity: 2 }])); // 460


