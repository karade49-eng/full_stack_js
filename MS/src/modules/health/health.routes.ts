
import { Router } from "express";

const healthRoutes = Router();
healthRoutes.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running"
  });
});

export default healthRoutes;