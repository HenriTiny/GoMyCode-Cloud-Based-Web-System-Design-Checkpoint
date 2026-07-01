const { getAllUsers, getUserById, updateUser, deleteUser } = require("../controllers/user.controller");
const { protect, authorize } = require("../middlewares/auth.middleware");
const { validateUserUpdate } = require("../validators/user.validator");

const userRouter = require("express").Router();

userRouter.get("/", protect, authorize("admin"), getAllUsers);
userRouter.get("/:id", protect, getUserById);
userRouter.put("/:id", protect, validateUserUpdate, updateUser);
userRouter.delete("/:id", protect, deleteUser);

module.exports = userRouter;