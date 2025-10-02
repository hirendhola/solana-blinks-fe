/* eslint-disable @typescript-eslint/no-explicit-any */
import { CONFIG } from "@/config";
import type { ActionGetResponse, ActionPostResponse, ApiResponse, CreatePaymentData, PaymentLinkData } from "@/types";

export const apiService = {
  async fetchPayments(): Promise<PaymentLinkData[]> {
    const res = await fetch(`${CONFIG.API_BASE_URL}/dashboard/payments`);
    const data: ApiResponse<PaymentLinkData[]> = await res.json();
    return data.payments || data.data || [];
  },

  async createPayment(data: CreatePaymentData): Promise<ApiResponse<any>> {
    const res = await fetch(`${CONFIG.API_BASE_URL}/create-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async updatePaymentStatus(
    id: string,
    status: "active" | "inactive"
  ): Promise<ApiResponse<any>> {
    const res = await fetch(`${CONFIG.API_BASE_URL}/dashboard/payments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    return res.json();
  },

  async deletePayment(id: string): Promise<ApiResponse<any>> {
    const res = await fetch(`${CONFIG.API_BASE_URL}/dashboard/payments/${id}`, {
      method: "DELETE",
    });
    return res.json();
  },

  async fetchAction(url: string): Promise<ActionGetResponse> {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch action");
    return res.json();
  },

  async postAction(url: string, account: string): Promise<ActionPostResponse> {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ account }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Transaction failed");
    return data;
  },
};