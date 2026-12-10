export interface ApiErrorDetail {
  status: number;
  code: string;
  message: string;
  requestId: string | null;
  details: unknown[];
}
