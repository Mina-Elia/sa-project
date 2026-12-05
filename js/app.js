var STORAGE_KEY = "clinic_sa1_state_v1";

var DEFAULT_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "02:00 PM",
  "02:30 PM"
];

var SPECIALTIES = [
  "Cardiology",
  "Dermatology",
  "Pediatrics",
  "Orthopedics",
  "Internal Medicine",
  "ENT"
];

function getInitialData() {
  return {
    nextIds: {
      patient: 4,
      doctor: 6,
      appointment: 6
    },
    currentUser: {
      role: "patient",
      id: "PAT-1",
      name: "Salma Hassan",
      email: "salma@clinic.edu"
    },
    patients: [
      {
        id: "PAT-1",
        name: "Salma Hassan",
        email: "salma@clinic.edu",
        password: "123456",
        phone: "01012345678",
        age: 21,
        notes: "No known drug allergies"
      },
      {
        id: "PAT-2",
        name: "Omar Khaled",
        email: "omar@clinic.edu",
        password: "123456",
        phone: "01098765432",
        age: 24,
        notes: "Routine seasonal allergy check"
      },
      {
        id: "PAT-3",
        name: "Nourhan Adel",
        email: "nourhan@clinic.edu",
        password: "123456",
        phone: "01122334455",
        age: 29,
        notes: "Follow-up blood pressure monitoring"
      }
    ],
    doctors: [
      {
        id: "DOC-1",
        name: "Dr. Karim Mansour",
        email: "karim@clinic.edu",
        password: "123456",
        specialty: "Cardiology",
        room: "Room 101",
        fee: 300,
        experience: "12 years",
        days: "Sun, Mon, Wed, Thu",
        bio: "Specialist in heart checkups, ECG interpretation, and blood pressure management."
      },
      {
        id: "DOC-2",
        name: "Dr. Mona El-Sayed",
        email: "mona@clinic.edu",
        password: "123456",
        specialty: "Dermatology",
        room: "Room 204",
        fee: 250,
        experience: "9 years",
        days: "Sat, Sun, Tue, Thu",
        bio: "Focuses on clinical skin care, eczema treatment, and allergy testing."
      },
      {
        id: "DOC-3",
        name: "Dr. Tarek Nabil",
        email: "tarek@clinic.edu",
        password: "123456",
        specialty: "Pediatrics",
        room: "Room 108",
        fee: 220,
        experience: "14 years",
        days: "Sat, Mon, Wed",
        bio: "Child health checkups, vaccinations, and pediatric respiratory care."
      },
      {
        id: "DOC-4",
        name: "Dr. Hoda Farouk",
        email: "hoda@clinic.edu",
        password: "123456",
        specialty: "Orthopedics",
        room: "Room 302",
        fee: 320,
        experience: "11 years",
        days: "Sun, Tue, Thu",
        bio: "Sports injury recovery, joint pain diagnosis, and bone rehabilitation."
      },
      {
        id: "DOC-5",
        name: "Dr. Yasser Samir",
        email: "yasser@clinic.edu",
        password: "123456",
        specialty: "Internal Medicine",
        room: "Room 115",
        fee: 240,
        experience: "10 years",
        days: "Sat, Sun, Mon, Wed",
        bio: "General adult medicine, diabetes screening, and preventive lab follow-ups."
      }
    ],
    appointments: [
      {
        id: "APT-1",
        patientId: "PAT-1",
        doctorId: "DOC-1",
        date: "2026-12-05",
        slot: "09:30 AM",
        reason: "Annual heart checkup",
        status: "Scheduled"
      },
      {
        id: "APT-2",
        patientId: "PAT-2",
        doctorId: "DOC-1",
        date: "2026-12-05",
        slot: "10:30 AM",
        reason: "Chest tightness consultation",
        status: "Scheduled"
      },
      {
        id: "APT-3",
        patientId: "PAT-3",
        doctorId: "DOC-2",
        date: "2026-12-05",
        slot: "11:00 AM",
        reason: "Skin rash evaluation",
        status: "Scheduled"
      },
      {
        id: "APT-4",
        patientId: "PAT-1",
        doctorId: "DOC-2",
        date: "2026-12-06",
        slot: "10:00 AM",
        reason: "Follow-up prescription",
        status: "Scheduled"
      },
      {
        id: "APT-5",
        patientId: "PAT-2",
        doctorId: "DOC-5",
        date: "2026-12-04",
        slot: "12:00 PM",
        reason: "Routine blood test review",
        status: "Completed"
      }
    ]
  };
}

