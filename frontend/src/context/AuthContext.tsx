
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import { apiRequest } from "../services/api";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "customer" | "kitchen" | "admin";
}

interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("mealmind_user");

    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser) as User;
    } catch {
      localStorage.removeItem("mealmind_user");
      localStorage.removeItem("mealmind_token");
      return null;
    }
  });

  // LOGIN
  const login = async (email: string, password: string) => {
    const response = await apiRequest<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: email.trim(),
        password,
      }),
    });

    localStorage.setItem("mealmind_token", response.token);
    localStorage.setItem("mealmind_user", JSON.stringify(response.user));

    setUser(response.user);
  };

  // REGISTER
  // Registration does not automatically log in the customer.
  const register = async (
    name: string,
    email: string,
    password: string
  ) => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      throw new Error("Please complete all required fields.");
    }

    if (password.length < 8) {
      throw new Error("Password must contain at least 8 characters.");
    }

    await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        password,
      }),
    });
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("mealmind_token");
    localStorage.removeItem("mealmind_user");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
