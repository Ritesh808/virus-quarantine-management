import React from "react";
import StatusBadge from "./StatusBadge";

export default function PatientCard({ patient, onSelect, onRecordTemp, onDoctorVisit, onDischarge }) {
  return (
    <div className="bg-white rounded-xl border border-line p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className="text-xs font-bold text-teal bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
              Room {patient.roomNo}
            </span>
            <h3 className="font-display font-bold text-lg text-gray-900 mt-1">
              {patient.name}
            </h3>
            <p className="text-xs text-gray-500">ID: #{patient.patientId} • Age: {patient.age}</p>
          </div>
          <StatusBadge status={patient.status} noFeverDays={patient.noFeverDays} />
        </div>

        <div className="space-y-2 text-xs text-gray-600 bg-paper p-3 rounded-lg border border-line/60 mb-4">
          <div className="flex justify-between">
            <span>Today's Temperature:</span>
            <span className={`font-bold ${patient.todayTemperature ? (patient.todayTemperature > 98.6 ? "text-rose-600" : "text-emerald-600") : "text-gray-400"}`}>
              {patient.todayTemperature ? `${patient.todayTemperature}°F` : "Not Recorded"}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Doctor Visited Today:</span>
            <span className={`font-semibold ${patient.doctorVisitedToday ? "text-emerald-600" : "text-amber-600"}`}>
              {patient.doctorVisitedToday ? "Yes" : "No"}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Consecutive Fever-Free Days:</span>
            <span className="font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
              {patient.noFeverDays} / 3 Days
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t border-line/60">
        <button
          onClick={() => onSelect(patient)}
          className="flex-1 text-xs py-2 px-3 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg font-medium transition"
        >
          Details
        </button>

        {!patient.temperatureRecordedToday && onRecordTemp && (
          <button
            onClick={() => onRecordTemp(patient)}
            className="flex-1 text-xs py-2 px-3 bg-teal text-white hover:bg-teal-700 rounded-lg font-medium shadow-sm transition"
          >
            Record Temp
          </button>
        )}

        {patient.temperatureRecordedToday && !patient.doctorVisitedToday && onDoctorVisit && (
          <button
            onClick={() => onDoctorVisit(patient)}
            className="flex-1 text-xs py-2 px-3 bg-blue-600 text-white hover:bg-blue-700 rounded-lg font-medium shadow-sm transition"
          >
            Doctor Visit
          </button>
        )}

        {patient.noFeverDays >= 3 && onDischarge && (
          <button
            onClick={() => onDischarge(patient)}
            className="w-full text-xs py-2 px-3 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg font-bold shadow-sm transition animate-pulse"
          >
            🎉 Discharge Patient
          </button>
        )}
      </div>
    </div>
  );
}
