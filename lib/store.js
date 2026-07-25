// lib/store.js
// Central Data Store supporting MERN DB Operations with Pre-seeded 74 Rooms Data

const TOTAL_ROOMS = 74;
const NORMAL_TEMP_THRESHOLD = 98.6; // <= 98.6°F is No Fever; > 98.6°F is Fever
const DISCHARGE_STREAK = 3;

// Initial pre-seeded state matching user specifications exactly
function createSeedData() {
  const patients = [];
  const tempLogs = [];
  const visits = [];

  // Names list for pre-seeding
  const sampleNames = [
    "John Smith", "Alice Johnson", "Bob Williams", "Emma Davis", "Michael Brown",
    "Sophia Miller", "James Wilson", "Olivia Taylor", "David Anderson", "Emily Thomas",
    "Daniel Jackson", "Grace White", "Matthew Harris", "Chloe Martin", "Andrew Thompson",
    "Ella Garcia", "Joshua Martinez", "Mia Robinson", "Christopher Clark", "Abigail Rodriguez",
    "Joseph Lewis", "Harper Lee", "Samuel Walker", "Aaliyah Hall", "Benjamin Allen",
    "Evelyn Young", "Gabriel Hernandez", "Avery King", "Anthony Wright", "Sofia Lopez",
    "Dylan Hill", "Camila Scott", "Leo Green", "Aria Adams", "Henry Baker",
    "Charlotte Gonzalez", "Sebastian Nelson", "Scarlett Carter", "Alexander Mitchell", "Victoria Perez",
    "Jack Roberts", "Madison Turner", "Owen Phillips", "Luna Campbell", "Ryan Parker",
    "Grace Evans", "Lucas Edwards", "Chloe Collins", "Mason Stewart", "Penelope Sanchez",
    "Ethan Morris", "Layla Rogers", "Jacob Reed", "Riley Cook", "Logan Morgan",
    "Zoey Bell", "Levi Murphy", "Nora Bailey", "Jackson Rivera", "Lily Cooper",
    "Sebastian Richardson", "Eleanor Cox", "Carter Howard", "Hannah Ward", "Wyatt Torres",
    "Lillian Peterson", "Jayden Gray", "Addison Ramirez", "Gabriel James", "Aubrey Watson",
    "Julian Brooks", "Ellie Kelly", "Luke Sanders", "Stella Price"
  ];

  // 1 to 74 room allocation
  // Distribution:
  // - 18 Pending Temperature
  // - 12 Pending Doctor Visit (Temp recorded today, but no visit yet)
  // - 5 Ready for Discharge (3 consecutive days fever-free)
  // - 39 Normal Active Patients (Temp & Visit complete today)
  // Total Active = 74 Occupied Rooms!

  for (let i = 1; i <= TOTAL_ROOMS; i++) {
    const patientId = (100 + i).toString();
    const name = sampleNames[(i - 1) % sampleNames.length];
    const age = 22 + ((i * 7) % 55);

    let status = "Pending Temperature";
    let tempRecordedToday = false;
    let doctorVisitedToday = false;
    let noFeverDays = 0;
    let todayTemperature = null;

    if (i <= 5) {
      // Ready For Discharge
      status = "Ready For Discharge";
      noFeverDays = 3;
      tempRecordedToday = true;
      doctorVisitedToday = true;
      todayTemperature = 97.8 + (i * 0.1);
    } else if (i <= 17) {
      // Doctor Pending (Temp Recorded today, Doctor not visited yet)
      status = "Doctor Pending";
      tempRecordedToday = true;
      doctorVisitedToday = false;
      noFeverDays = i % 2 === 0 ? 2 : 1;
      todayTemperature = 98.2 + ((i % 4) * 0.1);
    } else if (i <= 35) {
      // Temperature Pending (Nurse needs to record temp today)
      status = "Pending Temperature";
      tempRecordedToday = false;
      doctorVisitedToday = false;
      noFeverDays = i % 3;
      todayTemperature = null;
    } else {
      // Normal Active (Temp and Doctor Visit completed for today)
      status = "Active";
      tempRecordedToday = true;
      doctorVisitedToday = true;
      noFeverDays = (i % 2) + 1;
      todayTemperature = 98.1 + ((i % 5) * 0.1);
    }

    patients.push({
      _id: `patient_${i}`,
      patientId,
      name,
      age,
      gender: i % 2 === 0 ? "Female" : "Male",
      roomNo: i,
      admittedOn: new Date(Date.now() - (i + 2) * 86400000).toISOString().split("T")[0],
      status,
      noFeverDays,
      discharged: false,
      doctorVisitedToday,
      temperatureRecordedToday: tempRecordedToday,
      todayTemperature,
    });

    // Create realistic temperature history
    const baseTemp = 98.0 + ((i % 5) * 0.3);
    for (let dayOffset = 3; dayOffset >= (tempRecordedToday ? 0 : 1); dayOffset--) {
      const isFever = dayOffset === 3 && i % 4 === 0;
      const tVal = isFever ? 101.2 : baseTemp + ((3 - dayOffset) * 0.1);
      tempLogs.push({
        _id: `temp_${i}_${dayOffset}`,
        patientId,
        temperature: parseFloat(tVal.toFixed(1)),
        hasFever: tVal > NORMAL_TEMP_THRESHOLD,
        date: new Date(Date.now() - dayOffset * 86400000).toISOString(),
        recordedBy: "Nurse Sarah",
      });
    }
  }

  return {
    day: 1,
    totalRooms: 74,
    patients,
    tempLogs,
    visits,
    historicalRecovered: 61,
    historicalDeaths: 8,
  };
}

