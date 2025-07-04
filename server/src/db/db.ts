import mongoose from "mongoose";

export const connectionToDB = async() => {
      try{

        const conn = await mongoose.connect(process.env.MONGO_URL!);
        console.log("MongoDB connected")

      }catch(error){
         console.error('MongoDB connection error hail!');
         process.exit(1)
      }
}