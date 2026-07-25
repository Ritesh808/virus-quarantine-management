import React from "react";

export default function StatusBadge({ status, noFeverDays }) {
  let style = "bg-gray-100 text-gray-800 border-gray-200";
  let label = status;

  if (status === "Pending Temperature") {
    style = "bg-rose-50 text-rose-700 border-rose-200";
    label = "⚠️ Temp Pending";
  } else if (status === "Doctor Pending") {
    style = "bg-amber-50 text-amber-700 border-amber-200";
    label = "👨‍⚕️ Doctor Pending";
  } else if (status === "Ready For Discharge" || (noFeverDays && noFeverDays >= 3)) {
    style = "bg-purple-50 text-purple-700 border-purple-300 animate-pulse font-semibold";
    label = "🎉 Ready For Discharge";
  } else if (status === "Discharged") {
    style = "bg-emerald-50 text-emerald-700 border-emerald-200";
    label = "✅ Discharged";
  } else if (status === "Deceased") {
    style = "bg-slate-100 text-slate-800 border-slate-300";
    label = "💀 Deceased";
  } else if (status === "Active") {
    style = "bg-teal-50 text-teal-700 border-teal-200";
    label = "🟢 Checks Complete";
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style}`}
    >
      {label}
    </span>
  );
}