function loadState() {
  var raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    var seed = getInitialData();
    saveState(seed);
    return seed;
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    var fresh = getInitialData();
    saveState(fresh);
    return fresh;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetDemoState() {
  var seed = getInitialData();
  saveState(seed);
  window.location.reload();
}

function getQueryParam(key) {
  var query = window.location.search.substring(1);
  if (!query) {
    return "";
  }
  var parts = query.split("&");
  for (var i = 0; i < parts.length; i++) {
    var pair = parts[i].split("=");
    if (decodeURIComponent(pair[0]) === key) {
      return pair.length > 1 ? decodeURIComponent(pair[1].replace(/\+/g, " ")) : "";
    }
  }
  return "";
}

function findDoctorById(state, id) {
  for (var i = 0; i < state.doctors.length; i++) {
    if (state.doctors[i].id === id) {
      return state.doctors[i];
    }
  }
  return null;
}

function findPatientById(state, id) {
  for (var i = 0; i < state.patients.length; i++) {
    if (state.patients[i].id === id) {
      return state.patients[i];
    }
  }
  return null;
}

function findAppointmentById(state, id) {
  for (var i = 0; i < state.appointments.length; i++) {
    if (state.appointments[i].id === id) {
      return state.appointments[i];
    }
  }
  return null;
}

function getSlotConflict(state, doctorId, patientId, date, slot, ignoreAptId) {
  for (var i = 0; i < state.appointments.length; i++) {
    var apt = state.appointments[i];
    if (apt.status !== "Scheduled") {
      continue;
    }
    if (ignoreAptId && apt.id === ignoreAptId) {
      continue;
    }
    if (apt.date === date && apt.slot === slot) {
      if (apt.doctorId === doctorId) {
        return "Doctor slot is already booked by another patient (" + apt.id + ").";
      }
      if (patientId && apt.patientId === patientId) {
        return "Double booking prevented: you already have an appointment at " + slot + " on " + date + ".";
      }
    }
  }
  return "";
}

function getBookedCountForDoctorOnDate(state, doctorId, date) {
  var count = 0;
  for (var i = 0; i < state.appointments.length; i++) {
    var apt = state.appointments[i];
    if (apt.doctorId === doctorId && apt.date === date && apt.status === "Scheduled") {
      count = count + 1;
    }
  }
  return count;
}

function switchDemoRole(role) {
  var state = loadState();
  if (role === "patient") {
    var p = state.patients[0];
    state.currentUser = {
      role: "patient",
      id: p ? p.id : "PAT-1",
      name: p ? p.name : "Salma Hassan",
      email: p ? p.email : "salma@clinic.edu"
    };
  } else if (role === "doctor") {
    var d = state.doctors[0];
    state.currentUser = {
      role: "doctor",
      id: d ? d.id : "DOC-1",
      name: d ? d.name : "Dr. Karim Mansour",
      email: d ? d.email : "karim@clinic.edu"
    };
  } else if (role === "admin") {
    state.currentUser = {
      role: "admin",
      id: "ADM-1",
      name: "Nadia Mostafa (Admin)",
      email: "admin@clinic.edu"
    };
  }
  saveState(state);
  if (role === "patient") {
    window.location.href = "patient-dashboard.html";
  } else if (role === "doctor") {
    window.location.href = "doctor-dashboard.html";
  } else {
    window.location.href = "admin-dashboard.html";
  }
}

function logoutUser() {
  var state = loadState();
  state.currentUser = null;
  saveState(state);
  window.location.href = "index.html";
}

function renderShell(activePage) {
  var state = loadState();
  var topEl = document.getElementById("app-header");
  if (!topEl) {
    return;
  }

  var userLabel = "Guest (Not signed in)";
  if (state.currentUser) {
    userLabel = state.currentUser.name + " [" + state.currentUser.role.toUpperCase() + "]";
  }

  var pages = [
    { href: "index.html", label: "Login / Register" },
    { href: "patient-dashboard.html", label: "Patient Dashboard" },
    { href: "doctors.html", label: "Doctors List" },
    { href: "doctor-profile.html", label: "Doctor Profile" },
    { href: "book-appointment.html", label: "Book Appointment" },
    { href: "my-appointments.html", label: "My Appointments" },
    { href: "doctor-dashboard.html", label: "Doctor Schedule" },
    { href: "admin-dashboard.html", label: "Admin Dashboard" }
  ];

  var navHtml = "";
  for (var i = 0; i < pages.length; i++) {
    var cls = pages[i].href === activePage ? "active" : "";
    navHtml += '<a href="' + pages[i].href + '" class="' + cls + '">' + pages[i].label + "</a>";
  }

  topEl.innerHTML =
    '<div class="topbar">' +
      '<div class="topbar-inner">' +
        '<div>' +
          '<h1 class="brand-title">Al-Asima Outpatient Clinic</h1>' +
          '<p class="brand-sub">Clinic Appointment Booking System</p>' +
        '</div>' +
        '<div class="session-bar">' +
          '<span class="session-pill" id="active-user-pill">' + userLabel + '</span>' +
          '<button type="button" class="btn-secondary btn-small" onclick="switchDemoRole(\'patient\')">Patient Demo</button>' +
          '<button type="button" class="btn-secondary btn-small" onclick="switchDemoRole(\'doctor\')">Doctor Demo</button>' +
          '<button type="button" class="btn-secondary btn-small" onclick="switchDemoRole(\'admin\')">Admin Demo</button>' +
          '<button type="button" class="btn-secondary btn-small" onclick="logoutUser()">Logout</button>' +
          '<button type="button" class="btn-danger btn-small" onclick="resetDemoState()">Reset</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="nav-strip"><div class="nav-inner">' + navHtml + '</div></div>';

  var footEl = document.getElementById("app-footer");
  if (footEl) {
    footEl.innerHTML =
      '<div class="footer">' +
        '<span>Al-Asima Outpatient Clinic — Appointment System</span>' +
        '<span>All actions saved locally in browser storage</span>' +
      '</div>';
  }
}

function showMessage(boxId, text, isError) {
  var el = document.getElementById(boxId);
  if (!el) {
    return;
  }
  el.textContent = text;
  el.className = "notice " + (isError ? "notice-err" : "notice-ok");
}

function initLoginPage() {
  var loginForm = document.getElementById("login-form");
  var regForm = document.getElementById("register-form");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var role = document.getElementById("login-role").value;
      var email = document.getElementById("login-email").value.trim().toLowerCase();
      var pass = document.getElementById("login-password").value;
      var state = loadState();

      if (role === "admin") {
        if (email === "admin@clinic.edu" && pass === "123456") {
          state.currentUser = { role: "admin", id: "ADM-1", name: "Nadia Mostafa (Admin)", email: email };
          saveState(state);
          window.location.href = "admin-dashboard.html";
          return;
        }
        showMessage("auth-msg", "Invalid administrator credentials. Use admin@clinic.edu / 123456.", true);
        return;
      }

      if (role === "doctor") {
        for (var i = 0; i < state.doctors.length; i++) {
          var d = state.doctors[i];
          if (d.email.toLowerCase() === email && d.password === pass) {
            state.currentUser = { role: "doctor", id: d.id, name: d.name, email: d.email };
            saveState(state);
            window.location.href = "doctor-dashboard.html";
            return;
          }
        }
        showMessage("auth-msg", "Doctor email or password not found.", true);
        return;
      }

      for (var j = 0; j < state.patients.length; j++) {
        var p = state.patients[j];
        if (p.email.toLowerCase() === email && p.password === pass) {
          state.currentUser = { role: "patient", id: p.id, name: p.name, email: p.email };
          saveState(state);
          window.location.href = "patient-dashboard.html";
          return;
        }
      }
      showMessage("auth-msg", "Invalid patient email or password.", true);
    });
  }

  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("reg-name").value.trim();
      var email = document.getElementById("reg-email").value.trim().toLowerCase();
      var phone = document.getElementById("reg-phone").value.trim();
      var age = parseInt(document.getElementById("reg-age").value, 10) || 20;
      var password = document.getElementById("reg-password").value;

      if (!name || !email || !phone || password.length < 4) {
        showMessage("reg-msg", "Please complete all fields (password minimum 4 characters).", true);
        return;
      }

      var state = loadState();
      for (var i = 0; i < state.patients.length; i++) {
        if (state.patients[i].email.toLowerCase() === email) {
          showMessage("reg-msg", "This email is already registered. Please sign in instead.", true);
          return;
        }
      }

      var newId = "PAT-" + state.nextIds.patient;
      state.nextIds.patient = state.nextIds.patient + 1;

      var newPatient = {
        id: newId,
        name: name,
        email: email,
        password: password,
        phone: phone,
        age: age,
        notes: "New patient registration"
      };
      state.patients.push(newPatient);
      state.currentUser = { role: "patient", id: newId, name: name, email: email };
      saveState(state);
      showMessage("reg-msg", "Registration successful for " + name + " (" + newId + "). Redirecting...", false);
      setTimeout(function () {
        window.location.href = "patient-dashboard.html";
      }, 450);
    });
  }
}

