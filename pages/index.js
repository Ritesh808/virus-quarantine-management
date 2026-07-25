import { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardView from "../components/DashboardView";
import NurseDashboardView from "../components/NurseDashboardView";
import DoctorDashboardView from "../components/DoctorDashboardView";
import AdminDashboardView from "../components/AdminDashboardView";
import ReportsView from "../components/ReportsView";
import PatientDetailsView from "../components/PatientDetailsView";
import AddPatientModal from "../components/AddPatientModal";

export default function Home() {
  const [activeRole, setActiveRole] = useState("nurse");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState(null);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isAddPatientOpen, setIsAddPatientOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch Stats and Patient Data
  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const [statsRes, patientsRes] = await Promise.all([
        fetch("/api/dashboard"),
        fetch("/api/patients"),
      ]);

      const statsData = await statsRes.json();
      const patientsData = await patientsRes.json();

      if (statsData.success) setStats(statsData.stats);
      if (patientsData.success) setPatients(patientsData.patients);

      // Refresh selected patient details if open
      if (selectedPatient) {
        const updated = (patientsData.patients || []).find(
          (p) => p.patientId === selectedPatient.patientId || p._id === selectedPatient._id
        );
        if (updated) setSelectedPatient(updated);
      }
    } catch (err) {
      setError("Error connecting to facility backend API.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedPatient]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Actions
  const handleRecordTemp = async (patientId, temperature) => {
    const res = await fetch("/api/temperature", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientId, temperature, recordedBy: `Nurse (${activeRole.toUpperCase()})` }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || "Failed to record temperature.");
    await fetchData();
    return data;
  };

  const handleDoctorVisit = async (patientId, notes) => {
    const res = await fetch(`/api/patient/${patientId}/visit`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || "Failed to mark doctor visit.");
    await fetchData();
    return data;
  };

  const handleDischarge = async (patientId) => {
    const res = await fetch(`/api/patient/${patientId}/discharge`, {
      method: "PUT",
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || "Failed to discharge patient.");
    await fetchData();
    return data;
  };

  const handleAddPatient = async ({ name, age, gender, roomNo }) => {
    const res = await fetch("/api/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, gender, roomNo }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || "Failed to admit patient.");
    await fetchData();
    return data;
  };

  if (loading && !stats) {
    return (
      <div className="flex h-screen items-center justify-center bg-paper text-teal font-display font-bold text-lg">
        <div className="flex items-center space-x-3">
          <span className="animate-spin text-2xl">🏥</span>
          <span>Loading Facility Management Data...</span>
        </div>
      </div>
    );
  }

  const occupiedRoomNumbers = patients.map((p) => p.roomNo);

  return (
    <div className="min-h-screen bg-paper text-gray-900 flex flex-col">
      {/* Top Navbar with Role Switcher */}
      <Navbar
        activeRole={activeRole}
        onSelectRole={setActiveRole}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      <div className="flex flex-1 max-w-7xl w-full mx-auto">
        {/* Left Sidebar Navigation */}
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} stats={stats} />

        {/* Main Content Area */}
        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-300 text-rose-800 rounded-xl text-sm font-semibold">
              ⚠️ {error}
            </div>
          )}

          {/* Render selected patient detail view if open */}
          {selectedPatient ? (
            <PatientDetailsView
              patient={selectedPatient}
              onBack={() => setSelectedPatient(null)}
              onRecordTemp={(p) => handleRecordTemp(p.patientId, 98.4)}
              onDoctorVisit={(p) => handleDoctorVisit(p.patientId, "Doctor daily review complete.")}
              onDischarge={(p) => handleDischarge(p.patientId)}
            />
          ) : (
            <>
              {(activeTab === "dashboard" || activeTab === "patients") && (
                <DashboardView
                  stats={stats}
                  patients={patients}
                  onSelectPatient={setSelectedPatient}
                  onRecordTemp={(p) => handleRecordTemp(p.patientId, 98.4)}
                  onDoctorVisit={(p) => handleDoctorVisit(p.patientId, "Doctor daily review complete.")}
                  onDischarge={(p) => handleDischarge(p.patientId)}
                  onOpenAddPatient={() => setIsAddPatientOpen(true)}
                />
              )}

              {activeTab === "nurse" && (
                <NurseDashboardView
                  patients={patients}
                  onRecordTemp={handleRecordTemp}
                />
              )}

              {activeTab === "doctor" && (
                <DoctorDashboardView
                  patients={patients}
                  onDoctorVisit={handleDoctorVisit}
                />
              )}

              {activeTab === "admin" && (
                <AdminDashboardView
                  patients={patients}
                  stats={stats}
                  onDischarge={handleDischarge}
                  onOpenAddPatient={() => setIsAddPatientOpen(true)}
                />
              )}

              {activeTab === "reports" && <ReportsView stats={stats} />}
            </>
          )}
        </main>
      </div>

      {/* Add Patient Modal */}
      {isAddPatientOpen && (
        <AddPatientModal
          onClose={() => setIsAddPatientOpen(false)}
          onAddPatient={handleAddPatient}
          occupiedRooms={occupiedRoomNumbers}
        />
      )}
    </div>
  );
}
