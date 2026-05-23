import {Request, Response, NextFunction} from "express";
import  {createDoc, findAllDocs, updateDocById, deactivateDocByIdSecure} from "./CRUDFactory";
import {User} from "../models/userModel";
import {catchAsync} from "../utils/catchAsync";
import {GlobalErrorSink} from "../utils/GlobalErrorSink";

export const createUser = createDoc(User);
export const findAllUsers = findAllDocs(User);
export const updateUser = updateDocById(User);
export const deleteUser = deactivateDocByIdSecure((User));


export const getMe = (req: Request, res: Response, next: NextFunction) => {

    //@ts-ignore
    console.log(req.user._id);

    //@ts-ignore
    req.params.id = req.user._id.toString();

    next()

};

export const findUser = catchAsync(async (req:Request, res:Response, next:NextFunction) => {
    const user = await User.findById(req.params.id);

    if(!user) return next(new GlobalErrorSink("User not found", 404));

    res
        .status(200)
        .json({
            status: 'success',
            data: user
        })
});

