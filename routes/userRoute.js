import express from "express";
import { getUsers } from "../controllers/userController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const userRouter = express.Router();

userRouter.get("/", verifyToken, getUsers);

export default userRouter;