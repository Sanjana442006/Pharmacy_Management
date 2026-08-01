import * as orderRepository from "../repositories/orderRepository.js";
import redisClient from "../config/redis.js";

export async function placeOrder(data) {

    const { user_id, medicine_id, quantity } = data;

    // Redis Lock
    const lockKey = `lock:medicine:${medicine_id}`;

    const locked = await redisClient.set(lockKey, "locked", {
        NX: true,
        EX: 10
    });

    if (!locked) {
        throw new Error("Medicine is being ordered by another user. Try again.");
    }

    try {

        const medicine = await orderRepository.getMedicineById(medicine_id);

        if (!medicine)
            throw new Error("Medicine not found");

        if (medicine.stock < quantity)
            throw new Error("Insufficient stock");

        const remainingStock = medicine.stock - quantity;

        await orderRepository.updateMedicineStock(
            medicine_id,
            remainingStock
        );

        const total = medicine.price * quantity;

        const order = await orderRepository.createOrder({
            user_id,
            medicine_id,
            quantity,
            total
        });

        // Clear cache
        await redisClient.del("medicine_list");

        return order;

    } finally {
        await redisClient.del(lockKey);
    }

}

export async function fetchOrder(id) {

    return await orderRepository.getOrder(id);

}