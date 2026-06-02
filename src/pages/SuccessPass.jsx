import React from "react";
import { Link } from "react-router-dom";

export default function SuccessPass() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100 px-4">
      <div className="bg-amber-400 rounded-xl shadow-xl p-10 max-w-md w-full text-center flex flex-col items-center animate-fadeIn">
        
        <h1 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
          Successful
        </h1>

        <p className="text-2xl md:text-3xl font-semibold text-red-700 mb-3">
          Password Successfully Changed!
        </p>

        <p className="text-lg md:text-xl text-fuchsia-700 mb-8">
          Your password has been reset successfully. You can now login with your new password.
        </p>

        <button className="bg-fuchsia-400 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-red-500 hover:scale-105 transition transform duration-300">
          <Link to="/Login">Go To Login</Link>
        </button>
      </div>
    </div>
  );
}
