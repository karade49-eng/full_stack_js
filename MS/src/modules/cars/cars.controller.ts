import { Request, Response, NextFunction } from "express";

import * as carsService from "./cars.service";

export const getAllCars = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const cars = await carsService.getAllCars();

    res.status(200).json({
      success: true,
      message: "Cars fetched successfully",
      data: cars
    });
  } catch (error) {
    next(error);
  }
};
