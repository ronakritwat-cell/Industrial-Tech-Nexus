import { Router, type IRouter } from "express";
import { categories } from "../data/categories.js";
import { products } from "../data/products.js";

const router: IRouter = Router();

router.get("/categories", (_req, res) => {
  res.json(categories);
});

router.get("/products", (req, res) => {
  const { categoryId, search, featured, limit, offset } = req.query;

  let filtered = [...products];

  if (categoryId) {
    filtered = filtered.filter((p) => p.categoryId === categoryId);
  }

  if (search && typeof search === "string") {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.nameTh.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.summaryTh.toLowerCase().includes(q) ||
        p.summaryEn.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q))
    );
  }

  if (featured === "true") {
    filtered = filtered.filter((p) => p.featured === true);
  }

  const total = filtered.length;
  const off = offset ? parseInt(offset as string) : 0;
  const lim = limit ? parseInt(limit as string) : total;

  const result = filtered.slice(off, off + lim).map(({ descriptionTh, descriptionEn, images, technicalSpecs, videos, downloads, relatedProductIds, applications, ...rest }) => rest);

  res.json(result);
});

router.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id || p.slug === req.params.id);

  if (!product) {
    res.status(404).json({ error: "not_found", message: "Product not found" });
    return;
  }

  const related = product.relatedProductIds
    ? products
        .filter((p) => product.relatedProductIds.includes(p.id))
        .map(({ descriptionTh, descriptionEn, images, technicalSpecs, videos, downloads, relatedProductIds, applications, ...rest }) => rest)
    : [];

  res.json({ ...product, relatedProducts: related });
});

export default router;
