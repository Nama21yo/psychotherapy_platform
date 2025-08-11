import express from "express";
import dotenv from "dotenv";
import therapistRouter from "./router/therapist.router";

dotenv.config({ path: "./src/.env" });
const app = express();
app.use(express.json());

app.use("/api/v1/therapist", therapistRouter);

app.listen(1234, () => {
  console.log("Server running");
});

//
