import React, { useState } from "react";
import PatientCard from "./PatientCard";
import RoomGrid from "./RoomGrid";

export default function DashboardView({ stats, patients = [], onSelectPatient, onRecordTemp, onDoctorVisit, onDischarge, onOpenAddPatient }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showRoomGrid, setShowRoomGrid] = useState(true);

  const safePatients = Array.isArray(patients) ? patients : [];

  const filteredPatients = safePatients.filter((p) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(term) ||
      p.patientId.toLowerCase().includes(term) ||
      p.roomNo.toString().includes(term) ||
      p.status.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Operational Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Total Patients */}
        <div className="bg-white p-4 rounded-xl border border-line shadow-sm">
          <p className="text-xs text-gray-500 font-medium">Total Patients</p>
          <p className="font-display text-2xl font-bold text-gray-900 mt-1">
            {stats?.totalPatients || 74}
          </p>
          <span className="text-[11px] text-teal font-semibold">Rooms 1-74</span>
        </div>

        {/* Temperature Pending */}
        <div className="bg-white p-4 rounded-xl border border-rose-200 bg-rose-50/30 shadow-sm">
          <p className="text-xs text-rose-700 font-medium">Temp Pending</p>
          <p className="font-display text-2xl font-bold text-rose-700 mt-1">
            {stats?.tempPending || 18}
          </p>
          <span className="text-[11px] text-rose-600 font-medium">Nurse task today</span>
        </div>

        {/* Doctor Visits Pending */}
        <div className="bg-white p-4 rounded-xl border border-amber-200 bg-amber-50/30 shadow-sm">
          <p className="text-xs text-amber-700 font-medium">Doctor Visits Pending</p>
          <p className="font-display text-2xl font-bold text-amber-700 mt-1">
            {stats?.doctorPending || 12}
          </p>
          <span className="text-[11px] text-amber-600 font-medium">Ready for visit</span>
        </div>

        {/* Ready For Discharge */}
        <div className="bg-white p-4 rounded-xl border border-purple-300 bg-purple-50/40 shadow-sm">
          <p className="text-xs text-purple-700 font-medium">Ready For Discharge</p>
          <p className="font-display text-2xl font-bold text-purple-700 mt-1">
            {stats?.readyForDischarge || 5}
          </p>
          <span className="text-[11px] text-purple-600 font-semibold">3 Days Fever-Free</span>
        </div>

        {/* Recovered */}
        <div className="bg-white p-4 rounded-xl border border-emerald-200 bg-emerald-50/30 shadow-sm">
          <p className="text-xs text-emerald-700 font-medium">Recovered</p>
          <p className="font-display text-2xl font-bold text-emerald-700 mt-1">
            {stats?.recovered || 61}
          </p>
          <span className="text-[11px] text-emerald-600 font-semibold">{stats?.recoveryRate || "86"}% Recovery Rate</span>
        </div>

        {/* Deaths */}
        <div className="bg-white p-4 rounded-xl border border-gray-300 bg-gray-50 shadow-sm">
          <p className="text-xs text-gray-600 font-medium">Deaths</p>
          <p className="font-display text-2xl font-bold text-gray-800 mt-1">
            {stats?.deaths || 8}
          </p>
          <span className="text-[11px] text-gray-600 font-medium">{stats?.mortalityRate || "14"}% Mortality</span>
        </div>
      </div>

      {/* Visual Room Floor Grid */}
      <div>
        <div className="flex justify-end mb-2">
          <button
            onClick={() => setShowRoomGrid(!showRoomGrid)}
            className="text-xs font-semibold text-teal hover:underline"
          >
            {showRoomGrid ? "Hide Floor Room Grid ▲" : "Show 74 Room Map Grid ▼"}
          </button>
        </div>
        {showRoomGrid && <RoomGrid patients={safePatients} onSelectPatient={onSelectPatient} />}
      </div>

      {/* Patient Search & Header */}
      <div className="bg-white p-5 rounded-xl border border-line shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-lg text-gray-900">Patient Directory</h2>
            <p className="text-xs text-gray-500">Search and monitor active quarantine patients</p>
          </div>

          <div className="flex items-center space-x-3">
            <input
              type="text"
              placeholder="Search by name, ID, or room..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 text-xs border border-line rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-teal"
            />
            {onOpenAddPatient && (
              <button
                onClick={onOpenAddPatient}
                className="px-4 py-2 bg-teal text-white text-xs font-bold rounded-lg hover:bg-teal-700 shadow-sm transition"
              >
                + Admit Patient
              </button>
            )}
          </div>
        </div>

        {/* Patient Cards Grid */}
        {filteredPatients.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">
            No matching patients found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPatients.map((patient) => (
              <PatientCard
                key={patient.patientId || patient._id}
                patient={patient}
                onSelect={onSelectPatient}
                onRecordTemp={onRecordTemp}
                onDoctorVisit={onDoctorVisit}
                onDischarge={onDischarge}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
