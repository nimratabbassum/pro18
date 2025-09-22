// src/app/page.tsx

import React from "react";
import { Code, Palette, ShoppingCart, Smartphone } from "lucide-react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800">Our Services</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Ye Next.js + Tailwind CSS ka 14th design hai. Isme services cards aur icons ka use hai.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {/* Service 1 */}
        <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition text-center">
          <Code className="w-12 h-12 mx-auto text-blue-600 mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Web Development</h2>
          <p className="text-gray-600">
            Modern aur fast websites banate hain using latest technologies.
          </p>
        </div>

        {/* Service 2 */}
        <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition text-center">
          <Palette className="w-12 h-12 mx-auto text-pink-600 mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">UI/UX Design</h2>
          <p className="text-gray-600">
            Beautiful aur user-friendly designs create karte hain for apps/websites.
          </p>
        </div>

        {/* Service 3 */}
        <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition text-center">
          <ShoppingCart className="w-12 h-12 mx-auto text-green-600 mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">E-Commerce</h2>
          <p className="text-gray-600">
            Online stores banate hain with payment gateways aur order tracking.
          </p>
        </div>

        {/* Service 4 */}
        <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition text-center">
          <Smartphone className="w-12 h-12 mx-auto text-purple-600 mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Mobile Apps</h2>
          <p className="text-gray-600">
            iOS aur Android ke liye high-performance mobile apps develop karte hain.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Home;
