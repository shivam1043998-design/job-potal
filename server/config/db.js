
import mongoose from "mongoose";

//function to connect to the mongoDb database

const connectDB =  async () => {

    mongoose.connection.on('connected',()=> console.log('connected to database'))

    await mongoose.connect(`${process.env.MONGODB_URI}/job-potal`)
    
} 

export default connectDB