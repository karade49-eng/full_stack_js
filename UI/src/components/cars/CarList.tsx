import type { Car } from "../../features/cars/car.types";
import CarCard from "./CarCard";

interface Props {
  cars?: Car[];
}

const CarList = ({ cars }: Props) => {

  if (!cars || cars.length === 0) {
    return <p>No cars available.</p>;
  }

  return (
    <div className="car-grid">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
};

export default CarList;