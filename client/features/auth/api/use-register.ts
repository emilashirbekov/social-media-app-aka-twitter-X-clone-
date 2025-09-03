import { useMutation } from "@tanstack/react-query";
import { RegisterData, RegisterResponse } from "../model/types";
import { registerReq } from "./service";

export function useRegister() {
  const registerMutation = useMutation<RegisterResponse, Error, RegisterData>({
    mutationKey: ["register"],
    mutationFn: registerReq,
  });

  const register = (data: RegisterData) => registerMutation.mutate(data);

  const errorMessage = registerMutation.isError
    ? registerMutation.error instanceof Error
      ? registerMutation.error.message
      : String(registerMutation.error)
    : undefined;

  return {
    register,
    isLoading: registerMutation.isPaused,
    errorMessage,
  };
}
