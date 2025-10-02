// src/pages/blink-client.tsx
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CONFIG } from "@/config";
import { useBlinkClient } from "@/hooks/use-blink-client";
import { truncateAddress } from "@/utils";
import { useWallet } from "@solana/wallet-adapter-react";
import { AlertCircle, AlertTriangle, CheckCircle, Info, Loader2, Send, Wallet, ExternalLink, Copy } from "lucide-react";
import { useNotifications } from "@/contexts/notification_context";
import { copyToClipboard } from "@/utils";

export const BlinkClientPage: React.FC = () => {
  const {
    actionUrl,
    setActionUrl,
    actionData,
    loading,
    txStatus,
    txSignature,
    confirming,
    loadAction,
    executeAction,
  } = useBlinkClient();
  const { connected, publicKey } = useWallet();
  const { showToast } = useNotifications();

  const handleCopyUrl = async () => {
    const success = await copyToClipboard(actionUrl);
    showToast(
      success ? "URL copied to clipboard!" : "Failed to copy URL",
      success ? "success" : "error"
    );
  };

  const handleCopySignature = async () => {
    if (txSignature) {
      const success = await copyToClipboard(txSignature);
      showToast(
        success ? "Signature copied!" : "Failed to copy signature",
        success ? "success" : "error"
      );
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Solana Blink Client</CardTitle>
          <CardDescription>
            Test your Solana Actions by entering a Blink URL below
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              type="url"
              value={actionUrl}
              onChange={(e) => setActionUrl(e.target.value)}
              placeholder="https://your-api.com/api/actions/pay/..."
              className="flex-1"
            />
            <Button 
              onClick={loadAction} 
              disabled={!actionUrl || loading}
              variant="outline"
            >
              {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Load
            </Button>
            {actionUrl && (
              <Button
                onClick={handleCopyUrl}
                variant="ghost"
                size="icon"
              >
                <Copy className="h-4 w-4" />
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Tip: Create a payment link on the Dashboard and paste its action URL here
          </p>
        </CardContent>
      </Card>

      {loading && !actionData && (
        <div className="flex items-center justify-center py-8 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin mr-2" />
          Loading Action...
        </div>
      )}

      {actionData && (
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <img
                src={actionData.icon}
                alt="Action Icon"
                className="w-16 h-16 rounded-lg object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://via.placeholder.com/64x64/1e293b/cbd5e1?text=SOL";
                }}
              />
              <div className="flex-1">
                <CardTitle>{actionData.title}</CardTitle>
                <CardDescription className="whitespace-pre-line mt-2">
                  {actionData.description}
                </CardDescription>
                {actionData.error && (
                  <Alert variant="destructive" className="mt-3">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      {actionData.error.message}
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-md bg-muted/50">
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-medium">Wallet Status</span>
              </div>
              {connected && publicKey ? (
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="font-mono">
                    {truncateAddress(publicKey.toBase58())}
                  </span>
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">
                  Not Connected
                </span>
              )}
            </div>

            <Button
              onClick={executeAction}
              disabled={!connected || actionData.disabled || confirming}
              className="w-full"
              size="lg"
            >
              {confirming ? (
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              ) : (
                <Send className="h-5 w-5 mr-2" />
              )}
              {confirming ? "Processing..." : actionData.label}
            </Button>

            {!connected && (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Please connect your Solana wallet to proceed with the payment
                </AlertDescription>
              </Alert>
            )}

            {actionData.disabled && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  This action is currently disabled
                </AlertDescription>
              </Alert>
            )}

            {txStatus && (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Transaction Status</AlertTitle>
                <AlertDescription>
                  <p>{txStatus}</p>
                  {txSignature && (
                    <div className="flex items-center gap-2 mt-2">
                      <a
                        href={`https://explorer.solana.com/tx/${txSignature}?cluster=${CONFIG.SOLANA_NETWORK}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline inline-flex items-center gap-1"
                      >
                        View on Solana Explorer
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <Button
                        onClick={handleCopySignature}
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

      {!actionData && !loading && (
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Getting Started</AlertTitle>
          <AlertDescription className="space-y-2">
            <p>
              Create a payment link on the Dashboard, copy its Blink action URL, 
              paste it above, and click "Load" to test it.
            </p>
            <p className="text-xs text-muted-foreground">
              Network: {CONFIG.SOLANA_NETWORK}
            </p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};