/* ---------------- LOGIN ---------------- */
if (window.location.pathname.includes("index.html")) {
  document.getElementById("loginBtn").addEventListener("click", () => {
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (email === "admin@gmail.com" && pass === "admin1234") {
      alert("Login success");
      window.location.href = "admin.html";
    } else {
      alert("Wrong email or password");
    }
  });
}

/* ---------------- ADMIN ---------------- */

let fleetData = JSON.parse(localStorage.getItem("fleet")) || [];

if (window.location.pathname.includes("admin.html")) {
  document.getElementById("addFleet").addEventListener("click", addFleet);
  document.getElementById("categoryFilter").addEventListener("change", renderFleet);
  document.getElementById("availabilityFilter").addEventListener("change", renderFleet);
  document.getElementById("clearFilter").addEventListener("click", clearFilter);

  renderFleet();
}

 function addFleet() {
  const regNo = document.getElementById("regNo").value.trim();
  const category = document.getElementById("category").value;
  const driver = document.getElementById("driver").value.trim();
  const available = document.getElementById("available").value;

  if (!regNo || !category || !driver) {
    alert("Please fill all fields");
    return;
  }

  // Assign image based on category
  let imgUrl = "";
  switch (category) {
    case "Auto":
      imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcZl4Suco1y3P7_Nx7apPSUHuD2YHosC_9xA&s";
      break;
    case "Car":
      imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb1OobjbVflwtw9-1I_hv-ptAVYK4KP3slfTuKByfS6ApvvzYflbQtKm26gGdmvv77R_Q&usqp=CAU";
      break;
    case "Truck":
      imgUrl = "https://www.tata.co.za/sites/southafrica/files/styles/webp/public/post/UTF-8%28%20South%20Africa%20%29%20Ultra%20T14-20250506.jpg.webp?itok=WRfSSLbX";
      break;
    case "Bus":
      imgUrl = "https://previews.123rf.com/images/tamersaleh/tamersaleh2308/tamersaleh230801863/210730197-school-bus-vector-illustration-cartoon-school-bus-isolated-on-white-background.jpg";
      break;
    default:
      imgUrl = "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/5e80fcb6-3f8e-480c-945b-30a5359eb40e/JNmYjkVr3WOjsrbu.png";
  }

  fleetData.push({
    regNo,
    category,
    driver,
    available,
    img: imgUrl
  });

  saveAndReload();
}


function renderFleet() {
  const container = document.getElementById("fleetContainer");
  container.innerHTML = "";

  let categoryFilter = document.getElementById("categoryFilter").value;
  let availFilter = document.getElementById("availabilityFilter").value;

  let filtered = fleetData.filter(item => {
    return (
      (categoryFilter === "All" || item.category === categoryFilter) &&
      (availFilter === "All" || item.available === availFilter)
    );
  });

  filtered.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.img}" alt="Vehicle">
      <h3>${item.regNo}</h3>
      <p>Category: ${item.category}</p>
      <p>Driver: ${item.driver}</p>
      <p>Status: ${item.available}</p>

      <button onclick="updateDriver(${index})">Update Driver</button>
      <button onclick="toggleAvailability(${index})">Change Availability</button>
      <button onclick="deleteVehicle(${index})" style="background:#e63946;">Delete</button>
    `;

    container.appendChild(card);
  });
}

function updateDriver(i) {
  let newName = prompt("Enter new driver name:");

  if (!newName || newName.trim() === "") {
    alert("Driver name cannot be empty!");
    return;
  }

  fleetData[i].driver = newName;
  saveAndReload();
}

function toggleAvailability(i) {
  fleetData[i].available =
    fleetData[i].available === "Available" ? "Unavailable" : "Available";

  saveAndReload();
}

function deleteVehicle(i) {
  if (confirm("Delete this vehicle?")) {
    fleetData.splice(i, 1);
    saveAndReload();
  }
}

function clearFilter() {
  document.getElementById("categoryFilter").value = "All";
  document.getElementById("availabilityFilter").value = "All";
  renderFleet();
}

function saveAndReload() {
  localStorage.setItem("fleet", JSON.stringify(fleetData));
  renderFleet();
}
