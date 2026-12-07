
const properties = [
  {
    name: "Modern 1BHK Apartment",
    location: "Kalyan West",
    price: 11000,
    type: "Rent"
  },
  {
    name: "Spacious 2BHK Apartment",
    location: "Dombivli East",
    price: 18000,
    type: "Rent"
  },
  {
    name: "Premium 1RK Apartment",
    location: "Thakurli",
    price: 7000,
    type: "Rent"
  }
];

function displayProperties(list) {
  const container = document.getElementById("property-list");

  if (list.length === 0) {
    container.innerHTML = "<p>No matching properties found.</p>";
    return;
  }

  container.innerHTML = list.map(property => `
    <div class="property-card">
      <h3>${property.name}</h3>
      <p>📍 ${property.location}</p>
      <p>₹${property.price.toLocaleString("en-IN")} / month</p>
      <p>${property.type}</p>
    </div>
  `).join("");
}

function searchProperty() {
  const search = document.querySelector("input")
    .value.toLowerCase().trim();

  const filtered = properties.filter(property =>
    property.location.toLowerCase().includes(search)
  );

  displayProperties(filtered);
}

displayProperties(properties);
