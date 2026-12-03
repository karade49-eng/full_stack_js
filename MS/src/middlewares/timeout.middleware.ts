import { Request, Response, NextFunction } from "express";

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