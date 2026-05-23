import { createDoc, findAllDocs, updateDocById } from "./CRUDFactory"
import {catchAsync} from "../utils/catchAsync";
import { Project } from "../models/projectModel"
import {NextFunction, Request, Response} from "express";

export const createProject = createDoc(Project);
export const findAllProjects = findAllDocs(Project);
export const getProject = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const project = await Project.findById(req.params.id);

    res
        .status(200)
        .json({
            status: 'success',
            data: project
        })
});
export const updateProject = updateDocById(Project);

export {}