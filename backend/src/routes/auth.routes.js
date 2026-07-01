const { register, login } = require("../controllers/auth.controller");
const { validateRegister } = require("../validators/auth.validator");

const authRouter = require("express").Router();

authRouter.post("/register", validateRegister, register);
authRouter.post("/login", login);

module.exports = authRouter;