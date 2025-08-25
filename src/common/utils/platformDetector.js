// src/common/utils/platformDetector.js

/**
 * ตรวจสอบ User Agent และขนาดหน้าจอเพื่อตัดสินใจเลือกแพลตฟอร์ม
 * @returns {'mobilemc33' | 'webapp'}
 */
export const getPlatform = () => {
  // -- วิธีที่ 1: ตรวจสอบจาก Environment Variable ก่อน (สำหรับบังคับโหมดตอนพัฒนา) --
  // ทำให้เรายังสามารถใช้ `npm run start:web` บนเครื่องเล็กๆ หรือ `start:mobile` บน desktop ได้
  if (process.env.REACT_APP_PLATFORM) {
    return process.env.REACT_APP_PLATFORM;
  }

  // -- วิธีที่ 2: ตรวจสอบจาก User Agent (วิธีที่แม่นยำที่สุดสำหรับอุปกรณ์เฉพาะ) --
  const userAgent = navigator.userAgent.toLowerCase();
  
  // !!! สำคัญ: คุณต้องตรวจสอบ User Agent จริงจากเครื่อง Zebra MC3300 !!!
  // คำว่า 'mc33' เป็นแค่การคาดเดา อาจจะเป็น 'mc3300' หรือรหัสอื่น
  // ให้ลอง console.log(navigator.userAgent) จากบนเครื่องจริงเพื่อหาค่าที่ถูกต้อง
  if (userAgent.includes('mc33')) {
    return 'mobilemc33';
  }

  // ตรวจสอบว่าเป็น Android ทั่วไปหรือไม่
  if (userAgent.includes('android')) {
    return 'mobilemc33';
  }

  // -- วิธีที่ 3: ตรวจสอบจากขนาดหน้าจอ (เป็นวิธีสำรอง) --
  // ถ้าหน้าจอกว้างไม่เกิน 768px ให้ถือว่าเป็น mobile
  const isMobileSize = window.innerWidth <= 768;
  if (isMobileSize) {
    return 'mobilemc33';
  }

  // -- ค่าเริ่มต้น --
  // ถ้าไม่เข้าเงื่อนไขข้างบนเลย ให้ถือว่าเป็น Web App
  return 'webapp';
};