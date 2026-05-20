import Project from "../models/projectModel.js";
import ExpressError from "../utils/ExpressError.js";

export const createProjectService = async ({ name, userId }) => {
  if (!name) {
    throw new ExpressError(404, "Name is required");
  }
  if (!userId) {
    throw new ExpressError(404, "User is required");
  }
  const project = await Project.create({ name, users: [userId] });
  return project;
};
export const getAllProjectByUserid = async ({ userId }) => {
  if (!userId) {
    throw new ExpressError(404, "UserId is required");
  }
  const allUserProjects = await Project.find({ users: userId });
  return allUserProjects;
};
export const addUsersToProjects = async ({ projectId, users, userId }) => {
  if (!projectId && !users) {
    throw new ExpressError(404, "ProjectId and users is required");
  }
  if (!userId) {
    throw new ExpressError(404, "UserId is required");
  }
  const project = await Project.findOne({
    _id: projectId,
    users: userId,
  });
  if (!project) {
    throw new ExpressError(404, "User not belong to this project");
  }
  const updatedProject = await Project.findOneAndUpdate(
    {
      _id: projectId,
    },
    {
      $addToSet: {
        users: {
          $each: users,
        },
      },
    },
    {
      new: true,
    }
  );

  return updatedProject;
};
export const getProjectById = async ({ projectId }) => {
  if (!projectId) {
    throw new ExpressError(404, "ProjectId is required");
  }
  const project = await Project.findOne({ _id: projectId }).populate("users");
  return project;
};
