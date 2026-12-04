// This interface defines the structure of the API response that will be sent back to the client.
// ApiResponse → Interface name.
// <T> → Generic type parameter (placeholder).
// data: T → The data property will have whatever type is provided for T.

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}