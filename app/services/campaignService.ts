import { httpClient } from "@/lib/api/httpClient";

export type CampaignStatus = "PLANNING" | "ONGOING" | "PAUSED" | "COMPLETED" | "CANCELLED";
export type Campaign = { id: string; name: string; description?: string; status: CampaignStatus; startedAt?: string; createdAt?: string };

export const campaignsService = {
  async list() {
    const response = await httpClient.get<{ items: Campaign[] }>("/campaigns", { params: { page: 1, limit: 20 } });
    return response.data.items;
  },
};
