import { apiClient } from "./client";
import type { Transaction } from "./types";

const mapTransaction = (backendTxn: any): Transaction => ({
  id: String(backendTxn.id),
  date: backendTxn.date,
  memberName: backendTxn.member_name,
  memberPhone: backendTxn.member_phone || "",
  groupName: backendTxn.group_name,
  groupId: String(backendTxn.group_id),
  amount: parseFloat(backendTxn.amount),
  type: backendTxn.type,
  status: backendTxn.status,
});

export const transactionsApi = {
  list: async (params?: {
    groupId?: string;
    page?: number;
    limit?: number;
    type?: string;
  }): Promise<{ data: Transaction[]; total: number }> => {
    const response = await apiClient.get<any[]>("/transactions");
    return {
      data: response.data.map(mapTransaction),
      total: response.data.length,
    };
  },
};
