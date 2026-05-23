import { Request, Response, NextFunction } from "express";
import {GlobalErrorSink} from "../utils/GlobalErrorSink";

const sendDevError = (err:GlobalErrorSink, res:Response) => {
    res
        .status(err.statusCode)
        .json({
            status: err.status,
            error: err,
            message: err.message
        })
};

const sendProdError = (err:GlobalErrorSink, res:Response) => {
    res
        .status(err.statusCode)
        .json({
            message: err.message
        })
};

export const errorsController = (err:GlobalErrorSink, req: Request, res: Response, next: NextFunction) => {

    err.statusCode = err.statusCode || 500;
    err.message = err.message || "Something went wrong";

    if(process.env.NODE_ENV === 'development') {
        sendDevError(err, res)
    } else if(process.env.NODE_ENV === 'production') {
        sendProdError(err, res);
    }
};