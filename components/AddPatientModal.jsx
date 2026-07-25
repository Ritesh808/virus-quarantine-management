import React, { useState } from "react";

export default function AddPatientModal({ onClose, onAddPatient, occupiedRooms }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("30");
  const [gender, setGender] = useState("Male");
  const [roomNo, setRoomNo] = useState("");
  const [error, setError] = useState(null);

  // Find first available room 1 to 74
  const occupiedSet = new Set(occupiedRooms || []);
  let suggestedRoom = 1;
  while (occupiedSet.has(suggestedRoom) && suggestedRoom <= 74) {
    suggestedRoom += 1;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const selectedRoom = parseInt(roomNo || suggestedRoom, 10);
      await onAddPatient({ name, age, gender, roomNo: selectedRoom });
      onClose();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-display font-bold text-xl text-gray-900">Admit New Patient</h3>
            <p className="text-xs text-gray-500">Assign an available room (1-74)</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 font-bold">
            ✕
          </button>
        </div>

        {error && (
          <div className="p-3 text-xs bg-rose-50 border border-rose-200 text-rose-700 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">Patient Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Marcus Vance"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-line rounded-lg focus:ring-2 focus:ring-teal focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Age</label>
              <input
                type="number"
                required
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-3 py-2 border border-line rounded-lg focus:ring-2 focus:ring-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-3 py-2 border border-line rounded-lg focus:ring-2 focus:ring-teal focus:outline-none"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Room Number (1 - 74)
            </label>
            <input
              type="number"
              min="1"
              max="74"
              required
              placeholder={`Suggested: Room ${suggestedRoom}`}
              value={roomNo}
              onChange={(e) => setRoomNo(e.target.value)}
              className="w-full px-3 py-2 border border-line rounded-lg focus:ring-2 focus:ring-teal focus:outline-none"
            />
            <p className="text-[11px] text-gray-400 mt-1">
              Suggested open room: <span className="font-bold text-teal">Room {suggestedRoom}</span>
            </p>
          </div>

          <div className="flex space-x-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 border border-line text-gray-700 font-semibold rounded-lg hover:bg-mist transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-teal text-white font-bold rounded-lg hover:bg-teal-700 shadow-sm transition"
            >
              Confirm Admission
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
