import express from "express";

import morgan from "morgan";

import medicineRoutes from "./routes/medicineRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import apiLimiter from "./middleware/rateLimiter.js";

const app = express();

// Middleware
app.use(apiLimiter);
app.use(express.json());
app.use(morgan("dev"));
app.use(errorHandler);

// Routes
app.use("/medicines", medicineRoutes);
app.use("/orders", orderRoutes);



export default app;