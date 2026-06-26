import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import './config/instrument.js'

import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/db.js'
import * as Sentry from "@sentry/node";
import { clerkWebhooks } from "./controllers/webhooks.js";

//initialize Express
 const app = express()

 //connect to database 
 await connectDB()

 //middlewares 
 app.use(express.json())
 app.use(cors())

 // Routes
 app.get('/',(req,res)=>{
    res.send('API working')
 })
 app.get("/debug-sentry", (req, res) => {
  throw new Error("My first Sentry error!");
});

app.post('/webhooks',clerkWebhooks)

 //PORT
 const PORT = process.env.PORT || 6000

 Sentry.setupExpressErrorHandler(app);

 app.listen(PORT , ()=>{
     console.log(`server is running on ${PORT}`)
 })