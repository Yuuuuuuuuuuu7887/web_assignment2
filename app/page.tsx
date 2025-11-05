"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { useDroneStore } from "@/lib/store"
import { useEffect } from "react"

interface DroneData {
  drone_id: number
  drone_name: string
  country: string
  light: string | boolean
  battery?: string
  altitude?: string
  speed?: string
  status?: string
}

export default function ConfigPage() {
  const { droneConfig, isLoading, error, fetchConfig } = useDroneStore()

  useEffect(() => {
    if (!droneConfig && isLoading) {
      fetchConfig()
    }
  }, [droneConfig, isLoading, fetchConfig])

  // กำลังโหลด
  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Loading Config...</div>
      </main>
    )
  }

  // โหลดพัง
  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="text-red-500 text-lg">Error: {error}</div>
      </main>
    )
  }

  // โหลดสำเร็จ
  const drone = droneConfig as DroneData

  return (
    <main className="flex min-h-screen justify-center p-8 bg-gray-100 dark:bg-gray-900">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <div className="flex items-center space-x-4 text-2xl">
            <div>Drone Name:</div>
            <CardTitle className="font-semibold">
              {drone.drone_name}
            </CardTitle>
          </div>
          <CardDescription>
            Drone Configuration Details
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Field</TableHead>
                <TableHead>Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <InfoRow label="Drone ID" value={drone.drone_id} />
              <InfoRow label="Drone Name" value={drone.drone_name} />
              <InfoRow label="Country" value={drone.country} />
              <InfoRow label="Light" value={String(drone.light)} />
              {drone.battery && <InfoRow label="Battery" value={drone.battery} />}
              {drone.altitude && <InfoRow label="Altitude" value={drone.altitude} />}
              {drone.speed && <InfoRow label="Speed" value={drone.speed} />}
              {drone.status && <InfoRow label="Status" value={drone.status} />}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  )
}

function InfoRow({ label, value }: { label: string; value: any }) {
  return (
    <TableRow>
      <TableCell className="font-medium">{label}</TableCell>
      <TableCell className="capitalize">{String(value)}</TableCell>
    </TableRow>
  )
}
