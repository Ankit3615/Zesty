import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoutes.js";
import userRouter from "./routes/userRoute.js";
import 'dotenv/config'
import path from "path";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
// app config
const app = express();
const port = 4000;

// ✅ middleware
app.use(cors()); // 🔥 FIX 1: cors enable
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ db connection
connectDB();

// ✅ static folder (images)
app.use("/images", express.static("uploads")); // 🔥 FIX 2 (clear & standard)
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)

// ✅ api endpoints
app.use("/api/food", foodRouter);
app.use("/api/order", orderRouter);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
