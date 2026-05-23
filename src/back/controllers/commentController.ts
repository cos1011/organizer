import { createDoc, findAllDocs, updateDocById } from "./CRUDFactory";
import {Request, Response, NextFunction} from "express";
import { Comment } from '../models/commentModel';
import {iComment} from "../models/commentModel";
import {User} from "../models/userModel";
import {catchAsync} from "../utils/catchAsync";
import {GlobalErrorSink} from "../utils/GlobalErrorSink";

const makeComment = createDoc(Comment);
export const updateCommentById = updateDocById(Comment);


export const findAllComments = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    let filter = {};

    if(req.params.userid) filter = {user: req.params.userid};

    const comments = await Comment.find(filter);

    res
        .status(200)
        .json({
            status: 'success',
            comments: comments.length,
            data: comments
        })

});

export const getComment = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const comment = await Comment.findById(req.params.id);

    res
        .status(200)
        .json({
            status: 'success',
            data: comment
        })
});

export const createComment =  catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.userid;

    if(!id) return next(new GlobalErrorSink("User id is required", 401));

    const {text, projectid, user} = req.body;

    if(!text || !projectid || !user) return next(new GlobalErrorSink("Insufficient data provided to create a comment", 401));

    //@ts-ignore
    if(!req.user) return next(GlobalErrorSink("login to leave a comment"));

    const fetchUserFromDB = await User.findById(id);

    if(!fetchUserFromDB) return next(new GlobalErrorSink("User not found", 401));

    //@ts-ignore
    console.log(fetchUserFromDB._id, req.user._id.toString() === fetchUserFromDB._id.toString());

    //@ts-ignore
    console.log(req.user._id)

    //@ts-ignore
    if(fetchUserFromDB._id.toString() !== req.user._id.toString()) return next(GlobalErrorSink('Authorization failed', 401));


    // implement reset token and log out user & update alert user of unauthorized access along with server & store meta

    const newComment: iComment = await Comment.create({
        text,
        user: id,
        project: projectid
    })

    //@ts-ignore
    fetchUserFromDB.comments.push(newComment._id);

    await fetchUserFromDB.save()

    res
        .status(201)
        .json({
            status: 'success',
            data: newComment
        })
});