import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchRoutes, fetchRoute, createRoute, updateRoute, deleteRoute } from "../services/storage";
import { Route } from "../types";

export const queryKeys = {
  routes: ['routes'] as const,
  route: (id: string) => ['routes', id] as const,
};

export function useRoutes() {
  return useQuery({
    queryKey: queryKeys.routes,
    queryFn: fetchRoutes,
  });
}

export function useRoute(id: string) {
  return useQuery({
    queryKey: queryKeys.route(id),
    queryFn: () => fetchRoute(id),
    enabled: !!id,
  });
}

export function useCreateRoute() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createRoute,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.routes });
    },
  });
}

export function useUpdateRoute() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: Partial<Route> & { id: string }) => updateRoute(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.routes });
      queryClient.invalidateQueries({ queryKey: queryKeys.route(data.id) });
    },
  });
}

export function useDeleteRoute() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteRoute,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.routes });
    },
  });
}
