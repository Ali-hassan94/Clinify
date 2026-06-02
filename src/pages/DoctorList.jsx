import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaMoon, FaSun, FaVideo, FaStar, FaFileExport } from "react-icons/fa";
import * as XLSX from "xlsx";

export default function DoctorList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Fetch doctor data
  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/users") // Replace with your real API
      .then((res) => res.json())
      .then((data) => setDoctors(data.users || []))
      .catch(() => setDoctors([]))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => e.preventDefault();

  const handleTeleconsult = (doctorName) => {
    alert(`Starting teleconsultation with ${doctorName}...`);
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(
      doctors.map(d => ({
        Name: d.firstName + " " + d.lastName,
        Email: d.email,
        Phone: d.phone
      }))
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Doctors");
    XLSX.writeFile(wb, "DoctorList.xlsx");
  };

  const filteredDoctors = doctors.filter(d =>
    (d.firstName + " " + d.lastName).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"} min-h-screen`}>
      {/* Header */}
      <header className="h-20 flex items-center justify-between px-6 bg-green-600 text-white">
        <h1 className="text-4xl font-bold">Doctor Directory</h1>
        <button onClick={() => setDarkMode(!darkMode)} className="text-2xl">
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </header>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-1/4 p-6 bg-gray-200 dark:bg-gray-800 flex flex-col gap-4">
          <form onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Search by name or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 px-3 rounded border focus:outline-none"
            />
          </form>

          <select className="h-10 bg-white dark:bg-gray-700 border rounded px-2">
            <option>Location</option>
            <option>City</option>
            <option>Hospital / Clinic</option>
          </select>

          <select className="h-10 bg-white dark:bg-gray-700 border rounded px-2">
            <option>Availability</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
            <option>Night</option>
            <option>Weekend</option>
            <option>All Days</option>
          </select>

          <button
            onClick={exportToExcel}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center justify-center"
          >
            <FaFileExport className="mr-2" /> Export List
          </button>

          {loading && <p>Loading doctors...</p>}
          {!loading && filteredDoctors.length === 0 && <p>No doctors found.</p>}
        </aside>

        {/* Main Content */}
        <main className="w-full md:w-3/4 p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredDoctors.map((doctor, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow hover:shadow-lg transition duration-300 flex flex-col items-center">
              <img
                src={doctor.image || "/dr1.jpg"}
                alt={doctor.firstName}
                className="w-32 h-32 rounded-full object-cover mb-4"
              />
              <h2 className="text-xl font-semibold">{doctor.firstName} {doctor.lastName}</h2>
              <div className="flex items-center mb-2">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar
                    key={i}
                    className={i < 4 ? "text-yellow-400" : "text-gray-300"} // example rating
                  />
                ))}
              </div>
              <p className="text-sm mb-2">{doctor.email}</p>

              <div className="flex flex-col gap-2 w-full">
                <button
                  onClick={() => handleTeleconsult(doctor.firstName)}
                  className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex justify-center"
                >
                  <FaVideo className="mr-2" /> Teleconsult
                </button>
                <Link
                  to="/About"
                  className="px-3 py-2 text-center bg-cyan-50 border rounded hover:bg-amber-700 hover:text-white transition"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
