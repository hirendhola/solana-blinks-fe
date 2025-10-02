import { apiService } from "@/api";
import { useNotifications } from "@/contexts/notification_context";
import type { CreatePaymentData, PaymentLinkData } from "@/types";
import { useCallback, useEffect, useMemo, useState } from "react";

export const useDashboard = () => {
  const [payments, setPayments] = useState<PaymentLinkData[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const { showToast } = useNotifications();

  const INITIAL_FORM: CreatePaymentData = {
    recipient: "",
    amount: "",
    title: "",
    description: "",
    webhookUrl: "",
  };
  const [formData, setFormData] = useState<CreatePaymentData>(INITIAL_FORM);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiService.fetchPayments();
      setPayments(data);
    } catch (err) {
      showToast((err as Error).message, "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const handleCreate = useCallback(async () => {
    if (
      !formData.recipient ||
      !formData.amount ||
      !formData.title ||
      !formData.description
    ) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setLoading(true);
    try {
      const res = await apiService.createPayment(formData);
      if (res.error || res.message) {
        throw new Error(res.error || res.message);
      }
      showToast("Payment link created!", "success");
      setShowCreateForm(false);
      setFormData(INITIAL_FORM);
      await fetchPayments();
    } catch (err) {
      showToast((err as Error).message, "error");
    } finally {
      setLoading(false);
    }
  }, [formData, showToast, fetchPayments]);

  const handleToggleStatus = useCallback(
    async (id: string, currentStatus: string) => {
      const newStatus = currentStatus === "active" ? "inactive" : "active";
      try {
        const res = await apiService.updatePaymentStatus(id, newStatus);
        if (res.error || res.message) {
          throw new Error(res.error || res.message);
        }
        showToast(`Status updated to ${newStatus}`, "success");
        await fetchPayments();
      } catch (err) {
        showToast((err as Error).message, "error");
      }
    },
    [showToast, fetchPayments]
  );

  const handleDelete = useCallback(
    async (id: string) => {
      if (!window.confirm("Delete this payment link?")) return;
      try {
        const res = await apiService.deletePayment(id);
        if (res.error || res.message) {
          throw new Error(res.error || res.message);
        }
        showToast("Payment link deleted", "success");
        await fetchPayments();
      } catch (err) {
        showToast((err as Error).message, "error");
      }
    },
    [showToast, fetchPayments]
  );

  const stats = useMemo(() => {
    const active = payments.filter((p) => p.status === "active").length;
    const totalValue = payments.reduce((sum, p) => sum + p.amount, 0);
    const totalViews = payments.reduce((sum, p) => sum + p.viewCount, 0);

    return {
      total: payments.length,
      active,
      inactive: payments.length - active,
      totalValue,
      totalViews,
    };
  }, [payments]);

  return {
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
  };
};