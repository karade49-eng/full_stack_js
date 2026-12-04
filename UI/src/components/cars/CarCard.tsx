import type { Car } from "../../features/cars/car.types";
import { formatPrice } from "../../utils/formatPrice";

interface Props {
  car: Car;
}

 const CarCard = ({ car }: Props) => {
  return (
    <div className="car-card">
  

      <div className="car-content">
        <h2>{car.model}</h2>

        <p>{car.make}</p>

        <h3>
          ₹{car.price.toLocaleString("en-IN")}
        </h3>

        <div className="car-details">
          <span>{car.year}</span>
          <span>{car.colour}</span>
          <span>{formatPrice(car.price)}</span>
        </div>
      </div>
    </div>
  );
};

export default CarCard;