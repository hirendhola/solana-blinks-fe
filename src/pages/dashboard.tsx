import { useNotifications } from "@/contexts/notification_context";
import { useDashboard } from "@/hooks/use-dashboard";
import { copyToClipboard } from "@/utils";
import { useNavigate } from "react-router-dom";
import { CONFIG } from "@/config";
import { PageHeader } from "@/components/page-header";
import { StatsGrid } from "@/components/stats-grid";
import { PaymentTable } from "@/components/payment-table";
import { CreatePaymentForm } from "@/components/create-payment-form";

export const DashboardPage: React.FC = () => {
  const {
    payments,
    stats,
    loading,
    showCreateForm,
    setShowCreateForm,
    formData,
    setFormData,
    handleCreate,
    handleToggleStatus,
    handleDelete,
    fetchPayments,
  } = useDashboard();
  const navigate = useNavigate();
  const { showToast } = useNotifications();

  const handleCopy = async (text: string, label: string) => {
    const success = await copyToClipboard(text);
    showToast(
      success ? `${label} copied!` : "Failed to copy",
      success ? "success" : "error"
    );
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <PageHeader
        title="Payment Dashboard"
        description={`Manage payment links on ${CONFIG.SOLANA_NETWORK}`}
        loading={loading}
        onRefresh={fetchPayments}
        onCreateNew={() => setShowCreateForm(true)}
      />

      <StatsGrid stats={stats} />

      <PaymentTable
        payments={payments}
        loading={loading}
        onCopy={handleCopy}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDelete}
        onNavigate={navigate}
        onCreateClick={() => setShowCreateForm(true)}
      />

      <CreatePaymentForm
        open={showCreateForm}
        onOpenChange={setShowCreateForm}
        formData={formData}
        onFormDataChange={setFormData}
        onSubmit={handleCreate}
        loading={loading}
      />
    </div>
  );
};