import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Driver } from '../backend';

export function useDrivers() {
  const { actor, isFetching } = useActor();

  return useQuery<Driver[]>({
    queryKey: ['drivers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDrivers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDriver(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Driver>({
    queryKey: ['driver', id.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getDriver(id);
    },
    enabled: !!actor && !isFetching && id !== undefined,
  });
}

export function useCreateDriver() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; licenseType: string; experience: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createDriver(data.name, data.licenseType, data.experience);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
    },
  });
}

export function useUpdateDriver() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: bigint; name: string; licenseType: string; experience: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateDriver(data.id, data.name, data.licenseType, data.experience);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
    },
  });
}
