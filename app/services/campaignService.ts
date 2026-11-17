import { httpClient } from "@/lib/api/httpClient";

export type CampaignStatus =
  | "PLANNING"
  | "ONGOING"
  | "PAUSED"
  | "COMPLETED"
  | "CANCELLED";
export type Campaign = {
  id: string;
  dungeonMasterId?: string;
  name: string;
  description?: string;
  setting?: string;
  status: CampaignStatus;
  visibility?: "ACTIVE" | "INACTIVE" | "DELETED";
  startedAt?: string;
  createdAt?: string;
  updatedAt?: string;
};
export type CreateCampaignInput = {
  dungeonMasterId: string;
  name: string;
  description?: string;
  setting?: string;
  emails?: string[];
};

export const campaignsService = {
  async list() {
    const response = await httpClient.get<{ items: Campaign[] }>("/campaigns", {
      params: { page: 1, limit: 20 },
    });
    return response.data.items;
  },
  async create(input: CreateCampaignInput) {
    const response = await httpClient.post<{ campaign: Campaign }>(
      "/campaigns",
      input,
    );
    return response.data.campaign;
  },
  async find(id: string) {
    const response = await httpClient.get<{ campaign: Campaign }>(
      `/campaigns/${id}`,
    );
    return response.data.campaign;
  },
};
