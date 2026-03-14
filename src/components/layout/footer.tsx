import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

export const Footer = () => (
  <footer className="bg-[#8B4513] text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-2xl font-bold mb-4">Artisan Bakery</h3>
          <p className="text-[#E6C9A8] mb-4">Freshly baked goods made with love and the finest ingredients.</p>
          <div className="flex space-x-4">
            <Instagram className="w-6 h-6 text-[#D4A574]" />
            <Facebook className="w-6 h-6 text-[#D4A574]" />
            <Twitter className="w-6 h-6 text-[#D4A574]" />
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-[#D4A574]">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-[#D4A574]">Home</Link></li>
            <li><Link href="/catalog" className="hover:text-[#D4A574]">Shop</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-[#D4A574]">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>123 Bakery Street</li>
            <li>New York, NY 10001</li>
            <li>hello@artisanbakery.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#A0522D] mt-8 pt-8 text-center text-sm text-[#D4A574]">
        © 2024 Artisan Bakery. All rights reserved.
      </div>
    </div>
  </footer>
);