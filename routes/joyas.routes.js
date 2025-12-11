import { Router } from "express";
import { getJoyas, filtrarJoyas } from "../controllers/joyas.controller.js";
import { logger } from "../middlewares/logger.js";

const router = Router();

router.get("/joyas", logger, getJoyas);
router.get("/joyas/filtros", logger, filtrarJoyas);

export default router;
