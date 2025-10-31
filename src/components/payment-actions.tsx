import { useMediaQuery } from "@/hooks/use-media-query";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  Check,
  Copy,
  // ExternalLink,
  Link2,
  MoreHorizontal,
  Trash2,
  Wallet,
  X,
  Share
} from "lucide-react";
import React from "react";

// Define the component's props
interface Payment {
  id: string;
  status: string;
  webUrl: string;
  actionUrl: string;
}

interface PaymentActionsProps {
  payment: Payment;
  onCopy: (text: string, label: string) => void;
  onToggleStatus: (id: string, status: string) => void;
  onDelete: (id: string) => void;
  onNavigate: (path: string) => void;
}

export const PaymentActions: React.FC<PaymentActionsProps> = (props) => {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (isDesktop) {
    return <DesktopActions {...props} />;
  }

  return <MobileActions {...props} />;
};

const DesktopActions: React.FC<PaymentActionsProps> = ({
  payment,
  onCopy,
  onToggleStatus,
  onDelete,
  onNavigate,
}) => {
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onCopy(payment.webUrl, "Your Platform URL")}
        title="Copy Your Platform URL"
      >
        <Copy className="h-4 w-4" />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild title="More actions">
          <Button variant="ghost" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>More Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <ActionList
            payment={payment}
            onCopy={onCopy}
            onToggleStatus={onToggleStatus}
            onDelete={onDelete}
            onNavigate={onNavigate}
          />
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

const MobileActions: React.FC<PaymentActionsProps> = (props) => {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm" className="w-full">
          Actions
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Available Actions</DrawerTitle>
        </DrawerHeader>
        <div className="p-4 pt-0">
          <ActionList {...props} isMobile />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

const ActionList: React.FC<PaymentActionsProps & { isMobile?: boolean }> = ({
  payment,
  onCopy,
  onToggleStatus,
  onDelete,
  onNavigate,
  isMobile = false,
}) => {
  const actions = [
    {
      label: "Test Blink",
      icon: Link2,
      onClick: () =>
        onNavigate(`/blink?action=${encodeURIComponent(payment.actionUrl)}`),
    },
    // {
    //   label: "Open Action URL",
    //   icon: ExternalLink,
    //   onClick: () => window.open(payment.actionUrl, "_blank"),
    // },
    // {
    //   label: "Copy Platform URL",
    //   icon: Copy,
    //   onClick: () => onCopy(payment.webUrl, "Your Platform URL"),
    // },
    {
      label: "Copy Action URL",
      icon: Wallet,
      onClick: () => onCopy(payment.actionUrl, "Action URL"),
    },
    {
      label: "Share Payment Link",
      icon: Share,
      onClick: () => {
        const currentDomain = window.location.origin;
        const link = `${currentDomain}/blink?action=${encodeURIComponent(payment.actionUrl)}`;
        onCopy(link, "Payment Link");
      },
    },
    {
      label: payment.status === "active" ? "Deactivate" : "Activate",
      icon: payment.status === "active" ? X : Check,
      onClick: () => onToggleStatus(payment.id, payment.status),
    },
    {
      label: "Delete",
      icon: Trash2,
      onClick: () => onDelete(payment.id),
      className: "text-red-600 focus:text-red-600",
    },
  ];

  const Component = isMobile ? Button : DropdownMenuItem;

  return (
    <>
      {actions.map((action, index) => (
        <React.Fragment key={index}>
          {(index === 2 || index === 4) && !isMobile && (
            <DropdownMenuSeparator />
          )}
          <Component
            onClick={action.onClick}
            className={`${action.className || ""} ${isMobile ? "w-full justify-start p-4 h-auto text-base gap-3 bg-secondary" : ""}`}
          >
            <action.icon className="h-4 w-4" />
            <span>{action.label}</span>
          </Component>
        </React.Fragment>
      ))}
    </>
  );
};
