import { Role } from "../enums/role.enum";

export interface IUser {
  id: number;
  name: string;
  email: string;
  role: Role;
}
