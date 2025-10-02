export interface PaymentLinkData {
  id: string;
  recipient: string;
  amount: number;
  title: string;
  description: string;
  webhookUrl?: string;
  createdAt: string;
  status: "active" | "inactive" | "expired";
  viewCount: number;
  attemptCount: number;
  network: "devnet" | "mainnet-beta";
  actionUrl: string;
  webUrl: string; // Your platform URL
  blinkUrls?: {
    // Optional alternative URLs
    dialTo: string;
    dialect: string;
  };
  hasWebhook: boolean;
}

export interface CreatePaymentData {
  recipient: string;
  amount: string;
  title: string;
  description: string;
  webhookUrl?: string;
}

export interface ApiResponse<T> {
  success?: boolean;
  data?: T;
  payments?: T;
  error?: string;
  message?: string;
}

export interface ActionGetResponse {
  icon: string;
  title: string;
  description: string;
  label: string;
  disabled?: boolean;
  error?: { message: string };
}

export interface ActionPostResponse {
  transaction: string;
  message?: string;
}
