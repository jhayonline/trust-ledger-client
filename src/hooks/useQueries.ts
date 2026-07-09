import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  dashboardApi,
  groupsApi,
  transactionsApi,
  ussdApi,
  memberDashboardApi,
  memberGroupsApi,
  memberSavingsApi,
  memberTrustScoreApi,
  memberTransactionsApi,
  apiClient,
} from "../api";
import type {
  DashboardStats,
  Group,
  Member,
  Transaction,
  Contribution,
  UssdRequest,
  PayoutResponse,
  MemberDashboardResponse,
  MemberGroupInfo,
  JoinGroupResponse,
  MemberGroupDetailResponse,
  SavingsGoalResponse,
  CreateSavingsGoalParams,
  CreateGoalResponse,
  DepositResponse,
  WithdrawResponse,
  TrustScoreHistoryResponse,
  MemberTransactionsSummary,
  PaginatedTransactionsResponse,
} from "../api/types";

// Admin Queries
export function useDashboardStats() {
  return useQuery<DashboardStats>({
    queryKey: ["dashboard", "stats"],
    queryFn: () => dashboardApi.stats(),
    staleTime: 30_000,
  });
}

export function useGroups() {
  return useQuery<Group[]>({
    queryKey: ["groups"],
    queryFn: () => groupsApi.list(),
    staleTime: 30_000,
  });
}

export function useGroup(id: string) {
  return useQuery<Group>({
    queryKey: ["groups", id],
    queryFn: () => groupsApi.get(id),
    enabled: !!id,
  });
}

export function useGroupMembers(groupId: string) {
  return useQuery<Member[]>({
    queryKey: ["groups", groupId, "members"],
    queryFn: () => groupsApi.members(groupId),
    enabled: !!groupId,
  });
}

export function useGroupContributions(groupId: string) {
  return useQuery<Contribution[]>({
    queryKey: ["groups", groupId, "contributions"],
    queryFn: () => Promise.resolve([]),
    enabled: false,
  });
}

export function useTransactions(params?: {
  groupId?: string;
  page?: number;
  limit?: number;
  type?: string;
}) {
  return useQuery({
    queryKey: ["transactions", params],
    queryFn: () => transactionsApi.list(params),
    staleTime: 15_000,
  });
}

export function useGroupTransactions(groupId: string) {
  return useQuery<Transaction[]>({
    queryKey: ["groups", groupId, "transactions"],
    queryFn: () => Promise.resolve([]),
    enabled: false,
  });
}

export function useTriggerPayout() {
  const qc = useQueryClient();
  return useMutation<PayoutResponse, Error, string>({
    mutationFn: (groupId: string) => groupsApi.payout(groupId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["groups"] });
      qc.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

export function useSubmitContribution() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => ({ success: false }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["transactions"] }),
  });
}

export function useJoinGroup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ groupId, code }: { groupId: string; code: string }) =>
      memberGroupsApi.join(code),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["groups"] }),
  });
}

export function useSendUssd() {
  return useMutation({
    mutationFn: (req: UssdRequest) => ussdApi.send(req),
  });
}

// Member Queries
export function useMemberDashboard() {
  return useQuery<MemberDashboardResponse>({
    queryKey: ["member", "dashboard"],
    queryFn: () => memberDashboardApi.get(),
    staleTime: 30_000,
  });
}

export function useMemberGroups() {
  return useQuery<MemberGroupInfo[]>({
    queryKey: ["member", "groups"],
    queryFn: () => memberGroupsApi.list(),
    staleTime: 30_000,
  });
}

export function useMemberGroup(groupId: number) {
  return useQuery<MemberGroupDetailResponse>({
    queryKey: ["member", "groups", groupId],
    queryFn: () => memberGroupsApi.get(groupId),
    enabled: !!groupId,
  });
}

export function useJoinMemberGroup() {
  const qc = useQueryClient();
  return useMutation<JoinGroupResponse, Error, string>({
    mutationFn: (code: string) => memberGroupsApi.join(code),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["member", "groups"] });
      qc.invalidateQueries({ queryKey: ["member", "dashboard"] });
    },
  });
}

export function useMemberSavings() {
  return useQuery<SavingsGoalResponse[]>({
    queryKey: ["member", "savings"],
    queryFn: () => memberSavingsApi.list(),
    staleTime: 30_000,
  });
}

export function useCreateSavingsGoal() {
  const qc = useQueryClient();
  return useMutation<CreateGoalResponse, Error, CreateSavingsGoalParams>({
    mutationFn: (params) => memberSavingsApi.create(params),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["member", "savings"] });
    },
  });
}

export function useDepositToSavings() {
  const qc = useQueryClient();
  return useMutation<
    DepositResponse,
    Error,
    { goalId: number; amount: number }
  >({
    mutationFn: ({ goalId, amount }) =>
      memberSavingsApi.deposit(goalId, amount),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["member", "savings"] });
    },
  });
}

export function useWithdrawFromSavings() {
  const qc = useQueryClient();
  return useMutation<WithdrawResponse, Error, number>({
    mutationFn: (goalId) => memberSavingsApi.withdraw(goalId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["member", "savings"] });
    },
  });
}

export function useTrustScoreHistory() {
  return useQuery<TrustScoreHistoryResponse>({
    queryKey: ["member", "trust-score", "history"],
    queryFn: () => memberTrustScoreApi.getHistory(),
    staleTime: 60_000,
  });
}

export function useMemberTransactions(params?: {
  page?: number;
  per_page?: number;
  type?: string;
  status?: string;
}) {
  return useQuery<PaginatedTransactionsResponse>({
    queryKey: ["member", "transactions", params],
    queryFn: () => memberTransactionsApi.list(params),
    staleTime: 15_000,
  });
}

export function useMemberTransactionsSummary() {
  return useQuery<MemberTransactionsSummary>({
    queryKey: ["member", "transactions", "summary"],
    queryFn: () => memberTransactionsApi.summary(),
    staleTime: 30_000,
  });
}

// Fix: Add apiClient import and use it correctly
export function useMemberContribute() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      groupId,
      amount,
    }: {
      groupId: number;
      amount: number;
    }) => {
      const response = await apiClient.post("/member/contribute", {
        group_id: groupId,
        amount: amount,
      });
      return response.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["member", "dashboard"] });
      qc.invalidateQueries({ queryKey: ["member", "groups"] });
    },
  });
}
