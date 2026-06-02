---
name: tiktok-firecrawl-analyzer
description: วิเคราะห์แนวโน้มสินค้าบน TikTok ด้วย Firecrawl และจัดเก็บลง Supabase ผ่าน MCP
---

# ทักษะการวิเคราะห์ข้อมูล TikTok (TikTok Analyzer Skill)

ทักษะนี้ออกแบบมาเพื่อให้ Agent เข้าใจกระบวนการทำงานของระบบ Dashboard สำหรับ TikTok ที่ใช้ Firecrawl ในการดึงข้อมูล (Scraping) และ Supabase ในการเก็บข้อมูล 

## ขั้นตอนการทำงานเมื่อถูกเรียกใช้ (Workflow)

1. **รับข้อมูล URL หรือ Keyword**: 
   - ผู้ใช้จะระบุ URL ของวิดีโอ/สินค้า หรือระบุ Keyword
   
2. **เรียกใช้งาน Firecrawl แบบซับซ้อน (Advanced Flow)**:
   - หากผู้ใช้ใส่แค่ Keyword ให้ Agent ใช้ Firecrawl Search เพื่อหา URL ของ TikTok
   - ทำการ Scrape URL นั้นด้วยฟีเจอร์ `extract` ของ Firecrawl
   - ส่ง Prompt เข้าไปให้ LLM Extract ข้อมูล UGC (User Generated Content) ได้แก่ ยอดวิว ไลก์ คอมเมนต์ แชร์ คีย์เวิร์ดยอดฮิต และคะแนนความนิยม (Trending Score)

3. **บันทึกข้อมูลด้วย Supabase MCP**:
   - เมื่อวิเคราะห์เสร็จสิ้น ให้ใช้เครื่องมือ (Tool) `record_history` ของ `supabase-mcp` เพื่อบันทึกข้อมูลเหล่านั้น
   - พารามิเตอร์ที่ต้องใช้: `keyword`, `category`, `trending_score`, `status`, `data` (Raw JSON)

4. **รายงานผลลัพธ์ให้ผู้ใช้**:
   - สรุปผลการวิเคราะห์แบบแบ่งกลุ่ม (Grouped) ให้อ่านง่าย เช่น 
     - 📈 **Product Trends**: หมวดหมู่และคะแนน
     - 🗣️ **UGC Analysis**: ความรู้สึก (Sentiment) หรือข้อความที่คนพูดถึงบ่อย

## คำแนะนำ (Best Practices)
- **อย่ารันโค้ดมั่วซั่ว**: ให้เรียกใช้ผ่าน Next.js API (`/api/analyze`) หรือเรียกผ่าน Supabase MCP Server ที่อยู่ใน `supabase-mcp/index.js`
- **ปัญหาการ Scrape TikTok**: TikTok อาจขึ้นหน้า Captcha บ่อยครั้ง หาก Firecrawl Error ให้แจ้งผู้ใช้ทันที
- **ต้องรัน Supabase MCP ก่อน**: หากจะเก็บบันทึกประวัติ ต้องรัน `node supabase-mcp/index.js` 
