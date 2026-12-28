import axios from "axios";

export const errorMessage = (error: unknown): string => {
  if (axios.isAxiosError<{ error?: string }>(error)) {
    if (error.response?.status === 401) return "Your session expired, please sign in again.";
    return error.response?.data?.error ?? "Could not reach the server, please try again later.";
  }
  return error instanceof Error ? error.message : String(error);
};
