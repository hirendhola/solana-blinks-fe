import { apiService } from "@/api";
import { useNotifications } from "@/contexts/notification_context";
import type { ActionGetResponse } from "@/types";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { Transaction } from "@solana/web3.js";
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const useBlinkClient = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();
  const { showToast } = useNotifications();

  const [actionUrl, setActionUrl] = useState("");
  const [actionData, setActionData] = useState<ActionGetResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [txStatus, setTxStatus] = useState("");
  const [txSignature, setTxSignature] = useState("");
  const [confirming, setConfirming] = useState(false);

  const loadAction = useCallback(
    async (url: string) => {
      if (!url) return;
      setLoading(true);
      setActionData(null);
      setTxStatus("");
      setTxSignature("");

      try {
        const data = await apiService.fetchAction(url);
        setActionData(data);
        navigate(`/blink?action=${encodeURIComponent(url)}`, { replace: true });
      } catch (err) {
        showToast((err as Error).message, "error");
      } finally {
        setLoading(false);
      }
    },
    [navigate, showToast]
  );

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlParam = params.get("action");
    if (urlParam && urlParam !== actionUrl) {
      setActionUrl(urlParam);
      console.log('actionUrl', actionUrl)
      loadAction(urlParam);
    }
  }, [location.search, actionUrl, loadAction]);

  const executeAction = useCallback(async () => {
    if (!publicKey || !sendTransaction || !actionData) return;

    setConfirming(true);
    setTxStatus("Creating transaction...");

    try {
      const { transaction: base64Tx } = await apiService.postAction(
        actionUrl,
        publicKey.toBase58()
      );

      setTxStatus("Preparing transaction...");
      const bytes = Uint8Array.from(atob(base64Tx), (c) => c.charCodeAt(0));
      const tx = Transaction.from(bytes);

      setTxStatus("Sending transaction...");

      const signature = await sendTransaction(tx, connection, {
        skipPreflight: false,
        preflightCommitment: "confirmed",
      });

      setTxSignature(signature);
      setTxStatus("Transaction sent! Confirming...");

      const latestBlockhash = await connection.getLatestBlockhash("confirmed");
      await connection.confirmTransaction(
        {
          signature,
          blockhash: latestBlockhash.blockhash,
          lastValidBlockHeight: latestBlockhash.lastValidBlockHeight,
        },
        "confirmed"
      );

      setTxStatus("Transaction confirmed!");
      showToast("Payment successful!", "success");
    } catch (err) {
      const msg = (err as Error).message;
      console.error("Transaction error:", err);
      setTxStatus(`Failed: ${msg}`);
      showToast(`Transaction failed: ${msg}`, "error");
    } finally {
      setConfirming(false);
    }
  }, [
    publicKey,
    sendTransaction,
    connection,
    actionData,
    actionUrl,
    showToast,
  ]);

  return {
    actionUrl,
    setActionUrl,
    actionData,
    loading,
    txStatus,
    txSignature,
    confirming,
    loadAction: () => loadAction(actionUrl),
    executeAction,
  };
};