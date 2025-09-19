import { useState } from "react";
import { Search, User, Menu, Plane  } from "lucide-react"; // changed Coffee -> Airplane
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const [service, setService] = useState("");
  const [showExtraMenu, setShowExtraMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [language, setLanguage] = useState("English");
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const services = ["Chocolate Tasting", "Dessert Workshop", "Cafe Visit"];
  const filteredServices = services.filter((s) =>
    s.toLowerCase().includes(service.toLowerCase())
  );

  const handleSearchClick = (e) => {
    e.preventDefault();
    setShowExtraMenu(!showExtraMenu);
  };

  return (
    <div className="w-full font-poppins">

      {/* Top Navbar - light blue */}
      <div className="bg-[#ADD8E6] w-full h-10 flex items-center justify-between px-3 shadow-md">
        <Link to="/" className="text-lg font-bold text-white flex items-center gap-1">
          <Plane  size="1.5rem" /> Guzo
        </Link>

        <div className="flex items-center gap-2 text-white text-xs">

          {/* Language */}
          <div className="relative">
            <button onClick={() => setShowLanguageMenu(!showLanguageMenu)} className="hover:underline">
              {language}
            </button>
            {showLanguageMenu && (
              <ul className="absolute top-full left-0 mt-1 w-24 bg-white border border-gray-300 rounded-md shadow z-20 text-xs">
                {["English", "Amharic", "Afan Oromo"].map((lang) => (
                  <li key={lang} className="px-2 py-1 hover:bg-[#E63946] hover:text-white cursor-pointer"
                    onClick={() => { setLanguage(lang); setShowLanguageMenu(false); }}>
                    {lang}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button className="hover:underline">Help</button>

          {/* User */}
          <div className="relative">
            <div
              className="flex items-center gap-1 border rounded-full px-1 py-1 hover:shadow cursor-pointer"
              onClick={() => setShowUserDropdown(!showUserDropdown)}
            >
              <Menu size={14} />
              <User size={14} />
            </div>
            {showUserDropdown && (
              <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-300 rounded-md shadow z-30 p-2 text-xs">
                <p className="font-medium mb-1">User Type: Host</p>
                <p className="font-medium mb-1">Name: Jane Doe</p>
                <button className="bg-[#E63946] text-white py-1 w-full rounded-sm mb-1 hover:bg-[#D62828]">Login</button>
                <button className="bg-gray-200 text-gray-800 py-1 w-full rounded-sm hover:bg-gray-300">Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="w-full bg-[#E0FFFF] py-8 flex flex-col items-center"
           style={{ backgroundImage: "url('/ethiopian-pattern.svg')", backgroundRepeat: "repeat" }}>
        {showExtraMenu && (
  <div className="flex gap-3 mb-4">
    {/* Home */}
    <button
      className="relative w-32 h-20 rounded-xl overflow-hidden shadow-lg hover:scale-105 transform transition"
      style={{
        backgroundImage: "url('/images/home-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <span className="absolute bottom-2 left-2 text-white font-semibold text-sm bg-black bg-opacity-50 px-1 rounded">
        Home
      </span>
    </button>

    {/* Experience */}
    <button
      className="relative w-32 h-20 rounded-xl overflow-hidden shadow-lg hover:scale-105 transform transition"
      style={{
        backgroundImage: "url('/images/experience-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <span className="absolute bottom-2 left-2 text-white font-semibold text-sm bg-black bg-opacity-50 px-1 rounded">
        Experience
      </span>
    </button>

    {/* Service */}
    <button
      className="relative w-32 h-20 rounded-xl overflow-hidden shadow-lg hover:scale-105 transform transition"
      style={{
        backgroundImage: "url('/images/service-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <span className="absolute bottom-2 left-2 text-white font-semibold text-sm bg-black bg-opacity-50 px-1 rounded">
        Service
      </span>
    </button>
  </div>
)}


        <form className="bg-white rounded-xl shadow flex flex-col md:flex-row items-center gap-1 p-2 max-w-2xl w-full text-xs">
          <input
            type="text"
            placeholder="Location"
            className="flex-1 h-8 px-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#E63946]"
          />
          <input
            type="date"
            className="h-8 px-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#E63946]"
          />
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full h-8 px-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#E63946]"
            />
            {service && filteredServices.length > 0 && (
              <ul className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-b-md z-10 max-h-24 overflow-y-auto text-xs">
                {filteredServices.map((s, idx) => (
                  <li key={idx} className="px-2 py-1 hover:bg-[#E63946] hover:text-white cursor-pointer"
                      onClick={() => setService(s)}>
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button
            onClick={handleSearchClick}
            className="bg-[#E63946] text-white px-3 py-1 rounded-full flex items-center justify-center hover:bg-[#D62828] transition"
          >
            <Search size={16} className="mr-1" /> Search
          </button>
        </form>
      </div>

    {/* Bottom Navbar */}
<div className="bg-white w-full border-t border-gray-200 py-6 shadow-md">
  <div className="max-w-4xl mx-auto flex justify-center gap-6 text-gray-700 font-bold">

    <NavLink
      to="/"
      className="px-6 py-2 rounded-full text-lg bg-gradient-to-r from-[#F4A261] to-[#E63946] text-white shadow-md hover:from-[#E63946] hover:to-[#D62828] hover:scale-110 transition transform cursor-pointer"
    >
      Home
    </NavLink>

    <NavLink
      to="/shop"
      className="px-6 py-2 rounded-full text-lg bg-gradient-to-r from-[#F4A261] to-[#E63946] text-white shadow-md hover:from-[#E63946] hover:to-[#D62828] hover:scale-110 transition transform cursor-pointer"
    >
      Shop
    </NavLink>

    <NavLink
      to="/products"
      className="px-6 py-2 rounded-full text-lg bg-gradient-to-r from-[#F4A261] to-[#E63946] text-white shadow-md hover:from-[#E63946] hover:to-[#D62828] hover:scale-110 transition transform cursor-pointer"
    >
      Products
    </NavLink>

    <NavLink
      to="/pages"
      className="px-6 py-2 rounded-full text-lg bg-gradient-to-r from-[#F4A261] to-[#E63946] text-white shadow-md hover:from-[#E63946] hover:to-[#D62828] hover:scale-110 transition transform cursor-pointer"
    >
      Pages
    </NavLink>

    <NavLink
      to="/about"
      className="px-6 py-2 rounded-full text-lg bg-gradient-to-r from-[#F4A261] to-[#E63946] text-white shadow-md hover:from-[#E63946] hover:to-[#D62828] hover:scale-110 transition transform cursor-pointer"
    >
      About
    </NavLink>

  </div>
</div>



    </div>
  );
};

export default Navbar;
