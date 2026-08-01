import express from "express";

import {
    addMedicine,
    getMedicines,
    updateStock,
    getLowStockMedicines
} from "../controllers/medicineController.js";

const router = express.Router();

router.post("/", addMedicine);

router.get("/", getMedicines);

router.put("/:id", updateStock);

router.get("/low-stock", getLowStockMedicines);

export default router;