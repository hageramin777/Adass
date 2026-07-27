import { FaSearch, FaCamera } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const allLinks = ["/home", "/blogs", "/about-us"];
const userLinks = ["الرئيسية", "المدونة", "من نحن"];

const Navbar = () => {
  return (
    <nav className="bg-[#0B0B0B] text-white border-b border-white/10">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
            <FaCamera className="text-2xl" />
          </div>

          <div className="text-right">
            <h2 className="text-2xl font-bold">عدسة</h2>
            <p className="text-xs text-gray-400">
              عالم التصوير الفوتوغرافي
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="flex items-center gap-2 bg-zinc-900 rounded-full p-1">
          {allLinks.map((el, indx) => {
            return (
              <NavLink
                key={indx}
                to={el}
                className={({ isActive }) =>
                  `px-6 py-2 rounded-full font-bold transition ${
                    isActive
                      ? "bg-orange-500 text-white"
                      : "text-gray-300 hover:text-white"
                  }`
                }
              >
                {userLinks[indx]}
              </NavLink>
            );
          })}
        </div>

        {/* Search */}
        <button className="text-gray-300 hover:text-white transition text-lg">
          <FaSearch />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;