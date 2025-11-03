import { Toaster } from "@/components/ui/sonner";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        
        {/* Navigation Bar */}
        <nav className="p-4 bg-white border-b shadow-sm dark:bg-gray-900">
          <div className="container mx-auto flex justify-center space-x-6">
            
            {/* Link 1 (จากโค้ดคุณ) */}
            <Link href="/" className="font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300">
              Page #1: View Config
            </Link>
            
            {/* Link 2 (จากโค้ดคุณ) */}
            <Link href="/page2" className="font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300">
              Page #2: Log Form
            </Link>
            
            {/* --- (เพิ่ม Link นี้) --- */}
            <Link href="/view-logs" className="font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300">
              Page #3: View Logs
            </Link>
            {/* ------------------------- */}

          </div>
        </nav>

        {/* เนื้อหาหน้าเว็บ */}
        {children}
        
        {/* Pop-up (จากโค้ดคุณ) */}
        <Toaster />
      </body>
    </html>
  )
}
