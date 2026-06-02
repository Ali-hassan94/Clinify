// Inventory.jsx
import React, { useState, useEffect } from "react";
import { FaPills, FaTools, FaUserMd, FaBell, FaSearch, FaFileExport, FaMoon, FaSun } from "react-icons/fa";
import * as XLSX from "xlsx"; // for Excel export

export default function Inventory() {
  const [medicines, setMedicines] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [staff, setStaff] = useState([]);
  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const fallbackMedicines = [
    { id: 1, name: "Paracetamol", stock: 15, reorderLevel: 20 },
    { id: 2, name: "Amoxicillin", stock: 5, reorderLevel: 10 },
    { id: 3, name: "Vitamin C", stock: 50, reorderLevel: 30 },
  ];

  const fallbackEquipment = [
    { id: 1, name: "X-Ray Machine", lastMaintenance: "2025-09-15", nextMaintenance: "2025-12-15" },
    { id: 2, name: "MRI Scanner", lastMaintenance: "2025-08-01", nextMaintenance: "2026-02-01" },
  ];

  const fallbackStaff = [
    { id: 1, name: "Dr. Sarah Khan", role: "Cardiologist", shift: "Morning" },
    { id: 2, name: "Nurse Ayesha", role: "Nurse", shift: "Evening" },
  ];

  useEffect(() => {
    // Load data safely (replace with real API calls if available)
    setMedicines(fallbackMedicines);
    setEquipment(fallbackEquipment);
    setStaff(fallbackStaff);
  }, []);

  // Filtered lists
  const filteredMedicines = Array.isArray(medicines)
    ? medicines.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()))
    : [];
  const filteredEquipment = Array.isArray(equipment)
    ? equipment.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
    : [];
  const filteredStaff = Array.isArray(staff)
    ? staff.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  // Low stock & upcoming maintenance notifications
  const lowStockMedicines = filteredMedicines.filter((m) => m.stock <= m.reorderLevel);
  const upcomingMaintenance = filteredEquipment.filter((e) => {
    const next = new Date(e.nextMaintenance);
    const now = new Date();
    const diff = (next - now) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  });

  useEffect(() => {
    const notes = [
      ...lowStockMedicines.map((m) => `Low stock: ${m.name} (${m.stock} left)`),
      ...upcomingMaintenance.map((e) => `Maintenance soon: ${e.name} (${e.nextMaintenance})`),
    ];
    setNotifications(notes);
  }, [lowStockMedicines, upcomingMaintenance]);

  // Inline edit + auto-save
  const updateMedicineStock = (id, value) => {
    setMedicines((meds) => meds.map((m) => (m.id === id ? { ...m, stock: Number(value) } : m)));
  };
  const updateEquipmentNextMaintenance = (id, value) => {
    setEquipment((eq) => eq.map((e) => (e.id === id ? { ...e, nextMaintenance: value } : e)));
  };
  const updateStaffShift = (id, value) => {
    setStaff((s) => s.map((st) => (st.id === id ? { ...st, shift: value } : st)));
  };

  // Export function
  const exportToExcel = (data, filename) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, `${filename}.xlsx`);
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"} min-h-screen p-4 md:p-6 transition-colors duration-300`}>
      {/* Header */}
      <header className="mb-6 flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-500 flex items-center">
          <FaPills className="mr-2" /> Clinic Inventory & Resource Tracker
        </h1>
        <div className="mt-4 md:mt-0 flex items-center space-x-2">
          <input
            type="text"
            placeholder="Search medicines, equipment, staff..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border rounded-md outline-none w-full md:w-64"
          />
          <FaSearch className="text-gray-500" />
          <button onClick={() => setDarkMode(!darkMode)} className="ml-2 px-3 py-2 rounded-md bg-gray-300 dark:bg-gray-700">
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </header>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="bg-yellow-100 dark:bg-yellow-700 text-yellow-900 dark:text-yellow-100 p-4 rounded-lg mb-6">
          <h2 className="font-semibold mb-2 flex items-center">
            <FaBell className="mr-2" /> Notifications
          </h2>
          <ul className="list-disc list-inside">
            {notifications.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Medicines Table */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6 overflow-x-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold flex items-center">
            <FaPills className="mr-2" /> Medicines Inventory
          </h2>
          <button
            onClick={() => exportToExcel(filteredMedicines, "Medicines")}
            className="flex items-center px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <FaFileExport className="mr-2" /> Export
          </button>
        </div>
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700">
              <th className="p-2 text-left">Medicine</th>
              <th className="p-2 text-left">Stock</th>
              <th className="p-2 text-left">Reorder Level</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicines.map((m) => (
              <tr key={m.id} className="border-b dark:border-gray-700">
                <td className="p-2">{m.name}</td>
                <td className={`p-2 ${m.stock <= m.reorderLevel ? "text-red-600 font-bold" : ""}`}>
                  <input
                    type="number"
                    value={m.stock}
                    onChange={(e) => updateMedicineStock(m.id, e.target.value)}
                    className="w-20 px-2 py-1 border rounded-md text-right"
                  />
                </td>
                <td className="p-2">{m.reorderLevel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Equipment Table */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6 overflow-x-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold flex items-center">
            <FaTools className="mr-2" /> Equipment Tracker
          </h2>
          <button
            onClick={() => exportToExcel(filteredEquipment, "Equipment")}
            className="flex items-center px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <FaFileExport className="mr-2" /> Export
          </button>
        </div>
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700">
              <th className="p-2 text-left">Equipment</th>
              <th className="p-2 text-left">Last Maintenance</th>
              <th className="p-2 text-left">Next Maintenance</th>
            </tr>
          </thead>
          <tbody>
            {filteredEquipment.map((e) => (
              <tr key={e.id} className="border-b dark:border-gray-700">
                <td className="p-2">{e.name}</td>
                <td className="p-2">{e.lastMaintenance}</td>
                <td className="p-2">
                  <input
                    type="date"
                    value={e.nextMaintenance}
                    onChange={(ev) => updateEquipmentNextMaintenance(e.id, ev.target.value)}
                    className="px-2 py-1 border rounded-md"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Staff Table */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md overflow-x-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold flex items-center">
            <FaUserMd className="mr-2" /> Staff Schedule
          </h2>
          <button
            onClick={() => exportToExcel(filteredStaff, "Staff")}
            className="flex items-center px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <FaFileExport className="mr-2" /> Export
          </button>
        </div>
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700">
              <th className="p-2 text-left">Staff</th>
              <th className="p-2 text-left">Role</th>
              <th className="p-2 text-left">Shift</th>
            </tr>
          </thead>
          <tbody>
            {filteredStaff.map((s) => (
              <tr key={s.id} className="border-b dark:border-gray-700">
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.role}</td>
                <td className="p-2">
                  <input
                    type="text"
                    value={s.shift}
                    onChange={(ev) => updateStaffShift(s.id, ev.target.value)}
                    className="px-2 py-1 border rounded-md w-24"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
