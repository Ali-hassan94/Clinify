import React from "react";
import { Link } from "react-router-dom";

export default function ForgetPassword() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/r2.jpg')" }}
    >
      <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-xl flex flex-col md:flex-row w-11/12 max-w-4xl overflow-hidden">
        
        {/* Form Section */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6">
            Forget Password
          </h1>
          <p className="text-center text-gray-600 mb-6">
            Enter your email to reset your password
          </p>
          <form className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-300"
            />
            <button
              type="submit"
              className="bg-green-500 text-white p-3 rounded-lg font-semibold hover:bg-green-600 transition transform hover:scale-105"
            >
              <Link to="/ResetPassword">Send Reset Link</Link>
            </button>
          </form>
          <div className="text-center mt-6">
            <Link
              to="/Login"
              className="text-blue-600 hover:underline hover:text-blue-800 transition"
            >
              Back To Login &rarr;
            </Link>
          </div>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 hidden md:flex items-center justify-center bg-green-500">
          <img
            src="/dr4.jpg"
            alt="Doctor"
            className="h-80 w-80 object-cover rounded-full transform hover:scale-105 transition duration-500"
          />
        </div>
      </div>
    </div>
  );
}