const globalStore = globalThis;
if (!globalStore.__facilityMernStore) {
  globalStore.__facilityMernStore = createSeedData();
}
const db = globalStore.__facilityMernStore;
if (db.totalRooms === undefined) {
  db.totalRooms = 74;
}

// Helpers
function getPatientList(query = "") {
  let list = db.patients.filter((p) => !p.discharged && p.status !== "Deceased");
  if (query.trim()) {
    const q = query.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.patientId.toLowerCase().includes(q) ||
        p.roomNo.toString().includes(q) ||
        p.status.toLowerCase().includes(q)
    );
  }
  return list;
}

function getPatientDetails(idOrPatientId) {
  const patient = db.patients.find((p) => p._id === idOrPatientId || p.patientId === idOrPatientId);
  if (!patient) return null;
  const history = db.tempLogs
    .filter((t) => t.patientId === patient.patientId)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  return { ...patient, history };
}

function recordTemperature({ patientId, temperature, recordedBy = "Nurse Sarah" }) {
  const patient = db.patients.find((p) => p.patientId === patientId || p._id === patientId);
  if (!patient) throw new Error("Patient not found.");

  const tempVal = parseFloat(temperature);
  if (isNaN(tempVal)) throw new Error("Invalid temperature value.");

  const hasFever = tempVal > NORMAL_TEMP_THRESHOLD;

  // Temperature logic:
  // Temp <= 98.6°F -> Fever? No -> Increase No Fever Count by 1
  // Temp > 98.6°F -> Fever? Yes -> Reset Count to 0
  if (hasFever) {
    patient.noFeverDays = 0;
  } else {
    patient.noFeverDays += 1;
  }

  patient.temperatureRecordedToday = true;
  patient.todayTemperature = tempVal;

  // Automatic Discharge Qualification Logic:
  // Check if noFeverDays >= 3 -> Status: Ready For Discharge
  if (patient.noFeverDays >= 3) {
    patient.status = "Ready For Discharge";
  } else if (!patient.doctorVisitedToday) {
    patient.status = "Doctor Pending";
  } else {
    patient.status = "Active";
  }

  const log = {
    _id: `temp_${Date.now()}`,
    patientId: patient.patientId,
    temperature: tempVal,
    hasFever,
    date: new Date().toISOString(),
    recordedBy,
  };
  db.tempLogs.push(log);

  return { patient, log };
}

