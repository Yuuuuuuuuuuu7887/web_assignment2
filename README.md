# web_assignment2
โปรเจกต์ Frontend ที่สร้างด้วย Next.js ทำหน้าที่เป็นหน้าจอแสดงผลและจัดการข้อมูล โดยเชื่อมต่อกับ `web_assignment1` (Backend API)

### รายละเอียดโปรเจกต์
โปรเจกต์นี้เป็นส่วนหน้าบ้าน ที่รับผิดชอบการแสดงผลข้อมูล Drone ทั้งหมด โดยจะทำการเรียก API จากโปรเจกต์ `web_assignment1` (https://assignment1-xi-gold.vercel.app/) เพื่อนำข้อมูลมาแสดงผลและโต้ตอบกับผู้ใช้

### หน้าที่หลัก:
1.  **แสดง Config:** ดึงข้อมูล Config (จาก `/configs/{droneId}`) ของ Server 1 มาแสดงผลในหน้ารายละเอียด
2.  **สร้าง Log ใหม่** ข้อมูล โดยดึงข้อมูลที่จำเป็นจากหน้า 1 มาให้ User กรอก Temperature และส่งข้อมูล (POST)ไปยัง Server 2 ( `/logs`)
3.  **แสดง Logs:** ดึงประวัติการบิน (จาก `/logs/{droneId}`) มาแสดงในรูปแบบตารางหรือรายการ พร้อมระบบ Pagination


### เทคโนโลยีที่ใช้
- [Next.js]
- [TypeScript]
- [Tailwind CSS /Shadcn] (สำหรับ Styling)
- [Axios / Fetch API] (สำหรับยิง API)
- [React Query / SWR] (สำหรับจัดการ State และ Caching ฝั่ง Client)

### วิธีการใช้งาน (Cloud)

1.  ไปที่ URL [https://assignment2-eosin-mu.vercel.app/]
2.  หน้าแรกจะแสดงรายการ Drone (หรือ Dashboard) ที่ตั้ง ID ไว้ใน .env
3.  เปลี่ยนหน้าโดยแถบ NavBar ด้านบน View Config คือหน้าแรก Log form คือหน้าที่ 2 และ View Logs คือหน้าที่ 3
4.  คลิกที่ Log form เพื่อเข้าสู่หน้า 2 ทดลองส่ง Log ใหม่ผ่านฟอร์มที่กำหนดในหน้าเว็บ โดยกรอกอุณหภูมิลงไป และกด Submit Data (จะมีการยิง POST API ไปยัง `/logs`)
6.  คลิกที่ View Logs เพื่อดูประวัติข้อมูล (Logs) ในหน้ารายละเอียด (จะมีการยิง API ไปยัง `/logs`) โดยจะแสดง 12 รายการต่อหน้า และสามารถกด Next ไปหน้าถัดไป หรือกด Previous เพื่อย้อนกลับ

### วิธีการใช้งาน (Localhost)

1.  Clone โปรเจกต์นี้ลงมา
2.  ติดตั้ง `npm install`
3.  สร้างไฟล์ `.env.local`

    ```.env
    // URL ของ Backend API (Assignment 1) ที่เราจะเรียกใช้
    //หากต้องการทดสอบกับ Server จริง
    NEXT_PUBLIC_API_URL=https://assignment1-xi-gold.vercel.app/
    
   // หากต้องการทดสอบกับ Assignment 1 ที่รันแบบ Localhost
     NEXT_PUBLIC_API_URL="http://localhost:8080"
    
     NEXT_PUBLIC_DRONE_ID=66010675
     ```
    

4.  รันโปรเจกต์ Frontend
    ```bash
    npm run dev
    ```
5.  เซิร์ฟเวอร์จะทำงานที่ http://localhost:3000
