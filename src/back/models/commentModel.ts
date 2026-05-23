import {Schema, model} from 'mongoose';
import {QueryMongoose} from "../controllers/CRUDFactory";

enum Priority {
    high = 'high',
    medium = 'medium',
    low = 'low'
}

export interface iComment {
    text: string;
    user: Schema.Types.ObjectId | string
    project: Schema.Types.ObjectId | string;
    priority?: string;
    commentType?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

// @ts-ignore
const commentSchema = new Schema<iComment>({
    text: {
        type: String,
        required: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    },
    project: {
        type: Schema.Types.ObjectId,
        ref: 'Project'
    },
    priority: {
        type: String,
        default: Priority.low
    },
    commentType: {
        type: String,
        enum: {
          values: ['uc', 'sa', 'ad'],
          message: "Invalid comment type"
        },
        default: 'uc'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date
    }
});

// commentSchema.virtual('userOfComment', {
//     ref: 'User',
//     foreignField: 'comment',
//     localField: '_id'
// })

commentSchema.pre<QueryMongoose>(/^find/, function() {
   this
       // .populate({
       //     path: 'user',
       //     select: 'fullName'
       // })
       .populate({
           path: 'project',
           select: 'projectName'
       })
       .populate({
            path: 'user',
            select: 'fullName'
        })
});

// @ts-ignore
export const Comment = model<iComment>("Comment", commentSchema);