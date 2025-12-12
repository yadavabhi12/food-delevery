
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import foodRouter from './routes/foodRoute.js'

// App configuration
const app = express();
const port = 4000;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB connection
connectDB();

app.use("/api/food", foodRouter);

// GET route to fetch all records
app.get("/records", async (req, res) => {

});

// Start server
app.listen(port, () => {
  console.log(`Server Started on http://localhost:${port}`);
});
