export type ApiError = {
  message: string;
  status?: number;
  code?: string;
};

export type HealthResponse = {
  status: string;
  timestamp: string;
  message?: string;
};
