import React from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-r from-cyan-500 to-blue-500">
      {/* Left Image Section with animation */}
      <aside className="md:w-2/3 w-full h-64 md:h-auto relative overflow-hidden">
        <img
          src="/dr1.jpg"
          alt="Doctor"
          className="w-full h-full object-cover transform scale-105 hover:scale-110 transition duration-1000 ease-in-out"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-5xl font-bold animate-bounce">
            Welcome to Our Clinic
          </h1>
        </div>
      </aside>

      {/* Right Form Section */}
      <section className="md:w-1/3 w-full bg-white p-6 md:p-12 flex flex-col justify-center shadow-lg rounded-lg animate-fadeIn">
        <h1 className="text-2xl md:text-4xl font-bold text-center mb-6">
          Sign Up
        </h1>

        <form className="flex flex-col gap-4">
          <div className="relative group">
            <label className="font-semibold">Full Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="border-2 p-3 w-full rounded-md focus:ring-2 focus:ring-green-500 transition duration-500 group-hover:scale-105"
            />
          </div>

          <div className="relative group">
            <label className="font-semibold">Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              className="border-2 p-3 w-full rounded-md focus:ring-2 focus:ring-green-500 transition duration-500 group-hover:scale-105"
            />
          </div>

          <div className="relative group">
            <label className="font-semibold">Username</label>
            <input
              type="text"
              placeholder="Username"
              className="border-2 p-3 w-full rounded-md focus:ring-2 focus:ring-green-500 transition duration-500 group-hover:scale-105"
            />
          </div>

          <div className="relative group">
            <label className="font-semibold">Password</label>
            <input
              type="password"
              placeholder="*********"
              className="border-2 p-3 w-full rounded-md focus:ring-2 focus:ring-green-500 transition duration-500 group-hover:scale-105"
            />
          </div>

          <div className="relative group">
            <label className="font-semibold">Repeat Password</label>
            <input
              type="password"
              placeholder="*********"
              className="border-2 p-3 w-full rounded-md focus:ring-2 focus:ring-green-500 transition duration-500 group-hover:scale-105"
            />
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-center gap-2 mt-2">
            <input type="checkbox" className="h-5 w-5" />
            <span className="text-sm">
              I agree to the{" "}
              <Link className="text-green-600 underline">terms of use</Link>
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-4 mt-6">
            <button
              type="submit"
              className="bg-green-500 text-white p-3 rounded-md hover:bg-green-600 transform hover:scale-105 transition duration-300 font-semibold w-full"
            >
              Sign Up
            </button>
            <Link
              to="/login"
              className="text-center bg-gray-200 hover:bg-gray-300 p-3 rounded-md transition transform hover:scale-105 font-semibold w-full"
            >
              Already have an account? Sign In
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}
