import React from "react";

export default function Sidebar({ activeTab, onSelectTab, stats }) {
  const menuItems = [
    { id: "dashboard", label: "📊 Overview Dashboard", icon: "🏠" },
    { id: "patients", label: "📋 Patient Directory", icon: "👥" },
    { id: "nurse", label: "👩‍⚕️ Nurse Workflow", icon: "🌡️", badge: stats?.tempPending },
    { id: "doctor", label: "👨‍⚕️ Doctor Review", icon: "🩺", badge: stats?.doctorPending },
    { id: "admin", label: "🛡️ Admin Queue", icon: "⚡", badge: stats?.readyForDischarge },
    { id: "reports", label: "📈 Reports & Analytics", icon: "📊" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-line flex-shrink-0 min-h-[calc(100vh-4rem)] p-4">
      <div className="mb-6">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
          Navigation
        </h2>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-teal text-white shadow-sm font-semibold"
                    : "text-gray-700 hover:bg-mist hover:text-teal"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                      isActive ? "bg-white text-teal" : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Capacity Quick Status Card */}
      <div className="bg-mist p-4 rounded-xl border border-line mt-8">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-600 mb-1">
          <span>Facility Capacity</span>
          <span className="text-teal font-bold">{stats?.totalPatients || 74} / 74</span>
        </div>
        <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-teal h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, ((stats?.totalPatients || 74) / 74) * 100)}%` }}
          ></div>
        </div>
        <p className="text-[11px] text-gray-500 mt-2">
          {stats?.totalPatients >= 74 ? "⚠️ Full Capacity (74/74 Rooms)" : `${74 - (stats?.totalPatients || 0)} Rooms Available`}
        </p>
      </div>
    </aside>
  );
}
