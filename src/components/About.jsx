import React from "react";
import {
  FaPalette,
  FaUsers,
  FaHeart,
  FaGlobe,
  FaBrush,
  FaAward,
  FaRocket,
  FaHandshake,
} from "react-icons/fa";

const About = () => {
  const stats = [
    { icon: <FaPalette />, count: "10K+", label: "Artworks" },
    { icon: <FaUsers />, count: "5K+", label: "Artists" },
    { icon: <FaHeart />, count: "50K+", label: "Favorites" },
    { icon: <FaGlobe />, count: "120+", label: "Countries" },
  ];

  const features = [
    {
      icon: <FaBrush />,
      title: "Showcase Your Art",
      description:
        "Upload and display your creative masterpieces to a global audience.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <FaUsers />,
      title: "Connect with Artists",
      description:
        "Join a vibrant community of talented artists and art enthusiasts.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <FaHeart />,
      title: "Discover & Collect",
      description:
        "Explore amazing artworks and build your personal collection.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <FaAward />,
      title: "Get Recognized",
      description:
        "Gain exposure and recognition for your artistic talent.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: <FaRocket />,
      title: "Grow Your Career",
      description:
        "Take your artistic journey to new heights with our platform.",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <FaHandshake />,
      title: "Collaborate & Create",
      description:
        "Find opportunities for collaboration and creative projects.",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section className="relative py-20 bg-base-100 text-base-content">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 rounded-full text-sm font-semibold mb-4">
            About Artify
          </span>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Where Art Comes to
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              Life
            </span>
          </h2>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We provide a vibrant platform for artists to showcase their creativity,
            connect with art lovers worldwide, and explore inspiring artworks.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-base-200 dark:bg-base-300 rounded-2xl p-6 text-center shadow hover:shadow-xl transition"
            >
              <div className="text-3xl mb-2 text-purple-600">
                {stat.icon}
              </div>
              <h3 className="text-2xl font-bold">{stat.count}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-base-200 dark:bg-base-300 rounded-2xl p-8 shadow hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <div
                className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.color} text-white mb-5`}
              >
                <span className="text-2xl">{feature.icon}</span>
              </div>

              <h3 className="text-xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Artistic Journey?
          </h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of artists and art lovers in our creative community.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold hover:bg-gray-100 transition">
              Join as Artist
            </button>
            <button className="px-8 py-4 border-2 border-white rounded-full hover:bg-white hover:text-purple-600 transition">
              Explore Artworks
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
