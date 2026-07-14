import express from "express"
import morgan from "morgan";
import todoRouter from "./src/Router/todoRouter.js";
import dotenv from "dotenv";

dotenv.config();
const port = process.env.PORT;

const app = express()
app.use(morgan("dev"));
app.use(express.json());
app.use("/api/v1/todos", todoRouter);

app.listen(port);