function initPatientDashboard() {
  var state = loadState();
  var welcomeEl = document.getElementById("patient-welcome");
  var patientId = "PAT-1";
  if (state.currentUser && state.currentUser.role === "patient") {
    patientId = state.currentUser.id;
  }
  var patient = findPatientById(state, patientId);

  if (welcomeEl && patient) {
    welcomeEl.textContent = "Welcome, " + patient.name + " (" + patient.id + ") — Phone: " + patient.phone;
  }

  var activeApts = 0;
  var upcomingHtml = "";
  for (var i = 0; i < state.appointments.length; i++) {
    var apt = state.appointments[i];
    if (apt.patientId === patientId) {
      if (apt.status === "Scheduled") {
        activeApts = activeApts + 1;
      }
      var doc = findDoctorById(state, apt.doctorId);
      upcomingHtml +=
        "<tr>" +
          "<td>" + apt.id + "</td>" +
          "<td>" + (doc ? doc.name : apt.doctorId) + "</td>" +
          "<td>" + (doc ? doc.specialty : "-") + "</td>" +
          "<td>" + apt.date + "</td>" +
          "<td>" + apt.slot + "</td>" +
          "<td>" + apt.status + "</td>" +
        "</tr>";
    }
  }

  document.getElementById("kpi-doctors").textContent = state.doctors.length;
  document.getElementById("kpi-my-active").textContent = activeApts;
  document.getElementById("kpi-specialties").textContent = SPECIALTIES.length;
  document.getElementById("kpi-slots-today").textContent = DEFAULT_SLOTS.length + " / day";

  var tbody = document.getElementById("patient-upcoming-body");
  if (tbody) {
    tbody.innerHTML = upcomingHtml || '<tr><td colspan="6">No appointments found for this patient yet.</td></tr>';
  }

  var quickSearchForm = document.getElementById("quick-spec-form");
  if (quickSearchForm) {
    quickSearchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var spec = document.getElementById("quick-spec-select").value;
      window.location.href = "doctors.html?specialty=" + encodeURIComponent(spec);
    });
  }
}

function initDoctorsPage() {
  var state = loadState();
  var specFilter = document.getElementById("filter-specialty");
  var nameFilter = document.getElementById("filter-name");
  var initialSpec = getQueryParam("specialty");

  if (specFilter) {
    var opts = '<option value="">All Specialties</option>';
    for (var i = 0; i < SPECIALTIES.length; i++) {
      var sel = SPECIALTIES[i] === initialSpec ? " selected" : "";
      opts += '<option value="' + SPECIALTIES[i] + '"' + sel + ">" + SPECIALTIES[i] + "</option>";
    }
    specFilter.innerHTML = opts;
  }

  function renderDoctorCards() {
    var curState = loadState();
    var chosenSpec = specFilter ? specFilter.value : "";
    var q = nameFilter ? nameFilter.value.trim().toLowerCase() : "";
    var container = document.getElementById("doctors-list-grid");
    var countEl = document.getElementById("doctors-match-count");
    var todayDate = "2026-12-05";

    var html = "";
    var matched = 0;
    for (var i = 0; i < curState.doctors.length; i++) {
      var d = curState.doctors[i];
      if (chosenSpec && d.specialty !== chosenSpec) {
        continue;
      }
      if (q && d.name.toLowerCase().indexOf(q) === -1 && d.specialty.toLowerCase().indexOf(q) === -1) {
        continue;
      }
      matched = matched + 1;
      var bookedCount = getBookedCountForDoctorOnDate(curState, d.id, todayDate);
      var openCount = DEFAULT_SLOTS.length - bookedCount;

      html +=
        '<div class="doctor-card">' +
          '<h4>' + d.name + '</h4>' +
          '<div class="doctor-meta">' + d.specialty + ' | ' + d.room + ' | Fee: ' + d.fee + ' EGP</div>' +
          '<p>' + d.bio + '</p>' +
          '<p><span class="tag tag-open">' + openCount + ' Free Slots (' + todayDate + ')</span></p>' +
          '<p>' +
            '<a class="btn btn-secondary btn-small" href="doctor-profile.html?id=' + encodeURIComponent(d.id) + '">View Profile</a> ' +
            '<a class="btn btn-small" href="book-appointment.html?doctorId=' + encodeURIComponent(d.id) + '">Book Slot</a>' +
          '</p>' +
        '</div>';
    }

    if (countEl) {
      countEl.textContent = "Showing " + matched + " available doctor(s)";
    }
    if (container) {
      container.innerHTML = html || '<div class="notice">No doctors matched the selected specialty or search term.</div>';
    }
  }

  if (specFilter) {
    specFilter.addEventListener("change", renderDoctorCards);
  }
  if (nameFilter) {
    nameFilter.addEventListener("input", renderDoctorCards);
  }
  renderDoctorCards();
}

