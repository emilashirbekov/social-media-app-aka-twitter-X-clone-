import { authStore } from "../model/store";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { LoginData, LoginResponse } from "../model/types";
import {loginReq} from './service'

export function useLogin() {
  const { setUser } = authStore.getState();
  const router = useRouter();

  const loginMutation = useMutation<LoginResponse, Error, LoginData>({
    mutationKey: ["login"],
    mutationFn: loginReq,
    onSuccess: (data) => {
      setUser(data.user);
      router.push("/");
    },
  });

  const login = (data: LoginData) => loginMutation.mutate(data);

  const errorMessage = loginMutation.isError
    ? loginMutation.error instanceof Error
      ? loginMutation.error.message
      : String(loginMutation.error)
    : undefined;

  return {
    login,
    isLoading: loginMutation.isLoading,
    errorMessage,
  };
}
