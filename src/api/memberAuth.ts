import { apiClient } from "./client";
import type { MemberAuthResponse } from "./types";

export const memberAuthApi = {
  sendOtp: async (
    phone: string,
  ): Promise<{ success: boolean; message: string }> => {
    const response = await apiClient.post("/member/auth/send-otp", { phone });
    return response.data;
  },

  verifyOtp: async (
    phone: string,
    code: string,
  ): Promise<MemberAuthResponse> => {
    const response = await apiClient.post<MemberAuthResponse>(
      "/member/auth/verify",
      {
        phone,
        code,
      },
    );
    return response.data;
  },
};
