"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useDroneStore } from "@/lib/store";

// การตรวจสอบ Form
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

  // ดึง Config ถ้ายังไม่มี กรณี User เปิดหน้านี้ก่อน
  useEffect(() => {
    if (!droneConfig) {
      fetchConfig();
    }
  }, [droneConfig, fetchConfig]);

  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      celsius: "", // ใช้ '' (สตริงว่าง) แทน undefined
    },
  });

  // ฟังก์ชันที่จะรันเมื่อกด Submit
  async function onSubmit(data: z.infer<typeof FormSchema>) {
    //data ในนี้จะเป็น { celsius: number } เพราะ Zod แปลงให้แล้ว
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

      toast.success("Success! 🚀", {
        description: `Log for ${payload.drone_name} has been created.`,
      });
      form.reset(); // ล้างค่าใน Form
    } catch (err) {
      //ใช้ toast.error
      toast.error("Error! ❌", {
        description: "Failed to create log. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  //ถ้า Config ยังโหลดไม่เสร็จ ให้รอ
  if (isConfigLoading || !droneConfig) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div>Loading Drone Config...</div>
      </main>
    );
  }

  // แสดงผล UI
  return (
    <main className="flex min-h-screen items-start justify-center p-28 bg-gray-100 dark:bg-gray-900">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Log Temperature</CardTitle>
        </CardHeader>
        <CardContent>
        <div className="mb-6 space-y-3 rounded-md border p-4 bg-muted/50 dark:bg-muted/20">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Drone ID:</span>
              <span className="font-medium">{droneConfig.drone_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Drone Name:</span>
              <span className="font-medium">{droneConfig.drone_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Country:</span>
              <span className="font-medium">{droneConfig.country}</span>
            </div>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="celsius"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Temperature in Celsius (°C)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="e.g. 35"
                        {...field} //ส่ง props (onChange, onBlur, ref) เข้าไป
                        value={String(field.value || "")} //ส่ง value ที่แปลงเป็น string แล้ว
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full hover:text-black hover:bg-white hover:border-2" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Data"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </main>
  );
}
