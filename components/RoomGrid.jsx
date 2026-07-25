import React from "react";

export default function RoomGrid({ patients, onSelectPatient }) {
  // Map rooms 1 to 74
  const roomsMap = {};
  patients.forEach((p) => {
    roomsMap[p.roomNo] = p;
  });

  const rooms = Array.from({ length: 74 }, (_, i) => i + 1);

  return (
    <div className="bg-white p-6 rounded-xl border border-line shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-base text-gray-900">
            🏥 Facility Room Map (Rooms 1 - 74)
          </h3>
          <p className="text-xs text-gray-500">
            Real-time occupancy status across all quarantine rooms
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 text-xs">
          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
            <span className="text-gray-600">Temp Pending</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
            <span className="text-gray-600">Doctor Pending</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-full bg-purple-600 inline-block"></span>
            <span className="text-gray-600">Ready Discharge</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
            <span className="text-gray-600">Checks Complete</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-full bg-gray-200 border border-gray-400 inline-block"></span>
            <span className="text-gray-600">Empty</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-15 gap-2">
        {rooms.map((roomNo) => {
          const patient = roomsMap[roomNo];
          let color = "bg-gray-100 text-gray-400 border-gray-200";

          if (patient) {
            if (patient.noFeverDays >= 3) {
              color = "bg-purple-600 text-white font-bold ring-2 ring-purple-400 animate-pulse";
            } else if (!patient.temperatureRecordedToday) {
              color = "bg-rose-500 text-white font-bold";
            } else if (!patient.doctorVisitedToday) {
              color = "bg-amber-500 text-white font-bold";
            } else {
              color = "bg-emerald-500 text-white font-bold";
            }
          }

          return (
            <button
              key={roomNo}
              onClick={() => patient && onSelectPatient(patient)}
              disabled={!patient}
              title={patient ? `${patient.name} (Room ${roomNo}) - ${patient.status}` : `Room ${roomNo}: Empty`}
              className={`h-10 rounded-lg text-xs flex flex-col items-center justify-center border transition-all ${color} ${
                patient ? "hover:scale-105 cursor-pointer shadow-sm" : "opacity-60 cursor-not-allowed"
              }`}
            >
              <span className="text-[10px] opacity-80">R{roomNo}</span>
              {patient && <span className="text-[11px] font-black">{patient.noFeverDays}d</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
