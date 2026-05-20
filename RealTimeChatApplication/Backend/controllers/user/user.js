import User from "../../models/userModel.js";
import * as userServices from "../../services/userServices.js";
import { validationResult } from "express-validator";
import ExpressError from "../../utils/ExpressError.js";
import redisClient from "../../services/redisService.js";

export const userCreateController = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ExpressError(404, { errors: errors.array() }));
  }
  const user = await userServices.createUser(req.body);
  const token = await user.generateToken();
  // res.cookies("token", token, { httpOnly: true });
  delete user._doc.password;
  res.status(200).json({ user, token });
};
export const loginController = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ExpressError(404, { errors: errors.array() }));
  }
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(new ExpressError(401, "invalid credentials"));
  }
  const isMatch = await user.isValidPassword(password);
  if (!isMatch) {
    return next(new ExpressError(401, "invalid credentials"));
  }
  const token = await user.generateToken();
  delete user._doc.password;
  // res.cookies("token", token, { httpOnly: true });
  res.status(200).json({ user, token });
};
export const ProfileController = async (req, res, next) => {
  res.status(200).json({ user: req.user });
};
export const logoutController = async (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization.split(" ")[1];
  redisClient.set(token, "logout", "EX", 60 * 60 * 24);
  res.status(200).json({ message: "logout successfully" });
};

export const allUser = async (req, res, next) => {
  const loggedInUser = await User.findOne({ email: req.user.email });
  const allUser = await userServices.allUser({ userId: loggedInUser._id });
  res.status(200).json({ users: allUser });
};
