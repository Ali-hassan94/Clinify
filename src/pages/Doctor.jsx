// Doctor.jsx
import React, { useState } from "react";
import {
  FaSearch,
  FaPlus,
  FaTrash,
  FaMoon,
  FaSun,
  FaCalendarAlt,
  FaUserMd,
  FaClipboardList,
} from "react-icons/fa";

import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";

// Correct date-fns localizer
const locales = { "en-US": enUS };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

export default function Doctor() {
  const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Sarah Khan", specialty: "Cardiologist", email: "sarah@example.com", appointments: [] },
    { id: 2, name: "Dr. Ali Ahmed", specialty: "Dermatologist", email: "ali@example.com", appointments: [] },
  ]);

  const [newDoctor, setNewDoctor] = useState({ name: "", specialty: "", email: "" });
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleAddDoctor = () => {
    if (newDoctor.name && newDoctor.specialty && newDoctor.email) {
      setDoctors([...doctors, { id: Date.now(), ...newDoctor, appointments: [] }]);
      setNewDoctor({ name: "", specialty: "", email: "" });
    }
  };

  const handleDeleteDoctor = (id) => {
    setDoctors(doctors.filter((doc) => doc.id !== id));
  };

  const handleAddAppointment = (id, date, time) => {
    setDoctors(
      doctors.map((doc) => {
        if (doc.id === id) {
          const appointment = { id: Date.now(), date, time, doctor: doc.name };
          doc.appointments.push(appointment);
          setNotifications((prev) => [
            ...prev,
            `New appointment for ${doc.name} on ${date} at ${time}`,
          ]);
        }
        return doc;
      })
    );
  };

  const filteredDoctors = doctors
    .filter(
      (doc) =>
        doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortBy === "name" ? a.name.localeCompare(b.name) : a.specialty.localeCompare(b.specialty)
    );

  // Calendar events
  const events = doctors.flatMap((doc) =>
    doc.appointments.map((app) => ({
      title: `${doc.name} - ${doc.specialty}`,
      start: new Date(`${app.date}T${app.time}`),
      end: new Date(`${app.date}T${app.time}`),
      allDay: false,
    }))
  );

  return (
    <div
      className={`${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      } min-h-screen p-4 md:p-6 transition-colors duration-300`}
    >
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-3 md:space-y-0">
        <h1 className="text-3xl font-bold text-blue-500">Doctor Clinic Dashboard</h1>
        <div className="flex flex-wrap items-center space-x-2 md:space-x-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search doctors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border rounded-md outline-none flex-grow"
          />
          <FaSearch className="text-gray-500" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border rounded-md outline-none"
          >
            <option value="name">Sort by Name</option>
            <option value="specialty">Sort by Specialty</option>
          </select>
          <button
            onClick={toggleDarkMode}
            className="px-3 py-2 bg-gray-300 dark:bg-gray-700 rounded-md"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </header>

      {/* Add Doctor Form */}
      <div
        className={`${
          darkMode ? "bg-gray-800" : "bg-white"
        } p-6 rounded-lg shadow-md mb-6 transition-colors duration-300`}
      >
        <h2 className="text-xl font-semibold mb-4">Add New Doctor</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={newDoctor.name}
            onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="text"
            placeholder="Specialty"
            value={newDoctor.specialty}
            onChange={(e) => setNewDoctor({ ...newDoctor, specialty: e.target.value })}
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
          <input
            type="email"
            placeholder="Email"
            value={newDoctor.email}
            onChange={(e) => setNewDoctor({ ...newDoctor, email: e.target.value })}
            className="px-3 py-2 border rounded-md outline-none w-full"
          />
        </div>
        <button
          onClick={handleAddDoctor}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center space-x-2"
        >
          <FaPlus /> <span>Add Doctor</span>
        </button>
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="mb-6 p-4 rounded-md bg-yellow-100 dark:bg-yellow-700 text-yellow-900 dark:text-yellow-100">
          <h3 className="font-semibold mb-2">Notifications:</h3>
          <ul className="list-disc list-inside">
            {notifications.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Doctor List and Appointments */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredDoctors.map((doc) => (
          <div
            key={doc.id}
            className={`${
              darkMode ? "bg-gray-800" : "bg-white"
            } p-4 rounded-lg shadow-md flex flex-col justify-between transition-colors duration-300`}
          >
            <div>
              <h3 className="text-xl font-semibold">{doc.name}</h3>
              <p className="text-gray-500 dark:text-gray-300">{doc.specialty}</p>
              <p className="text-gray-400 dark:text-gray-400 text-sm">{doc.email}</p>
            </div>

            {/* Appointment Form */}
            <div className="mt-4 flex flex-wrap gap-2">
              <input type="date" id={`date-${doc.id}`} className="px-2 py-1 border rounded-md flex-grow" />
              <input type="time" id={`time-${doc.id}`} className="px-2 py-1 border rounded-md flex-grow" />
              <button
                onClick={() => {
                  const date = document.getElementById(`date-${doc.id}`).value;
                  const time = document.getElementById(`time-${doc.id}`).value;
                  if (date && time) handleAddAppointment(doc.id, date, time);
                }}
                className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center space-x-1"
              >
                <FaCalendarAlt /> <span>Book</span>
              </button>
            </div>

            {/* Delete Doctor */}
            <button
              onClick={() => handleDeleteDoctor(doc.id)}
              className="mt-4 px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center justify-center"
            >
              <FaTrash className="mr-2" /> Delete
            </button>

            {/* Appointments */}
            {doc.appointments.length > 0 && (
              <div className="mt-3">
                <h4 className="font-semibold">Appointments:</h4>
                <ul className="text-sm">
                  {doc.appointments.map((app) => (
                    <li key={app.id}>
                      {app.date} at {app.time}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Live Calendar View */}
      <div
        className={`${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
        } p-4 rounded-lg shadow-md transition-colors duration-300`}
      >
        <h2 className="text-xl font-semibold mb-4">Appointment Calendar</h2>
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 500 }}
          views={["month", "week", "day"]}
          popup
        />
      </div>
    </div>
  );
}
