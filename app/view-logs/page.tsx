'use client'

import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { useDroneStore } from '@/lib/store'
import { useEffect } from 'react'

export default function ViewLogsPage() {
  
  // 1. ดึง State และ Actions ทั้งหมดจาก Store
  const { 
    droneConfig, 
    fetchConfig, 
    logs, 
    isLogsLoading, 
    logsError, 
    currentPage, 
    setPage, 
    fetchLogs,
    logCount
  } = useDroneStore()

  // 2. useEffect ที่ซับซ้อน (จัดการดึงข้อมูล)
  useEffect(() => {
    // 2a. ถ้ายังไม่มี config ให้ดึง config ก่อน
    if (!droneConfig) {
      fetchConfig()
    }
    
    // 2b. ถ้ามี config แล้ว ให้ดึง logs
    if (droneConfig) {
      fetchLogs()
    }
    // (เราจะรัน Effect นี้ใหม่ *ทุกครั้งที่* currentPage เปลี่ยน)
  }, [droneConfig, fetchConfig, currentPage, fetchLogs])

  // 3. (Pagination) สร้างฟังก์ชันเปลี่ยนหน้า
  const handleNext = () => {
    setPage(currentPage + 1)
  }
  const handlePrev = () => {
    setPage(currentPage - 1)
  }
  
  // 4. (Formatting) ฟังก์ชันจัดรูปแบบวันที่
  const formatDateTime = (isoString: string) => {
    // 'sv-SE' (Swedish) ให้ format YYYY-MM-DD HH:MM:SS ที่อ่านง่าย
    return new Date(isoString).toLocaleString('sv-SE')
  }

  // 5. Render UI
  let content;
  if (isLogsLoading && logs.length === 0) {
    // (เช็ค logs.length === 0 เพื่อไม่ให้กระพริบตอนเปลี่ยนหน้า)
    content = <p className="text-center">Loading logs...</p>
  } else if (logsError) {
    content = <p className="text-center text-red-500">Error: {logsError}</p>
  } else if (logs.length === 0) {
    content = <p className="text-center text-gray-500">No logs found.</p>
  } else {
    // (แสดงตาราง)
    content = (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Created</TableHead>
            <TableHead>Country</TableHead>
            <TableHead>Drone ID</TableHead>
            <TableHead>Drone Name</TableHead>
            <TableHead>Celsius (°C)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logs.map((log: any) => (
            <TableRow key={log.id || log.created}>
              <TableCell>{formatDateTime(log.created)}</TableCell>
              <TableCell>{log.country}</TableCell>
              <TableCell>{log.drone_id}</TableCell>
              <TableCell>{log.drone_name}</TableCell>
              <TableCell className="font-bold">{log.celsius}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  }

  return (
    <main className="flex min-h-screen justify-center p-8 bg-gray-100 dark:bg-gray-900">
      <Card className="w-full max-w-4xl">
        <CardHeader>
          <CardTitle>Drone Logs</CardTitle>
          <CardDescription>
            Showing latest logs for Drone ID: {droneConfig?.drone_id || '...'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {content}
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          <Button 
            onClick={handlePrev} 
            disabled={currentPage <= 1 || isLogsLoading}
            variant="outline"
          >
            Previous
          </Button>
          <span className="text-sm text-gray-600">
            Page {currentPage}
          </span>
          <Button 
            onClick={handleNext}
            // (สำคัญ) ปิดปุ่ม Next ถ้า API คืนค่าน้อยกว่า 12 (แปลว่าหน้าสุดท้าย)
            disabled={logCount < 12 || isLogsLoading}
            variant="outline"
          >
            Next
          </Button>
        </CardFooter>
      </Card>
    </main>
  )
}