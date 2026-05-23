import { Schema, model } from 'mongoose';
import {User, iUser} from "./userModel";


interface iProject {
    projectName: string;
    active: boolean;
    description: string;
    priority: number;
    personnel: {
        manager: string | {},
        team: [{
            name: string;
            role: string;
        }]
    }
    location?: {
        type: {
            type: string;
            default: 'Point';
            enum: ['Point'];
        },
        coordinates?: number[];
        address?: string;
        description?: string;
        country?: string;
        city?: string;
    };
    locations: [{
        type: string
        coordinates: number[];
        address?: string;
        description?: string;
    }];
    projectManager?: string | Object;
    createdAt: Date;
    updatedAt?: Date;
}

// @ts-ignore
const projectSchema = new Schema<iProject>({
    projectName: {
        type: String,
        required: true,
        unique: true
    },
    active: {
        type: Boolean,
        default: true
    },
    description: {
        type: String,
        min: [5, 'Description must be at least 5 characters long'],
        max: [500, 'Description must be at most 500 characters long']
    },
    priority: {
      type: Number,
      default: 0,
    },
    personnel: {
        manager: String || Object,
        team: [{
            name: String,
            role: {
                type: String
            }
        }]
    },
    location: {
      type: {
        type: String,
        default: 'Point',
        enum: ['Point']
      },
      coordinates: {
          type: [Number]
      },
      address: String,
      description: String,
      country: String,
      city: String
    },
    locations: [
        {
            type: {
                type: String,
                default: 'Point',
                enum: ['Point']
            },
            coordinates: {
                type: [Number]
            },
            address: String,
            description: String
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date
    }
}, {
    toJSON: {
        virtuals: true
    },
    toObject: {
        virtuals: true
    }
});

// projectSchema.pre('save', async function() {
//
//     this.personnel.manager = await User.findById(this.personnel.manager) as iUser;
//
// });

//@ts-ignore
projectSchema.virtual('projectManager', {
    ref: 'User',
    foreignField: 'projects/manager',
    localField: '_id'
})

//@ts-ignore
export const Project = model<iProject>("Project", projectSchema);