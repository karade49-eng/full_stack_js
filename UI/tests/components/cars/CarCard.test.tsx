import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import CarCard from "../../../src/components/cars/CarCard";

describe("CarCard", () => {
  it("should display car information", () => {
    const car = {
      id: 1,
      make: "Hyundai",
      model: "Hyundai Creta",
      year: 2024,
      colour: "White",
      price: 1200000,
    
    };

    render(<CarCard car={car} />);

    expect(
      screen.getByText("Hyundai Creta")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Hyundai")
    ).toBeInTheDocument();
  });
});