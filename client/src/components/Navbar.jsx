import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import assets, { menuLinks } from "../assets/assets.js";
import { useAppContext } from "../context/AppContext.jsx";
import { toast } from "react-hot-toast";
import { motion } from "motion/react";

const Navbar = () => {
  const { setShowLogin, user, logout, isOwner, axios, setIsOwner } =
    useAppContext();
  const location = useLocation();
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();

  const [searchInput, setSearchInput] = React.useState("");

const handleSearch = (e) => {
  e.preventDefault();
  if (searchInput.trim()) {
    navigate(`/cars?search=${encodeURIComponent(searchInput.trim())}`);
    setSearchInput(""); // optional: clear input after navigation
  }
};

  const changeRole = async () => {
    try {
      const { data } = await axios.post("/api/owner/change-role");
      if (data.success) {
        setIsOwner(true);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all ${
        location.pathname === "/" && "bg-light"
      }`}
    >
      {/* Logo */}
      <Link to="/">
        <motion.img whileHover={{scale:1.05}} src={assets.logo} alt="Logo" className="h-8" />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-6">
        {menuLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="hover:text-primary transition"
          >
            {link.name}
          </Link>
        ))}

       <form
  onSubmit={handleSearch}
  className="hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 py-1 rounded-full max-w-56 bg-white"
>
  <input
    type="text"
    value={searchInput}
    onChange={(e) => setSearchInput(e.target.value)}
    className="w-full bg-transparent outline-none placeholder-gray-500 px-2"
    placeholder="Search car"
  />
  <button type="submit">
    <img src={assets.search_icon} alt="Search" className="h-4 w-4" />
  </button>
</form>


        <button
          onClick={() => (isOwner ? navigate("/owner") : changeRole())}
          className="px-5 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all"
        >
          {isOwner ? " Dashboard" : "List cars"}
        </button>

        <button
          onClick={() => {
            user ? logout() : setShowLogin(true);
          }}
          className="px-6 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg"
        >
          {user ? "Logout" : "Login"}
        </button>
      </div>

      {/* Mobile Menu Toggle Button */}
      <button
        className="sm:hidden cursor-pointer ml-4"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <img src={open ? assets.close_icon : assets.menu_icon} alt="Menu" />
      </button>

      {/* Slide-In Mobile Menu */}
      {open && (
        <div className="fixed top-0 left-0 w-full h-full bg-light z-50 flex flex-col items-start p-6 gap-6">
          <div className="flex justify-between items-center w-full mb-4">
            <img src={assets.logo} alt="Logo" className="h-8" />
            <button onClick={() => setOpen(false)}>
              <img src={assets.close_icon} alt="Close" />
            </button>
          </div>

          {menuLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="hover:text-primary text-lg transition"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <button
            onClick={() => {
              navigate("/dashboard");
              setOpen(false);
            }}
            className="mt-4 border border-primary text-primary rounded-lg px-5 py-2 hover:bg-primary hover:text-white transition-all"
          >
            Dashboard
          </button>

          <button
            onClick={() => {
              setShowLogin(true);
              setOpen(false);
            }}
            className=" bg-primary hover:bg-primary-dull text-white rounded-lg px-5 py-2 transition-all"
          >
            Login
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default Navbar;
