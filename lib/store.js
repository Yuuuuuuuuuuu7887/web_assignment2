// lib/store.js (ฉบับสมบูรณ์)

import axios from 'axios'
import { create } from 'zustand'

const API_URL = process.env.NEXT_PUBLIC_API_URL
const DRONE_ID = process.env.NEXT_PUBLIC_DRONE_ID

export const useDroneStore = create((set, get) => ({
  // -----------------------------------
  // --- Config State (Page #1) ---
  // -----------------------------------
  droneConfig: null,
  isLoading: true, // (หมายเหตุ) เราเปลี่ยน isLoading: true เป็น isLoadingConfig
  error: null,
  
  /**
   * (แก้ไข) นี่คือ fetchConfig ที่มีเนื้อหาครบถ้วน
   */
  fetchConfig: async () => {
    // (เราย้าย set({ isLoading: true }) มาไว้ข้างในนี้)
    set({ isLoading: true, error: null }) 
    
    if (!API_URL || !DRONE_ID) {
      set({ error: "API URL or Drone ID is not set in .env", isLoading: false })
      return
    }
    
    try {
      const response = await axios.get(`${API_URL}/configs/${DRONE_ID}`)
      // (สำคัญ) เซ็ต isLoading: false เมื่อเสร็จ
      set({ droneConfig: response.data, isLoading: false })

    } catch (err) {
      // (สำคัญ) เซ็ต isLoading: false เมื่อพัง
      set({ error: err.message, isLoading: false })
    }
  },
  
  // -----------------------------------
  // --- Log State (Page #3) ---
  // -----------------------------------
  logs: [],
  isLogsLoading: false,
  logsError: null,
  currentPage: 1,
  logCount: 0,

  /**
   * Action สำหรับดึง Logs
   */
  fetchLogs: async () => {
    const { droneConfig, currentPage } = get() 

    if (!droneConfig) {
      set({ logsError: "Drone config not loaded yet.", isLogsLoading: false })
      return
    }
    
    set({ isLogsLoading: true, logsError: null })
    
    try {
      const response = await axios.get(`${API_URL}/logs/${droneConfig.drone_id}`, {
        params: {
          page: currentPage,
        }
      })
      
      set({ 
        logs: response.data, 
        logCount: response.data.length,
        isLogsLoading: false 
      })

    } catch (err) {
      // (แก้ไข) เพิ่ม err.message
      set({ logsError: err.message, isLogsLoading: false, logs: [] })
    }
  },

  /**
   * Action สำหรับเปลี่ยนหน้า
   */
  setPage: (page) => {
    set({ currentPage: Math.max(1, page) })
  },
}))