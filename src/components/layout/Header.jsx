import React from "react";
import { Link } from "react-router";

export default function Header() {
  return (
    <nav className="flex justify-between p-[1%] px-[10%] bg-black text-white absolute w-full">
      <section>
        <img src="/hiflix 2.png" alt="" />
      </section>
      <section className="flex gap-5">
        <Link
          to="/"
          className="cursor-pointer hover:bg-white hover:text-black px-2 rounded-full"
        >
          <p>Home</p>
        </Link>
        <Link
          to="/about"
          className="cursor-pointer hover:bg-white hover:text-black px-2 rounded-full"
        >
          <p>About</p>
        </Link>
        <Link
          to="/contact"
          className="cursor-pointer hover:bg-white hover:text-black px-2 rounded-full"
        >
          <p>Contact</p>
        </Link>
        <p className="cursor-pointer hover:bg-white hover:text-black px-2 rounded-full">
          Menu
        </p>
      </section>
    </nav>
  );
}
