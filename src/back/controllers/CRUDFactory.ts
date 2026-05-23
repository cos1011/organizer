import { Request, Response, NextFunction } from "express";
import { catchAsync } from "../utils/catchAsync";
import {tokenCreate} from "./authController";
import { APIRetrieval } from "../utils/APIRetrieval";
import { ParsedQs } from "qs";
import {GlobalErrorSink} from "../utils/GlobalErrorSink";

export type QueryMongoose = {
    create:Function;
    find: Function;
    findOne: Function;
    findById: Function;
    findByIdAndUpdate: Function;
    sort?: Function;
    select?: Function;
    limit?: Function;
    modelName: string;
    populate: Function;
}

export interface combined extends ParsedQs {
    [item:string]: string;
};

export const findAllDocs = ( Model: QueryMongoose ) => catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const features = new APIRetrieval(Model.find() as QueryMongoose, req.query as combined)
        .filter()
        .sort()
        .selectFields()

    const foundDocs = await features.queryModel;
    
    res
        .status(200)
        .json({
            status: "success",
            data: foundDocs
        })
    
});

export const createDoc = (Model:QueryMongoose) => catchAsync(async (req: Request, res:Response, next: NextFunction) => {

    const newDoc = await Model.create(req.body);
    let token;

    if(Model.modelName === 'User') {
        token = tokenCreate(newDoc._id, res);
        newDoc.password = undefined;
    }

    res
        .status(201)
        .json({
        status: 'success',
        token,
        data: newDoc
    })
});

export const updateDocById = (Model:QueryMongoose) => catchAsync(async (req: Request, res:Response, next: NextFunction) => {

    const updatedDoc = await Model.findByIdAndUpdate(
        req.params.id,
        req.body, {
        new: true,
        runValidators: true
    })


    res
        .status(200)
        .json({
            status: 'success',
            data: updatedDoc
        })

});

export const deactivateDocByIdSecure = (Model:QueryMongoose) => catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const { password, passwordConfirm } = req.body;

    if(!password || !passwordConfirm) return next(new GlobalErrorSink("Password is required", 403));
    if(password !== passwordConfirm) return next(new GlobalErrorSink("Passwords do not match", 403));



    //@ts-ignore
    if(req.user) {
        console.log("Deactivating user")

        //@ts-ignore
        if(!await req.user.comparePasswords(password)) {
            return next(new GlobalErrorSink("Invalid password", 403));
        }

        //@ts-ignore
        req.user.isActive = false;

        //@ts-ignore
        await req.user.save({validateBeforeSave: true, returnDocument: 'after'});

        res
            .status(200)
            .json({
                status: 'success',
                //@ts-ignore
                data: req.user
            })
    }

    const doc = await Model.findByIdAndUpdate(
        req.params.id,
        {isActive: false},
        {returnDocument: 'after', validateBeforeSave: true}
    )

    res
        .status(200)
        .json({
            status: 'success',
            data: doc
        })
});