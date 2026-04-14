import React from "react";
import { IUser } from "@shared/types";

interface IProps {
  user: IUser;
}

export const UsersTableRow = ({ user }: IProps) => {
  return (
    <tr>
      <td style={{ border: "1px solid #ddd", padding: 8 }}>{user.id}</td>
      <td style={{ border: "1px solid #ddd", padding: 8 }}>{user.name}</td>
      <td style={{ border: "1px solid #ddd", padding: 8 }}>{user.email}</td>
      <td style={{ border: "1px solid #ddd", padding: 8 }}>{user.role}</td>
    </tr>
  );
};
