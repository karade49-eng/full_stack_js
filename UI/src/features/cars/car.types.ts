export interface Car {
 id: number;
  make: string;
  model: string;
  year: number;
  colour: string;
  price: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}