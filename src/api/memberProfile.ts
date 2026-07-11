import { apiClient } from "./client";

export const memberProfileApi = {
  update: async (
    name: string,
  ): Promise<{ success: boolean; message: string; name: string }> => {
    const response = await apiClient.put("/member/profile", { name });
    return response.data;
  },

  updatePicture: async (
    profilePicture: string,
  ): Promise<{
    success: boolean;
    message: string;
    profile_picture: string;
  }> => {
    const response = await apiClient.put("/member/profile/picture", {
      profile_picture: profilePicture,
    });
    return response.data;
  },
};
