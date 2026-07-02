import { apiClient } from "./client";
import type {
  MemberTransactionsSummary,
  PaginatedTransactionsResponse,
  TransactionQueryParams,
} from "./types";

export const memberTransactionsApi = {
  list: async (
    params?: TransactionQueryParams,
  ): Promise<PaginatedTransactionsResponse> => {
    const response = await apiClient.get<PaginatedTransactionsResponse>(
      "/member/transactions",
      {
        params: {
          page: params?.page,
          per_page: params?.per_page,
          type: params?.transaction_type,
          status: params?.status,
        },
      },
    );
    return response.data;
  },

  summary: async (): Promise<MemberTransactionsSummary> => {
    const response = await apiClient.get<MemberTransactionsSummary>(
      "/member/transactions/summary",
    );
    return response.data;
  },
};
