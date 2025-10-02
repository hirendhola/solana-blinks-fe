import { useLocation, Link as RouterLink, useNavigate } from "react-router-dom";
import { Home, Link2, Shield, ArrowLeft } from "lucide-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Button } from "@/components/ui/button"; // 1. Import the Button component

export const Navigation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate(); // 2. Get the navigate function

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            {" "}
            {/* Adjusted gap for the new button */}
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6" />
              <a
                href="https://hirenx.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold"
              >
                Hirenx.in
              </a>
            </div>
            {location.pathname !== "/" && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(-1)}
                title="Go back"
                className="cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}
            <div className="hidden md:flex gap-4">
              {" "}
              {/* Hide links on small screens */}
              <RouterLink
                to="/"
                className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  location.pathname === "/"
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <Home size={16} />
                Dashboard
              </RouterLink>
              <RouterLink
                to="/blink"
                className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  location.pathname.startsWith("/blink")
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <Link2 size={16} />
                Blink Client
              </RouterLink>
            </div>
          </div>
          <WalletMultiButton />
        </div>
      </div>
    </nav>
  );
};
