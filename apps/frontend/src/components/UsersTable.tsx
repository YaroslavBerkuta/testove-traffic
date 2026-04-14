import React from "react";
import { IUser } from "@shared/types";
import { UsersTableRow } from "./UsersTableRow";

type UsersTableProps = {
  users: IUser[];
};

export function UsersTable({ users }: UsersTableProps) {
  return (
    <table style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th
            style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}
          >
            ID
          </th>
          <th
            style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}
          >
            Имя
          </th>
          <th
            style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}
          >
            Email
          </th>
          <th
            style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}
          >
            Роль
          </th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <UsersTableRow key={u.id} user={u} />
        ))}
      </tbody>
    </table>
  );
}
