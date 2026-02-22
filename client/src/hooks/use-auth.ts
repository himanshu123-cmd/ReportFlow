import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { User, insertUserSchema, loginSchema } from "@shared/schema";
import { z } from "zod";
import { useLocation } from "wouter";

// Type definitions for Auth Context
type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (data: z.infer<typeof loginSchema>) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
};

// Create Context
const AuthContext = createContext<AuthContextType | null>(null);

// Storage Key
const TOKEN_KEY = "reportflow_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem(TOKEN_KEY));
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  // Fetch current user
  const { data: user, isLoading, isError } = useQuery({
    queryKey: ["/api/auth/me"],
    queryFn: async () => {
      if (!token) return null;
      
      const res = await fetch(api.auth.me.path, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.status === 401) {
        logout();
        return null;
      }
      
      if (!res.ok) throw new Error("Failed to fetch user");
      return await res.json();
    },
    enabled: !!token,
    retry: false,
  });

  // Login Mutation
  const loginMutation = useMutation({
    mutationFn: async (data: z.infer<typeof loginSchema>) => {
      const res = await fetch(api.auth.login.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Login failed");
      }
      
      return await res.json();
    },
    onSuccess: (data) => {
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      queryClient.setQueryData(["/api/auth/me"], data.user);
      setLocation("/");
    },
  });

  // Register Mutation
  const registerMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch(api.auth.register.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Registration failed");
      }
      
      return await res.json();
    },
    onSuccess: (data) => {
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      queryClient.setQueryData(["/api/auth/me"], data.user);
      setLocation("/");
    },
  });

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    queryClient.setQueryData(["/api/auth/me"], null);
    setLocation("/auth");
  };

  return (
    <AuthContext.Provider value={{
      user: user ?? null,
      isLoading,
      login: loginMutation.mutateAsync,
      register: registerMutation.mutateAsync,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook to use auth
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// Helper to get token for other requests
export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}
