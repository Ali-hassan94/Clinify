import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Appointment() {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    type: "Online",
  });
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");

  // ✅ Fetch all doctors from API
  useEffect(() => {
    axios
      .get("https://mocki.io/v1/8b8e0f36-5b21-4dc8-8517-5b08a9d0a2b7")
      .then((res) => {
        setDoctors(res.data);
        setFilteredDoctors(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching doctors:", err);
        setLoading(false);
      });
  }, []);

  // ✅ Search + Filter doctors
  useEffect(() => {
    let filtered = doctors.filter((d) =>
      d.name.toLowerCase().includes(search.toLowerCase())
    );
    if (specialty) {
      filtered = filtered.filter(
        (d) => d.specialty.toLowerCase() === specialty.toLowerCase()
      );
    }
    setFilteredDoctors(filtered);
  }, [search, specialty, doctors]);

  // ✅ Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Submit appointment
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDoctor) return alert("Please select a doctor first!");

    const appointment = {
      ...formData,
      doctor: selectedDoctor,
    };

    console.log("Appointment Submitted:", appointment);

    axios
      .post("https://example.com/api/appointments", appointment)
      .then(() => {
        setSuccess("Your appointment has been booked successfully!");
        setFormData({
          name: "",
          email: "",
          date: "",
          time: "",
          type: "Online",
        });
        setSelectedDoctor("");
      })
      .catch((err) => console.error("Error booking appointment:", err));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-10">
        Book an Appointment Online
      </h1>

      {/* ✅ Search and Filter Controls */}
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
        <input
          type="text"
          placeholder="Search doctor by name..."
          className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-1/2 focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-1/3 focus:ring-2 focus:ring-blue-500"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
        >
          <option value="">All Specialties</option>
          <option value="Cardiologist">Cardiologist</option>
          <option value="Dermatologist">Dermatologist</option>
          <option value="Neurologist">Neurologist</option>
          <option value="Dentist">Dentist</option>
        </select>
      </div>

      {/* ✅ Doctor Selection */}
      <div className="max-w-5xl mx-auto mb-10">
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin border-4 border-blue-500 border-t-transparent rounded-full w-10 h-10"></div>
            <p className="ml-3 text-gray-600">Loading doctors...</p>
          </div>
        ) : filteredDoctors.length === 0 ? (
          <p className="text-center text-gray-600">No doctors found.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className={`cursor-pointer bg-white shadow-md rounded-2xl p-5 hover:shadow-lg transition ${
                  selectedDoctor === doctor.name
                    ? "border-2 border-blue-600"
                    : ""
                }`}
                onClick={() => setSelectedDoctor(doctor.name)}
              >
                <img
                  src={doctor.image || "/doctor-placeholder.png"}
                  alt={doctor.name}
                  className="w-full h-44 object-cover rounded-xl mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-800">
                  {doctor.name}
                </h3>
                <p className="text-gray-500">{doctor.specialty}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {doctor.availability}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ✅ Appointment Form */}
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          {selectedDoctor ? (
            <>
              Book with{" "}
              <span className="text-blue-600">{selectedDoctor}</span>
            </>
          ) : (
            "Select a Doctor to Continue"
          )}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <div className="flex gap-4">
            <input
              type="date"
              name="date"
              className="w-1/2 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <input
              type="time"
              name="time"
              className="w-1/2 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>

          <select
            name="type"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="Online">Online</option>
            <option value="In-person">In-person</option>
          </select>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition"
          >
            Book Appointment
          </button>
        </form>

        {/* ✅ Success Modal */}
        {success && (
          <div className="mt-6 p-4 bg-green-100 text-green-700 border border-green-300 rounded-lg text-center font-semibold">
            {success}
          </div>
        )}
      </div>
    </div>
  );
}
