import { Request, Response, NextFunction } from "express";

// To prevent an HTTP request from waiting indefinitely for a response. 
// If the server takes too long to respond, the client will receive a timeout error, allowing it to handle the situation gracefully.
// timeout: 10000 10-second timeout.
export const timeoutMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res.setTimeout(10000, () => {
    if (!res.headersSent) {
      res.status(503).json({
        success: false,
        message: "Request timeout"
      });
    }
  });

  next();
};