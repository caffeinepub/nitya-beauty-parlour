import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type Appointment, ServiceType } from "../backend.d";
import { useActor } from "./useActor";

export { ServiceType };
export type { Appointment };

export interface BookAppointmentInput {
  name: string;
  phoneNumber: string;
  service: ServiceType;
  preferredDateTime: bigint;
  message: string;
}

export function useGetAllAppointments() {
  const { actor, isFetching } = useActor();
  return useQuery<Appointment[]>({
    queryKey: ["appointments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAppointments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBookAppointment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation<bigint, Error, BookAppointmentInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.bookAppointment(
        input.name,
        input.phoneNumber,
        input.service,
        input.preferredDateTime,
        input.message,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
    },
  });
}
