"use client";
import Imagelogo from "@/app/images/DRONE.png";
import { Kanit } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useState } from 'react';


const kanit = Kanit({
  subsets: ["latin", "thai"],
  weight: ["300", "400", "600", "700"], // เลือกน้ำหนักฟอนต์ที่คุณใช้
  variable: "--font-kanit", // ตั้งชื่อตัวแปร CSS
});
function ResponsiveFixedNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 p-4 bg-white border-b shadow-lg dark:bg-gray-800 transition duration-300 font-kanit">
      <div className="container mx-auto max-w-7xl flex justify-between items-center">
        <div className="relative h-10 w-[200px] mx-[20%] flex items-center flex-shrink-0">
          <Image
            src={Imagelogo}
            alt="logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        <div className="hidden md:flex items-center mr-[10%] space-x-8">
          <Link
            href="/"
            className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 font-medium transition duration-150 text-base"
          >
            View Config
          </Link>

          <Link
            href="/log-form"
            className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 font-medium transition duration-150 text-base"
          >
            Log Form
          </Link>

          <Link
            href="/view-logs"
            className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 font-medium transition duration-150 text-base"
          >
            View Logs
          </Link>
        </div>

        {/* ปุ่ม Menu สำหรับมือถือ (แสดงบนจอเล็กเท่านั้น) */}
        <div className="md:hidden">
          {/* ปุ่ม Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-600 dark:text-gray-300 focus:outline-none"
            aria-label="Toggle navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* เมนู Dropdown สำหรับมือถือ */}
      {/* FIX 6: แสดงผลส่วนนี้เมื่อ isMobileMenuOpen เป็น true
        และสร้าง list ของ links ด้วย <a>
      */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-800 shadow-lg border-t dark:border-gray-700">
          <ul className="grid w-full gap-3 p-4">
            <li>
              <a href="/" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 focus:bg-gray-100 dark:focus:bg-gray-700 text-gray-600 dark:text-gray-300">
                View Config
              </a>
            </li>
            <li>
              <a href="/log-form" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 focus:bg-gray-100 dark:focus:bg-gray-700 text-gray-600 dark:text-gray-300">
                Log Form
              </a>
            </li>
            <li>
              <a href="/view-logs" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 focus:bg-gray-100 dark:focus:bg-gray-700 text-gray-600 dark:text-gray-300">
                View Logs
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default ResponsiveFixedNavbar;
