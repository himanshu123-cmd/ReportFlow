import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { getAuthToken } from "./use-auth";

const authFetch = async (url: string) => {
  const token = getAuthToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
};

export function useAgency() {
  return useQuery({
    queryKey: [api.agencies.get.path],
    queryFn: () => authFetch(api.agencies.get.path),
  });
}

export function useSubscription() {
  return useQuery({
    queryKey: [api.subscriptions.get.path],
    queryFn: () => authFetch(api.subscriptions.get.path),
  });
}

export function useUsers() {
  return useQuery({
    queryKey: [api.users.list.path],
    queryFn: () => authFetch(api.users.list.path),
  });
}
