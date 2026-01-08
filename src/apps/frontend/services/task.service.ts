import APIService from 'frontend/services/api.service';
import { AccessToken, ApiResponse } from 'frontend/types';
import { JsonObject } from 'frontend/types/common-types';

export type Task = {
  id: string;
  account_id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  created_at: string;
};

export type PaginationParams = {
  page: number;
  size: number;
  offset: number;
};

export type PaginatedTasks = {
  items: Task[];
  pagination_params: PaginationParams;
  total_count: number;
  total_pages: number;
};

export default class TaskService extends APIService {
  list = async (
    accessToken: AccessToken,
    page?: number,
    size?: number,
  ): Promise<ApiResponse<PaginatedTasks>> => {
    const response = await this.apiClient.get<JsonObject>(
      `/accounts/${accessToken.accountId}/tasks`,
      {
        headers: { Authorization: `Bearer ${accessToken.token}` },
        params: { page, size },
      },
    );
    return new ApiResponse(response.data as PaginatedTasks);
  };

  create = async (
    accessToken: AccessToken,
    title: string,
    description: string,
    priority: string = 'medium',
    status: string = 'pending',
  ): Promise<ApiResponse<Task>> => {
    const response = await this.apiClient.post<JsonObject>(
      `/accounts/${accessToken.accountId}/tasks`,
      { title, description, priority, status },
      { headers: { Authorization: `Bearer ${accessToken.token}` } },
    );
    return new ApiResponse(response.data as Task);
  };

  update = async (
    accessToken: AccessToken,
    taskId: string,
    title: string,
    description: string,
    priority?: string,
    status?: string,
  ): Promise<ApiResponse<Task>> => {
    const response = await this.apiClient.patch<JsonObject>(
      `/accounts/${accessToken.accountId}/tasks/${taskId}`,
      { title, description, priority, status },
      { headers: { Authorization: `Bearer ${accessToken.token}` } },
    );
    return new ApiResponse(response.data as Task);
  };

  delete = async (
    accessToken: AccessToken,
    taskId: string,
  ): Promise<ApiResponse<void>> =>
    this.apiClient.delete(`/accounts/${accessToken.accountId}/tasks/${taskId}`, {
      headers: { Authorization: `Bearer ${accessToken.token}` },
    });
}
