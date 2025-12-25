import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Result Maker</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/create" className="hover:underline">Create Result</Link>
         <a
  href="https://www.facebook.com/NRR71"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:underline"
>
  Contact
</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
