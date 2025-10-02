/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

interface CreatePaymentFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formData: {
    recipient: string;
    amount: string;
    title: string;
    description: string;
    webhookUrl?: string;
  };
  onFormDataChange: (data: any) => void;
  onSubmit: () => void;
  loading: boolean;
}

export const CreatePaymentForm: React.FC<CreatePaymentFormProps> = ({
  open,
  onOpenChange,
  formData,
  onFormDataChange,
  onSubmit,
  loading,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create Payment Link</DialogTitle>
          <DialogDescription>
            Create a new Solana payment link with custom amount and details
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="recipient">Recipient Address*</Label>
            <Input
              id="recipient"
              name="recipient"
              value={formData.recipient}
              onChange={(e) =>
                onFormDataChange({ ...formData, recipient: e.target.value })
              }
              placeholder="Solana wallet address"
              className="border-none focus:outline-none focus-visible:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amount">Amount (SOL)*</Label>
            <Input
              id="amount"
              name="amount"
              type="number"
              step="0.001"
              value={formData.amount}
              onChange={(e) =>
                onFormDataChange({ ...formData, amount: e.target.value })
              }
              placeholder="0.1"
              className="border-none focus:outline-none focus-visible:ring-0 
                  [-moz-appearance:textfield] 
                  [&::-webkit-inner-spin-button]:appearance-none 
                  [&::-webkit-outer-spin-button]:appearance-none
              "
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Title*</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={(e) =>
                onFormDataChange({ ...formData, title: e.target.value })
              }
              placeholder="Coffee Shop Payment"
              className="border-none focus:outline-none focus-visible:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description*</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={(e) =>
                onFormDataChange({ ...formData, description: e.target.value })
              }
              placeholder="Payment for premium coffee blend"
              className="border-none focus:outline-none focus-visible:ring-0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="webhookUrl">Webhook URL (optional)</Label>
            <Input
              id="webhookUrl"
              name="webhookUrl"
              type="url"
              value={formData.webhookUrl || ""}
              onChange={(e) =>
                onFormDataChange({ ...formData, webhookUrl: e.target.value })
              }
              placeholder="https://your-app.com/webhook"
              className="border-none focus:outline-none focus-visible:ring-0"
            />
          </div>
          <div className="flex gap-2 pt-4">
            <Button
              onClick={onSubmit}
              disabled={loading}
              className="flex-1"
              variant={"outline"}
            >
              {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {loading ? "Creating..." : "Create Link"}
            </Button>
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
