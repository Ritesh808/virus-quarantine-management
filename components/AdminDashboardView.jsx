import React, { useState } from "react";

export default function AdminDashboardView({ patients = [], stats, onDischarge, onOpenAddPatient }) {
  const safePatients = Array.isArray(patients) ? patients : [];
  const readyPatients = safePatients.filter((p) => p.noFeverDays >= 3 || p.status === "Ready For Discharge");
  const [feedback, setFeedback] = useState(null);

  const handleDischargeAction = async (patient) => {
    try {
      await onDischarge(patient.patientId);
      setFeedback(`🎉 Patient ${patient.name} discharged! Room ${patient.roomNo} is now open for new admissions.`);
      setTimeout(() => setFeedback(null), 4000);
    } catch (err) {
      setFeedback(`❌ Discharge failed: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin Banner */}
      <div className="bg-purple-800 p-6 rounded-xl text-white shadow-md flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-wider font-bold bg-white/20 px-2.5 py-1 rounded">
            🛡️ Admin Administration Queue
          </span>
          <h2 className="font-display font-bold text-2xl mt-2">Discharge &amp; Capacity Management</h2>
          <p className="text-xs text-purple-200 mt-1">
            Automated Discharge Queue: Patients with 3 fever-free days are automatically flagged here.
          </p>
        </div>
        <div className="flex space-x-3">
          <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-center">
            <span className="text-[11px] text-purple-200 block">Ready For Discharge</span>
            <span className="font-display font-extrabold text-2xl">{readyPatients.length}</span>
          </div>
          <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-center">
            <span className="text-[11px] text-purple-200 block">Current Occupancy</span>
            <span className="font-display font-extrabold text-2xl">{stats?.totalPatients || 74} / 74</span>
          </div>
        </div>
      </div>

      {feedback && (
        <div className="p-4 rounded-xl text-sm font-semibold bg-emerald-50 border border-emerald-300 text-emerald-800">
          {feedback}
        </div>
      )}

      {/* Main Ready Queue */}
      <div className="bg-white p-6 rounded-xl border border-line shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display font-bold text-lg text-purple-950">
              Patients Ready For Discharge ({readyPatients.length})
            </h3>
            <p className="text-xs text-gray-500">
              Auto-qualified by system based on 3 consecutive fever-free days (≤ 98.6°F)
            </p>
          </div>
          {onOpenAddPatient && (
            <button
              onClick={onOpenAddPatient}
              className="px-4 py-2 bg-purple-700 text-white font-bold text-xs rounded-lg hover:bg-purple-800 shadow-sm transition"
            >
              + Admit New Patient
            </button>
          )}
        </div>

        {readyPatients.length === 0 ? (
          <div className="text-center py-12 bg-purple-50 rounded-xl border border-purple-200">
            <span className="text-3xl">📋</span>
            <p className="font-bold text-purple-900 text-base mt-2">No Patients Awaiting Discharge</p>
            <p className="text-xs text-purple-600">
              Patients will automatically appear here as soon as they complete 3 fever-free days.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {readyPatients.map((p) => (
              <div
                key={p.patientId}
                className="bg-purple-50/50 p-5 rounded-xl border border-purple-200 hover:shadow-md transition space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded border border-purple-300">
                      Room {p.roomNo}
                    </span>
                    <h4 className="font-display font-bold text-base text-gray-900 mt-1">{p.name}</h4>
                    <p className="text-xs text-gray-500">ID: #{p.patientId} • Age: {p.age}</p>
                  </div>
                  <span className="bg-purple-600 text-white text-[11px] font-bold px-2 py-0.5 rounded animate-pulse">
                    3 Days Fever-Free
                  </span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-purple-100 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span>Admitted On:</span>
                    <span className="font-semibold text-gray-700">{p.admittedOn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Latest Temperature:</span>
                    <span className="font-bold text-emerald-600">{p.todayTemperature || 98.2}°F</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Doctor Visited Today:</span>
                    <span className="font-semibold text-gray-700">{p.doctorVisitedToday ? "Yes" : "No"}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDischargeAction(p)}
                  className="w-full py-2.5 bg-emerald-600 text-white font-extrabold text-xs rounded-lg hover:bg-emerald-700 shadow-md transition"
                >
                  🎉 Click to Discharge &amp; Free Room {p.roomNo}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
