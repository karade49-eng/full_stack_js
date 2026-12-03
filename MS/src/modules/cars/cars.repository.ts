import carsData from '../../data/cars.json';
import { Car } from './cars.types';

export const findAll = async (): Promise<Car[]> => {
  return carsData as Car[];
};