function initDoctorProfilePage() {
  var state = loadState();
  var docId = getQueryParam("id");
  var selectDoc = document.getElementById("profile-doc-select");
  var dateInput = document.getElementById("profile-date");

  if (!docId && state.doctors.length > 0) {
    docId = state.doctors[0].id;
  }

  if (selectDoc) {
    var html = "";
    for (var i = 0; i < state.doctors.length; i++) {
      var d = state.doctors[i];
      var sel = d.id === docId ? " selected" : "";
      html += '<option value="' + d.id + '"' + sel + ">" + d.name + " (" + d.specialty + ")</option>";
    }
    selectDoc.innerHTML = html;
    selectDoc.addEventListener("change", function () {
      docId = selectDoc.value;
      renderProfile();
    });
  }

  if (dateInput) {
    dateInput.addEventListener("change", renderProfile);
  }

  function renderProfile() {
    var curState = loadState();
    var doc = findDoctorById(curState, docId);
    var box = document.getElementById("doctor-profile-card");
    var slotsBox = document.getElementById("profile-slots-grid");
    var selectedDate = dateInput ? dateInput.value : "2026-12-05";

    if (!doc) {
      if (box) {
        box.innerHTML = '<div class="notice notice-err">Doctor record not found.</div>';
      }
      return;
    }

    if (box) {
      box.innerHTML =
        '<h3>' + doc.name + '</h3>' +
        '<table>' +
          '<tr><th>Doctor ID</th><td>' + doc.id + '</td><th>Specialty</th><td>' + doc.specialty + '</td></tr>' +
          '<tr><th>Clinic Room</th><td>' + doc.room + '</td><th>Consultation Fee</th><td>' + doc.fee + ' EGP</td></tr>' +
          '<tr><th>Experience</th><td>' + doc.experience + '</td><th>Working Days</th><td>' + doc.days + '</td></tr>' +
          '<tr><th>About Doctor</th><td colspan="3">' + doc.bio + '</td></tr>' +
        '</table>';
    }

    if (slotsBox) {
      var slotsHtml = "";
      for (var j = 0; j < DEFAULT_SLOTS.length; j++) {
        var slot = DEFAULT_SLOTS[j];
        var conflict = getSlotConflict(curState, doc.id, null, selectedDate, slot, null);
        if (conflict) {
          slotsHtml += '<div class="slot-btn taken">' + slot + '<small>Booked</small></div>';
        } else {
          slotsHtml +=
            '<a class="slot-btn" href="book-appointment.html?doctorId=' +
            encodeURIComponent(doc.id) + "&date=" + encodeURIComponent(selectedDate) +
            "&slot=" + encodeURIComponent(slot) + '">' + slot + '<small>Available</small></a>';
        }
      }
      slotsBox.innerHTML = slotsHtml;
    }
  }

  renderProfile();
}

