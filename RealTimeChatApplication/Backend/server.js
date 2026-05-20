import "dotenv/config";
import http from "http";
import app from "./app.js";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import ExpressError from "./utils/ExpressError.js";
import Project from "./models/projectModel.js";
import mongoose from "mongoose";
console.log();
const port = process.env.PORT;
const server = http.createServer(app);

const io = new Server(server, { cors: { origin: "*" } });

io.use(async (socket, next) => {
  try {
    const token =
      socket.handshake.auth?.token ||
      socket.handshake.headers.authorization?.split(" ")[1];
    const projectId = socket.handshake?.query?.projectId;
    console.log("query", JSON.stringify(socket.handshake?.query.projectId));
    console.log("project id console", projectId);
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return next(new ExpressError(404, "invalid id"));
    }
    socket.Project = await Project.findById(projectId);
    if (!token) {
      return next(new ExpressError(505, "Authentication Error"));
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      return next(new ExpressError(505, "Authentication Error"));
    }
    socket.user = decoded;
    next();
  } catch (err) {
    console.log(err);
  }
});

io.on("connection", (socket) => {
  console.log("a user connected");
  // console.log(socket);

  socket.roomId = socket?.Project._id.toString();

  console.log(socket.roomId);
  socket.join(socket.roomId);

  socket.on("project-message", (data) => {
    
    console.log(data);
    socket.broadcast.to(socket?.roomId).emit("project-message", data);
  });


  socket.on("event", (data) => {});
  socket.on("disconnect", () => {});
});

server.listen(port, () => {
  console.log(`server is running on ${port}`);
});
