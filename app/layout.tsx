import ResponsiveFixedNavbar from '@/components/ui/Navbar'; // ปรับ path ตามโครงสร้างโปรเจกต์ของคุณ
import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from 'next';
import { Inter, Kanit } from "next/font/google";
import "./globals.css";


const inter = Inter({ subsets: ["latin"] });

const kanit = Kanit({ 
  subsets: ['latin', 'thai'],
  weight: ['300', '400', '600', '700'], // เลือกน้ำหนักฟอนต์ที่คุณใช้
  variable: '--font-kanit', // ตั้งชื่อตัวแปร CSS
});

export const metadata: Metadata = {
  title: 'My App with Fixed Navbar',
  description: 'Application using Next.js and Tailwind CSS',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={`${kanit.className}`}>
  <body>
        

        <ResponsiveFixedNavbar />


        <main className="pt-16"> 
          {children}
        </main>

        <Toaster richColors position="top-center" />
        
      </body>
    </html>
  );
}