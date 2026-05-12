let slots = { bus: 10, car: 10, bike: 20, auto: 15 };
let vehicles = JSON.parse(localStorage.getItem('vehicles')) || [];
let slotData = JSON.parse(localStorage.getItem('slotData')) || initializeSlotData();

function initializeSlotData() {
  return {
    bus: Array(10).fill(null),
    car: Array(10).fill(null),
    bike: Array(20).fill(null),
    auto: Array(15).fill(null)
  };
}

// Save data
function saveData() {
  localStorage.setItem('vehicles', JSON.stringify(vehicles));
  localStorage.setItem('slotData', JSON.stringify(slotData));
}

// Park Vehicle
function parkVehicle() {
  const name = document.getElementById('name').value;
  const vehicleNumber = document.getElementById('vehicleNumber').value;
  const date = document.getElementById('date').value;
  const type = document.getElementById('vehicleType').value;

  const availableSlotIndex = slotData[type].findIndex(slot => slot === null);

  if (availableSlotIndex !== -1) {
    let fee;
    switch (type) {
      case 'bus': fee = 200; break;
      case 'car': fee = 150; break;
      case 'bike': fee = 50; break;
      case 'auto': fee = 100; break;
    }

    vehicles.push({ name, vehicleNumber, date, type, fee, slotIndex: availableSlotIndex, status: 'Parked' });
    slotData[type][availableSlotIndex] = { vehicleNumber, type };

    slots[type]--;
    saveData();

    alert(`Vehicle parked in slot ${availableSlotIndex + 1} for ${type}! Fee: ₹${fee}`);
    window.location.href = "receipt.html"; // Redirect to receipt
  } else {
    alert(`No available slots for ${type}!`);
  }
}

// Exit Vehicle
function exitVehicle() {
  const exitVehicleNumber = document.getElementById('exitVehicleNumber').value;

  // Find the vehicle to be exited
  const vehicleIndex = vehicles.findIndex(v => v.vehicleNumber === exitVehicleNumber && v.status === 'Parked');
  if (vehicleIndex !== -1) {
    const vehicle = vehicles[vehicleIndex];
    slotData[vehicle.type][vehicle.slotIndex] = null; // Free the slot

    vehicles.splice(vehicleIndex, 1); // Remove the vehicle from the array

    slots[vehicle.type]++;
    saveData(); // Save updated data

    alert(`Vehicle ${exitVehicleNumber} exited. Slot ${vehicle.slotIndex + 1} is now free.`);
    window.location.reload();
  } else {
    alert('Vehicle not found or already exited.');
  }
}

// Display Slots
function displaySlots() {
  loadSlotData();
  const slotDisplay = document.getElementById('slotsDisplay');

  Object.keys(slotData).forEach(type => {
    const section = document.createElement('section');
    section.innerHTML = `<h3>${type.toUpperCase()} Slots</h3>`;

    const slotContainer = document.createElement('div');
    slotContainer.classList.add('slot-container');

    slotData[type].forEach((slot, index) => {
      const slotBox = document.createElement('div');
      slotBox.classList.add('slot-box');
      slotBox.textContent = slot ? `${slot.vehicleNumber} (${slot.type})` : `Slot ${index + 1}`;
      slotBox.style.backgroundColor = slot ? '#ff4c4c' : '#4caf50'; // Red if occupied, Green if available

      slotContainer.appendChild(slotBox);
    });

    section.appendChild(slotContainer);
    slotDisplay.appendChild(section);
  });
}

function loadSlotData() {
  slotData = JSON.parse(localStorage.getItem('slotData')) || initializeSlotData();
}

// Receipt
function generateReceipt() {
  const receiptDetails = document.getElementById('receiptDetails');
  if (vehicles.length === 0) {
    receiptDetails.innerHTML = '<p>No vehicles currently parked.</p>';
  } else {
    receiptDetails.innerHTML = vehicles.map(vehicle => `
      <div>
        <h3>Receipt for ${vehicle.vehicleNumber}</h3>
        <p>Name: ${vehicle.name}</p>
        <p>Type: ${vehicle.type}</p>
        <p>Date: ${vehicle.date}</p>
        <p>Slot: ${vehicle.slotIndex + 1}</p>
        <p>Fee: ₹${vehicle.fee}</p>
        <hr>
      </div>
    `).join('');
  }
}


// Initialize
window.onload = function() {
  const path = window.location.pathname;
  if (path.includes('slots.html')) {
    displaySlots();
  } else if (path.includes('receipt.html')) {
    generateReceipt();
  }
};
// check vehicle
function checkVehicle() {
  const checkName = document.getElementById('checkName').value.trim();
  const checkVehicleNumber = document.getElementById('checkVehicleNumber').value.trim();
  const checkDate = document.getElementById('checkDate').value;

  if (!checkName || !checkVehicleNumber || !checkDate) {
    alert('Please fill in all the fields.');
    return;
  }

  const foundVehicle = vehicles.find(
    v =>
      v.name.toLowerCase() === checkName.toLowerCase() &&
      v.vehicleNumber === checkVehicleNumber &&
      v.date === checkDate &&
      v.status === 'Parked'
  );

  if (foundVehicle) {
    alert(`Vehicle Found!\n\nName: ${foundVehicle.name}\nType: ${foundVehicle.type}\nSlot: ${foundVehicle.slotIndex + 1}\nDate: ${foundVehicle.date}\nFee Paid: ₹${foundVehicle.fee}`);
  } else {
    alert('Vehicle not found or already exited.');
  }

  document.getElementById('checkForm').reset();
}
function displayInsights() {
  const insightsDisplay = document.getElementById('insightsDisplay');

  // Calculate totals from the vehicles array
  const totalEarnings = vehicles.reduce((sum, v) => sum + v.fee, 0);
  const totalVehiclesParked = vehicles.filter(v => v.status === 'Parked').length;

  const parkedVehiclesCount = {
    bus: vehicles.filter(v => v.type === 'bus' && v.status === 'Parked').length,
    car: vehicles.filter(v => v.type === 'car' && v.status === 'Parked').length,
    bike: vehicles.filter(v => v.type === 'bike' && v.status === 'Parked').length,
    auto: vehicles.filter(v => v.type === 'auto' && v.status === 'Parked').length,
  };

  // Generate the insights content
  insightsDisplay.innerHTML = `
    <h3>Today's Parking Insights</h3>
    <p>Total Earnings: ₹${totalEarnings}</p>
    <p>Total Vehicles Currently Parked: ${totalVehiclesParked}</p>
    <p>Buses Parked: ${parkedVehiclesCount.bus} (Available Slots: ${slots.bus})</p>
    <p>Cars Parked: ${parkedVehiclesCount.car} (Available Slots: ${slots.car})</p>
    <p>Bikes Parked: ${parkedVehiclesCount.bike} (Available Slots: ${slots.bike})</p>
    <p>Autos Parked: ${parkedVehiclesCount.auto} (Available Slots: ${slots.auto})</p>
  `;
}

