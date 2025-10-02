import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatSolAmount, truncateAddress } from "@/utils";
import { formatDate } from "date-fns";
import { Eye, Loader2, TrendingUp, Webhook } from "lucide-react";
import { EmptyState } from "./empty-state";
import { PaymentActions } from "./payment-actions";
import { PaymentListItem } from "./payment-list-items";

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

interface PaymentTableProps {
  payments: Payment[];
  loading: boolean;
  onCopy: (text: string, label: string) => void;
  onToggleStatus: (id: string, status: string) => void;
  onDelete: (id: string) => void;
  onNavigate: (path: string) => void;
  onCreateClick: () => void;
}

export const PaymentTable: React.FC<PaymentTableProps> = ({
  payments,
  loading,
  onCopy,
  onToggleStatus,
  onDelete,
  onNavigate,
  onCreateClick,
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Links</CardTitle>
      </CardHeader>
      <CardContent>
        {loading && payments.length === 0 ? (
          <div className="flex items-center justify-center py-8 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin mr-2" />
            Loading payments...
          </div>
        ) : payments.length === 0 ? (
          <EmptyState onCreateClick={onCreateClick} />
        ) : (
          <div>
            {/* 2. DESKTOP VIEW: A standard table, hidden on mobile */}
            <Table className="hidden md:table">
              <TableHeader>
                <TableRow>
                  <TableHead>Details</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <div className="font-medium">{payment.title}</div>
                      <div className="text-sm text-muted-foreground truncate max-w-md">
                        {payment.description}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <span>{formatDate(payment.createdAt, "yyyy-MM-dd")}</span>
                        {payment.hasWebhook && <Webhook className="h-3 w-3" />}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-bold">
                        {formatSolAmount(payment.amount)} SOL
                      </div>
                      <div className="text-xs text-muted-foreground font-mono">
                        {truncateAddress(payment.recipient)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Badge variant={payment.status === "active" ? "default" : "secondary"}>
                          {payment.status}
                        </Badge>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{payment.viewCount}</span>
                          <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3" />{payment.attemptCount}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell align="right">
                      <PaymentActions
                        payment={payment}
                        onCopy={onCopy}
                        onToggleStatus={onToggleStatus}
                        onDelete={onDelete}
                        onNavigate={onNavigate}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="space-y-4 md:hidden">
              {payments.map((payment) => (
                <PaymentListItem
                  key={payment.id}
                  payment={payment}
                  onCopy={onCopy}
                  onToggleStatus={onToggleStatus}
                  onDelete={onDelete}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
