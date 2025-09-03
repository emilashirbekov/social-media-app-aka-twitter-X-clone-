import { AxiosError } from "axios";

interface ErrorResponse {
  message: string | string[];
  statusCode?: number;
}

export const errorCatch = (error: unknown) => {
  const err = error as AxiosError<ErrorResponse>;

  const message = err.response?.data?.message;

  return message
    ? Array.isArray(message)
      ? message[0]
      : message
    : err.message;
};
