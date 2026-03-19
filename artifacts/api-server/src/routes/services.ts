import { Router, type IRouter } from "express";
import { services } from "../data/services.js";

const router: IRouter = Router();

router.get("/services", (req, res) => {
  const { featured } = req.query;

  let filtered = [...services];

  if (featured === "true") {
    filtered = filtered.filter((s) => s.featured === true);
  }

  const result = filtered.sort((a, b) => a.sortOrder - b.sortOrder).map(({ descriptionTh, descriptionEn, processTh, processEn, scopeItems, benefits, ...rest }) => rest);

  res.json(result);
});

router.get("/services/:id", (req, res) => {
  const service = services.find((s) => s.id === req.params.id || s.slug === req.params.id);

  if (!service) {
    res.status(404).json({ error: "not_found", message: "Service not found" });
    return;
  }

  res.json(service);
});

export default router;
