import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfileReq } from "../api/update-profile";
import { Profile, UpdateProfileVariables } from "./types";
import { useDismissModal } from "@/shared/lib/react/useDismissModal";

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const { dismiss } = useDismissModal();

  const updateMutation = useMutation<unknown, Error, UpdateProfileVariables>({
    mutationFn: ({ id, data }) => updateProfileReq(id, data),
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ["get profile"] });
      dismiss();
    },
  });

  const updateProfile = (id: string, data: Profile) =>
    updateMutation.mutate({ id, data });

  const errorMessage = updateMutation.isError
    ? updateMutation.error instanceof Error
      ? updateMutation.error.message
      : String(updateMutation.error)
    : undefined;

  const isSuccess = updateMutation.isSuccess;

  return {
    updateProfile,
    isLoading: updateMutation.isPending,
    errorMessage,
    isSuccess,
  };
}
