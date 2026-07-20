# JR OS

เว็บแอพ MVP สำหรับ JR OS พร้อมการเชื่อม OpenRouter เพื่อเรียก Claude ผ่าน backend proxy

## วิธีตั้งค่า OpenRouter

1. คัดลอกไฟล์ `.env.example` เป็น `.env`
2. ใส่ API key จาก OpenRouter ในค่า `OPENROUTER_API_KEY`
3. รันแอพด้วยคำสั่ง

```bash
npm run dev
```

เปิดเว็บที่ `http://127.0.0.1:5173/`

หน้า `โค้ช JR` จะเรียก `/api/coach` ในเครื่องก่อน แล้ว backend จะส่งต่อไป OpenRouter โดยไม่เปิดเผย API key ใน browser