function initBookAppointmentPage() {
  var state = loadState();
  var docSelect = document.getElementById("book-doctor");
  var patientSelect = document.getElementById("book-patient");
  var dateInput = document.getElementById("book-date");
  var selectedSlotInput = document.getElementById("book-slot");
  var slotGrid = document.getElementById("book-slot-grid");
  var form = document.getElementById("booking-form");

  var preDoc = getQueryParam("doctorId");
  var preDate = getQueryParam("date");
  var preSlot = getQueryParam("slot");

  if (preDate && dateInput) {
    dateInput.value = preDate;
  }

  if (docSelect) {
    var dHtml = "";
    for (var i = 0; i < state.doctors.length; i++) {
      var d = state.doctors[i];
      var dSel = (preDoc && d.id === preDoc) ? " selected" : "";
      dHtml += '<option value="' + d.id + '"' + dSel + ">" + d.name + " - " + d.specialty + " (" + d.room + ")</option>";
    }
    docSelect.innerHTML = dHtml;
  }

  if (patientSelect) {
    var activePat = (state.currentUser && state.currentUser.role === "patient") ? state.currentUser.id : "PAT-1";
    var pHtml = "";
    for (var j = 0; j < state.patients.length; j++) {
      var p = state.patients[j];
      var pSel = p.id === activePat ? " selected" : "";
      pHtml += '<option value="' + p.id + '"' + pSel + ">" + p.name + " (" + p.id + ")</option>";
    }
    patientSelect.innerHTML = pHtml;
  }

  if (preSlot && selectedSlotInput) {
    selectedSlotInput.value = preSlot;
  }

  function renderSlotMatrix() {
    var curState = loadState();
    var doctorId = docSelect ? docSelect.value : "";
    var patientId = patientSelect ? patientSelect.value : "";
    var date = dateInput ? dateInput.value : "2026-12-05";
    var curChosen = selectedSlotInput ? selectedSlotInput.value : "";

    var html = "";
    for (var i = 0; i < DEFAULT_SLOTS.length; i++) {
      var s = DEFAULT_SLOTS[i];
      var conflict = getSlotConflict(curState, doctorId, patientId, date, s, null);
      if (conflict) {
        html += '<button type="button" class="slot-btn taken" data-slot="' + s + '" data-conflict="' + conflict.replace(/"/g, "&quot;") + '">' + s + '<small>Occupied</small></button>';
      } else {
        var cls = s === curChosen ? "slot-btn selected" : "slot-btn";
        html += '<button type="button" class="' + cls + '" data-slot="' + s + '">' + s + '<small>Free</small></button>';
      }
    }
    slotGrid.innerHTML = html;

    var buttons = slotGrid.querySelectorAll("button");
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].addEventListener("click", function () {
        var cMsg = this.getAttribute("data-conflict");
        var chosen = this.getAttribute("data-slot");
        if (cMsg) {
          showMessage("book-msg", cMsg, true);
          return;
        }
        selectedSlotInput.value = chosen;
        showMessage("book-msg", "Selected free slot: " + chosen + " on " + date + ".", false);
        renderSlotMatrix();
      });
    }
  }

  if (docSelect) {
    docSelect.addEventListener("change", renderSlotMatrix);
  }
  if (patientSelect) {
    patientSelect.addEventListener("change", renderSlotMatrix);
  }
  if (dateInput) {
    dateInput.addEventListener("change", renderSlotMatrix);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var curState = loadState();
      var doctorId = docSelect.value;
      var patientId = patientSelect.value;
      var date = dateInput.value;
      var slot = selectedSlotInput.value.trim();
      var reason = document.getElementById("book-reason").value.trim() || "General consultation";

      if (!doctorId || !patientId || !date || !slot) {
        showMessage("book-msg", "Please choose a doctor, patient, date, and an available time slot.", true);
        return;
      }

      var conflict = getSlotConflict(curState, doctorId, patientId, date, slot, null);
      if (conflict) {
        showMessage("book-msg", conflict, true);
        return;
      }

      var newAptId = "APT-" + curState.nextIds.appointment;
      curState.nextIds.appointment = curState.nextIds.appointment + 1;

      curState.appointments.push({
        id: newAptId,
        patientId: patientId,
        doctorId: doctorId,
        date: date,
        slot: slot,
        reason: reason,
        status: "Scheduled"
      });
      saveState(curState);
      showMessage("book-msg", "Appointment confirmed (" + newAptId + ") for " + date + " at " + slot + ".", false);
      selectedSlotInput.value = "";
      document.getElementById("book-reason").value = "";
      renderSlotMatrix();
    });
  }

  renderSlotMatrix();
}

function initMyAppointmentsPage() {
  var patientSelect = document.getElementById("myapt-patient-select");
  var state = loadState();
  var activePat = (state.currentUser && state.currentUser.role === "patient") ? state.currentUser.id : "PAT-1";

  if (patientSelect) {
    var opts = "";
    for (var i = 0; i < state.patients.length; i++) {
      var p = state.patients[i];
      var sel = p.id === activePat ? " selected" : "";
      opts += '<option value="' + p.id + '"' + sel + ">" + p.name + " (" + p.id + ")</option>";
    }
    patientSelect.innerHTML = opts;
    patientSelect.addEventListener("change", renderMyAppointments);
  }

  function renderMyAppointments() {
    var curState = loadState();
    var pid = patientSelect ? patientSelect.value : activePat;
    var tbody = document.getElementById("myapt-body");
    var html = "";

    for (var i = 0; i < curState.appointments.length; i++) {
      var apt = curState.appointments[i];
      if (apt.patientId !== pid) {
        continue;
      }
      var doc = findDoctorById(curState, apt.doctorId);
      var statusCls = "tag-open";
      if (apt.status === "Cancelled") {
        statusCls = "tag-booked";
      } else if (apt.status === "Completed") {
        statusCls = "tag-muted";
      }

      var actionsHtml = "No actions";
      if (apt.status === "Scheduled") {
        actionsHtml =
          '<button type="button" class="btn-secondary btn-small" onclick="openRescheduleBox(\'' + apt.id + '\')">Reschedule</button> ' +
          '<button type="button" class="btn-danger btn-small" onclick="cancelMyAppointment(\'' + apt.id + '\')">Cancel</button>';
      }

      html +=
        "<tr>" +
          "<td>" + apt.id + "</td>" +
          "<td>" + (doc ? doc.name : apt.doctorId) + " (" + (doc ? doc.specialty : "") + ")</td>" +
          "<td>" + apt.date + "</td>" +
          "<td>" + apt.slot + "</td>" +
          "<td>" + apt.reason + "</td>" +
          '<td><span class="tag ' + statusCls + '">' + apt.status + "</span></td>" +
          "<td>" + actionsHtml + '<div id="resched-box-' + apt.id + '"></div></td>' +
        "</tr>";
    }

    if (tbody) {
      tbody.innerHTML = html || '<tr><td colspan="7">No appointments found for this patient.</td></tr>';
    }
  }

  window.cancelMyAppointment = function (aptId) {
    var curState = loadState();
    var apt = findAppointmentById(curState, aptId);
    if (!apt || apt.status !== "Scheduled") {
      showMessage("myapt-msg", "Only scheduled appointments can be cancelled.", true);
      return;
    }
    apt.status = "Cancelled";
    saveState(curState);
    showMessage("myapt-msg", "Appointment " + aptId + " cancelled. Time slot " + apt.slot + " on " + apt.date + " is now free.", false);
    renderMyAppointments();
  };

  window.openRescheduleBox = function (aptId) {
    var curState = loadState();
    var apt = findAppointmentById(curState, aptId);
    var holder = document.getElementById("resched-box-" + aptId);
    if (!apt || !holder) {
      return;
    }

    holder.innerHTML =
      '<div class="reschedule-drawer">' +
        '<div class="form-row">' +
          '<label>New Date for ' + aptId + ':</label>' +
          '<input type="date" id="resched-date-' + aptId + '" value="' + apt.date + '">' +
        '</div>' +
        '<div class="form-row">' +
          '<label>Select New Available Slot:</label>' +
          '<div id="resched-slots-' + aptId + '" class="slot-grid"></div>' +
        '</div>' +
        '<button type="button" class="btn-secondary btn-small" onclick="document.getElementById(\'resched-box-' + aptId + '\').innerHTML=\'\'">Close</button>' +
      '</div>';

    var dateEl = document.getElementById("resched-date-" + aptId);
    function drawReschedSlots() {
      var latestState = loadState();
      var latestApt = findAppointmentById(latestState, aptId);
      var newDate = dateEl.value;
      var slotsContainer = document.getElementById("resched-slots-" + aptId);
      var sHtml = "";

      for (var k = 0; k < DEFAULT_SLOTS.length; k++) {
        var s = DEFAULT_SLOTS[k];
        var conflict = getSlotConflict(latestState, latestApt.doctorId, latestApt.patientId, newDate, s, aptId);
        if (conflict) {
          sHtml += '<button type="button" class="slot-btn taken" disabled>' + s + "<small>Taken</small></button>";
        } else {
          sHtml += '<button type="button" class="slot-btn" data-slot="' + s + '">' + s + "<small>Move Here</small></button>";
        }
      }
      slotsContainer.innerHTML = sHtml;

      var btns = slotsContainer.querySelectorAll("button:not([disabled])");
      for (var m = 0; m < btns.length; m++) {
        btns[m].addEventListener("click", function () {
          var chosenSlot = this.getAttribute("data-slot");
          var finalState = loadState();
          var targetApt = findAppointmentById(finalState, aptId);
          var cErr = getSlotConflict(finalState, targetApt.doctorId, targetApt.patientId, newDate, chosenSlot, aptId);
          if (cErr) {
            showMessage("myapt-msg", cErr, true);
            return;
          }
          targetApt.date = newDate;
          targetApt.slot = chosenSlot;
          saveState(finalState);
          showMessage("myapt-msg", "Rescheduled " + aptId + " to " + newDate + " at " + chosenSlot + ".", false);
          renderMyAppointments();
        });
      }
    }

    dateEl.addEventListener("change", drawReschedSlots);
    drawReschedSlots();
  };

  renderMyAppointments();
}

