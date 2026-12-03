import express from "express";
import helmet from "helmet";

import corsMiddleware from "./config/cors";
import carsRoutes from  "./modules/cars/cars.routes";

import { rateLimiter } from "./middlewares/rateLimiter.middleware";
import { timeoutMiddleware } from "./middlewares/timeout.middleware";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(helmet());
app.use(corsMiddleware);
app.use(express.json());

app.use(rateLimiter);
app.use(timeoutMiddleware);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running"
  });
});

app.use("/api/v1/cars", carsRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use(errorHandler);

export default app;