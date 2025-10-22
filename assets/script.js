// ======= Login Routing =======
function login(role) {
  if (role === 'student') {
    window.location.href = "student.html";
  } else if (role === 'admin') {
    window.location.href = "admin.html";
  } else if (role === 'alumni') {
    window.location.href = "alumni.html";
  }
}

// ======= Student Certificate =======
function generateCertificate() {
  const name = document.getElementById("name").value.trim();
  const major = document.getElementById("major").value.trim();
  const year = document.getElementById("year").value;
  const fairs = parseInt(document.getElementById("fairs").value);
  const outcome = document.getElementById("outcome").value;
  const result = document.getElementById("result");

  if (!name || !major || isNaN(fairs)) {
    alert("Please fill out all fields!");
    return;
  }

  let certificate = "";
  let badgeClass = "";
  let message = "";

  if (fairs >= 1 && outcome === "None") {
    certificate = "Explorer Certificate";
    badgeClass = "explorer";
    message = "You’ve started your career journey!";
  } 
  else if (fairs >= 3 && outcome === "None") {
    certificate = "Engaged Participant Certificate";
    badgeClass = "engaged";
    message = "You’re an active participant in multiple fairs!";
  } 
  else if (outcome === "Internship") {
    certificate = "Career-Ready Certificate";
    badgeClass = "ready";
    message = "You’ve achieved verified internship experience!";
  } 
  else if (outcome === "Full-Time") {
    certificate = "Professional Achiever Certificate";
    badgeClass = "pro";
    message = "You’ve successfully secured a full-time job offer!";
  } 
  else {
    certificate = "No Certificate Yet";
    message = "Attend a fair or update your outcome to earn your first certificate!";
  }

  result.style.display = "block";
  result.innerHTML = `
    <h3>Career Summary for ${name}</h3>
    <p><strong>Major:</strong> ${major}</p>
    <p><strong>Year:</strong> ${year}</p>
    <p><strong>Fairs Attended:</strong> ${fairs}</p>
    <p><strong>Outcome:</strong> ${outcome}</p>
    <p><strong>Certificate Level:</strong> 
       <span class="badge ${badgeClass}">${certificate}</span></p>
    <p>${message}</p>
    <hr>
    <p>🎓 This page simulates how your Career Fair Tracker would issue verified certificates
       once outcomes are reviewed by Career Services.</p>
  `;
}

// ======= Admin Controls =======
function addFair() {
  alert("This would open a form to add a new fair (to be implemented).");
}

function verifyOutcome(btn) {
  btn.parentNode.previousElementSibling.textContent = "✅";
  btn.textContent = "Verified";
  btn.disabled = true;
  alert("Outcome successfully verified!");
}

// ======= Alumni Certificate =======
function generateAlumniCertificate() {
  const name = document.getElementById("name").value.trim();
  const major = document.getElementById("major").value.trim();
  const gradYear = document.getElementById("gradYear").value.trim();
  const role = document.getElementById("role").value.trim();
  const exp = document.getElementById("experience").value.trim();
  const mentor = document.getElementById("mentor").value;
  const result = document.getElementById("result");

  if (!name || !major || !gradYear || !role || !exp) {
    alert("Please fill out all fields!");
    return;
  }

  let message = `
    <h3>Proud Alumni Certificate</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Major:</strong> ${major}</p>
    <p><strong>Graduation Year:</strong> ${gradYear}</p>
    <p><strong>Current Role:</strong> ${role}</p>
    <p><strong>Experience:</strong> ${exp} years</p>
    <p><strong>Mentorship:</strong> ${mentor === "Yes" ? "Available for mentoring students" : "Not mentoring currently"}</p>
    <hr>
    <p>🏅 <span class="badge">Proud Wayne State Alumni</span></p>
    <p>🎓 Thank you for staying connected with your university community!</p>
  `;

  result.innerHTML = message;
  result.style.display = "block";
}
