import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import foodRouter from './routes/foodRoute.js'
import userRouter from "./routes/userRoute.js";
import  'dotenv/config'
import cartRoute from "./routes/cartRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
// App configuration
const app = express();
const port = 4000;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB connection
connectDB();
app.use("/uploads", express.static("uploads"));
// Mongoose Schema and Model
app.use("/api/food", foodRouter);
app.use('/api/user',userRouter)
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)

// GET route to fetch all records
app.get("/records", async (req, res) => {

});

// Start server
app.listen(port, () => {
  console.log(`Server Started on http://localhost:${port}`);
});
