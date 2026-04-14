import { Router } from "express";
import jwt from "jsonwebtoken";
import { IUser } from "../../../shared/types";
import { readFileSync } from "fs";
import { resolve } from "path";
import { isIUser } from "../../../shared/validations";
import { JWT_SECRET } from "../config";

const usersJson = readFileSync(
  resolve(__dirname, "../../../backend/src/db/users.json"),
  "utf-8",
);
const parsed: unknown = JSON.parse(usersJson);

if (!Array.isArray(parsed) || !parsed.every(isIUser)) {
  throw new Error("users.json має невалідну структуру даних");
}

const usersData: IUser[] = parsed;

const authRouter = Router();

authRouter.post("/auth/login", (req, res) => {
  const { email } = req.body as { email?: string };

  if (!email) {
    res.status(400).json({ message: "Email is required" });
    return;
  }

  const user = usersData.find((u) => u.email === email);

  if (!user) {
    res.status(401).json({ message: "User not found" });
    return;
  }

  const token = jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" },
  );

  res.json({ token });
});

export default authRouter;
