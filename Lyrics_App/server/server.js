import express from 'express';
import dotenv from 'dotenv';
import path from "path";

import logger from "./middleware/logger.js";
import errorHandler from './middleware/error.js';
import notFound from './middleware/notFound.js';

import Books from "./routes/bookroutes.js";

dotenv.config();
const PORT= process.env.PORT;

const app = express();

//body parser middleware
app.use(express.json());
app.use(express.urlencoded({extended:false}));


//logger middleware
app.use(logger);


app.get('/',(req, res)=>{
    res.status(200).send(`Welcome to "Songs Book"`);
});

app.use("/books", Books);

//API not found
app.use(notFound)

//error handler
app.use(errorHandler);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})