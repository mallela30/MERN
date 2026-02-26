import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import route from './routes/userRoute.js';
import cors from 'cors';
import passport from './controller/auth.js';

const app=express();
app.use(cors()); 
dotenv.config();
app.use(bodyParser.json());

//middleware
const logRequest=(req,res,next)=>{
  console.log(`${new Date().toLocaleString()} request made`);
  next();
}

app.use(logRequest);
app.use(passport.initialize());
const localAuthMiddleware=passport.authenticate('local',{session:false});
const Port=process.env.PORT||7000;
const Mongo=process.env.MONGO_URL;

mongoose.
connect(Mongo)
.then(()=>{
  console.log("DB connected successfully");
  app.listen(Port,()=>{
    console.log(`server is running on port ${Port}`);
  })
})
.catch((err)=>{
  console.log(err);
})

app.use('/api',route);