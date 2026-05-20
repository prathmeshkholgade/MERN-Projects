import * as projectService from "../../services/ProjectService.js";
import { validationResult } from "express-validator";
import ExpressError from "../../utils/ExpressError.js";
import User from "../../models/userModel.js";

export const createProject = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ExpressError(400, { errors: errors.array() }));
  }
  const { name } = req.body;
  console.log("user", req.user);
  const loggedInUser = await User.findOne({ email: req.user?.email });
  console.log("loggedInUser", loggedInUser);
  const userId = loggedInUser._id;
  console.log("userId", userId);
  const newProject = await projectService.createProjectService({
    name,
    userId,
  });
  res.status(201).json(newProject);
};
export const getAllProject = async (req, res, next) => {
  const loggedInUser = await User.findOne({ email: req.user.email });
  const allUserProjects = await projectService.getAllProjectByUserid({
    userId: loggedInUser._id,
  });
  return res.status(200).json({ projects: allUserProjects });
};
export const addUserToProject = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    next(new ExpressError(400, { errors: errors.array() }));
  }
  const { projectId, users } = req.body;
  const loggedInUser = await User.findOne({ email: req.user.email });
  const project = await projectService.addUsersToProjects({
    projectId,
    users,
    userId: loggedInUser._id,
  });
  return res.status(200).json({ project });
};
export const getProjectById = async (req, res, next) => {
  const { projectId } = req.params;
  const project = await projectService.getProjectById({ projectId });
  return res.status(200).json({ project });
};
