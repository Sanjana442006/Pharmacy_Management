import * as orderService from "../services/orderService.js";

export async function createOrder(req, res) {

    try {

        const order = await orderService.placeOrder(req.body);

        res.status(201).json(order);

    } catch (err) {

        res.status(400).json({
            message: err.message
        });

    }

}

export async function getOrder(req, res) {

    try {

        const order = await orderService.fetchOrder(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.json(order);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

}