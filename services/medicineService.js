import * as medicineRepository from "../repositories/medicineRepository.js";
import redisClient from "../config/redis.js";
import stockEmitter from "../events/stockEvent.js";

export async function createMedicine(data) {

    const medicine = await medicineRepository.addMedicine(data);

    // Clear cache whenever data changes
    await redisClient.del("medicine_list");

    return medicine;
}

export async function fetchMedicines() {

    // Check Redis Cache
    const cache = await redisClient.get("medicine_list");

    if (cache) {
        console.log("Serving from Redis Cache");
        return JSON.parse(cache);
    }

    const medicines = await medicineRepository.getMedicines();

    await redisClient.set(
        "medicine_list",
        JSON.stringify(medicines)
    );

    return medicines;
}



export async function updateMedicineStock(id, stock) {

    const medicine =
        await medicineRepository.updateStock(id, stock);

    await redisClient.del("medicine_list");

    if (medicine.stock < 10) {

        stockEmitter.emit("lowStock", medicine);

    }

    return medicine;
}

export async function fetchLowStockMedicines() {

    return await medicineRepository.getLowStockMedicines();

}