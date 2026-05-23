const app = require('./app');
const path = require('path');
const env = require('dotenv');
const mongoose = require('mongoose');

env.config({
    path: path.resolve(`${__dirname}`, "..", "..", ".env")
});

mongoose.connect(process.env.DB_LOCAL);


const PORT = process.env.PORT || 3001;

const server = app.listen(PORT, () => {
    console.log(`Listening on the port ${PORT}`);
});

export {};