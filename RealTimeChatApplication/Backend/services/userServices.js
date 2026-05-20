import User from "../models/userModel.js";
import ExpressError from "../utils/ExpressError.js";

export const createUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new ExpressError(404, "email and password ar required");
  }
  const hasedPassword = await User.hashPassword(password);
  const user = await User.create({ email: email, password: hasedPassword });
  return user;
};
export const allUser = async ({ userId }) => {
  const allUser = await User.find({ _id: { $ne: userId } });
  return allUser;
};
