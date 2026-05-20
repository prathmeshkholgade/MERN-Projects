import jwt from "jsonwebtoken";
import ExpressError from "../utils/ExpressError.js";
import redisClient from "../services/redisService.js";
export const authUser = async (req, res, next) => {
  try {
    const token = req.cookies.token || req.headers.authorization.split(" ")[1];

    if (!token) {
      return next(new ExpressError(404, "Unauthorized user"));
    }
    const isBlackListed = await redisClient.get(token);
    if (isBlackListed) {
      res.cookie("token", "");
      return next(new ExpressError(404, "Unauthorized user"));
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decode;
    next();
  } catch (err) {
    console.log(err);
    return next(new ExpressError(401, "Invalid or expired token"));
  }
};
