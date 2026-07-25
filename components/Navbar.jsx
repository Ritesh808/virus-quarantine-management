import React from "react";

export default function Navbar({ activeRole, onSelectRole, activeTab, onSelectTab }) {
  const roles = [
    { key: "nurse", label: "👩‍⚕️ Nurse View", color: "bg-teal-600" },
    { key: "doctor", label: "👨‍⚕️ Doctor View", color: "bg-blue-600" },
    { key: "admin", label: "🛡️ Admin View", color: "bg-purple-600" },
  ];

  return (
    <header className="bg-panel text-white shadow-md border-b border-panel2 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Facility Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-teal flex items-center justify-center text-white font-bold text-xl shadow-inner">
              🏥
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-white leading-tight">
                Quarantine &amp; Treatment Facility
              </h1>
              <p className="text-xs text-teal-200">
                Capacity: <span className="font-semibold text-white">74 Rooms</span> | Target Mortality: &lt;15%
              </p>
            </div>
          </div>

          {/* Quick Role Switcher Bar */}
          <div className="flex items-center space-x-2 bg-panel2 p-1.5 rounded-lg border border-line/20">
            <span className="text-xs text-teal-200 font-medium px-2 hidden md:inline">
              Role Switcher:
            </span>
            {roles.map((r) => (
              <button
                key={r.key}
                onClick={() => {
                  onSelectRole(r.key);
                  if (r.key === "nurse") onSelectTab("nurse");
                  if (r.key === "doctor") onSelectTab("doctor");
                  if (r.key === "admin") onSelectTab("admin");
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  activeRole === r.key
                    ? `${r.color} text-white shadow-md scale-105`
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
