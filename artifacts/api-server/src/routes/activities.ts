import { Router, type IRouter } from "express";
import { activities } from "../data/activities.js";

const router: IRouter = Router();

router.get("/activities", (req, res) => {
  const { type, featured, limit, offset } = req.query;

  let filtered = [...activities];

  if (type && type !== "all") {
    filtered = filtered.filter((a) => a.type === type);
  }

  if (featured === "true") {
    filtered = filtered.filter((a) => a.featured === true);
  }

  filtered.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  const total = filtered.length;
  const off = offset ? parseInt(offset as string) : 0;
  const lim = limit ? parseInt(limit as string) : total;

  const result = filtered.slice(off, off + lim).map(({ contentTh, contentEn, images, ...rest }) => rest);

  res.json(result);
});

router.get("/activities/:id", (req, res) => {
  const activity = activities.find((a) => a.id === req.params.id || a.slug === req.params.id);

  if (!activity) {
    res.status(404).json({ error: "not_found", message: "Activity not found" });
    return;
  }

  res.json(activity);
});

export default router;
