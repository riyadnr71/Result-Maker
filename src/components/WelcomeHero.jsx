import React from "react";
import { FaDraftingCompass } from "react-icons/fa";
import HeroImageSlider from "./HeroImageSlider";
import { Link } from "react-router";

const WelcomeHero = () => {
  return (
    <section className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium mb-8 border text-gray-700 border-gray-300">
            <FaDraftingCompass className="text-indigo-500" />
            <span>Beyond Walls, We Build Dreams</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 text-black">
            Result Maker <br />
            <span className="text-indigo-500">Website Design</span>
          </h1>

          {/* Description */}
          <p className="text-lg mb-10 leading-relaxed  text-gray-600">
            
          </p>
          <p className="text-lg mb-10 leading-relaxed  text-gray-600">
              এটি এখনও পুরোপুরি ভাবে তৈরি হয়নি !! কাজ চলমান--
          </p>
          <p className="text-lg mb-10 leading-relaxed  text-black">
             Developer: MD Riyajul Islam Riyad Prodhan NR
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <Link to='create' className="px-7 py-4 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"  >
              Explore Projects
            </Link>

            <a
              href="https://www.facebook.com/NRR71"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-7 py-4 rounded-full border border-gray-300 
             text-gray-700 font-semibold 
             hover:bg-gray-100 transition"
            >
              Contact
            </a>

          </div>
        </div>

        {/* Right Image Slider */}
        <HeroImageSlider />
      </div>
    </section>
  );
};

export default WelcomeHero;
