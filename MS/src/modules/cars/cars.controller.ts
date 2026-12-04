import { Request, Response, NextFunction } from "express";

import * as carsService from "./cars.service";
import { ApiResponse } from "../../types/api-response.types";
import { Car } from "./cars.types";

// handles request/response cycle for fetching all cars from the database and sending them back to the client in a structured format.
export const getAllCars = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const cars = await carsService.getAllCars();
    const response: ApiResponse<Car[]> = {
      success: true,
      message: "Cars fetched successfully",
      data: cars
    };

    res.status(200).json(response);

    //   res.status(200).json({
    //     success: true,
    //     message: "Cars fetched successfully",
    //     data: cars
    //   });
  } catch (error) {
    next(error);
  }
};
