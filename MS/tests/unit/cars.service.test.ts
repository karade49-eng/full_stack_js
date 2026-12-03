import { getAllCars } from "../../src/modules/cars/cars.service";
import * as carsRepository from "../../src/modules/cars/cars.repository";

jest.mock("../../src/modules/cars/cars.repository");

describe("Cars Service", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("getAllCars", () => {
    it("should return all cars", async () => {
      const mockCars = [
        { id: 1, make: "BMW", model:'x5',year: 2024, colour:'white', price: 50000 },
        { id: 2, make: "Audi",model:'a4',year: 2023, colour:'black', price: 60000 },
      ];

      jest.spyOn(carsRepository, "findAll").mockResolvedValue(mockCars);

      const result = await getAllCars();

      expect(result).toEqual(mockCars);
      expect(carsRepository.findAll).toHaveBeenCalledTimes(1);
    });
  });


});