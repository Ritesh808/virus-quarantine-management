import React, { useState, useMemo } from "react";
import StatusBadge from "./StatusBadge";

export default function NurseDashboardView({ patients = [], onRecordTemp }) {
  const safePatients = useMemo(() => (Array.isArray(patients) ? patients : []), [patients]);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("pending"); // pending, completed, fever_reset, all
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [tempValue, setTempValue] = useState("98.4");
  const [feedback, setFeedback] = useState(null);

  // Compute counts
  const pendingCount = useMemo(() => safePatients.filter((p) => !p.temperatureRecordedToday).length, [safePatients]);
  const completedCount = useMemo(() => safePatients.filter((p) => p.temperatureRecordedToday).length, [safePatients]);
  const feverResetCount = useMemo(() => safePatients.filter((p) => p.temperatureRecordedToday && p.todayTemperature > 98.6).length, [safePatients]);

  // Filter & Search patients
  const filteredPatients = useMemo(() => {
    return safePatients.filter((p) => {
      // 1. Search Query Filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = p.name.toLowerCase().includes(q);
        const matchRoom = p.roomNo.toString().includes(q);
        const matchId = (p.patientId || "").toLowerCase().includes(q);
        if (!matchName && !matchRoom && !matchId) return false;
      }

      // 2. Tab Filter
      if (activeFilter === "pending") return !p.temperatureRecordedToday;
      if (activeFilter === "completed") return p.temperatureRecordedToday;
      if (activeFilter === "fever_reset") return p.temperatureRecordedToday && p.todayTemperature > 98.6;
      return true; // "all"
    });
  }, [safePatients, searchQuery, activeFilter]);

  const handleSaveTemp = async (e) => {
    e.preventDefault();
    if (!selectedPatient) return;

    try {
      const val = parseFloat(tempValue);
      await onRecordTemp(selectedPatient.patientId, val);
      const isFever = val > 98.6;

      setFeedback({
        type: isFever ? "warning" : "success",
        message: isFever
          ? `⚠️ Fever Detected (${val}°F) for Room ${selectedPatient.roomNo} (${selectedPatient.name}). Consecutive no-fever count reset to 0.`
          : `✅ Normal Temperature (${val}°F) recorded for Room ${selectedPatient.roomNo} (${selectedPatient.name}). Fever-free count incremented!`,
      });

      setSelectedPatient(null);
      setTimeout(() => setFeedback(null), 5000);
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
    }
  };

  return (
    <div className="space-y-6">
      {/* Nurse Header Banner */}
      <div className="bg-teal p-6 rounded-xl text-white shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-wider font-bold bg-white/20 px-2.5 py-1 rounded">
            👩‍⚕️ Nurse Daily Temperature Dashboard
          </span>
          <h2 className="font-display font-bold text-2xl mt-2">Scalable Ward Temperature Grid</h2>
          <p className="text-xs text-teal-100 mt-1">
            Real-time monitoring and recording grid designed to scale to 1,000+ facility beds.
          </p>
        </div>
        <div className="flex space-x-3">
          <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-center">
            <span className="text-[11px] text-teal-100 block">Pending Check</span>
            <span className="font-display font-extrabold text-2xl">{pendingCount}</span>
          </div>
          <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-center">
            <span className="text-[11px] text-teal-100 block">Completed Today</span>
            <span className="font-display font-extrabold text-2xl">{completedCount}</span>
          </div>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl text-sm font-semibold border shadow-sm ${
            feedback.type === "warning"
              ? "bg-rose-50 border-rose-300 text-rose-800"
              : feedback.type === "success"
              ? "bg-emerald-50 border-emerald-300 text-emerald-800"
              : "bg-red-50 border-red-300 text-red-800"
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* Main Grid Container */}
      <div className="bg-white p-6 rounded-xl border border-line shadow-sm space-y-4">
        {/* Controls: Search Bar + Filter Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search by Patient Name, Room # (e.g. 25), or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 text-xs border border-line rounded-lg focus:ring-2 focus:ring-teal focus:outline-none bg-paper"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex bg-mist p-1 rounded-lg text-xs font-semibold space-x-1 overflow-x-auto">
            <button
              onClick={() => setActiveFilter("pending")}
              className={`px-3 py-1.5 rounded-md transition ${
                activeFilter === "pending" ? "bg-teal text-white shadow-sm font-bold" : "text-gray-600 hover:bg-white/50"
              }`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setActiveFilter("completed")}
              className={`px-3 py-1.5 rounded-md transition ${
                activeFilter === "completed" ? "bg-teal text-white shadow-sm font-bold" : "text-gray-600 hover:bg-white/50"
              }`}
            >
              Logged Today ({completedCount})
            </button>
            <button
              onClick={() => setActiveFilter("fever_reset")}
              className={`px-3 py-1.5 rounded-md transition ${
                activeFilter === "fever_reset" ? "bg-rose-600 text-white shadow-sm font-bold" : "text-gray-600 hover:bg-white/50"
              }`}
            >
              Fever Warnings ({feverResetCount})
            </button>
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1.5 rounded-md transition ${
                activeFilter === "all" ? "bg-teal text-white shadow-sm font-bold" : "text-gray-600 hover:bg-white/50"
              }`}
            >
              All Beds ({safePatients.length})
            </button>
          </div>
        </div>

        {/* Scalable High-Density Grid Table */}
        {filteredPatients.length === 0 ? (
          <div className="text-center py-12 bg-mist/50 rounded-xl border border-line">
            <span className="text-3xl">📋</span>
            <p className="font-bold text-gray-800 text-sm mt-2">No Matching Bed Records Found</p>
            <p className="text-xs text-gray-500 mt-1">
              Try adjusting your search query or switching active filter tabs.
            </p>
          </div>
        ) : (
          <div className="max-h-[550px] overflow-y-auto rounded-lg border border-line shadow-inner">
            <table className="w-full text-left text-xs text-gray-700">
              <thead className="bg-mist uppercase text-[11px] text-gray-600 font-bold border-b border-line sticky top-0 z-10 bg-mist shadow-sm">
                <tr>
                  <th className="py-3 px-4">Room #</th>
                  <th className="py-3 px-4">Patient Name</th>
                  <th className="py-3 px-4">Age / Gender</th>
                  <th className="py-3 px-4">Fever-Free Streak</th>
                  <th className="py-3 px-4">Recorded Temp Today</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-white">
                {filteredPatients.map((p) => (
                  <tr key={p.patientId} className="hover:bg-teal-50/50 transition">
                    <td className="py-3 px-4 font-bold text-teal text-sm">Room {p.roomNo}</td>
                    <td className="py-3 px-4 font-bold text-gray-900">
                      {p.name}
                      <span className="block text-[10px] font-normal text-gray-400">ID: #{p.patientId}</span>
                    </td>
                    <td className="py-3 px-4">
                      {p.age} yrs / {p.gender}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        {p.noFeverDays} Days
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {p.temperatureRecordedToday ? (
                        <span
                          className={`font-bold px-2 py-0.5 rounded border ${
                            p.todayTemperature > 98.6
                              ? "bg-rose-100 border-rose-300 text-rose-800"
                              : "bg-emerald-100 border-emerald-300 text-emerald-800"
                          }`}
                        >
                          {p.todayTemperature}°F {p.todayTemperature > 98.6 ? "⚠️ (Fever)" : "✅"}
                        </span>
                      ) : (
                        <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded font-bold">
                          ⏳ Pending Check
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={p.status} noFeverDays={p.noFeverDays} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedPatient(p);
                          setTempValue(p.todayTemperature ? p.todayTemperature.toString() : "98.4");
                        }}
                        className={`px-3 py-1.5 font-bold rounded-lg shadow-sm transition text-xs ${
                          p.temperatureRecordedToday
                            ? "bg-gray-100 border border-line text-gray-700 hover:bg-gray-200"
                            : "bg-teal text-white hover:bg-teal-700"
                        }`}
                      >
                        {p.temperatureRecordedToday ? "Update Temp" : "Record Temp"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Temperature Logging Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-teal bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                  Room {selectedPatient.roomNo}
                </span>
                <h3 className="font-display font-bold text-xl text-gray-900 mt-1">
                  Record Temperature: {selectedPatient.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPatient(null)}
                className="text-gray-400 hover:text-gray-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTemp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Body Temperature (°F)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="90"
                  max="110"
                  required
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  className="w-full px-4 py-2.5 text-base border border-line rounded-lg focus:ring-2 focus:ring-teal focus:outline-none"
                />
                <p className="text-[11px] text-gray-500 mt-1">
                  • ≤ 98.6°F = Normal (Increments 3-day fever-free counter)
                  <br />• &gt; 98.6°F = Fever (Resets counter to 0)
                </p>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedPatient(null)}
                  className="flex-1 py-2.5 border border-line text-gray-700 font-semibold rounded-lg hover:bg-mist transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-teal text-white font-bold rounded-lg hover:bg-teal-700 shadow-sm transition"
                >
                  Save Temperature
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
