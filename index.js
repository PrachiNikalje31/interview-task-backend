import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./src/routes/authRoutes.js";
import db from "./src/config/db.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", router);

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
