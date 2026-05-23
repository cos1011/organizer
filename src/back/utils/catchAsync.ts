import { Request, Response, NextFunction } from "express";

export const catchAsync: Function = (fn: Function) => {
    return (req: Request, res: Response, next: NextFunction) => {
        fn(req, res, next).catch(next);
    };
};