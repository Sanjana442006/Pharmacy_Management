import * as medicineService from "../services/medicineService.js";

export async function addMedicine(req, res) {

    try {

        const medicine = await medicineService.createMedicine(req.body);

        res.status(201).json(medicine);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

}

export async function getMedicines(req, res) {

    try {

        const medicines = await medicineService.fetchMedicines();

        res.json(medicines);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

}

export async function updateStock(req, res) {

    try {

        const medicine =
            await medicineService.updateMedicineStock(
                req.params.id,
                req.body.stock
            );

        res.json(medicine);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

}

export async function getLowStockMedicines(req, res) {

    try {

        const medicines =
            await medicineService.fetchLowStockMedicines();

        res.json(medicines);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

}