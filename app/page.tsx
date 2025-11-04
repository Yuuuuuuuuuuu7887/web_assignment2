"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDroneStore } from "@/lib/store"; //ดึง store ที่เราสร้างไว้
import { useEffect } from "react";
interface DroneData {
  drone_id: number;
  drone_name: string;
  country: string;
  light: string | boolean;
}

export default function ConfigPage() {
  //ดึง state และ action จาก store
  const { droneConfig, isLoading, error, fetchConfig } = useDroneStore();

  //สั่งให้ fetchConfig() ทำงาน 1 ครั้งเมื่อเปิดหน้านี้
  useEffect(() => {
    // เราจะดึงข้อมูลเฉพาะเมื่อยังไม่มีข้อมูล (droneConfig เป็น null)
    // เพื่อให้ Page #2, #3 ไม่ต้องโหลดซ้ำ
    if (!droneConfig && isLoading) {
      fetchConfig();
    }
  }, [droneConfig, isLoading, fetchConfig]);

  const data: DroneData[] = Array.isArray(droneConfig)
    ? droneConfig
    : droneConfig
    ? [droneConfig as DroneData]
    : [];

  //สร้าง UI (ส่วนแสดงผล)

  //กรณี 1: กำลังโหลด
  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Loading Config...</div>
      </main>
    );
  }

  //กรณี 2: โหลดพัง
  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </main>
    );
  }

  //กรณี 3: โหลดสำเร็จ
  return (
    <main className="flex min-h-screen  justify-center p-8 bg-gray-100 dark:bg-gray-900">
      {droneConfig && (
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <div className="flex align-items items-center space-x-8 text-2xl">
              <div>Drone Name :</div>
              <CardTitle className="font-semibold ">{droneConfig.drone_name}</CardTitle>
            </div>
            <CardDescription>Drone Configuration Details</CardDescription>
          </CardHeader>

          <div className="px-6">
            {data && data.length > 0 ? (
              <Table className="min-w-full">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">ID</TableHead>
                    <TableHead>Drone Name</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Light Status</TableHead>
                    {/* เพิ่ม TableHead อื่นๆ */}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((drone) => (
                    <TableRow key={drone.drone_id}>
                      <TableCell className="font-medium">
                        {drone.drone_id}
                      </TableCell>
                      <TableCell>{drone.drone_name}</TableCell>
                      <TableCell>{drone.country}</TableCell>
                      <TableCell className="capitalize">
                        {String(drone.light)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              // กรณีไม่มีข้อมูล
              <div className="text-center py-10 text-gray-500">
                ไม่พบข้อมูลการตั้งค่าโดรน
              </div>
            )}
          </div>
        </Card>
      )}
    </main>
  );
}

function InfoRow({ label, value }: { label: string; value: any }) {
  return (
    <div className="flex justify-between items-center border-b pb-2">
      <span className="text-sm font-medium text-gray-500">{label}</span>
      <span className="text-lg font-semibold capitalize">
        {value.toString()}
      </span>
    </div>
  );
}