function markDoctorVisited({ patientId, notes = "" }) {
  const patient = db.patients.find((p) => p.patientId === patientId || p._id === patientId);
  if (!patient) throw new Error("Patient not found.");

  if (!patient.temperatureRecordedToday) {
    throw new Error("Cannot mark doctor visit — temperature must be recorded by nurse first!");
  }

  patient.doctorVisitedToday = true;
  if (patient.noFeverDays < 3) {
    patient.status = "Active";
  }

  db.visits.push({
    _id: `visit_${Date.now()}`,
    patientId: patient.patientId,
    notes,
    date: new Date().toISOString(),
    visitedBy: "Dr. Roberts",
  });

  return patient;
}

function dischargePatient(patientId) {
  const patient = db.patients.find((p) => p.patientId === patientId || p._id === patientId);
  if (!patient) throw new Error("Patient not found.");

  patient.status = "Discharged";
  patient.discharged = true;
  db.historicalRecovered += 1;

  return patient;
}

function markDeceased(patientId) {
  const patient = db.patients.find((p) => p.patientId === patientId || p._id === patientId);
  if (!patient) throw new Error("Patient not found.");

  patient.status = "Deceased";
  patient.discharged = true;
  db.historicalDeaths += 1;

  return patient;
}

function updateTotalCapacity(newCapacity) {
  const cap = parseInt(newCapacity, 10);
  if (isNaN(cap) || cap < 1) {
    throw new Error("Invalid capacity value. Capacity must be at least 1.");
  }
  const activeCount = db.patients.filter((p) => !p.discharged && p.status !== "Deceased").length;
  if (cap < activeCount) {
    throw new Error(`Cannot reduce capacity below current occupied beds (${activeCount}).`);
  }
  db.totalRooms = cap;
  return db.totalRooms;
}

function addPatient({ name, age, gender, roomNo }) {
  const occupied = db.patients.filter((p) => !p.discharged && p.status !== "Deceased");
  const maxCapacity = db.totalRooms || TOTAL_ROOMS;
  if (occupied.length >= maxCapacity) {
    throw new Error(`Facility is at full capacity (${occupied.length}/${maxCapacity} rooms occupied).`);
  }

  const requestedRoom = parseInt(roomNo, 10);
  const isRoomOccupied = occupied.some((p) => p.roomNo === requestedRoom);
  if (isRoomOccupied) {
    throw new Error(`Room ${requestedRoom} is currently occupied.`);
  }

  const newId = (100 + db.patients.length + 1).toString();
  const newPatient = {
    _id: `patient_${Date.now()}`,
    patientId: newId,
    name,
    age: parseInt(age, 10),
    gender: gender || "Male",
    roomNo: requestedRoom,
    admittedOn: new Date().toISOString().split("T")[0],
    status: "Pending Temperature",
    noFeverDays: 0,
    discharged: false,
    doctorVisitedToday: false,
    temperatureRecordedToday: false,
    todayTemperature: null,
  };

  db.patients.push(newPatient);
  return newPatient;
}

function getDashboardStats() {
  const activePatients = db.patients.filter((p) => !p.discharged && p.status !== "Deceased");

  const totalPatients = activePatients.length;
  const tempPending = activePatients.filter((p) => !p.temperatureRecordedToday).length;
  const doctorPending = activePatients.filter((p) => p.temperatureRecordedToday && !p.doctorVisitedToday).length;
  const readyForDischarge = activePatients.filter((p) => p.noFeverDays >= 3).length;

  const recovered = db.historicalRecovered;
  const deaths = db.historicalDeaths;
  const totalResolved = recovered + deaths;

  const mortalityRate = totalResolved > 0 ? ((deaths / totalResolved) * 100).toFixed(1) : "0.0";
  const recoveryRate = totalResolved > 0 ? ((recovered / totalResolved) * 100).toFixed(1) : "100.0";

  return {
    totalPatients,
    tempPending,
    doctorPending,
    readyForDischarge,
    recovered,
    deaths,
    mortalityRate,
    recoveryRate,
    totalRooms: db.totalRooms || TOTAL_ROOMS,
  };
}

module.exports = {
  getPatientList,
  getPatientDetails,
  recordTemperature,
  markDoctorVisited,
  dischargePatient,
  markDeceased,
  addPatient,
  getDashboardStats,
  updateTotalCapacity,
  TOTAL_ROOMS,
  NORMAL_TEMP_THRESHOLD,
};
