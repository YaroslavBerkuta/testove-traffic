import { Router } from "express";
import { IUser } from "../../../shared/types";
import { readFileSync } from "fs";
import { resolve } from "path";
import { isIUser } from "../../../shared/validations";
import { authMiddleware } from "../middleware/auth.middleware";

const usersJson = readFileSync(resolve(__dirname, "../db/users.json"), "utf-8");
const parsed: unknown = JSON.parse(usersJson);

if (!Array.isArray(parsed) || !parsed.every(isIUser)) {
  throw new Error("users.json має невалідну структуру даних");
}

const usersData: IUser[] = parsed;

const usersRouter = Router();

usersRouter.get("/users", authMiddleware, (_req, res) => {
  res.json(usersData);
});

export default usersRouter;
