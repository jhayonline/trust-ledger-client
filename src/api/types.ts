// Admin Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "member";
  phone?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface DashboardStats {
  totalGroups: number;
  totalMembers: number;
  totalContributions: number;
  averageTrustScore: number;
  trustBreakdown: { groupName: string; score: number }[];
}

export interface Group {
  id: string;
  name: string;
  code: string;
  description: string;
  memberCount: number;
  totalContributed: number;
  contributionAmount: number;
  frequency: "weekly" | "monthly";
  nextPayoutDate: string;
  createdAt: string;
  isActive: boolean;
}

export interface Member {
  id: string;
  name: string;
  phone: string;
  trustScore: number;
  groupId: string;
  joinedAt: string;
  totalContributed: number;
  onTimePayments: number;
  totalPayments: number;
  lastMissedPayment: string | null;
  status: "active" | "inactive";
}

export interface Transaction {
  id: string;
  date: string;
  memberName: string;
  memberPhone: string;
  groupName: string;
  groupId: string;
  amount: number;
  type: "contribution" | "payout";
  status: "completed" | "pending" | "failed";
}

export interface Contribution {
  id: string;
  memberId: string;
  memberName: string;
  groupId: string;
  amount: number;
  date: string;
  status: "completed" | "pending";
}

export interface PayoutResponse {
  success: boolean;
  transactionId: string;
  totalAmount: number;
  memberCount: number;
}

// USSD Types
export interface UssdRequest {
  sessionId: string;
  phoneNumber: string;
  input: string;
  menuState: string;
}

export interface UssdResponse {
  response: string;
  menuState: string;
  isTerminal: boolean;
}

// Member Types
export interface MemberAuthResponse {
  token: string;
  member_id: number;
  name: string;
  phone: string;
  trust_score: number;
  profile_picture?: string;
}

export interface MemberDashboardResponse {
  total_savings: number;
  active_groups: number;
  trust_score: number;
  total_contributions: number;
  recent_contributions: RecentContribution[];
  upcoming_payouts: UpcomingPayout[];
}

export interface RecentContribution {
  id: number;
  group_name: string;
  amount: number;
  date: string;
  status: string;
}

export interface UpcomingPayout {
  group_id: number;
  group_name: string;
  payout_date: string;
  my_turn: number | null;
  total_members: number;
}

export interface MemberGroupInfo {
  id: number;
  name: string;
  code: string;
  description: string;
  member_count: number;
  total_contributed: number;
  contribution_amount: number;
  frequency: string;
  next_payout_date: string;
  my_turn: number | null;
}

export interface JoinGroupResponse {
  success: boolean;
  group_id: number;
  group_name: string;
  message: string;
}

export interface MemberGroupDetailResponse {
  id: number;
  name: string;
  code: string;
  description: string;
  member_count: number;
  total_contributed: number;
  contribution_amount: number;
  frequency: string;
  next_payout_date: string;
  my_turn: number | null;
  members: GroupMemberDetail[];
  my_contributions: MemberContribution[];
  total_my_contributions: number;
}

export interface GroupMemberDetail {
  id: number;
  name: string;
  phone: string;
  trust_score: number;
  turn_position: number;
  total_contributed: number;
}

export interface MemberContribution {
  id: number;
  amount: number;
  date: string;
  status: string;
}

// Savings Types
export interface SavingsGoalResponse {
  id: number;
  name: string;
  target_amount: number;
  current_amount: number;
  start_date: string;
  end_date: string;
  frequency: string;
  mode: string;
  status: string;
  progress_percent: number;
  days_remaining: number;
  suggested_deposit: number;
}

export interface CreateSavingsGoalParams {
  name: string;
  target_amount: number;
  duration_days: number;
  frequency: string;
  mode: string;
}

export interface CreateGoalResponse {
  success: boolean;
  goal_id: number;
  message: string;
  suggested_deposit: number;
}

export interface DepositResponse {
  success: boolean;
  deposit_id: number;
  goal_id: number;
  new_current_amount: number;
  message: string;
}

export interface WithdrawResponse {
  success: boolean;
  amount: number;
  message: string;
}

// Trust Score Types
export interface TrustScoreHistoryResponse {
  current_score: number;
  highest_score: number;
  lowest_score: number;
  average_score: number;
  total_contributions: number;
  on_time_percentage: number;
  history: TrustScoreHistoryEntry[];
}

export interface TrustScoreHistoryEntry {
  id: number;
  score: number;
  change: number;
  reason: string;
  date: string;
}

// Member Transaction Types
export interface MemberTransactionResponse {
  id: number;
  amount: number;
  transaction_type: string;
  status: string;
  group_name: string;
  date: string;
  reference: string | null;
}

export interface MemberTransactionsSummary {
  total_contributions: number;
  total_payouts: number;
  net_savings: number;
  transaction_count: number;
  transactions: MemberTransactionResponse[];
}

export interface PaginatedTransactionsResponse {
  data: MemberTransactionResponse[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

export interface Toast {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

export interface UssdHistoryEntry {
  timestamp: Date;
  input: string;
  response: string;
}
