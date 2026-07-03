import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import './config/instrument.js'

import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/db.js'
import * as Sentry from "@sentry/node";
import { clerkWebhooks } from "./controllers/webhooks.js";
import companyRoutes from './routes/companyRoutes.js'
import connectCloudinary from "./config/cloudinary.js";
import jobRoutes from './routes/jobRoutes.js'
import userRoutes from './routes/userRoutes.js'
import{clerkMiddleware} from '@clerk/express'

//initialize Express
 const app = express()

 //connect to database 
 await connectDB()
 await connectCloudinary()

 app.post(
  "/webhooks",
  express.raw({ type: "application/json" }),
  clerkWebhooks
);

 //middlewares 
 app.use(express.json());
 app.use(express.urlencoded({ extended: true }));
 app.use(cors())
 app.use(clerkMiddleware())

 // Routes
 app.get('/',(req,res)=>{
    res.send('API working')
 })
 app.get("/debug-sentry", (req, res) => {
  throw new Error("My first Sentry error!");
});


app.use('/api/company' , companyRoutes)

app.use('/api/jobs' , jobRoutes)

app.use('/api/users' , userRoutes)


 //PORT
 const PORT = process.env.PORT || 5000

 Sentry.setupExpressErrorHandler(app);

 app.listen(PORT , ()=>{
     console.log(`server is running on ${PORT}`)
 })