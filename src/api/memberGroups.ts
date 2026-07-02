import { apiClient } from "./client";
import type {
  MemberGroupInfo,
  JoinGroupResponse,
  MemberGroupDetailResponse,
} from "./types";

export const memberGroupsApi = {
  list: async (): Promise<MemberGroupInfo[]> => {
    const response = await apiClient.get<MemberGroupInfo[]>("/member/groups");
    return response.data;
  },

  join: async (code: string): Promise<JoinGroupResponse> => {
    const response = await apiClient.post<JoinGroupResponse>(
      "/member/groups/join",
      { code },
    );
    return response.data;
  },

  get: async (groupId: number): Promise<MemberGroupDetailResponse> => {
    const response = await apiClient.get<MemberGroupDetailResponse>(
      `/member/groups/${groupId}`,
    );
    return response.data;
  },
};
