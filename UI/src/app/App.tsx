import { useEffect, useState } from "react";

import CarList from "../components/cars/CarList";
import { getCars } from "../features/cars/car.service";
import type { Car } from "../features/cars/car.types";

import "./App.css";

function App() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchCars = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getCars();

        setCars(data);
      } catch {
        setError("Unable to fetch cars. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCars();

    return () => controller.abort();
  }, []);

  if (loading) {
    return <h2>Loading cars...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="app">
      <header>
        <h1>Car Marketplace</h1>
        <p>Find your perfect car</p>
      </header>

      <main>
        <CarList cars={cars} />
      </main>
      <footer>
        <p>&copy; 2023 Car Marketplace. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;