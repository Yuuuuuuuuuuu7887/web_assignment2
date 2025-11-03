'use client' // บอก Next.js ว่าหน้านี้ทำงานฝั่ง Client

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"; // 2. ดึง Card UI
import { useDroneStore } from '@/lib/store'; // 1. ดึง store ที่เราสร้างไว้
import { useEffect } from 'react';

export default function ConfigPage() {
  
  // 3. ดึง state และ action จาก store
  const { droneConfig, isLoading, error, fetchConfig } = useDroneStore()

  // 4. สั่งให้ fetchConfig() ทำงาน 1 ครั้งเมื่อเปิดหน้านี้
  useEffect(() => {
    // เราจะดึงข้อมูลเฉพาะเมื่อยังไม่มีข้อมูล (droneConfig เป็น null)
    // เพื่อให้ Page #2, #3 ไม่ต้องโหลดซ้ำ
    if (!droneConfig && isLoading) {
      fetchConfig()
    }
  }, [droneConfig, isLoading, fetchConfig])

  // 5. สร้าง UI (ส่วนแสดงผล)

  // (กรณี 1: กำลังโหลด)
  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Loading Config...</div>
      </main>
    )
  }

  // (กรณี 2: โหลดพัง)
  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </main>
    )
  }

  // (กรณี 3: โหลดสำเร็จ)
  return (
    <main className="flex min-h-screen items-center justify-center p-8 bg-gray-100 dark:bg-gray-900">
      {droneConfig && (
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">{droneConfig.drone_name}</CardTitle>
            <CardDescription>Drone Configuration Details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            
            {/* แสดงผลข้อมูลตามโจทย์ */}
            <InfoRow label="Drone ID" value={droneConfig.drone_id} />
            <InfoRow label="Country" value={droneConfig.country} />
            <InfoRow label="Light" value={droneConfig.light} />

          </CardContent>
        </Card>
      )}
    </main>
  )
}

// (Component ช่วยสำหรับจัดแถวข้อมูลให้สวยๆ)

function InfoRow({ label, value }: { label: string, value: any }) {
  return (
    <div className="flex justify-between items-center border-b pb-2">
      <span className="text-sm font-medium text-gray-500">{label}</span>
      {/* (แก้ไข) เพิ่ม .toString() เพื่อให้แสดงผลได้ทั้งตัวเลขและตัวหนังสือ */}
      <span className="text-lg font-semibold capitalize">{value.toString()}</span>
    </div>
  )
}