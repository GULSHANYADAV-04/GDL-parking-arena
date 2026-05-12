let slots = { bus: 10, car: 10, bike: 20, auto: 15 };
let earnings = { total: 0 };
let vehicles = [];

// Park Vehicle
function parkVehicle() {
  const name = document.getElementById('name').value;
  const vehicleNumber = document.getElementById('vehicleNumber').value;
  const date = document.getElementById('date').value;
  const type = document.getElementById('vehicleType').value;

  if (slots[type] > 0) {
    let fee;
    if (type === 'bus') fee = 200;
    else if (type === 'car') fee = 150;
    else if (type === 'bike') fee = 50;
    else if (type === 'auto') fee = 100;

    slots[type]--;
    earnings.total += fee;
    vehicles.push({ name, vehicleNumber, date, type });

    alert(`Vehicle parked! Your fee: ₹${fee}`);
    document.getElementById('parkForm').reset();
  } else {
    alert(`${type.charAt(0).toUpperCase() + type.slice(1)} slots are full!`);
  }
}

// Check Vehicle
function checkVehicle() {
  const checkName = document.getElementById('checkName').value;
  const checkVehicleNumber = document.getElementById('checkVehicleNumber').value;
  const checkDate = document.getElementById('checkDate').value;

  const foundVehicle = vehicles.find(
    v =>
      v.name === checkName &&
      v.vehicleNumber == checkVehicleNumber &&
      v.date === checkDate
  );

  if (foundVehicle) {
    alert(`Your ${foundVehicle.type} is here!`);
  } else {
    alert('Vehicle not found.');
  }
}

// Display Insights
function displayInsights() {
  const insightsDisplay = document.getElementById('insightsDisplay');
  insightsDisplay.innerHTML = `
    <h3>Parking Insights</h3>
    <p>Total Earnings: ₹${earnings.total}</p>
    <p>Total Buses Parked: ${10 - slots.bus}</p>
    <p>Total Cars Parked: ${10 - slots.car}</p>
    <p>Total Bikes Parked: ${20 - slots.bike}</p>
    <p>Total Autos Parked: ${15 - slots.auto}</p>
  `;
}
