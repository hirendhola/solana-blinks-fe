// src/components/PaymentListItem.tsx (Improved)

import { Badge } from "@/components/ui/badge";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatSolAmount, truncateAddress } from "@/utils"; // Make sure to import truncateAddress
import { formatDate } from "date-fns";
import { Eye, TrendingUp, Webhook } from "lucide-react";
import { PaymentActions } from "./payment-actions";

// Interfaces remain the same
interface Payment {
  id: string;
  title: string;
  description: string;
  amount: number;
  recipient: string;
  status: string;
  createdAt: string;
  hasWebhook: boolean;
  viewCount: number;
  attemptCount: number;
  webUrl: string;
  actionUrl: string;
}

interface PaymentListItemProps {
  payment: Payment;
  onCopy: (text: string, label: string) => void;
  onToggleStatus: (id: string, status: string) => void;
  onDelete: (id: string) => void;
  onNavigate: (path: string) => void;
}

export const PaymentListItem: React.FC<PaymentListItemProps> = ({
  payment,
  onCopy,
  onToggleStatus,
  onDelete,
  onNavigate,
}) => {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          {/* Left side: Title and metadata */}
          <div>
            <CardTitle className="leading-tight">{payment.title}</CardTitle>
            <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1.5">
              <span>{formatDate(payment.createdAt, "MMM dd, yyyy")}</span>
              {payment.hasWebhook && (
                <span aria-label="Webhook enabled" title="Webhook enabled">
                  <Webhook className="h-3 w-3" />
                </span>
              )}
            </div>
          </div>

          {/* Right side: Amount and Recipient */}
          <div className="text-right flex-shrink-0">
            <div className="text-xl font-bold text-primary">
              {formatSolAmount(payment.amount)} SOL
            </div>
            <div className="text-xs text-muted-foreground font-mono">
              {truncateAddress(payment.recipient)}
            </div>
          </div>
        </div>
      </CardHeader>
      
      {/* Stats section with a separator */}
      <div className="border-t mx-6 pt-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-muted-foreground">Status</p>
            <Badge variant={payment.status === "active" ? "default" : "secondary"} className="mt-1 capitalize">
              {payment.status}
            </Badge>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Views</p>
            <p className="font-semibold flex items-center justify-center gap-1.5 mt-1">
              <Eye className="h-4 w-4 text-muted-foreground" />
              {payment.viewCount}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Attempts</p>
            <p className="font-semibold flex items-center justify-center gap-1.5 mt-1">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              {payment.attemptCount}
            </p>
          </div>
        </div>
      </div>

      <CardFooter className="p-2 mt-4">
        <div className="w-full">
          <PaymentActions
            payment={payment}
            onCopy={onCopy}
            onToggleStatus={onToggleStatus}
            onDelete={onDelete}
            onNavigate={onNavigate}
          />
        </div>
      </CardFooter>
    </Card>
  );
};