import express from "express";
import morgan from "morgan";
import connect from "./config/db.js";
import userRouter from "./routes/userRoutes/userRoutes.js";
import projectRoutes from "./routes/projectRoutes/projectRoutes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
connect();
const app = express();
app.use(cors());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/users", userRouter);
app.use("/", projectRoutes);
app.get("/", (req, res) => {
  res.send("hello word");
});

app.use((err, req, res, next) => {
  let { status = 500, message = "something went wrong" } = err;
  res.status(status).send(message);
});
export default app;
