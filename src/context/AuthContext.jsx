import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import api, { formatApiError } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  // Load user from localStorage on app start
  useEffect(() => {
    const storedUser = localStorage.getItem("qpr_user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(false);
    }

    setReady(true);
  }, []);

  // Login
  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("qpr_token", data.token);
    localStorage.setItem("qpr_user", JSON.stringify(data));

    setUser(data);

    return data;
  };

  // Register
  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);

    localStorage.setItem("qpr_token", data.token);
    localStorage.setItem("qpr_user", JSON.stringify(data));

    setUser(data);

    return data;
  };

  const updateProfile = async (payload) => {
    const { data } = await api.put("/users/me", payload);
    const { token, ...updatedUser } = data;

    if (!token) {
      throw new Error("Profile update response did not include an authentication token");
    }

    localStorage.setItem("qpr_token", token);
    localStorage.setItem("qpr_user", JSON.stringify(updatedUser));
    setUser(updatedUser);

    return updatedUser;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("qpr_token");
    localStorage.removeItem("qpr_user");

    setUser(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        ready,
        login,
        register,
        updateProfile,
        logout,
        formatApiError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);