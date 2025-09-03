import { axiosBase } from "@/shared/api/interceptors";
import {
  AuthResponse,
  EnumTokens,
  saveToStorage,
} from "@/shared/api/token-service";
import Cookies from "js-cookie";
import {
  LoginData,
  LoginResponse,
  RegisterData,
  RegisterResponse,
} from "../model/types";

export async function loginReq(data: LoginData) {
  const res = await axiosBase.post<LoginResponse>("/auth/login", data);
  if (res.data.access_token) saveToStorage(res.data);

  return res.data;
}

export async function registerReq(data: RegisterData) {
  const res = await axiosBase.post<RegisterResponse>(
    `${process.env.SERVER_URL}/auth/register`,
    data
  );
  if (res.data.access_token) saveToStorage(res.data);

  return res.data;
}

export async function getNewTokens() {
  const refresh_token = Cookies.get(EnumTokens.REFRESH_TOKEN);

  const res = await axiosBase.post<string, { data: AuthResponse }>(
    `${process.env.SERVER_URL}/auth/login/access-token`,
    refresh_token
  );

  if (res.data.access_token) saveToStorage(res.data);

  return res;
}
