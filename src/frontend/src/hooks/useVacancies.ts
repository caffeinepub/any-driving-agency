import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Vacancy } from '../backend';

export function useVacancies() {
  const { actor, isFetching } = useActor();

  return useQuery<Vacancy[]>({
    queryKey: ['vacancies'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listVacancies();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useVacancy(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Vacancy>({
    queryKey: ['vacancy', id.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getVacancy(id);
    },
    enabled: !!actor && !isFetching && id !== undefined,
  });
}

export function useCreateVacancy() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { position: string; licenseRequired: string; experienceRequired: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createVacancy(data.position, data.licenseRequired, data.experienceRequired);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vacancies'] });
    },
  });
}

export function useUpdateVacancy() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: bigint; position: string; licenseRequired: string; experienceRequired: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateVacancy(data.id, data.position, data.licenseRequired, data.experienceRequired);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vacancies'] });
    },
  });
}
