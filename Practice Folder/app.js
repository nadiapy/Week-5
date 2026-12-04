const products = [
  { name: "Daisy Tote", price: 3200, image: "images/bag1.jpg" },
  { name: "Sunday Bucket Bag", price: 2800, image: "images/bag2.jpg" },
  { name: "Mini Shoulder Bag", price: 2400, image: "images/bag3.jpg" },
  { name: "Market Bag", price: 2600, image: "images/bag4.jpg" },
];

const list = document.getElementById("product-list");

for (const product of products) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="card-body">
      <h3>${product.name}</h3>
      <p class="price">Rs. ${product.price.toLocaleString()}</p>
    </div>
  `;
  list.appendChild(card);
}