import React from "react";
import StatusBadge from "./StatusBadge";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function PatientDetailsView({ patient, onBack, onRecordTemp, onDoctorVisit, onDischarge }) {
  if (!patient) return null;

  const historyData = (patient.history || []).map((h, i) => ({
    day: `Log #${i + 1}`,
    temperature: h.temperature,
    hasFever: h.hasFever,
  }));

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="text-xs font-semibold text-teal hover:underline flex items-center space-x-1"
      >
        <span>← Back to Patients Directory</span>
      </button>

      {/* Header Info */}
      <div className="bg-white p-6 rounded-xl border border-line shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <span className="text-sm font-bold text-teal bg-teal-50 px-3 py-1 rounded-lg border border-teal-200">
              Room {patient.roomNo}
            </span>
            <h2 className="font-display font-bold text-2xl text-gray-900">{patient.name}</h2>
            <StatusBadge status={patient.status} noFeverDays={patient.noFeverDays} />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Patient ID: #{patient.patientId} • Age: {patient.age} • Gender: {patient.gender} • Admitted: {patient.admittedOn}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          {!patient.temperatureRecordedToday && (
            <button
              onClick={() => onRecordTemp(patient)}
              className="px-4 py-2 bg-teal text-white text-xs font-bold rounded-lg hover:bg-teal-700 shadow-sm transition"
            >
              Record Today's Temp
            </button>
          )}

          {patient.temperatureRecordedToday && !patient.doctorVisitedToday && (
            <button
              onClick={() => onDoctorVisit(patient)}
              className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 shadow-sm transition"
            >
              Record Doctor Visit
            </button>
          )}

          {patient.noFeverDays >= 3 && (
            <button
              onClick={() => onDischarge(patient)}
              className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700 shadow-sm transition animate-pulse"
            >
              🎉 Discharge Patient
            </button>
          )}
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-line shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Today's Temperature</span>
          <p className={`font-display text-2xl font-bold mt-1 ${patient.todayTemperature ? (patient.todayTemperature > 98.6 ? "text-rose-600" : "text-emerald-600") : "text-gray-400"}`}>
            {patient.todayTemperature ? `${patient.todayTemperature}°F` : "Pending"}
          </p>
          <span className="text-xs text-gray-400">
            {patient.temperatureRecordedToday ? "Recorded Today" : "Needs Nurse Check"}
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-line shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Doctor Visit Today</span>
          <p className={`font-display text-2xl font-bold mt-1 ${patient.doctorVisitedToday ? "text-emerald-600" : "text-amber-600"}`}>
            {patient.doctorVisitedToday ? "Visited" : "Pending"}
          </p>
          <span className="text-xs text-gray-400">
            {patient.doctorVisitedToday ? "Daily ward visit done" : "Awaiting Doctor"}
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-purple-200 bg-purple-50/20 shadow-sm">
          <span className="text-xs text-purple-700 font-medium">Fever-Free Days</span>
          <p className="font-display text-2xl font-bold text-purple-800 mt-1">
            {patient.noFeverDays} / 3 Days
          </p>
          <span className="text-xs text-purple-600 font-semibold">
            {patient.noFeverDays >= 3 ? "Eligible For Discharge!" : `${3 - patient.noFeverDays} more days needed`}
          </span>
        </div>
      </div>

      {/* Temperature History Chart */}
      <div className="bg-white p-6 rounded-xl border border-line shadow-sm">
        <h3 className="font-display font-bold text-base text-gray-900 mb-1">
          Temperature Trend History
        </h3>
        <p className="text-xs text-gray-500 mb-4">Sequential temperature logs for this patient</p>
        
        {historyData.length === 0 ? (
          <p className="text-xs text-gray-400 py-8 text-center">No temperature logs available yet.</p>
        ) : (
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historyData}>
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
                <YAxis domain={[96, 104]} stroke="#1F7A7D" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="temperature" name="Temp (°F)" stroke="#1F7A7D" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
