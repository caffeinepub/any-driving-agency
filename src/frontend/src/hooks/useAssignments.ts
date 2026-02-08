import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useAssignDriver() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { driverId: bigint; vacancyId: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.assignDriverToVacancy(data.driverId, data.vacancyId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
      queryClient.invalidateQueries({ queryKey: ['vacancies'] });
    },
  });
}
