import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus, RefreshCw } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description: string;
  loading?: boolean;
  onRefresh: () => void;
  onCreateNew: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  loading = false,
  onRefresh,
  onCreateNew,
}) => {
  return (
    <Card>
      <CardHeader>
        {/* 1. This container stacks the title and buttons vertically on mobile */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription className="capitalize">
              {description}
            </CardDescription>
          </div>
          {/* 2. The button container is aligned to the end */}
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              disabled={loading}
              className="cursor-pointer"
            >
              <div className="w-4 h-4 mr-2 flex items-center justify-center">
                <RefreshCw
                  className={`h-4 w-4 ${loading ? "animate-orbit" : ""}`}
                />
              </div>
              Refresh
            </Button>
            <Button
              size="sm"
              onClick={onCreateNew}
              variant="outline"
              className="cursor-pointer"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Payment
            </Button>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};