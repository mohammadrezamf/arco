import { useMutation, useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api/axios";
import type { SampleFormValues } from "@/lib/validation/sample-schema";
import type { ApiError, HealthResponse } from "@/types/api";

export const healthKeys = {
  all: ["health"] as const,
};

export async function fetchHealth(): Promise<HealthResponse> {
  const { data } = await apiClient.get<HealthResponse>("/health");
  return data;
}

export async function submitSamplePayload(
  payload: SampleFormValues
): Promise<HealthResponse> {
  const { data } = await apiClient.post<HealthResponse>("/health", payload);
  return data;
}

export function useHealthQuery() {
  return useQuery<HealthResponse, ApiError>({
    queryKey: healthKeys.all,
    queryFn: fetchHealth,
  });
}

export function useSubmitSampleMutation() {
  return useMutation<HealthResponse, ApiError, SampleFormValues>({
    mutationFn: submitSamplePayload,
  });
}
