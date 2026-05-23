import {User} from "../models/userModel";
import {catchAsync} from "../utils/catchAsync";
import {Request, Response, NextFunction} from "express";
import { GlobalErrorSink } from "../utils/GlobalErrorSink";
import { sendEmail } from "../utils/emails";

const jwt = require('jsonwebtoken');
const {promisify} = require('util');
const crypto = require('crypto');

interface iUserDataFields {
    [key:string]: string;
}

interface icookiesOptions {
    expires: Date;
    secure?: boolean;
    httpOnly: true;
}

export const tokenCreate = (id:string, res:Response) => {
    const token = jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: process.env.TOKEN_EXPIRATION_PERIOD
    });

    const cookieOptions: icookiesOptions = {
        expires: new Date(Date.now() + Number(process.env.JWT_TOKEN_EXPIRATION_PERIOD) * 24 * 60 * 60 * 1000),
        secure: process.env.NODE_ENV === 'production' ? true : false,
        httpOnly: true
    }

    res.cookie('jwt', token, cookieOptions);
};

const filterBody = (reqBody: iUserDataFields, ...allowedFields: string[]) => {

    const filteredBody: iUserDataFields = {};

    Object.keys(reqBody).forEach((key:string) => {
        if(allowedFields.includes(key) && reqBody[key]) filteredBody[key] = reqBody[key];
    })

    return filteredBody;
};

export const login = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const {email, password} = req.body;

    const user = await User.findOne({email}).select("+password");
    if(!user) throw new Error("User not found");

    const isPasswordCorrect = await user.comparePasswords(password);
    
    if(isPasswordCorrect) {
        const token = tokenCreate(user._id as never as string, res);

        console.log(token)
           res
                .status(200)
                .json({
                    status: 'success',
                    token,
                    data: user
        })
    } else {
        return next(new GlobalErrorSink('Incorrect password', 403))
    }
});

export const protect = catchAsync(async (req:Request, res:Response, next:NextFunction) => {
    
    const authtoken = req.headers.authorization && req.headers.authorization.split(" ")[1];

    if(!authtoken) return next(new GlobalErrorSink("Authorization token should be provided", 401));

    const decodedData = await promisify(jwt.verify)(authtoken, process.env.JWT_SECRET);
    
    const user = await User.findById(decodedData.id);

    if(!user) return next(new GlobalErrorSink("User doesn't exist", 404));
    
    if(user.wasPasswordChanged(decodedData.iat)) return next(new GlobalErrorSink('Password invalid', 401));

    //@ts-ignore
    req.user = user;

    next();
});

export const restrictTo = (...roles: String[]) => {

    return (req:Request, res:Response, next:NextFunction) => {
        //@ts-ignore
        if(roles.includes(req.user.role)) {
            next()
        } else {
            return next(new GlobalErrorSink("Access denied", 401));
        }
    };
};

export const forgotPassword = catchAsync(async(req:Request, res:Response, next:NextFunction) => {
    
    const {email} = req.body;
    
    const user = await User.findOne({email});

    if(!user) return next(new GlobalErrorSink('No user found', 404));

    const resetToken = user.resetPasswordToken();
    
    await user.save({validateBeforeSave: false})
    
    const resetURL = `${req.protocol}://${req.get('host')}/api/v1/users/security/reset-password/${resetToken}`;

    const message = `
        This message is sent for you to reset a passoword.
        To do so, please send the request to ${resetURL}.
        Please enter your password and confirm it.

        In case you get this email by accidenсe or without any reason please ignore it.
    `;

    try {
        await sendEmail({
            email: user.email,
            subject: "Reset token sent",
            message
        });

        res
            .status(200)
            .json({
                status: 'succes',
                message: 'token sent'
            })
    } catch(err) {
        user.passwordResetToken = undefined;
        user.passwordResetTokenExpiresIn = undefined;
        await user.save({validateBeforeSave: false});

        return next(new GlobalErrorSink("Error sending reset token", 500));
    }
});

export const resetPassword = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const {password, passwordConfirm} = req.body;

    const encryptedToken = crypto
        .createHash('sha256')
        .update(req.params.token)
        .digest('hex')

    const user = await User.findOne({
        passwordResetToken: encryptedToken,
        passwordResetTokenExpiresIn: {$gt: Date.now()}
    });

    if(!user) return next(new GlobalErrorSink("No user found or token is ivalid or expired", 404));

    if(password !== passwordConfirm) return next(new GlobalErrorSink("Passwords do not match", 401));

    user.passwordResetTokenExpiresIn = undefined;
    user.passwordResetToken = undefined;

    user.password = password;

    await user.save({validateBeforeSave: true});

    const updatedToken = tokenCreate(user._id as unknown as string, res);
 
    res
        .status(201)
        .json({
            status: 'success',
            message: "Password has been reset",
            updatedToken,
            user
        });
});


export const changeCurPassowordLoggedIn = catchAsync(async (req:Request, res: Response, next: NextFunction) => {
    
    const {password: curPassword, newPassword, passwordConfirm} = req.body

    //@ts-ignore
    if(!await req.user.comparePasswords(curPassword)) return next(new GlobalErrorSink("Invalid password or something went wrong", 401));

    if(newPassword !== passwordConfirm) return next(new GlobalErrorSink("Passwords do not match", 401));

    //@ts-ignore
    req.user.password = newPassword;

    //@ts-ignore
    await req.user.save({validateBeforeSave: true});

    //@ts-ignore
    const updatedToken = tokenCreate(req.user._id as never as string);

    res
        .status(200)
        .json({
            status: 'success',
            message: "Password updated",
            token: updatedToken
        })

});

export const updateUserData = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const filteredBody = filterBody(req.body, 'fName', 'lName', 'position');

    const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        filteredBody,
        {
            runValidators: true
        }
    );

    if(!updatedUser) return next(new GlobalErrorSink("User not found", 404));

    res
        .status(200)
        .json({
            status: 'success',
            message: 'user updated',
            data: updatedUser
        })
});