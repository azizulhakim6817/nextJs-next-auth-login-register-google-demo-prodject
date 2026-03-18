import React from "react";
import NavLink from "../button/NavLink";
import Link from "next/link";
import Navbutton from "../button/Navbutton";
import ThemeToggle from "../themeToggle/ThemeToggle";
import Logo from "../logo/Logo";

const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink href="/">Home</NavLink>
      </li>

      <li>
        <NavLink href="/services">Services</NavLink>
      </li>
      <li>
        <NavLink href="/about">About</NavLink>
      </li>
      <li>
        <NavLink href="/my-bookings">My Bookings</NavLink>
      </li>
      <li>
        <NavLink href="/contact">Contact</NavLink>
      </li>
      <li>
        <NavLink href="/profile">👤 Profile</NavLink>
      </li>
    </>
  );

  return (
    <div>
      <div className="navbar shadow-sm px-4 md:px-12 dark:bg-black/80">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <Link href={`/`} className=" hidden md:block">
            <Logo />
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          <ThemeToggle />
          <Navbutton />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
