import { createContext, useContext, useEffect, useState } from "react";
import { getUserData, saveUserData, clearUserData } from "@/utils/storage";
import React from "react";
import axios from "axios";

type AuthContextType = {
  isAuthenticated: boolean;
  user: {
    _id: any; fullName: string; email: string 
} | null;
  Signup: (fullName: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ fullName: string; email: string } | null>(null);

  // Load user from local storage when app starts
  useEffect(() => {
    (async () => {
      const data = await getUserData();
      if (data.name && data.email) {
        setUser({ fullName: data. name, email: data.email });
        setIsAuthenticated(true);
      }
    })();
  }, []);

  // LOGIN function
  const login = async (email: string, password: string) => {
    const res = await axios.post("http://192.168.1.6:5000/user/login", {
      email,
      password,
    });

    const data = res.data; // ✅ no need to use res.data()
    if (data.fullName) {
      await saveUserData(data.fullName, data.email);
      setUser({ fullName: data.fullName, email: data.email });
      setIsAuthenticated(true);
    } else {
      throw new Error(data.message || "Login failed");
    }
  };

  // SIGNUP function
  const Signup = async (fullName: string, email: string, password: string) => {
    const res = await axios.post("http://192.168.1.6:5000/user/signup", {
      fullName,
      email,
      password,
    });

    const data = res.data;
    if (data.fullName) {
      await saveUserData(data.fullName, data.email);
      setUser({ fullName: data.fullName, email: data.email });
      setIsAuthenticated(true);
    } else {
      throw new Error(data.message || "Signup failed");
    }
  };

  // LOGOUT function
  const logout = async () => {
    await clearUserData();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, login, Signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
