// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { FaBars, FaTimes } from "react-icons/fa";

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);

//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "Appointment", path: "/appointment" },
//     { name: "Doctors", path: "/Doctor" },
//     { name: "About", path: "/about" },
//     { name: "Contact", path: "/contact" },
//     { name: "Doctors List", path: "/doctorlist" },
//     { name: "Analytics", path: "/Analytics" },
//     { name: "Teleconsultation", path: "/Teleconsultation" },
//     { name: "Diagnosis", path: "/Diagnosis" },
//     { name: "Prescription", path: "/Prescription" },
//     { name: "Feedback", path: "/Feedback" },
//     { name: "Inventory", path: "/Inventory" },
//   ];

//   return (
//     <header className="bg-blue-600 text-white shadow-md fixed w-full z-50">
//       <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
//         <div className="text-2xl font-bold">Clinic CMS</div>

//         {/* Desktop Menu */}
//         <nav className="hidden md:flex gap-3 flex-wrap">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               to={link.path}
//               className="bg-blue-500 hover:bg-blue-700 px-3 py-2 rounded font-semibold transition"
//             >
//               {link.name}
//             </Link>
//           ))}
//           <Link
//             to="/login"
//             className="bg-green-500 hover:bg-green-700 px-3 py-2 rounded font-semibold transition"
//           >
//             Login
//           </Link>
//         </nav>

//         {/* Mobile Hamburger */}
//         <div className="md:hidden">
//           <button onClick={toggleMenu}>
//             {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-blue-600 px-4 pb-4">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               to={link.path}
//               className="block py-2 px-2 bg-blue-500 hover:bg-blue-700 rounded my-1 font-semibold transition"
//               onClick={() => setIsOpen(false)}
//             >
//               {link.name}
//             </Link>
//           ))}
//           <Link
//             to="/login"
//             className="block py-2 px-2 bg-green-500 hover:bg-green-700 rounded my-1 font-semibold transition"
//             onClick={() => setIsOpen(false)}
//           >
//             Login
//           </Link>
//         </div>
//       )}
//     </header>
//   );
// }


import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Appointment", path: "/appointment" },
    { name: "Doctors", path: "/Doctor" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Doctors List", path: "/doctorlist" },
    { name: "Analytics", path: "/Analytics" },
    { name: "Teleconsultation", path: "/Teleconsultation" },
    { name: "Diagnosis", path: "/Diagnosis" },
    { name: "Prescription", path: "/Prescription" },
    { name: "Feedback", path: "/Feedback" },
    { name: "Inventory", path: "/Inventory" },
  ];

  return (
    // 'sticky top-0' is better than 'fixed' for z-index management and content scrolling.
    <header className="bg-blue-600 text-white shadow-md sticky top-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
        <div className="text-2xl font-bold min-w-max">Clinic CMS</div>

        {/* Desktop/Tablet Menu (md:flex) - ALL LINKS VISIBLE 
          Key change: 'flex-nowrap overflow-x-auto' prevents wrapping and adds horizontal scrolling 
          if the screen is not wide enough for all 12+ links.
        */}
        <nav className="hidden md:flex gap-3 items-center flex-nowrap overflow-x-auto py-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              // 'min-w-max' ensures the link text doesn't shrink
              className="bg-blue-500 hover:bg-blue-700 px-3 py-2 rounded font-semibold transition min-w-max"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/login"
            // Adding 'ml-3' for spacing from the last nav link
            className="bg-green-500 hover:bg-green-700 px-3 py-2 rounded font-semibold transition min-w-max ml-3"
          >
            Login
          </Link>
        </nav>

        {/* Mobile/Tablet Hamburger Button (md:hidden) */}
        <div className="md:hidden">
          <button onClick={toggleMenu} aria-expanded={isOpen} aria-label="Toggle menu">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - ALL LINKS VISIBLE & SCROLLABLE 
        Key change: 'max-h-[80vh] overflow-y-auto' makes the long vertical menu scrollable
        for all 12+ links on small screens.
      */}
      {isOpen && (
        <div 
            className="md:hidden absolute top-full left-0 w-full bg-blue-700 shadow-xl max-h-[80vh] overflow-y-auto"
        >
          <div className="flex flex-col p-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                // Block-level link for easy tapping on touchscreens
                className="block text-lg py-3 px-4 my-1 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/login"
              className="block text-lg mt-2 py-3 px-4 bg-green-500 hover:bg-green-600 rounded-lg font-bold transition text-center"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}