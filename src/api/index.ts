import apiClient from './axios'; // 👈 Import the configured axios instance
import type {
  ActionGetResponse,
  ActionPostResponse,
  ApiResponse,
  CreatePaymentData,
  PaymentLinkData,
} from '@/types';

// The apiService now uses the clean apiClient for all authenticated requests.
// Axios automatically handles JSON and throws errors for bad responses (like 401, 500).
export const apiService = {
  async fetchPayments(): Promise<PaymentLinkData[]> {
    const response = await apiClient.get<ApiResponse<PaymentLinkData[]>>("/payments");
    return response.data.data || [];
  },

  async createPayment(
    data: CreatePaymentData
  ): Promise<ApiResponse<PaymentLinkData>> {
    const response = await apiClient.post<ApiResponse<PaymentLinkData>>(
      "/payments",
      {
        ...data,
        amount: parseFloat(data.amount),
      }
    );
    return response.data;
  },

  async updatePaymentStatus(
    id: string,
    status: "active" | "inactive"
  ): Promise<ApiResponse<PaymentLinkData>> {
    const response = await apiClient.put<ApiResponse<PaymentLinkData>>(
      `/payments/${id}`,
      { status }
    );
    return response.data;
  },

  async deletePayment(id: string): Promise<ApiResponse<void>> {
    const response = await apiClient.delete<ApiResponse<void>>(
      `/payments/${id}`
    );
    return response.data;
  },

  async fetchDashboardStats() {
    const response = await apiClient.get("/dashboard/stats");
    return response.data;
  },

  async fetchRecentTransactions(limit = 10) {
    const response = await apiClient.get(
      `/dashboard/transactions?limit=${limit}`
    );
    return response.data;
  },

  // These are for Solana Actions and are public, so they can use the original fetch.
  async fetchAction(url: string): Promise<ActionGetResponse> {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch action");
    return res.json();
  },

  async postAction(url: string, account: string): Promise<ActionPostResponse> {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ account }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Transaction failed");
    return data;
  },
};