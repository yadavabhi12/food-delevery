
import { mongoose } from "mongoose";
 const connectDB=()=>{
    const mongoURI = "mongodb+srv://Abhi:wolvorine@cluster0.twiod.mongodb.net/food-del";
mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB Connected "))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

}

export default connectDB