import carsData from '../../data/cars.json';
import { Car } from './cars.types';

// fetching all cars from the database and returning them as an array of Car objects.
export const findAll = async (): Promise<Car[]> => {
  return carsData as Car[];
};

