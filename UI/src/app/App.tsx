import { useEffect, useState } from "react";

import CarList from "../components/cars/CarList";
import { getCars } from "../features/cars/car.api";
import "./App.css";
import { useAsync } from "../hooks/useAsync";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

function App() {
   const {
    data: cars,
    loading,
    error,
    execute
  } = useAsync<Awaited<ReturnType<typeof getCars>>>();

  useEffect(() => {
    execute(getCars);
  }, [execute]);
  return (
    <div className="app">
      <header>
        <h1>Car Marketplace</h1>
        <p>Find your perfect car</p>
      </header>

      <main>
        {loading && <Loader message="Loading cars..." />}

        {!loading && error && (
          <ErrorMessage
            message={error ?? undefined}
            onRetry={() => execute(getCars)}
          />
        )}

        {!loading && !error && (
          <CarList cars={cars ?? []} />
        )}
      </main>
      <footer>
        <p>&copy; 2023 Car Marketplace. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;