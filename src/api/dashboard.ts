import { apiClient } from "./client";
import type { DashboardStats } from "./types";

export const dashboardApi = {
  stats: async (): Promise<DashboardStats> => {
    const response = await apiClient.get<any>("/dashboards");
    return {
      totalGroups: response.data.totalGroups,
      totalMembers: response.data.totalMembers,
      totalContributions: response.data.totalContributions,
      averageTrustScore: response.data.averageTrustScore,
      trustBreakdown: response.data.trustBreakdown,
    };
  },
};
