import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../contexts/AuthContext";
import { useActor } from "./useActor";

export function useAllFaculties() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["faculties"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFaculties();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFaculty(id) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["faculty", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFaculty(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useMyFaculty() {
  const { actor, isFetching } = useActor();
  const { sessionToken, isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["myFaculty", sessionToken],
    queryFn: async () => {
      if (!actor || !sessionToken) return null;
      return actor.getFacultyFromSession(sessionToken);
    },
    enabled: !!actor && !isFetching && isAuthenticated && !!sessionToken,
  });
}

export function useCreateFaculty() {
  const queryClient = useQueryClient();
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({ faculty, credential }) => {
      if (!actor) throw new Error("Actor not available");
      await Promise.all([
        actor.createFaculty(faculty),
        actor.addCredential(credential),
      ]);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faculties"] });
    },
  });
}

export function useUpdateFaculty() {
  const queryClient = useQueryClient();
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (faculty) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateFaculty(faculty);
    },
    onSuccess: (_, faculty) => {
      queryClient.invalidateQueries({ queryKey: ["faculties"] });
      queryClient.invalidateQueries({ queryKey: ["faculty", faculty.id] });
    },
  });
}

export function useUpdateMyInfo() {
  const queryClient = useQueryClient();
  const { actor } = useActor();
  const { sessionToken } = useAuth();
  return useMutation({
    mutationFn: async (faculty) => {
      if (!actor || !sessionToken) throw new Error("Not authenticated");
      return actor.updateMyInfo(sessionToken, faculty);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myFaculty"] });
    },
  });
}

export function useDeleteFaculty() {
  const queryClient = useQueryClient();
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteFaculty(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faculties"] });
    },
  });
}

export function useAllCredentials() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["credentials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCredentials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateCredential() {
  const queryClient = useQueryClient();
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (credential) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCredential(credential);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["credentials"] });
    },
  });
}

export function useCurrentUser() {
  const { actor, isFetching } = useActor();
  const { sessionToken } = useAuth();
  return useQuery({
    queryKey: ["currentUser", sessionToken],
    queryFn: async () => {
      if (!actor || !sessionToken) return null;
      return actor.getCurrentUser(sessionToken);
    },
    enabled: !!actor && !isFetching && !!sessionToken,
  });
}
