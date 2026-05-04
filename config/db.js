import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect('mongodb+srv://omjyotiprakash:Msdhoni07@cluster0.zikrn6q.mongodb.net/food-del').then(()=>console.log("DB Connected"))
}
