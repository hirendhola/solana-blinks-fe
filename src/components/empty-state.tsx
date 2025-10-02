import { Button } from "@/components/ui/button";
import { Link2 } from "lucide-react";

interface EmptyStateProps {
  onCreateClick: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onCreateClick }) => {
  return (
    <div className="text-center py-8 text-muted-foreground">
      <Link2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
      <h3 className="text-lg font-medium mb-2">No payment links yet</h3>
      <p className="mb-4 text-sm">
        Create your first payment link to get started
      </p>
      <Button onClick={onCreateClick}>Create Payment Link</Button>
    </div>
  );
};