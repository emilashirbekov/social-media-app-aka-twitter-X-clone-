import axios, { CreateAxiosDefaults } from "axios";
import { getAccessToken, removeFromStorage } from "./token-service";
import { errorCatch } from "./error";
import { getNewTokens } from "@/features/auth/api/service";

const options: CreateAxiosDefaults = {
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL,
  headers: {
    "Content-Type": "application/json",
  },
};

const axiosBase = axios.create(options);
const axiosWithAuth = axios.create(options);

axiosWithAuth.interceptors.request.use((config) => {
  const accessToken = getAccessToken();

  if (config && config.headers && accessToken)
    config.headers.Authorization = `Bearer ${accessToken}`;

  return config;
});

axios.interceptors.response.use(
  (config) => config,
  async (error) => {
    const originalReq = error.config;
    if (
      error.response.status === "401" ||
      errorCatch(error) === "jwt expired" ||
      (errorCatch(error) === "jwt must be provided" &&
        error.config &&
        !error.config._isRetry)
    ) {
      originalReq._isRetry = true;

      try {
        await getNewTokens();
        return axiosWithAuth.request(originalReq);
      } catch (error) {
        if (errorCatch(error) === "jwt expired") removeFromStorage();
      }
    }
    throw error;
  }
);

export { axiosBase, axiosWithAuth };
