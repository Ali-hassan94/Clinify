// Prescription.jsx
import React, { useState } from "react";
import { FaPrescriptionBottleAlt, FaPlus, FaCheck } from "react-icons/fa";

export default function Prescription() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [newPrescription, setNewPrescription] = useState({
    patient: "",
    doctor: "",
    medicine: "",
    dosage: "",
    schedule: "",
  });

  const handleAddPrescription = () => {
    const { patient, doctor, medicine, dosage, schedule } = newPrescription;
    if (!patient || !doctor || !medicine || !dosage || !schedule) {
      alert("Please fill all fields!");
      return;
    }
    setPrescriptions((prev) => [
      ...prev,
      { id: Date.now(), ...newPrescription },
    ]);
    setNewPrescription({ patient: "", doctor: "", medicine: "", dosage: "", schedule: "" });
  };

  const handleMarkTaken = (id) => {
    setPrescriptions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, taken: true } : p))
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-blue-500 flex items-center">
          <FaPrescriptionBottleAlt className="mr-2" /> Smart Prescription Tracker
        </h1>
      </header>

      {/* Add Prescription */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FaPlus className="mr-2" /> Add New Prescription
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
          <input
            type="text"
            placeholder="Patient Name"
            value={newPrescription.patient}
            onChange={(e) =>
              setNewPrescription({ ...newPrescription, patient: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="text"
            placeholder="Doctor Name"
            value={newPrescription.doctor}
            onChange={(e) =>
              setNewPrescription({ ...newPrescription, doctor: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="text"
            placeholder="Medicine Name"
            value={newPrescription.medicine}
            onChange={(e) =>
              setNewPrescription({ ...newPrescription, medicine: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="text"
            placeholder="Dosage (e.g., 1 pill x3/day)"
            value={newPrescription.dosage}
            onChange={(e) =>
              setNewPrescription({ ...newPrescription, dosage: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="text"
            placeholder="Schedule (e.g., 8AM, 2PM, 8PM)"
            value={newPrescription.schedule}
            onChange={(e) =>
              setNewPrescription({ ...newPrescription, schedule: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
        </div>
        <button
          onClick={handleAddPrescription}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center space-x-2"
        >
          <FaPlus /> <span>Add Prescription</span>
        </button>
      </div>

      {/* Prescription List */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Current Prescriptions</h2>
        {prescriptions.length === 0 ? (
          <p>No prescriptions added yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-200 dark:bg-gray-700">
                  <th className="p-2 text-left">Patient</th>
                  <th className="p-2 text-left">Doctor</th>
                  <th className="p-2 text-left">Medicine</th>
                  <th className="p-2 text-left">Dosage</th>
                  <th className="p-2 text-left">Schedule</th>
                  <th className="p-2 text-left">Taken</th>
                  <th className="p-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {prescriptions.map((p) => (
                  <tr
                    key={p.id}
                    className="bg-white dark:bg-gray-900 border-b dark:border-gray-700"
                  >
                    <td className="p-2">{p.patient}</td>
                    <td className="p-2">{p.doctor}</td>
                    <td className="p-2">{p.medicine}</td>
                    <td className="p-2">{p.dosage}</td>
                    <td className="p-2">{p.schedule}</td>
                    <td className="p-2">{p.taken ? "✅" : "❌"}</td>
                    <td className="p-2">
                      {!p.taken && (
                        <button
                          onClick={() => handleMarkTaken(p.id)}
                          className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center space-x-1"
                        >
                          <FaCheck /> <span>Mark Taken</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
