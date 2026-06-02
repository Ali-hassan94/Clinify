import React, { useState } from "react";
import { FaVideo, FaPlus } from "react-icons/fa";

export default function Teleconsultation() {
  const [appointments, setAppointments] = useState([]);
  const [newAppointment, setNewAppointment] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
  });

  const handleAddAppointment = () => {
    const { patient, doctor, date, time } = newAppointment;
    if (!patient || !doctor || !date || !time) {
      alert("Please fill all fields!");
      return;
    }
    setAppointments((prev) => [
      ...prev,
      { id: Date.now(), status: "Pending", ...newAppointment },
    ]);
    setNewAppointment({ patient: "", doctor: "", date: "", time: "" });
  };

  const handleStartCall = (appointment) => {
    alert(
      `Starting video call with ${appointment.patient} (${appointment.doctor}) on ${appointment.date} at ${appointment.time}`
    );
    // Here you can integrate real video call API
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-4 md:p-6">
      <h1 className="text-3xl font-bold text-blue-500 mb-6">
        Teleconsultation Dashboard
      </h1>

      {/* Add Appointment */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FaPlus className="mr-2" /> Schedule New Appointment
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Patient Name"
            value={newAppointment.patient}
            onChange={(e) =>
              setNewAppointment({ ...newAppointment, patient: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="text"
            placeholder="Doctor Name"
            value={newAppointment.doctor}
            onChange={(e) =>
              setNewAppointment({ ...newAppointment, doctor: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="date"
            value={newAppointment.date}
            onChange={(e) =>
              setNewAppointment({ ...newAppointment, date: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="time"
            value={newAppointment.time}
            onChange={(e) =>
              setNewAppointment({ ...newAppointment, time: e.target.value })
            }
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
        </div>
        <button
          onClick={handleAddAppointment}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center space-x-2 disabled:opacity-50"
        >
          <FaPlus /> <span>Add Appointment</span>
        </button>
      </div>

      {/* Appointments Table */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FaVideo className="mr-2" /> Upcoming Appointments
        </h2>
        {appointments.length === 0 ? (
          <p>No appointments scheduled.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-200 dark:bg-gray-700">
                  <th className="p-2 text-left">Patient</th>
                  <th className="p-2 text-left">Doctor</th>
                  <th className="p-2 text-left">Date</th>
                  <th className="p-2 text-left">Time</th>
                  <th className="p-2 text-left">Status</th>
                  <th className="p-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((app) => (
                  <tr
                    key={app.id}
                    className="bg-white dark:bg-gray-900 border-b dark:border-gray-700"
                  >
                    <td className="p-2">{app.patient}</td>
                    <td className="p-2">{app.doctor}</td>
                    <td className="p-2">{app.date}</td>
                    <td className="p-2">{app.time}</td>
                    <td className="p-2">{app.status}</td>
                    <td className="p-2">
                      <button
                        onClick={() => handleStartCall(app)}
                        className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center space-x-1"
                      >
                        <FaVideo /> <span>Start Call</span>
                      </button>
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
