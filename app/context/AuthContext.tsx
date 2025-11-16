"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "admin" | "manager" | "member";
export type Region = "India" | "America" | "Global";

export interface User {
  id: string; // MongoDB ObjectId from database
  name: string;
  email: string;
  role: UserRole;
  region: Region;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, name: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  canCheckout: () => boolean;
  canCancelOrder: () => boolean;
  canUpdatePayment: () => boolean;
  getUserRegion: () => Region;
  isAdmin: () => boolean;
  isManager: () => boolean;
  isMember: () => boolean;
}

// Demo user accounts as per requirements
export const DEMO_USERS: User[] = [
  {
    id: "1",
    name: "Nick Fury",
    email: "nick.fury@shield.com",
    role: "admin",
    region: "Global",
  },
  {
    id: "2",
    name: "Captain Marvel",
    email: "captain.marvel@shield.com",
    role: "manager",
    region: "India",
  },
  {
    id: "3",
    name: "Captain America",
    email: "captain.america@shield.com",
    role: "manager",
    region: "America",
  },
  {
    id: "4",
    name: "Thanos",
    email: "thanos@shield.com",
    role: "member",
    region: "India",
  },
  {
    id: "5",
    name: "Thor",
    email: "thor@shield.com",
    role: "member",
    region: "India",
  },
  {
    id: "6",
    name: "Travis",
    email: "travis@shield.com",
    role: "member",
    region: "America",
  },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("eatzy_user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, name: string): Promise<boolean> => {
    // Find user in demo users first (for validation)
    const foundUser = DEMO_USERS.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.name.toLowerCase() === name.toLowerCase()
    );

    if (foundUser) {
      try {
        // Save/update user login in database
        const response = await fetch('/api/users/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: foundUser.email,
            name: foundUser.name,
            role: foundUser.role,
            region: foundUser.region,
          }),
        });

        const data = await response.json();

        if (data.success && data.user) {
          // Use database ID
          const userWithDbId = {
            ...foundUser,
            id: data.user.id, // MongoDB ObjectId
          };
          
          setUser(userWithDbId);
          setIsAuthenticated(true);
          localStorage.setItem("eatzy_user", JSON.stringify(userWithDbId));
          return true;
        }
      } catch (error) {
        console.error('Login error:', error);
        // Fallback to local auth if API fails
        setUser(foundUser);
        setIsAuthenticated(true);
        localStorage.setItem("eatzy_user", JSON.stringify(foundUser));
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("eatzy_user");
  };

  // RBAC Functions
  const canCheckout = (): boolean => {
    if (!user) return false;
    // Admin and Manager can checkout, Member cannot
    return user.role === "admin" || user.role === "manager";
  };

  const canCancelOrder = (): boolean => {
    if (!user) return false;
    // Admin and Manager can cancel orders, Member cannot
    return user.role === "admin" || user.role === "manager";
  };

  const canUpdatePayment = (): boolean => {
    if (!user) return false;
    // Only Admin can update payment methods
    return user.role === "admin";
  };

  const getUserRegion = (): Region => {
    return user?.region || "Global";
  };

  const isAdmin = (): boolean => user?.role === "admin";
  const isManager = (): boolean => user?.role === "manager";
  const isMember = (): boolean => user?.role === "member";

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated,
        canCheckout,
        canCancelOrder,
        canUpdatePayment,
        getUserRegion,
        isAdmin,
        isManager,
        isMember,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

