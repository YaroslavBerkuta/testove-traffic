import { IUser } from "../types";
import { Role } from "../types/enums/role.enum";

export const isIUser = (value: unknown): value is IUser => {
  if (typeof value !== "object" || value === null) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.id === "number" &&
    typeof obj.name === "string" &&
    typeof obj.email === "string" &&
    Object.values(Role).includes(obj.role as Role)
  );
};
