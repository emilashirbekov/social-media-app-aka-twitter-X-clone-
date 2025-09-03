import { UserData } from "@/features/auth/model/types";
import Cookies from "js-cookie";

export const EnumTokens = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
} as const;

export type EnumTokensType = (typeof EnumTokens)[keyof typeof EnumTokens];

export const EnumStorage = {
  USER: "user",
} as const;

export type EnumStorageType = (typeof EnumStorage)[keyof typeof EnumStorage];

export interface Tokens {
  [EnumTokens.ACCESS_TOKEN]: string;
  [EnumTokens.REFRESH_TOKEN]: string;
}

export interface AuthResponse extends Tokens {
  user: UserData;
}

export const getAccessToken = (): string | null =>
  Cookies.get(EnumTokens.ACCESS_TOKEN) ?? null;

export const getUserFromStorage = (): UserData | null => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(EnumStorage.USER);
    return stored ? (JSON.parse(stored) as UserData) : null;
  }
  return null;
};

export const saveTokensStorage = (data: Tokens): void => {
  Cookies.set(EnumTokens.ACCESS_TOKEN, data.access_token, {
    expires: 7,
    secure: process.env.MODE === "production",
  });
  Cookies.set(EnumTokens.REFRESH_TOKEN, data.refresh_token, {
    expires: 30,
    secure: process.env.MODE === "production",
  });
};

export const removeFromStorage = (): void => {
  Cookies.remove(EnumTokens.ACCESS_TOKEN);
  Cookies.remove(EnumTokens.REFRESH_TOKEN);
  localStorage.removeItem(EnumStorage.USER);
};

export const saveToStorage = (data: AuthResponse): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(EnumStorage.USER, JSON.stringify(data.user));
  }
  saveTokensStorage(data);
};
