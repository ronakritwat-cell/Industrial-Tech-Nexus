import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { contactSubmissions } from "@workspace/db/schema";
import { SubmitContactFormBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  try {
    const parsed = SubmitContactFormBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "validation_error", message: "Invalid form data" });
      return;
    }

    const { fullName, companyName, email, phone, subject, message } = parsed.data;

    await db.insert(contactSubmissions).values({
      fullName,
      companyName: companyName ?? null,
      email,
      phone: phone ?? null,
      subject,
      message,
    });

    res.json({ success: true, message: "ส่งข้อความสำเร็จแล้ว เราจะติดต่อกลับโดยเร็วที่สุด" });
  } catch (err) {
    console.error("Contact form error:", err);
    res.status(500).json({ error: "server_error", message: "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง" });
  }
});

export default router;
