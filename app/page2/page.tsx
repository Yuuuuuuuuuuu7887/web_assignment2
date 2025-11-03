"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner"; // 1. Import toast จาก sonner
import * as z from "zod";

// 2. Import Store และ Components ทั้งหมด
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Form, // 3. (แก้ไข) เพิ่ม 'Form' ที่ลืม import
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useDroneStore } from "@/lib/store";

// กฎการตรวจสอบ Form
const FormSchema = z.object({
  celsius: z.coerce.number().min(1, {
    // ใช้ coerce เพื่อแปลง string ว่าง
    message: "Temperature must be a number.",
  }),
});

export default function LogFormPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    droneConfig,
    fetchConfig,
    isLoading: isConfigLoading,
  } = useDroneStore();

  // ดึง Config ถ้ายังไม่มี (กรณี User เปิดหน้านี้ก่อน)
  useEffect(() => {
    if (!droneConfig) {
      fetchConfig();
    }
  }, [droneConfig, fetchConfig]);

  // 4. (แก้ไข) ลบ <z.infer<typeof FormSchema>> ออก
  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      celsius: "", // 5. (แก้ไข) ใช้ '' (สตริงว่าง) แทน undefined
    },
  });

  // ฟังก์ชันที่จะรันเมื่อกด Submit
  async function onSubmit(data: z.infer<typeof FormSchema>) {
    // (หมายเหตุ: data ในนี้จะเป็น { celsius: number } เพราะ Zod แปลงให้แล้ว)
    setIsSubmitting(true);

    const payload = {
      drone_id: droneConfig.drone_id,
      drone_name: droneConfig.drone_name,
      country: droneConfig.country,
      celsius: data.celsius,
    };

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      await axios.post(`${API_URL}/logs`, payload);

      // 6. (แก้ไข) ใช้ toast.success
      toast.success("Success! 🚀", {
        description: `Log for ${payload.drone_name} has been created.`,
      });
      form.reset(); // ล้างค่าใน Form
    } catch (err) {
      // 7. (แก้ไข) ใช้ toast.error
      toast.error("Error! ❌", {
        description: "Failed to create log. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  // (ถ้า Config ยังโหลดไม่เสร็จ ให้รอ)
  if (isConfigLoading || !droneConfig) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div>Loading Drone Config...</div>
      </main>
    );
  }

  // แสดงผล UI
  return (
    <main className="flex min-h-screen items-center justify-center p-8 bg-gray-100 dark:bg-gray-900">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Log Temperature</CardTitle>
        </CardHeader>
        <CardContent>
          {/* 8. (แก้ไข) ใช้ Component 'Form' ที่ import มา */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="celsius"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Temperature in Celsius (°C)</FormLabel>
                    <FormControl>
                      {/* Input type="number" จะกันไม่ให้พิมพ์ตัวอักษร
                        แต่ field.value (จาก defaultValues) ยังเป็น string ('')
                        ซึ่ง z.coerce.number() จัดการให้ได้ครับ
                      */}
                      <Input
                        type="number"
                        placeholder="e.g. 35"
                        {...field} // 1. ส่ง props (onChange, onBlur, ref) เข้าไป
                        value={String(field.value || "")} // 2. (แก้ไข) ส่ง value ที่แปลงเป็น string แล้ว
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Data"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </main>
  );
}
