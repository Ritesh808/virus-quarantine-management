import React, { useState } from "react";
import StatusBadge from "./StatusBadge";

export default function DoctorDashboardView({ patients = [], onDoctorVisit }) {
  const safePatients = Array.isArray(patients) ? patients : [];
  const readyForDoctor = safePatients.filter((p) => p.temperatureRecordedToday && !p.doctorVisitedToday);
  const visitedToday = safePatients.filter((p) => p.temperatureRecordedToday && p.doctorVisitedToday);
  const waitingForNurse = safePatients.filter((p) => !p.temperatureRecordedToday);

  const [selectedPatient, setSelectedPatient] = useState(null);
  const [notes, setNotes] = useState("Patient shows stable recovery. Continue monitoring.");
  const [feedback, setFeedback] = useState(null);

  const handleCompleteVisit = async (e) => {
    e.preventDefault();
    if (!selectedPatient) return;

    try {
      await onDoctorVisit(selectedPatient.patientId, notes);
      setFeedback(`✅ Doctor visit recorded for ${selectedPatient.name} (Room ${selectedPatient.roomNo}).`);
      setSelectedPatient(null);
      setTimeout(() => setFeedback(null), 4000);
    } catch (err) {
      setFeedback(`❌ Error: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Doctor Banner */}
      <div className="bg-blue-700 p-6 rounded-xl text-white shadow-md flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-wider font-bold bg-white/20 px-2.5 py-1 rounded">
            👨‍⚕️ Doctor Review Queue
          </span>
          <h2 className="font-display font-bold text-2xl mt-2">Daily Doctor Ward Visits</h2>
          <p className="text-xs text-blue-100 mt-1">
            Optimized Queue: Displays patients with recorded temperatures so you never waste time waiting.
          </p>
        </div>
        <div className="flex space-x-3">
          <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-center">
            <span className="text-[11px] text-blue-100 block">Pending Visit</span>
            <span className="font-display font-extrabold text-2xl">{readyForDoctor.length}</span>
          </div>
          <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-center">
            <span className="text-[11px] text-blue-100 block">Visited Today</span>
            <span className="font-display font-extrabold text-2xl">{visitedToday.length}</span>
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
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-display font-bold text-lg text-gray-900">
            Patients Ready For Visit ({readyForDoctor.length})
          </h3>
          <span className="text-xs text-gray-500 font-medium">
            (Temp Recorded Today = YES)
          </span>
        </div>

        {readyForDoctor.length === 0 ? (
          <div className="text-center py-12 bg-blue-50 rounded-xl border border-blue-200">
            <span className="text-3xl">🩺</span>
            <p className="font-bold text-blue-900 text-base mt-2">No Patients Awaiting Doctor Visit!</p>
            <p className="text-xs text-blue-600">
              All patients with recorded temperatures have been visited today.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {readyForDoctor.map((p) => (
              <div
                key={p.patientId}
                className="bg-paper p-5 rounded-xl border border-line hover:shadow-md transition space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      Room {p.roomNo}
                    </span>
                    <h4 className="font-display font-bold text-base text-gray-900 mt-1">{p.name}</h4>
                    <p className="text-xs text-gray-500">Age {p.age}</p>
                  </div>
                  <StatusBadge status={p.status} noFeverDays={p.noFeverDays} />
                </div>

                <div className="bg-white p-3 rounded-lg border border-line/60 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span>Today's Recorded Temp:</span>
                    <span className="font-bold text-teal">{p.todayTemperature}°F</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fever-Free Streak:</span>
                    <span className="font-bold text-purple-700">{p.noFeverDays} Days</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedPatient(p);
                    setNotes("Patient temperature is stable. Prescribe hydration and rest.");
                  }}
                  className="w-full py-2 bg-blue-600 text-white font-bold text-xs rounded-lg hover:bg-blue-700 shadow-sm transition"
                >
                  Review &amp; Mark Visited
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Patients Still Waiting For Nurse */}
      {waitingForNurse.length > 0 && (
        <div className="bg-white p-6 rounded-xl border border-line shadow-sm opacity-80">
          <h3 className="font-display font-bold text-sm text-gray-600 mb-2">
            ⏳ Waiting For Nurse Temp Check ({waitingForNurse.length} Patients)
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            These patients have not had their temperature logged yet today.
          </p>
          <div className="flex flex-wrap gap-2">
            {waitingForNurse.slice(0, 15).map((p) => (
              <span
                key={p.patientId}
                className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded border border-gray-200"
              >
                Room {p.roomNo}: {p.name}
              </span>
            ))}
            {waitingForNurse.length > 15 && (
              <span className="text-xs text-gray-400 self-center">
                +{waitingForNurse.length - 15} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Doctor Review Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  Room {selectedPatient.roomNo}
                </span>
                <h3 className="font-display font-bold text-xl text-gray-900 mt-1">
                  Doctor Review: {selectedPatient.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPatient(null)}
                className="text-gray-400 hover:text-gray-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-paper p-3 rounded-lg border border-line text-xs space-y-2">
              <p className="font-bold text-gray-700">Temperature History Summary:</p>
              <div className="flex justify-between">
                <span>Today's Temperature:</span>
                <span className="font-bold text-teal">{selectedPatient.todayTemperature}°F</span>
              </div>
              <div className="flex justify-between">
                <span>Consecutive Fever-Free Days:</span>
                <span className="font-bold text-purple-700">{selectedPatient.noFeverDays} Days</span>
              </div>
              {selectedPatient.noFeverDays >= 3 && (
                <div className="bg-purple-100 text-purple-800 p-2 rounded text-[11px] font-bold">
                  🎉 Patient meets the 3-day fever-free discharge criterion!
                </div>
              )}
            </div>

            <form onSubmit={handleCompleteVisit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Doctor Clinical Notes
                </label>
                <textarea
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-line rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
                ></textarea>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedPatient(null)}
                  className="flex-1 py-2.5 border border-line text-gray-700 font-semibold rounded-lg hover:bg-mist transition text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-sm transition text-xs"
                >
                  Save &amp; Mark Visited Today
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
