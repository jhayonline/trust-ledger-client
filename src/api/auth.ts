import { apiClient } from "./client";
import type { AuthResponse } from "./types";

export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await apiClient.post<{
      token: string;
      pid: string;
      name: string;
      is_verified: boolean;
    }>("/auth/login", { email, password });

    return {
      token: response.data.token,
      user: {
        id: response.data.pid,
        email: email,
        name: response.data.name,
        role: "admin",
      },
    };
  },
};
