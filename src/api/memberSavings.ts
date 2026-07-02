import { apiClient } from "./client";
import type {
  SavingsGoalResponse,
  CreateSavingsGoalParams,
  CreateGoalResponse,
  DepositResponse,
  WithdrawResponse,
} from "./types";

export const memberSavingsApi = {
  list: async (): Promise<SavingsGoalResponse[]> => {
    const response =
      await apiClient.get<SavingsGoalResponse[]>("/member/savings");
    return response.data;
  },

  create: async (
    params: CreateSavingsGoalParams,
  ): Promise<CreateGoalResponse> => {
    const response = await apiClient.post<CreateGoalResponse>(
      "/member/savings",
      params,
    );
    return response.data;
  },

  deposit: async (goalId: number, amount: number): Promise<DepositResponse> => {
    const response = await apiClient.post<DepositResponse>(
      "/member/savings/deposit",
      {
        goal_id: goalId,
        amount,
      },
    );
    return response.data;
  },

  withdraw: async (goalId: number): Promise<WithdrawResponse> => {
    const response = await apiClient.post<WithdrawResponse>(
      `/member/savings/withdraw/${goalId}`,
    );
    return response.data;
  },
};
