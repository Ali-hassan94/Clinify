import React from "react";

export default function Contact() {
  return (
    <div className="bg-fuchsia-500 min-h-screen w-full flex flex-col items-center py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-[54px] font-bold mb-4">Contact Us</h1>
        <p className="text-[24px] font-semibold">
          Any questions or remarks? Just write a message.
        </p>
      </div>

      {/* Images */}
      <div className="flex gap-8 mb-12">
        <img
          src="/myimg.png" // replace with your image path
          alt="Team Member 1"
          className="w-48 h-48 object-cover rounded-full shadow-lg"
        />
        <img
          src="/umar.png" // replace with your image path
          alt="Team Member 2"
          className="w-48 h-48 object-cover rounded-full shadow-lg"
        />
      </div>

      {/* Contact Info */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-11/12 md:w-2/3 lg:w-1/2 mb-12">
        <h2 className="text-2xl font-bold mb-4 text-center text-fuchsia-600">Our Contact Details</h2>
        <p className="text-lg mb-2"><strong>Name:</strong> Ali Hassan Umar Mahram</p>
        <p className="text-lg mb-2">
          <strong>Email:</strong>{" "}
          <a href="mailto:alialihassan949494@gmail.com" className="text-blue-600 hover:underline">
            alialihassan949494@gmail.com
          </a>
        </p>
        <p className="text-lg mb-2">
          <strong>Phone 1:</strong>{" "}
          <a href="tel:03103029594" className="text-blue-600 hover:underline">
            0310-3029594
          </a>
        </p>
        <p className="text-lg mb-2">
          <strong>Phone 2:</strong>{" "}
          <a href="tel:03011733995" className="text-blue-600 hover:underline">
            0301-1733995
          </a>
        </p>
      </div>

      {/* Contact Form */}
      <form className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-11/12 md:w-2/3 lg:w-1/2 flex flex-col gap-6">
        <input
          type="text"
          placeholder="Enter your name"
          className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
        />
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
        />
        <textarea
          placeholder="Your message"
          className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 h-32 resize-none"
        />
        <button
          type="submit"
          className="bg-fuchsia-600 text-white font-bold py-3 rounded-lg hover:bg-fuchsia-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
