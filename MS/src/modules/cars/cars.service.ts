import {findAll} from "./cars.repository";

export const getAllCars = async () => {
  const cars = await findAll();

  return cars;
};

