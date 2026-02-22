import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { getAuthToken } from "./use-auth";
import { InsertClient } from "@shared/schema";

// Helper for authenticated fetch
const authFetch = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const headers = {
    ...options.headers,
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "API Request Failed");
  }
  return res.json();
};

export function useClients() {
  return useQuery({
    queryKey: [api.clients.list.path],
    queryFn: () => authFetch(api.clients.list.path),
  });
}

export function useCreateClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: InsertClient) => 
      authFetch(api.clients.create.path, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.clients.list.path] });
    },
  });
}

export function useUpdateClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Partial<InsertClient>) => {
      const url = buildUrl(api.clients.update.path, { id });
      return authFetch(url, {
        method: "PUT",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.clients.list.path] });
    },
  });
}

export function useDeleteClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => {
      const url = buildUrl(api.clients.delete.path, { id });
      return authFetch(url, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.clients.list.path] });
    },
  });
}
