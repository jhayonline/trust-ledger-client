import { apiClient } from "./client";
import type { Group, Member, PayoutResponse } from "./types";

const mapGroup = (backendGroup: any): Group => ({
  id: String(backendGroup.id),
  name: backendGroup.name,
  code: backendGroup.code,
  description: backendGroup.description || "",
  memberCount: backendGroup.member_count,
  totalContributed: parseFloat(backendGroup.total_contributed),
  contributionAmount: parseFloat(backendGroup.contribution_amount),
  frequency: backendGroup.frequency,
  nextPayoutDate: backendGroup.next_payout_date,
  createdAt: backendGroup.created_at,
  isActive: backendGroup.is_active,
});

const mapMember = (backendMember: any): Member => ({
  id: String(backendMember.id),
  name: backendMember.name,
  phone: backendMember.phone,
  trustScore: backendMember.trust_score,
  groupId: String(backendMember.group_id),
  joinedAt: backendMember.joined_at,
  totalContributed: parseFloat(backendMember.total_contributed),
  onTimePayments: backendMember.on_time_payments,
  totalPayments: backendMember.total_payments,
  lastMissedPayment: backendMember.last_missed_payment,
  status: backendMember.status,
});

export const groupsApi = {
  list: async (): Promise<Group[]> => {
    const response = await apiClient.get<any[]>("/groups");
    return response.data.map(mapGroup);
  },

  create: async (data: {
    name: string;
    code: string;
    description: string;
    contribution_amount: number;
    frequency: string;
    next_payout_date: string;
  }): Promise<Group> => {
    const response = await apiClient.post("/groups", data);
    return mapGroup(response.data);
  },

  get: async (id: string): Promise<Group> => {
    const response = await apiClient.get<any>(`/groups/${id}`);
    return mapGroup(response.data);
  },

  members: async (groupId: string): Promise<Member[]> => {
    const response = await apiClient.get<any[]>(`/groups/${groupId}/members`);
    return response.data.map(mapMember);
  },

  payout: async (groupId: string): Promise<PayoutResponse> => {
    const response = await apiClient.post<any>(`/groups/${groupId}/payout`);
    return {
      success: response.data.success,
      transactionId: response.data.transactionId,
      totalAmount: response.data.totalAmount,
      memberCount: response.data.memberCount,
    };
  },

  // Add delete endpoints
  deleteGroup: async (groupId: string): Promise<{ success: boolean }> => {
    const response = await apiClient.delete(`/groups/${groupId}`);
    return response.data;
  },

  deleteMember: async (memberId: string): Promise<{ success: boolean }> => {
    const response = await apiClient.delete(`/members/${memberId}`);
    return response.data;
  },

  addMember: async (
    groupId: string,
    data: { name: string; phone: string },
  ): Promise<Member> => {
    const response = await apiClient.post(`/groups/${groupId}/members`, data);
    return mapMember(response.data);
  },
};
