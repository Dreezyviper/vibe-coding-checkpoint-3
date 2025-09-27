// Reusable Card Component
function Card(title, price, features) {
  const featureList = features.map(f => <li>${f}</li>).join("");
  return `
    <div class="pricing">
      <h2 class="title">${title}</h2>
      <p class="price">${price}</p>
      <ul class="features">${featureList}</ul>
      <button class="btn">Start Trial</button>
    </div>
  `;
}

// Render multiple cards
document.getElementById("app").innerHTML = `
  ${Card("Basic Plan", "$9.99 /month", ["1 GB Storage", "Basic Support", "All Core Features"])}
  ${Card("Pro Plan", "$19.99 /month", ["10 GB Storage", "Priority Support", "All Core Features"])}
  ${Card("Enterprise Plan", "$49.99 /month", ["100 GB Storage", "Dedicated Support", "Advanced Features"])}
`;