import { Router } from "express";
// import * as userController from "../../controllers/user/user";
import * as userController from "../../controllers/user/user.js";
import { body } from "express-validator";
import wrapAsync from "../../utils/wrapAsync.js";
import { authUser } from "../../middleware/authMiddleware.js";
const router = Router();

router.post(
  "/register",
  body("email").isEmail().withMessage("email must be valid"),
  body("password")
    .isLength({ min: 3 })
    .withMessage("password must be at least 3 charactors"),
  wrapAsync(userController.userCreateController)
);
router.post(
  "/login",
  body("email").isEmail().withMessage("email must be valid"),
  body("password")
    .isLength({ min: 3 })
    .withMessage("password must be at least 3 charactors"),
  //   userController.loginController
  wrapAsync(userController.loginController)
);
router.get("/profile", authUser, userController.ProfileController);
router.get("/logout", authUser, wrapAsync(userController.logoutController));

router.get("/all", authUser, userController.allUser);

export default router;
