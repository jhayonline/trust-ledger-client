import { apiClient } from "./client";
import type { UssdRequest, UssdResponse } from "./types";

export const ussdApi = {
  send: async (req: UssdRequest): Promise<UssdResponse> => {
    const response = await apiClient.post<UssdResponse>("/ussd", req);
    return response.data;
  },
};
