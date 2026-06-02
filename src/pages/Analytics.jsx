// Analytics.jsx
import React, { useState } from "react";
import { FaCalendarAlt, FaUserMd, FaUsers, FaChartBar } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function Analytics() {
  const [filterDate, setFilterDate] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("All");

  // Dummy data
  const appointmentData = [
    { hour: "8 AM", appointments: 5 },
    { hour: "9 AM", appointments: 8 },
    { hour: "10 AM", appointments: 12 },
    { hour: "11 AM", appointments: 7 },
    { hour: "12 PM", appointments: 10 },
    { hour: "1 PM", appointments: 6 },
    { hour: "2 PM", appointments: 4 },
  ];

  const doctorData = [
    { name: "Dr. Sarah Khan", appointments: 25 },
    { name: "Dr. Ali Ahmed", appointments: 18 },
    { name: "Dr. Sana Iqbal", appointments: 22 },
  ];

  const patientDemographics = [
    { name: "Male", value: 60 },
    { name: "Female", value: 40 },
  ];

  const COLORS = ["#0088FE", "#FF8042"];

  const upcomingFollowUps = [
    { patient: "John Doe", doctor: "Dr. Sarah Khan", date: "2025-10-10" },
    { patient: "Ayesha Khan", doctor: "Dr. Ali Ahmed", date: "2025-10-12" },
    { patient: "Ali Raza", doctor: "Dr. Sana Iqbal", date: "2025-10-15" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-4 md:p-6">
      <header className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-3 md:space-y-0">
        <h1 className="text-3xl font-bold text-blue-500">Smart Analytics Dashboard</h1>
        <div className="flex flex-wrap items-center gap-2">
          <select
            className="px-3 py-2 border rounded-md outline-none"
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
          >
            <option value="All">All Doctors</option>
            <option value="Dr. Sarah Khan">Dr. Sarah Khan</option>
            <option value="Dr. Ali Ahmed">Dr. Ali Ahmed</option>
            <option value="Dr. Sana Iqbal">Dr. Sana Iqbal</option>
          </select>
          <input
            type="date"
            className="px-3 py-2 border rounded-md outline-none"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
          />
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center gap-3">
          <FaCalendarAlt className="text-blue-500 text-3xl" />
          <div>
            <h3 className="text-lg font-semibold">Total Appointments</h3>
            <p className="text-gray-500 dark:text-gray-300 text-xl">55</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center gap-3">
          <FaUserMd className="text-green-500 text-3xl" />
          <div>
            <h3 className="text-lg font-semibold">Doctors</h3>
            <p className="text-gray-500 dark:text-gray-300 text-xl">3</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center gap-3">
          <FaUsers className="text-yellow-500 text-3xl" />
          <div>
            <h3 className="text-lg font-semibold">Patients</h3>
            <p className="text-gray-500 dark:text-gray-300 text-xl">120</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center gap-3">
          <FaChartBar className="text-red-500 text-3xl" />
          <div>
            <h3 className="text-lg font-semibold">Follow-ups</h3>
            <p className="text-gray-500 dark:text-gray-300 text-xl">{upcomingFollowUps.length}</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Bar Chart: Appointments by Hour */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Appointments by Hour</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={appointmentData}>
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="appointments" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart: Patient Demographics */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Patient Demographics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={patientDemographics}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                fill="#82ca9d"
                label
              >
                {patientDemographics.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upcoming Follow-ups Table */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Upcoming Follow-ups</h2>
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700">
              <th className="p-2 text-left">Patient</th>
              <th className="p-2 text-left">Doctor</th>
              <th className="p-2 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {upcomingFollowUps.map((item, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? "bg-gray-50 dark:bg-gray-800" : "bg-white dark:bg-gray-900"}
              >
                <td className="p-2">{item.patient}</td>
                <td className="p-2">{item.doctor}</td>
                <td className="p-2">{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
