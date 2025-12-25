import React, { useEffect, useState } from "react";

const images = [
  "https://i.ibb.co.com/QFG7hMpF/1697904516970.jpg",
  "https://i.ibb.co.com/WNWzWRwD/IMG-1010.jpg",
  "https://i.ibb.co.com/rRgQLHyL/1708347271554.jpg",
  "https://i.ibb.co.com/7dSpp63T/1695018843412.jpg"
];

const HeroImageSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[420px] md:h-[480px] overflow-hidden rounded-2xl">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt="Architecture"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000
            ${current === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
};

export default HeroImageSlider;
