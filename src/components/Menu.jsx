import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Menu = () => {
  const [open, setOpen] = useState(false);
  const {handleLogout} = useAuth();
  const navigator = useNavigate();

  const linkClass = ({ isActive }) =>
    `pb-1 text-2xl border-b-2 ${
      isActive ? "border-[var(--color-success)]" : "border-transparent"
    } hover:border-[var(--color-success)] transition`;


    const handleLogoutButton = () =>{

      handleLogout();
      navigator("/login");
    }

  return (
    <nav className="text-white ">
      <div  className="container  mx-auto flex items-center justify-between py-4">
        <div className="hidden md:flex gap-8">
          <NavLink to="/" className={linkClass}>
            Games
          </NavLink>
          <NavLink to="/add-game" className={linkClass}>
            Add Game
          </NavLink>
        </div>

        <div className="flex items-center gap-4">
          {/* Mobile toggle */}
          <button
            className="md:hidden focus:outline-none text-2xl"
            onClick={() => setOpen(!open)}
          >
            {open ? "✖" : "☰"}
          </button>

          {/* Logout */}
          <div>
          <button onClick={handleLogoutButton} className="px-4 py-1 rounded-lg bg-[var(--color-error)] hover:opacity-90 transition text-md cursor-pointer">
            Logout
          </button>

          </div>
        </div>
      </div>

      {open && (
        <div className="container mx-auto flex flex-col gap-3 px-4 pb-3 md:hidden">
          <NavLink
            to="/games"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            Games
          </NavLink>
          <NavLink
            to="/add-game"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            Add Game
          </NavLink>
        </div>
      )}
    </nav>
  );
}

export default Menu;
