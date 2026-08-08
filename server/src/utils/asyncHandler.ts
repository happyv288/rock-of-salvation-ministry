import { Request, Response, NextFunction } from "express";

const asyncHandler =
  (
    fn: (
      req: Request,
      res: Response,
      next: NextFunction,
    ) => Promise<any>,
  ) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch((err) => {
      console.error("============== ERROR ==============");
      console.error(err);
      console.error("===================================");

      next(err);
    });
  };

export default asyncHandler;