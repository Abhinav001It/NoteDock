import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  function handleChangeTheme() {
    const root = document.getElementById("root");

    if (root.classList.contains("light-theme")) {
      root.classList.remove("light-theme");
      root.classList.add("dark-theme");

      // Dark theme colors
      root.style.backgroundColor = "#121212";
      root.style.color = "white";
    } else {
      root.classList.remove("dark-theme");
      root.classList.add("light-theme");

      // Light theme colors
      root.style.backgroundColor = "#ffffff";
      root.style.color = "black";
    }
  }

  return (
    <>
      <div className="flex flex-row gap-4 justify-evenly items-center">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/pastes"}>Pastes</NavLink>
        <button className="rounded-xl px-4 py-2 nav-theme-btn" onClick={handleChangeTheme}>
          Change Theme
        </button>
      </div>
    </>
  );
};

export default Navbar;
