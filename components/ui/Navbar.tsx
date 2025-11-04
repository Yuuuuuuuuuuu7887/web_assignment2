import Imagelogo from "@/app/images/DRONE.png";
import { Kanit } from 'next/font/google';
import Image from "next/image";
import Link from "next/link";

const kanit = Kanit({ 
  subsets: ['latin', 'thai'],
  weight: ['300', '400', '600', '700'], // เลือกน้ำหนักฟอนต์ที่คุณใช้
  variable: '--font-kanit', // ตั้งชื่อตัวแปร CSS
});
function ResponsiveFixedNavbar() {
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

        {/* 🌟 2. LINKS (Responsive): แสดงบนจอใหญ่, ซ่อนบนมือถือ */}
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

        {/* 3. ปุ่ม Menu สำหรับมือถือ (แสดงบนจอเล็กเท่านั้น) */}
        <div className="md:hidden mr-[20%]">
          <button className="text-gray-600 dark:text-gray-300 focus:outline-none ">
            {/*  */}
            Menu
          </button>
        </div>
      </div>
    </nav>
  );
}

export default ResponsiveFixedNavbar;
