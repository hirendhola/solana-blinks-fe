// src/components/navigation.tsx
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useAuth } from "@/contexts/auth_context";
import { signOut } from "@/lib/auth-client";
import { useNotifications } from "@/contexts/notification_context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LogOut, User, Zap } from "lucide-react";

export const Navigation = () => {
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();
  const { showToast } = useNotifications();

  const handleSignOut = async () => {
    try {
      await signOut();
      showToast("Logged out successfully", "success");
    } catch (error) {
      if (error instanceof Error) showToast("Failed to logout", "error");
    }
  };

  const getInitials = (name: string | null) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link
            to={isAuthenticated ? "/" : "/blink"}
            className="flex items-center gap-2 font-bold text-lg"
          >
            <Zap className="h-5 w-5" />
            Solana Blinks
          </Link>
          <div className="hidden md:flex gap-4">
            {isAuthenticated && (
              <Link to="/">
                <Button
                  variant={location.pathname === "/" ? "default" : "ghost"}
                  size="sm"
                >
                  Dashboard
                </Button>
              </Link>
            )}
            <Link to="/blink">
              <Button
                variant={location.pathname === "/blink" ? "default" : "ghost"}
                size="sm"
              >
                Pay with Blink
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <WalletMultiButton />

          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="link"
                  className="relative h-8 w-8 mb-0.5 ml-2 shadow-2xl" 
                >
                  <Avatar className="h-11 w-11 ">
                    <AvatarFallback>
                      {getInitials(user?.name || null)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.name || "User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/auth">
              <Button size="lg" variant="outline" className="mb-2">
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
