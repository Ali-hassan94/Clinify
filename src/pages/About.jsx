import React, { useEffect, useState } from "react";
import { FaEnvelope, FaPhone, FaStar, FaFileExport, FaMoon, FaSun } from "react-icons/fa";
import * as XLSX from "xlsx";

export default function About() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetch("/Alldoctor.json")
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error("Error fetching doctors:", err));
  }, []);

  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      doctors.map((d) => ({
        Name: d.name,
        Specialty: d.specialty,
        Email: d.email,
        Phone: d.phone,
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Doctors");
    XLSX.writeFile(workbook, "DoctorList.xlsx");
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-amber-100 text-gray-900"} min-h-screen`}>
      {/* Header */}
      <header className="flex flex-col md:flex-row items-center justify-between px-6 py-4">
        <h1 className="text-3xl font-bold">Our Clinic & Doctors</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-2xl mt-2 md:mt-0"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </header>

      {/* Owners Section */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 py-6">
        {[{
          name: "Ali Hassan",
          email: "alialihassan949494@gmail.com",
          phone: "03103029594",
          img: "/myimg.png"
        },{
          name: "Umar Mahram",
          email: "umar@example.com",
          phone: "03011733995",
          img: "/umar.png"
        }].map((owner) => (
          <div key={owner.name} className="text-center bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
            <img src={owner.img} alt={owner.name} className="w-32 h-32 mx-auto rounded-full object-cover mb-4 border-2 border-blue-500"/>
            <h3 className="text-xl font-semibold">{owner.name}</h3>
            <p>{owner.email}</p>
            <p>{owner.phone}</p>
            <a
              href={`mailto:${owner.email}`}
              className="mt-2 inline-block px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Contact Owner
            </a>
          </div>
        ))}
      </div>

      {/* Search & Export */}
      <div className="flex flex-col md:flex-row items-center justify-between px-6 gap-4">
        <input
          type="text"
          placeholder="Search by name or specialty..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 border rounded w-full md:w-1/2"
        />
        <button
          onClick={exportToExcel}
          className="px-4 py-2 bg-blue-600 text-white rounded flex items-center gap-2 hover:bg-blue-700"
        >
          <FaFileExport /> Export Excel
        </button>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6 py-8">
        {filteredDoctors.map((doc) => (
          <div key={doc.id} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition">
            <img src={doc.image} alt={doc.name} className="w-28 h-28 mx-auto rounded-full mb-4 object-cover border-2 border-blue-500"/>
            <h3 className="text-lg font-semibold">{doc.name}</h3>
            <p className="text-blue-600 font-medium">{doc.specialty}</p>
            <div className="flex justify-center gap-1 my-2">
              {Array.from({ length: 5 }, (_, i) => (
                <FaStar key={i} className={i < Math.round(doc.rating || 4) ? "text-yellow-400" : "text-gray-300"} />
              ))}
            </div>
            <p className="text-gray-600 text-sm mt-1">Experience: {doc.experience}</p>
            <p className="text-gray-500 text-sm">Availability: {doc.availability}</p>
            <div className="flex justify-center gap-2 mt-4">
              <a
                href={`mailto:${doc.email}`}
                className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 flex items-center gap-1"
              >
                <FaEnvelope /> Email
              </a>
              <a
                href={`tel:${doc.phone}`}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-1"
              >
                <FaPhone /> Call
              </a>
            </div>
            <a
              href="/book-appointment"
              className="mt-2 inline-block px-3 py-1 bg-cyan-500 text-white rounded hover:bg-cyan-600"
            >
              Book Appointment
            </a>
          </div>
        ))}
      </div>

      {/* Optional Health Tips / News */}
      <div className="bg-green-200 px-6 py-6 text-center rounded-lg mx-6 mb-8">
        <h2 className="font-bold text-xl mb-4">Health Tips & Updates</h2>
        <p>✔ Drink 8 glasses of water daily</p>
        <p>✔ Schedule regular check-ups</p>
        <p>✔ Maintain a healthy diet</p>
      </div>
    </div>
  );
}
