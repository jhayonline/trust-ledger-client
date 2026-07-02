import { apiClient } from "./client";
import type { MemberDashboardResponse } from "./types";

export const memberDashboardApi = {
  get: async (): Promise<MemberDashboardResponse> => {
    const response =
      await apiClient.get<MemberDashboardResponse>("/member/dashboard");
    return response.data;
  },
};
