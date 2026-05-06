import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://sankits048_db_user:6Xu2si9qG2KblO5y@cluster0.ha5ckn1.mongodb.net/?appName=Cluster0').then(()=>console.log("DB Connected"));
}


  