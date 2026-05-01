const shipments = {
  "MRSU1694928": {
    item: "CT MRSU1694928",
    status: "In Transit",
    progress: 60,
    route: [
      { name: "Newyork Port", coords: [40.6759, -74.0829] },
      { name: "Turkey Port", coords: [36.8969, 30.7133] },
      { name: "Tema, Ghana", coords: [5.6698, -0.0166] }
    ],
    currentIndex: 1
  }
};

let map;

function track() {
  const id = document.getElementById("trackingID").value;
  const data = shipments[id];

  if (!data) {
    document.getElementById("result").innerHTML = "Tracking ID not found";
    return;
  }

  // Show shipment details + progress bar
  document.getElementById("result").innerHTML = `
    <h3>${data.item}</h3>
    <p>Status: ${data.status}</p>

    <div style="width: 80%; margin: auto; background: #ddd; height: 20px; border-radius: 10px;">
      <div style="width: ${data.progress}%; height: 100%; background: green; border-radius: 10px;"></div>
    </div>
    <p>${data.progress}% Completed</p>
  `;

  loadMap(data);
}

function loadMap(data) {

  if (map) {
    map.remove();
  }

  map = L.map('map').setView([20, 0], 2);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'Map data © OpenStreetMap'
  }).addTo(map);

  // Draw route
  const coords = data.route.map(p => p.coords);
  L.polyline(coords, { color: 'blue' }).addTo(map);

  // Add markers
  data.route.forEach((point, index) => {
    let marker = L.marker(point.coords).addTo(map)
      .bindPopup(point.name);

    if (index === data.currentIndex) {
      marker.openPopup();
    }
  });

  // Current ship position
  const current = data.route[data.currentIndex];
  L.marker(current.coords).addTo(map)
    .bindPopup("🚢 Current Location")
    .openPopup();
}