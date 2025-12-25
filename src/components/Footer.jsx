import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-4 mt-10">
      <div className="text-center">
        &copy; {new Date().getFullYear()} Result Maker. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
