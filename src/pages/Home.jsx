import React, { useState, useEffect } from "react";
import {
  FaMoon,
  FaSun,
  FaVideo,
  FaPhone,
  FaEnvelope,
  FaFileExport,
  FaBell,
  FaBars,
} from "react-icons/fa";
import * as XLSX from "xlsx";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const [appointments, setAppointments] = useState([
    { id: 1, name: "John Doe", time: "10:00 AM", reason: "Fever", status: "Pending" },
    { id: 2, name: "Ayesha Khan", time: "11:30 AM", reason: "Checkup", status: "Completed" },
  ]);

  const [recentPatients, setRecentPatients] = useState([
    { id: 1, name: "John Doe", lastVisit: "2025-09-28" },
    { id: 2, name: "Ayesha Khan", lastVisit: "2025-09-27" },
  ]);

  const [summary, setSummary] = useState({
    appointmentsToday: 8,
    totalPatients: 120,
    pendingReports: 5,
    staffOnDuty: 4,
    lowStock: ["Paracetamol", "X-Ray Machine"],
  });

  // Simulate new notifications every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const newNotif = [
        { id: Date.now(), type: "appointment", message: "New appointment booked: Ali Raza" },
        { id: Date.now() + 1, type: "stock", message: "Low stock: Vitamin C" },
        { id: Date.now() + 2, type: "message", message: "Patient feedback received" },
      ];
      setNotifications((prev) => [...newNotif, ...prev].slice(0, 10));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const toggleStatus = (id) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === "Pending" ? "Completed" : "Pending" } : a
      )
    );
  };

  const exportAppointments = () => {
    const ws = XLSX.utils.json_to_sheet(appointments);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Appointments");
    XLSX.writeFile(wb, "Appointments.xlsx");
  };

  const startTeleconsult = (name) => {
    alert(`Starting teleconsultation with ${name}...`);
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-cyan-600 text-gray-900"} min-h-screen flex flex-col md:flex-row`}>
      {/* Mobile Hamburger */}
      <div className="md:hidden flex justify-between items-center bg-gray-800 text-white p-4">
        <h1 className="text-xl font-bold">CMS Dashboard</h1>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          <FaBars />
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`w-64 bg-gray-800 text-white p-6 flex flex-col gap-6 transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:flex-shrink-0`}>
        <h1 className="text-2xl font-bold mb-6">CMS Dashboard</h1>
        <button className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          Add Patient
        </button>
        <button className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          Add Appointment
        </button>
        <button className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          Inventory <span className="ml-auto bg-red-500 px-2 py-0.5 rounded text-xs">{summary.lowStock.length}</span>
        </button>
        <button onClick={exportAppointments} className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          Export Appointments
        </button>
        <button onClick={() => setDarkMode(!darkMode)} className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded">
          {darkMode ? <FaSun /> : <FaMoon />} {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        {/* Notifications */}
        <div className="mt-6">
          <h2 className="font-bold mb-2 flex items-center gap-2"><FaBell /> Notifications</h2>
          <div className="max-h-40 overflow-y-auto bg-gray-700 p-2 rounded">
            {notifications.length === 0 && <p className="text-sm">No notifications</p>}
            {notifications.map((n) => (
              <div key={n.id} className="bg-gray-600 p-2 mb-2 rounded text-sm">
                {n.message}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* Owners */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          {[
            { name: "Ali Hassan", img: "/myimg4.png", email: "alialihassan949494@gmail.com", phone: "03103029594" },
            { name: "Umar Mahram", img: "/umar.png", email: "umar@example.com", phone: "03011733995" },
          ].map((owner, idx) => (
            <div key={idx} className="bg-green-500 p-6 rounded shadow flex flex-col items-center">
              <img src={owner.img} alt={owner.name} className="w-32 h-32 rounded-full mb-4 border-4 border-white"/>
              <h2 className="text-xl font-semibold mb-2">{owner.name}</h2>
              <div className="flex flex-col sm:flex-row gap-2">
                <a href={`mailto:${owner.email}`} className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2">
                  <FaEnvelope /> Email
                </a>
                <a href={`tel:${owner.phone}`} className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2">
                  <FaPhone /> Call
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-10">
          <div className="p-6 bg-amber-900 text-white rounded">Appointments Today: {summary.appointmentsToday}</div>
          <div className="p-6 bg-amber-900 text-white rounded">Total Patients: {summary.totalPatients}</div>
          <div className="p-6 bg-amber-900 text-white rounded">Pending Reports: {summary.pendingReports}</div>
          <div className="p-6 bg-amber-900 text-white rounded">Staff On Duty: {summary.staffOnDuty}</div>
          <div className="p-6 bg-red-600 text-white rounded">Low Stock: {summary.lowStock.join(", ")}</div>
        </div>

        {/* Today Appointments */}
        <div className="bg-amber-100 p-6 rounded mb-10 overflow-x-auto">
          <div className="flex justify-between items-center mb-4 flex-col sm:flex-row gap-2">
            <h1 className="text-[30px] font-bold">Today Appointments</h1>
            <button onClick={exportAppointments} className="px-3 py-2 bg-blue-600 text-white rounded flex items-center gap-2 hover:bg-blue-700">
              <FaFileExport /> Export
            </button>
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-amber-800 text-white text-center h-12 font-bold text-[18px]">
                <th>Name</th>
                <th>Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Teleconsult</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id} className="text-center bg-white border-b hover:bg-gray-100">
                  <td className="py-2">{a.name}</td>
                  <td>{a.time}</td>
                  <td>{a.reason}</td>
                  <td>
                    <button
                      onClick={() => toggleStatus(a.id)}
                      className={`px-3 py-1 rounded text-white ${a.status === "Pending" ? "bg-green-600 hover:bg-green-700" : "bg-gray-500 hover:bg-gray-600"}`}
                    >
                      {a.status}
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => startTeleconsult(a.name)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      <FaVideo /> Start
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Patients */}
        <div className="bg-amber-900 p-6 rounded text-white overflow-x-auto">
          <h2 className="text-[28px] font-bold mb-4">Recent Patients</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-green-700 h-12">
                <th>Name</th>
                <th>Last Visit</th>
              </tr>
            </thead>
            <tbody>
              {recentPatients.map((r) => (
                <tr key={r.id} className="text-center bg-amber-100 text-black border-b hover:bg-gray-200">
                  <td className="py-2">{r.name}</td>
                  <td>{r.lastVisit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
