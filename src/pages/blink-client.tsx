import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CONFIG } from "@/config";
import { useBlinkClient } from "@/hooks/use-blink-client";
import { truncateAddress } from "@/utils";
import { useWallet } from "@solana/wallet-adapter-react";
import { AlertCircle, AlertTriangle, CheckCircle, Info, Loader2, Send, Wallet } from "lucide-react";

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

  return (
    <div className="container mx-auto p-6 max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Solana Blink Client</CardTitle>
          <CardDescription>
            Enter a Solana Action URL to test it
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              type="url"
              value={actionUrl}
              onChange={(e) => setActionUrl(e.target.value)}
              placeholder="https://your-api.com/api/pay/..."
              className="flex-1"
            />
            <Button onClick={loadAction} disabled={!actionUrl || loading}
            variant={"outline"}
            >
              {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Load
            </Button>
          </div>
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
                className="w-16 h-16 rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://via.placeholder.com/64x64/000/fff?text=SOL";
                }}
              />
              <div className="flex-1">
                <CardTitle>{actionData.title}</CardTitle>
                <CardDescription className="whitespace-pre-line mt-2">
                  {actionData.description}
                </CardDescription>
                {actionData.error && (
                  <Alert variant="destructive" className="mt-2">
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
            <div className="flex items-center justify-between p-3 border rounded-md">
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
              <p className="text-xs text-center text-muted-foreground">
                Connect your wallet to proceed
              </p>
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
                <AlertDescription>
                  <p>{txStatus}</p>
                  {txSignature && (
                    <a
                      href={`https://explorer.solana.com/tx/${txSignature}?cluster=${CONFIG.SOLANA_NETWORK}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline mt-1 inline-block"
                    >
                      View on Explorer →
                    </a>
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
          <AlertDescription>
            Create a payment link on the Dashboard, copy its Blink URL, paste it
            above, and click "Load" to test it.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};
