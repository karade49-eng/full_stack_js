import { Router } from "express";

import {getAllCars} from "./cars.controller";

const router = Router();

// Route to fetch all cars from the database and send them back to the client in a structured format.
router.get("/", getAllCars);

export default router;