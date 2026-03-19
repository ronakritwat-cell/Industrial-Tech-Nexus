import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import productsRouter from "./products.js";
import servicesRouter from "./services.js";
import activitiesRouter from "./activities.js";
import contactRouter from "./contact.js";
import quotationRouter from "./quotation.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(productsRouter);
router.use(servicesRouter);
router.use(activitiesRouter);
router.use(contactRouter);
router.use(quotationRouter);

export default router;
