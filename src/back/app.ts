import express, {NextFunction, Request, Response} from 'express';
import {errorsController} from "./controllers/errorsController";
import {GlobalErrorSink} from "./utils/GlobalErrorSink";

const cors = require('cors');
const bodyParser = require("body-parser");
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const dompurify = require('dompurify');
const hpp = require('hpp');

const app = express();

const limiter = rateLimit({
    limit: 150,
    windowMs: 15 * 60 * 1000,
    statusCode: 429,
    message: "Too many requests from this IP, please try again in an hour!"
});

// Security for http headers
app.use(helmet());
app.use(cors());
app.use('/api', limiter);

app.use(bodyParser.json({
    limit: '20kb'
}));

app.use(hpp({
    whitelist: ['fname','lname','email','position']
}));

app.use(express.static(`${__dirname}/public`));

const projectRouter = require('./routes/projectRouter');
const userRouter = require('./routes/userRouter');
const commentRouter = require('./routes/commentRouter');

app.use('/api/v1/projects', projectRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/comments', commentRouter);

app.use(morgan('dev'));

app.use('/{*any}', (req:Request, res:Response, next:NextFunction) => {

    next(new GlobalErrorSink(`Can't find path ${req.originalUrl}`, 404));
});

app.use(errorsController);

module.exports = app;