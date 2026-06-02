import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const Valid = {
    email: "test@gmail.com",
    pass: "112233",
  };

  const handleLogin = (e) => {
    e.preventDefault(); // prevent page reload
    if (email === Valid.email && pass === Valid.pass) {
      toast.success("Login Successfully");
    } else {
      toast.error("Invalid Login Attempt");
    }
  };

  return (
    <div className="text-center min-h-screen w-full bg-blue-500">
      <div className="py-10">
        <span className="font-bold text-[35px] text-green-300">Login to </span>
        <span className="font-bold text-[35px] text-pink-300">your account</span>
      </div>

      <div className="w-full flex justify-center">
        <form
          onSubmit={handleLogin}
          className="space-y-6 flex flex-col items-center w-[300px]"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="w-full border-2 py-2 px-4 rounded-lg shadow-md hover:bg-fuchsia-400"
          />

          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Enter password"
            className="w-full border-2 py-2 px-4 rounded-lg shadow-md hover:bg-lime-400"
          />

          <button
            type="submit"
            className="font-bold bg-purple-600 border-2 rounded-lg px-4 py-2 shadow-md hover:text-white hover:bg-yellow-700 transition duration-500"
          >
            Login Account
          </button>

          <div className="mt-4 space-x-3">
            <Link to="/Signup">
              <button
                type="button"
                className="font-bold bg-purple-600 border-2 rounded-lg px-4 py-2 shadow-md hover:text-white hover:bg-yellow-700 transition duration-500"
              >
                Don’t have an account? Signup
              </button>
            </Link>

            <Link to="/Forgetpassword">
              <button
                type="button"
                className="font-bold bg-purple-600 border-2 rounded-lg px-4 py-2 shadow-md hover:text-white hover:bg-yellow-700 transition duration-500"
              >
                Forgot Password?
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
