// it is a custom error class that extends the built-in Error class in TypeScript. 
// It is used to represent application-specific errors that can occur during the execution of the program. 
// The AppError class takes two parameters in its constructor: statusCode and message. 
// The statusCode parameter represents the HTTP status code associated with the error,
//  while the message parameter provides a descriptive message about the error. By extending the Error class, 
// AppError inherits all the properties and methods of the Error class, 
// allowing it to be used like any other error object in TypeScript.

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "AppError";
  }
}