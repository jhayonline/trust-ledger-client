import { apiClient } from "./client";
import type { TrustScoreHistoryResponse } from "./types";

export const memberTrustScoreApi = {
  getHistory: async (): Promise<TrustScoreHistoryResponse> => {
    const response = await apiClient.get<TrustScoreHistoryResponse>(
      "/member/trust-score/history",
    );
    return response.data;
  },
};
