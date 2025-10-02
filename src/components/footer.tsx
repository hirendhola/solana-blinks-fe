import { CONFIG } from "@/config";
import { Heart } from "lucide-react"; // 1. Import the Heart icon

export const Footer: React.FC = () => (
  <footer className="border-t bg-background mt-auto">
    <div className="container mx-auto px-6 py-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium">Solana Blinks Payment System</h3>
          
          {/* 2. Updated "Built by" section */}
          <div className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
            Built with
            <a
              href="https://hirenx.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Heart 
                className="
                  inline-block h-4 w-4 
                  text-primary 
                  transition-all 
                  group-hover:fill-primary m-0
                " 
              />
            </a>
            by
            <a
              href="https://hirenx.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary transition-colors"
            >
              Hiren Dhola
            </a>
          </div>

        </div>
        <div className="text-sm text-muted-foreground">
          Network:{" "}
          <span className="font-medium capitalize">
            {CONFIG.SOLANA_NETWORK}
          </span>
        </div>
      </div>
    </div>
  </footer>
);