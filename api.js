import htmlContent from './index.html';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. BACKEND: API Endpoint สำหรับดึงข้อมูลตาม Role
    if (url.pathname === "/api/data") {
      const role = url.searchParams.get("role") || "guest";
      
      const responses = {
        admin: {
          title: "ระบบจัดการระดับสูง",
          message: "นี่คือข้อมูลลับเฉพาะผู้ดูแลระบบเท่านั้น: รหัสคลังสินค้าคือ 8899",
          permissions: ["Dashboard", "User Management", "System Logs"]
        },
        user: {
          title: "โปรไฟล์ของฉัน",
          message: "สวัสดีคุณสมาชิก คุณสามารถแก้ไขข้อมูลส่วนตัวได้ที่นี่",
          permissions: ["Read Content", "Post Comments"]
        },
        guest: {
          title: "ผู้เยี่ยมชม",
          message: "ยินดีต้อนรับสู่เว็บไซต์ของเรา โปรดลงชื่อเข้าใช้เพื่อดูข้อมูลเพิ่มเติม",
          permissions: ["Public View"]
        }
      };

      return new Response(JSON.stringify(responses[role] || responses.guest), {
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*" 
        }
      });
    }

    // 2. FRONTEND: ส่งหน้าเว็บ HTML กลับไปเมื่อมีการเข้าถึง URL ปกติ
    return new Response(htmlContent, {
      headers: { "Content-Type": "text/html; charset=utf-8" }
    });
  }
};