import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { quotationRequests } from "@workspace/db/schema";
import { SubmitQuotationBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/quotation", async (req, res) => {
  try {
    const parsed = SubmitQuotationBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "validation_error", message: "Invalid quotation data" });
      return;
    }

    const { fullName, companyName, email, phone, address, taxId, projectName, note, items } = parsed.data;

    await db.insert(quotationRequests).values({
      fullName,
      companyName: companyName ?? null,
      email,
      phone: phone ?? null,
      address: address ?? null,
      taxId: taxId ?? null,
      projectName: projectName ?? null,
      note: note ?? null,
      items: items as Array<{ productId: string; productName: string; quantity: number; note?: string }>,
    });

    res.json({ success: true, message: "ส่งคำขอใบเสนอราคาสำเร็จแล้ว ทีมงานจะติดต่อกลับภายใน 1-2 วันทำการ" });
  } catch (err) {
    console.error("Quotation error:", err);
    res.status(500).json({ error: "server_error", message: "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง" });
  }
});

export default router;
