import { Router } from "express";
import * as projectController from "../../controllers/project/project.js";
import { body } from "express-validator";
import wrapAsync from "../../utils/wrapAsync.js";
import { authUser } from "../../middleware/authMiddleware.js";
const router = Router();

router.post(
  "/create",
  authUser,
  body("name").isString().withMessage("name is required"),
  wrapAsync(projectController.createProject)
);
router.get("/all", authUser, wrapAsync(projectController.getAllProject));

router.put(
  "/add-user",
  authUser,
  body("projectId").isString().withMessage("Project ID is required"),
  body("users")
    .isArray({ min: 1 })
    .withMessage("Users must be an array of strings")
    .bail()
    .custom((users) => users.every((user) => typeof user === "string"))
    .withMessage("Each user must be a string"),
  wrapAsync(projectController.addUserToProject)
);
router.get(
  "/get-project/:projectId",
  authUser,
  wrapAsync(projectController.getProjectById)
);

export default router;
