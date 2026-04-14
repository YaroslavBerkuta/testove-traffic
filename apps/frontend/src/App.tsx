import { useCallback, useEffect, useState } from "react";
import { api, TOKEN_KEY, type ApiError } from "./api";
import { IUser } from "@shared/types";
import { UsersTable } from "./components/UsersTable";
import { LoginForm } from "./components/LoginForm";

export default function App() {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY),
  );
  const [users, setUsers] = useState<IUser[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUsers(null);
    setError(null);
  };

  const handleLogin = (newToken: string) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
    setError(null);
  };

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get<IUser[]>("/users");
      setUsers(res.data);
    } catch (e) {
      setUsers(null);
      const err = e as ApiError;
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setError(err.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchData();
    }
  }, [token, fetchData]);

  if (!token) {
    return (
      <div>
        <h1>Users</h1>
        <LoginForm onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div>
      <h1>Users</h1>
      <button onClick={handleLogout}>Logout</button>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && !error && users && users.length === 0 && <p>No users</p>}
      {!loading && !error && users && users.length > 0 && (
        <UsersTable users={users} />
      )}
    </div>
  );
}
