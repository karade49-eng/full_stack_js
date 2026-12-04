import axiosInstance from "../../services/api/axiosInstance";
import type { ApiResponse, Car } from "./car.types";

export const getCars = async (
  signal?: AbortSignal
): Promise<Car[]> => {
  const response = await axiosInstance.get<ApiResponse<Car[]>>(
    "/cars",
    { signal }
  );

  return response.data.data;
};