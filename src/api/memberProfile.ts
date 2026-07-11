import { apiClient } from "./client";

export const memberProfileApi = {
  update: async (
    name: string,
  ): Promise<{ success: boolean; message: string; name: string }> => {
    const response = await apiClient.put("/member/profile", { name });
    return response.data;
  },
};
