import { app } from "./src/app.js";
import connectDB from "./src/config/db.js";
import express from "express";
import userRoutes from "./src/routes/user.routes.js"

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB Connect
connectDB();

app.use("/api/v1/auth",userRoutes)

// Start Server
app.listen(PORT, () => {
  console.log(`App is listening on ${PORT} 🚀`);
});