function initDoctorDashboardPage() {
  var state = loadState();
  var docSelect = document.getElementById("doc-dash-select");
  var dateInput = document.getElementById("doc-dash-date");
  var activeDoc = (state.currentUser && state.currentUser.role === "doctor") ? state.currentUser.id : "DOC-1";

  if (docSelect) {
    var html = "";
    for (var i = 0; i < state.doctors.length; i++) {
      var d = state.doctors[i];
      var sel = d.id === activeDoc ? " selected" : "";
      html += '<option value="' + d.id + '"' + sel + ">" + d.name + " (" + d.specialty + ")</option>";
    }
    docSelect.innerHTML = html;
    docSelect.addEventListener("change", renderSchedule);
  }

  if (dateInput) {
    dateInput.addEventListener("change", renderSchedule);
  }

  function renderSchedule() {
    var curState = loadState();
    var docId = docSelect ? docSelect.value : activeDoc;
    var date = dateInput ? dateInput.value : "2026-12-05";
    var doc = findDoctorById(curState, docId);
    var summaryEl = document.getElementById("doc-dash-summary");
    var tbody = document.getElementById("doc-schedule-body");

    var bookedSlots = 0;
    var rowsHtml = "";

    for (var i = 0; i < DEFAULT_SLOTS.length; i++) {
      var slot = DEFAULT_SLOTS[i];
      var found = null;
      for (var j = 0; j < curState.appointments.length; j++) {
        var apt = curState.appointments[j];
        if (apt.doctorId === docId && apt.date === date && apt.slot === slot && apt.status !== "Cancelled") {
          found = apt;
          break;
        }
      }

      if (found) {
        if (found.status === "Scheduled") {
          bookedSlots = bookedSlots + 1;
        }
        var pat = findPatientById(curState, found.patientId);
        var stTag = found.status === "Completed" ? "tag-info" : "tag-booked";
        var actionBtn = found.status === "Scheduled"
          ? '<button type="button" class="btn-secondary btn-small" onclick="markVisitCompleted(\'' + found.id + '\')">Mark Completed</button>'
          : "Completed";
        rowsHtml +=
          "<tr>" +
            "<td><strong>" + slot + "</strong></td>" +
            '<td><span class="tag ' + stTag + '">' + found.status + "</span></td>" +
            "<td>" + (pat ? pat.name + " (" + pat.id + ")" : found.patientId) + "</td>" +
            "<td>" + (pat ? pat.phone : "-") + "</td>" +
            "<td>" + found.reason + "</td>" +
            "<td>" + actionBtn + "</td>" +
          "</tr>";
      } else {
        rowsHtml +=
          "<tr>" +
            "<td>" + slot + "</td>" +
            '<td><span class="tag tag-open">Open Slot</span></td>' +
            "<td>-</td>" +
            "<td>-</td>" +
            "<td>Available for booking</td>" +
            "<td>-</td>" +
          "</tr>";
      }
    }

    if (summaryEl && doc) {
      summaryEl.textContent = doc.name + " | " + doc.specialty + " | " + doc.room + " | Scheduled on " + date + ": " + bookedSlots + " / " + DEFAULT_SLOTS.length + " slots";
    }
    if (tbody) {
      tbody.innerHTML = rowsHtml;
    }
  }

  window.markVisitCompleted = function (aptId) {
    var curState = loadState();
    var apt = findAppointmentById(curState, aptId);
    if (apt) {
      apt.status = "Completed";
      saveState(curState);
      showMessage("doc-dash-msg", "Marked appointment " + aptId + " as Completed.", false);
      renderSchedule();
    }
  };

  renderSchedule();
}

