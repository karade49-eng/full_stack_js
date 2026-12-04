import {findAll} from "./cars.repository";

// business logic to get cars from the database and return them to the controller. 
// It is responsible for processing the data, applying any necessary transformations, and returning the final result to the controller.
export const getAllCars = async () => {
  const cars = await findAll();

  return cars;
};

