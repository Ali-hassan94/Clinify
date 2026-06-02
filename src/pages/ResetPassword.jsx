import React from "react";
import { Link } from "react-router-dom";

export default function ResetPassword() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/r4.jpg')" }}
    >
      <div className="bg-blue-600/90 backdrop-blur-md rounded-xl shadow-xl w-11/12 max-w-md p-10 flex flex-col items-center">
        
        <h1 className="text-white text-3xl md:text-4xl font-bold text-center mb-6">
          Reset Password
        </h1>
        <p className="text-white text-center mb-6">
          Please enter your new password below
        </p>

        <form className="flex flex-col gap-4 w-full">
          <input
            type="password"
            placeholder="Enter new password"
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-300"
          />
          <input
            type="password"
            placeholder="Confirm new password"
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-300"
          />
          <button
            type="submit"
            className="bg-amber-200 text-black p-3 rounded-lg font-bold hover:bg-green-400 hover:shadow-lg transition transform hover:scale-105"
          >
            <Link to="/SuccessPass">Reset Password</Link>
          </button>
        </form>

        <div className="mt-6">
          <Link
            to="/Login"
            className="text-white hover:underline hover:text-green-200 transition"
          >
            Back To Login &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
