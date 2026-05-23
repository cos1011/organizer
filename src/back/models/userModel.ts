import {Schema, model} from 'mongoose';
import {QueryMongoose} from "../controllers/CRUDFactory";

const validator = require('validator');
const bcrypt = require('bcrypt');
const slugify = require('slugify');
const crypto = require('crypto');

export interface iUser {
    fName: string;
    lName: string;
    fullName: string;
    slug: string;
    email: string;
    password: string;
    passwordConfirm: string | undefined;
    isActive: boolean;
    role: string;
    position: string;
    projects?: string[];
    comments?: string;
    createdAt: Date;
    updatedAt?: Date;
    comparePasswords: Function;
    wasPasswordChanged: Function;
    passwordChangedAt: Date | number;
    passwordResetToken: string | undefined;
    passwordResetTokenExpiresIn: Date | undefined;
    resetPasswordToken: Function;
}

// @ts-ignore
const userSchema = new Schema<iUser>({
    fName: {
        type: String,
        required: true
    },
    lName: {
        type: String,
        required: true
    },
    fullName: {
        type: String
    },
    slug: {
        type: String,
        unique: true,
    },
    email: {
        type: String,
        validate: validator.isEmail
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    passwordConfirm: {
        type: String,
        validate: {
            validator: function (this:iUser, value:string) {
                return this.password === value
            },
            message: "Passwords do not match"
        }
    },
    isActive: {
        type: Boolean,
        default: true
    },
    role: {
        type: String,
        enum: {
            values: ['admin', 'user', 'manager'],
            message: 'Invalid role'
        }
    },
    position: {
        type: String,
        enum: {
            values: ['developer', 'designer', 'manager', 'CEO'],
            message: 'Invalid position'
        }
    },
    projects: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Project'
        }
    ],
    comments: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Comment'
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date
    },
    passwordChangedAt: {
        type: Date || Number
    },
    passwordResetToken: {
        type: String || undefined
    },
    passwordResetTokenExpiresIn: {
        type: Date || undefined
    }
},
{
    toJSON: {
        virtuals: true
    },
    toObject: {
        virtuals: true
    }
});

userSchema.pre("save", async function() {
    if(this.isNew) {
        this.fullName = `${this.fName} ${this.lName}`;
        this.slug = slugify(`${this.fullName} ${this.role}`, {lower: true});
        this.password = await bcrypt.hash(this.password, 12);
        console.log("New model password is hashed")
    }

    this.passwordConfirm = undefined;
});

userSchema.pre('save', async function() {


    if(this.isModified('password') && !this.isNew) {
        
        this.password = await bcrypt.hash(this.password, 12);
        this.passwordConfirm = undefined;

        this.passwordChangedAt = Date.now() - 1000;
    }
    
    this.passwordConfirm = undefined;
});

userSchema.pre<QueryMongoose>(/^find/, function() {
   this.find({isActive: true})
});

userSchema.pre<QueryMongoose>(/^findOne/, function() {
    this
        .populate({
        path: 'projects',
        select: 'projectName description'
    });
});

userSchema.methods.comparePasswords = async function(candidatePassword: string) {

    const isValid = await bcrypt.compare(candidatePassword, this.password);

    return isValid;

};

userSchema.methods.wasPasswordChanged = function(JWTTimeStamp:number) {

    if(this.passwordChangedAt) {
        const passwordChangedTime = this.passwordChangedAt.getTime() / 1000;

        return JWTTimeStamp<passwordChangedTime
    }

    return false;
};

userSchema.methods.resetPasswordToken = function() {
    const resetToken = crypto.randomBytes(32).toString('hex');

    this.passwordResetToken = crypto
        .createHash('sha256')
        .update(resetToken)
        .digest('hex')


    this.passwordResetTokenExpiresIn = Date.now() + 15 * 60 * 1000;

    return resetToken;
};


//@ts-ignore
export const User = model<iUser>("User", userSchema);