function initAdminDashboardPage() {
  var docForm = document.getElementById("admin-doctor-form");
  var patForm = document.getElementById("admin-patient-form");
  var cancelEditBtn = document.getElementById("admin-doc-cancel-btn");

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener("click", function () {
      document.getElementById("admin-doc-edit-id").value = "";
      docForm.reset();
      document.getElementById("admin-doc-submit").textContent = "Add Doctor";
      cancelEditBtn.className = "btn-secondary hidden";
    });
  }

  if (docForm) {
    docForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var state = loadState();
      var editId = document.getElementById("admin-doc-edit-id").value;
      var name = document.getElementById("admin-doc-name").value.trim();
      var email = document.getElementById("admin-doc-email").value.trim().toLowerCase();
      var specialty = document.getElementById("admin-doc-spec").value;
      var room = document.getElementById("admin-doc-room").value.trim();
      var fee = parseInt(document.getElementById("admin-doc-fee").value, 10) || 250;
      var bio = document.getElementById("admin-doc-bio").value.trim() || "Outpatient clinic specialist.";

      if (!name || !email || !room) {
        showMessage("admin-msg", "Doctor name, email, and room are required.", true);
        return;
      }

      if (editId) {
        var doc = findDoctorById(state, editId);
        if (doc) {
          doc.name = name;
          doc.email = email;
          doc.specialty = specialty;
          doc.room = room;
          doc.fee = fee;
          doc.bio = bio;
          saveState(state);
          showMessage("admin-msg", "Updated doctor " + doc.name + " (" + doc.id + ").", false);
        }
        document.getElementById("admin-doc-edit-id").value = "";
        document.getElementById("admin-doc-submit").textContent = "Add Doctor";
        cancelEditBtn.className = "btn-secondary hidden";
      } else {
        var newId = "DOC-" + state.nextIds.doctor;
        state.nextIds.doctor = state.nextIds.doctor + 1;
        state.doctors.push({
          id: newId,
          name: name,
          email: email,
          password: "123456",
          specialty: specialty,
          room: room,
          fee: fee,
          experience: "5 years",
          days: "Sun - Thu",
          bio: bio
        });
        saveState(state);
        showMessage("admin-msg", "Added new doctor " + name + " (" + newId + ").", false);
      }
      docForm.reset();
      renderAdminTables();
    });
  }

  if (patForm) {
    patForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var state = loadState();
      var editId = document.getElementById("admin-pat-edit-id").value;
      var name = document.getElementById("admin-pat-name").value.trim();
      var email = document.getElementById("admin-pat-email").value.trim().toLowerCase();
      var phone = document.getElementById("admin-pat-phone").value.trim();
      var age = parseInt(document.getElementById("admin-pat-age").value, 10) || 20;
      var notes = document.getElementById("admin-pat-notes").value.trim();

      if (!name || !email || !phone) {
        showMessage("admin-msg", "Patient name, email, and phone are required.", true);
        return;
      }

      if (editId) {
        var pat = findPatientById(state, editId);
        if (pat) {
          pat.name = name;
          pat.email = email;
          pat.phone = phone;
          pat.age = age;
          pat.notes = notes;
          saveState(state);
          showMessage("admin-msg", "Updated patient record " + pat.name + " (" + pat.id + ").", false);
        }
        document.getElementById("admin-pat-edit-id").value = "";
        document.getElementById("admin-pat-submit").textContent = "Add Patient Record";
      } else {
        var newPid = "PAT-" + state.nextIds.patient;
        state.nextIds.patient = state.nextIds.patient + 1;
        state.patients.push({
          id: newPid,
          name: name,
          email: email,
          password: "123456",
          phone: phone,
          age: age,
          notes: notes || "Registered by admin"
        });
        saveState(state);
        showMessage("admin-msg", "Added patient record " + name + " (" + newPid + ").", false);
      }
      patForm.reset();
      renderAdminTables();
    });
  }

  window.editDoctorRecord = function (id) {
    var state = loadState();
    var doc = findDoctorById(state, id);
    if (!doc) {
      return;
    }
    document.getElementById("admin-doc-edit-id").value = doc.id;
    document.getElementById("admin-doc-name").value = doc.name;
    document.getElementById("admin-doc-email").value = doc.email;
    document.getElementById("admin-doc-spec").value = doc.specialty;
    document.getElementById("admin-doc-room").value = doc.room;
    document.getElementById("admin-doc-fee").value = doc.fee;
    document.getElementById("admin-doc-bio").value = doc.bio;
    document.getElementById("admin-doc-submit").textContent = "Save Doctor Changes";
    cancelEditBtn.className = "btn-secondary";
    showMessage("admin-msg", "Editing doctor " + doc.id + ". Update fields and click Save Doctor Changes.", false);
  };

  window.deleteDoctorRecord = function (id) {
    var state = loadState();
    var filtered = [];
    for (var i = 0; i < state.doctors.length; i++) {
      if (state.doctors[i].id !== id) {
        filtered.push(state.doctors[i]);
      }
    }
    state.doctors = filtered;
    for (var j = 0; j < state.appointments.length; j++) {
      if (state.appointments[j].doctorId === id && state.appointments[j].status === "Scheduled") {
        state.appointments[j].status = "Cancelled";
      }
    }
    saveState(state);
    showMessage("admin-msg", "Deleted doctor " + id + " and cancelled linked upcoming slots.", false);
    renderAdminTables();
  };

  window.editPatientRecord = function (id) {
    var state = loadState();
    var pat = findPatientById(state, id);
    if (!pat) {
      return;
    }
    document.getElementById("admin-pat-edit-id").value = pat.id;
    document.getElementById("admin-pat-name").value = pat.name;
    document.getElementById("admin-pat-email").value = pat.email;
    document.getElementById("admin-pat-phone").value = pat.phone;
    document.getElementById("admin-pat-age").value = pat.age;
    document.getElementById("admin-pat-notes").value = pat.notes;
    document.getElementById("admin-pat-submit").textContent = "Save Patient Changes";
    showMessage("admin-msg", "Editing patient " + pat.id + ".", false);
  };

  window.deletePatientRecord = function (id) {
    var state = loadState();
    var remaining = [];
    for (var i = 0; i < state.patients.length; i++) {
      if (state.patients[i].id !== id) {
        remaining.push(state.patients[i]);
      }
    }
    state.patients = remaining;
    saveState(state);
    showMessage("admin-msg", "Removed patient record " + id + ".", false);
    renderAdminTables();
  };

  window.adminUpdateAppointment = function (id, newStatus) {
    var state = loadState();
    var apt = findAppointmentById(state, id);
    if (apt) {
      apt.status = newStatus;
      saveState(state);
      showMessage("admin-msg", "Appointment " + id + " updated to " + newStatus + ".", false);
      renderAdminTables();
    }
  };

  window.adminDeleteAppointment = function (id) {
    var state = loadState();
    var remaining = [];
    for (var i = 0; i < state.appointments.length; i++) {
      if (state.appointments[i].id !== id) {
        remaining.push(state.appointments[i]);
      }
    }
    state.appointments = remaining;
    saveState(state);
    showMessage("admin-msg", "Deleted appointment record " + id + ".", false);
    renderAdminTables();
  };

  function renderAdminTables() {
    var state = loadState();

    var docBody = document.getElementById("admin-doctors-body");
    var dHtml = "";
    for (var i = 0; i < state.doctors.length; i++) {
      var d = state.doctors[i];
      dHtml +=
        "<tr>" +
          "<td>" + d.id + "</td>" +
          "<td>" + d.name + "</td>" +
          "<td>" + d.specialty + "</td>" +
          "<td>" + d.room + "</td>" +
          "<td>" + d.fee + " EGP</td>" +
          "<td>" +
            '<button type="button" class="btn-secondary btn-small" onclick="editDoctorRecord(\'' + d.id + '\')">Edit</button> ' +
            '<button type="button" class="btn-danger btn-small" onclick="deleteDoctorRecord(\'' + d.id + '\')">Delete</button>' +
          "</td>" +
        "</tr>";
    }
    if (docBody) {
      docBody.innerHTML = dHtml;
    }

    var patBody = document.getElementById("admin-patients-body");
    var pHtml = "";
    for (var j = 0; j < state.patients.length; j++) {
      var p = state.patients[j];
      pHtml +=
        "<tr>" +
          "<td>" + p.id + "</td>" +
          "<td>" + p.name + "</td>" +
          "<td>" + p.email + "</td>" +
          "<td>" + p.phone + "</td>" +
          "<td>" + p.age + "</td>" +
          "<td>" + p.notes + "</td>" +
          "<td>" +
            '<button type="button" class="btn-secondary btn-small" onclick="editPatientRecord(\'' + p.id + '\')">Edit</button> ' +
            '<button type="button" class="btn-danger btn-small" onclick="deletePatientRecord(\'' + p.id + '\')">Delete</button>' +
          "</td>" +
        "</tr>";
    }
    if (patBody) {
      patBody.innerHTML = pHtml;
    }

    var aptBody = document.getElementById("admin-appointments-body");
    var aHtml = "";
    for (var k = 0; k < state.appointments.length; k++) {
      var a = state.appointments[k];
      var patObj = findPatientById(state, a.patientId);
      var docObj = findDoctorById(state, a.doctorId);
      aHtml +=
        "<tr>" +
          "<td>" + a.id + "</td>" +
          "<td>" + (patObj ? patObj.name : a.patientId) + "</td>" +
          "<td>" + (docObj ? docObj.name : a.doctorId) + "</td>" +
          "<td>" + a.date + " " + a.slot + "</td>" +
          "<td>" + a.status + "</td>" +
          "<td>" +
            '<button type="button" class="btn-secondary btn-small" onclick="adminUpdateAppointment(\'' + a.id + '\', \'Completed\')">Complete</button> ' +
            '<button type="button" class="btn-secondary btn-small" onclick="adminUpdateAppointment(\'' + a.id + '\', \'Cancelled\')">Cancel</button> ' +
            '<button type="button" class="btn-danger btn-small" onclick="adminDeleteAppointment(\'' + a.id + '\')">Delete</button>' +
          "</td>" +
        "</tr>";
    }
    if (aptBody) {
      aptBody.innerHTML = aHtml;
    }
  }

  renderAdminTables();
}

document.addEventListener("DOMContentLoaded", function () {
  var pageName = document.body.getAttribute("data-page");
  renderShell(pageName);

  if (pageName === "index.html") {
    initLoginPage();
  } else if (pageName === "patient-dashboard.html") {
    initPatientDashboard();
  } else if (pageName === "doctors.html") {
    initDoctorsPage();
  } else if (pageName === "doctor-profile.html") {
    initDoctorProfilePage();
  } else if (pageName === "book-appointment.html") {
    initBookAppointmentPage();
  } else if (pageName === "my-appointments.html") {
    initMyAppointmentsPage();
  } else if (pageName === "doctor-dashboard.html") {
    initDoctorDashboardPage();
  } else if (pageName === "admin-dashboard.html") {
    initAdminDashboardPage();
  }
});
